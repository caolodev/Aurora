import React, { useMemo, useState, useCallback, useRef } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../../context/LanguageContext';
import {
  Plus,
  Minus,
  RotateCcw,
  Anchor,
  Waves,
  Fuel,
  Ship,
  X,
  MapPin,
  Search,
  Layers,
  Compass,
  Maximize2,
  Radio,
} from 'lucide-react';
import {
  MARITIME_PORTS,
  OIL_BLOCKS,
  REFINERIES,
  BLOCK_STATUS_CONFIG,
  COAST_PROVINCES,
  COASTAL_PROVINCES,
  MARITIME_ACTIVITIES,
  ANGOLA_PROVINCES_GEO_DATA,
  MARITIME_EEZ_COORDS,
  MARITIME_BATHYMETRY_LINES,
  MARITIME_CABOTAGE_ROUTES,
  SEDIMENTARY_BASIN_ZONES,
  BlockStatus,
  MaritimeActivity,
} from '../../../data/geography/maritimeCoast';
import { getLocalizedMaritimeStatus, translateMaritimeDetailKey } from '../../../data/translations';

const COASTAL_GEO_NAMES = new Set(COASTAL_PROVINCES.map((p) => p.geoName));

export interface AngolaCoastMapProps {
  statusFilter: BlockStatus | 'all';
  onStatusFilter: (s: BlockStatus | 'all') => void;
  selectedProvinceId: string | null;
  onSelectProvince: (id: string | null) => void;
  selectedActivity: MaritimeActivity | null;
  onSelectActivity: (a: MaritimeActivity | null) => void;
}

export const AngolaCoastMap: React.FC<AngolaCoastMapProps> = ({
  statusFilter,
  onStatusFilter,
  selectedProvinceId,
  onSelectProvince,
  selectedActivity,
  onSelectActivity,
}) => {
  const { t, language } = useLanguage();
  const reduce = useReducedMotion();
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // States
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);
  const [hoveredActivity, setHoveredActivity] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'blocks' | 'ports' | 'refineries' | 'routes'>('all');

  // Layer Visibility Toggles
  const [showEEZ, setShowEEZ] = useState(true);
  const [showBathymetry, setShowBathymetry] = useState(true);
  const [showBasins, setShowBasins] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showProvincesLabels, setShowProvincesLabels] = useState(true);

  // Mouse coordinate telemetry
  const [mouseCoords, setMouseCoords] = useState<{ lng: number; lat: number } | null>(null);

  const BLOCK_STATUS_I18N = getLocalizedMaritimeStatus(language as 'pt' | 'en' | 'fr');

  // Filter activities by status, category & search query
  const filteredActivities = useMemo(() => {
    return MARITIME_ACTIVITIES.filter((a) => {
      if (activeCategory === 'blocks' && a.type !== 'oil_block') return false;
      if (activeCategory === 'ports' && a.type !== 'port' && a.type !== 'terminal') return false;
      if (activeCategory === 'refineries' && a.type !== 'refinery') return false;

      if (statusFilter !== 'all' && a.type === 'oil_block' && a.status !== statusFilter) {
        return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = a.name.toLowerCase().includes(query);
        const matchDesc = a.description.toLowerCase().includes(query);
        const matchProv = (COAST_PROVINCES.find((p) => p.id === a.provinceId)?.name || '').toLowerCase().includes(query);
        const matchDetails = Object.values(a.details).some((v) => v.toLowerCase().includes(query));
        if (!matchName && !matchDesc && !matchProv && !matchDetails) return false;
      }

      return true;
    });
  }, [statusFilter, activeCategory, searchQuery]);

  // Province Stats
  const provinceStats = useMemo(() => {
    const stats: Record<
      string,
      { total: number; ports: number; blocks: number; refineries: number; terminals: number }
    > = {};
    COASTAL_PROVINCES.forEach((p) => {
      stats[p.id] = { total: 0, ports: 0, blocks: 0, refineries: 0, terminals: 0 };
    });
    MARITIME_ACTIVITIES.forEach((a) => {
      if (stats[a.provinceId]) {
        stats[a.provinceId].total++;
        if (a.type === 'port') stats[a.provinceId].ports++;
        else if (a.type === 'oil_block') stats[a.provinceId].blocks++;
        else if (a.type === 'refinery') stats[a.provinceId].refineries++;
        else if (a.type === 'terminal') stats[a.provinceId].terminals++;
      }
    });
    return stats;
  }, []);

  const handleProvinceClick = useCallback(
    (geoName: string) => {
      const province = COAST_PROVINCES.find((p) => p.geoName === geoName);
      if (province && province.coastal) {
        onSelectProvince(selectedProvinceId === province.id ? null : province.id);
        onSelectActivity(null);
      }
    },
    [selectedProvinceId, onSelectProvince, onSelectActivity]
  );

  const handleActivityClick = useCallback(
    (activity: MaritimeActivity) => {
      onSelectActivity(selectedActivity?.id === activity.id ? null : activity);
      onSelectProvince(null);
    },
    [selectedActivity, onSelectActivity, onSelectProvince]
  );

  // Zoom controls
  const zoomIn = useCallback(() => setZoomLevel((z) => Math.min(2.8, +(z + 0.3).toFixed(2))), []);
  const zoomOut = useCallback(() => setZoomLevel((z) => Math.max(0.8, +(z - 0.3).toFixed(2))), []);
  const resetZoom = useCallback(() => setZoomLevel(1), []);
  const focusCoast = useCallback(() => setZoomLevel(1.4), []);

  // Projection coordinate helper
  const projectPoint = useCallback((coord: [number, number]): [number, number] => {
    const [lon, lat] = coord;
    const centerLon = 15.2;
    const centerLat = -11.5;
    const scale = 2400;
    const width = 920;
    const height = 620;

    const rad = Math.PI / 180;
    const x = width / 2 + ((lon - centerLon) * rad) * scale;
    const y =
      height / 2 -
      (Math.log(Math.tan(Math.PI / 4 + (lat * rad) / 2)) -
        Math.log(Math.tan(Math.PI / 4 + (centerLat * rad) / 2))) *
        scale;
    return [x, y];
  }, []);

  // Map mouse move telemetry
  const handleMapMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top) / rect.height;
    const lng = +(9.0 + xRatio * 15.5).toFixed(2);
    const lat = +(-4.5 - yRatio * 13.5).toFixed(2);
    setMouseCoords({ lng, lat });
  };

  const getProvinceColor = useCallback(
    (geoName: string) => {
      const province = COAST_PROVINCES.find((p) => p.geoName === geoName);
      if (!province) return '#E2E8F0';
      if (!province.coastal) return '#CBD5E1';

      const isSelected = selectedProvinceId === province.id;
      const isHovered = hoveredProvince === geoName;
      const hasActivity = filteredActivities.some((a) => a.provinceId === province.id);

      if (isSelected) return '#1E5EFF';
      if (isHovered) return '#3B82F6';
      if (hasActivity) return '#BFDBFE';
      return '#DBEAFE';
    },
    [selectedProvinceId, hoveredProvince, filteredActivities]
  );

  const getProvinceStroke = useCallback(
    (geoName: string) => {
      const province = COAST_PROVINCES.find((p) => p.geoName === geoName);
      if (!province) return '#94A3B8';
      if (!province.coastal) return '#64748B';

      const isSelected = selectedProvinceId === province.id;
      const isHovered = hoveredProvince === geoName;

      if (isSelected) return '#D4AF37';
      if (isHovered) return '#38B6FF';
      return '#1E5EFF';
    },
    [selectedProvinceId, hoveredProvince]
  );

  const getProvinceLabelPos = useCallback((geoName: string): [number, number] => {
    const positions: Record<string, [number, number]> = {
      Cabinda: [12.4, -5.3],
      Zaire: [13.2, -6.6],
      Bengo: [13.8, -8.6],
      Luanda: [13.3, -9.0],
      'Cuanza Sul': [14.4, -10.4],
      Benguela: [13.8, -12.6],
      Namibe: [12.6, -15.1],
    };
    return positions[geoName] || [13.0, -10.0];
  }, []);

  const selectedProvince = selectedProvinceId
    ? COAST_PROVINCES.find((p) => p.id === selectedProvinceId)
    : null;

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44] border-y border-slate-300 shadow-xl relative overflow-hidden">
      {/* ── Top Command Bar: Layers & Status Filters ─────────────── */}
      <div className="w-full bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Category Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0 scrollbar-none">
            <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-slate-700 mr-2 flex items-center gap-1">
              <Layers className="w-4 h-4 text-[#1E5EFF]" />
              {t('maritimeLayersLabel') || 'CAMADAS'}:
            </span>
            {[
              { id: 'all' as const, label: t('maritimeCategoryAll') || 'Visão Geral', count: MARITIME_ACTIVITIES.length },
              { id: 'blocks' as const, label: t('maritimeCategoryBlocks') || 'Blocos Offshore', count: OIL_BLOCKS.length },
              { id: 'ports' as const, label: t('maritimeCategoryPorts') || 'Portos & Terminais', count: MARITIME_PORTS.length },
              { id: 'refineries' as const, label: t('maritimeCategoryRefineries') || 'Refinarias', count: REFINERIES.length },
              { id: 'routes' as const, label: t('maritimeCategoryRoutes') || 'Cabotagem & Rotas', count: MARITIME_CABOTAGE_ROUTES.length },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (cat.id === 'routes') setShowRoutes(true);
                }}
                className={`px-3 py-1.5 text-xs font-mono font-extrabold uppercase tracking-wider rounded-sm transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#1E5EFF] text-white shadow-sm border border-[#1E5EFF]'
                    : 'bg-[#F1F5F9] text-slate-700 hover:text-[#0A1F44] hover:bg-slate-200 border border-slate-300'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                    activeCategory === cat.id ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-800'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Search & Quick Actions */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder={t('maritimeSearchPlaceholder') || 'Pesquisar bloco, porto, operador...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-300 pl-9 pr-7 py-1.5 text-xs font-mono font-bold text-[#0A1F44] placeholder-slate-500 focus:outline-none focus:border-[#1E5EFF] focus:ring-1 focus:ring-[#1E5EFF] rounded-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#0A1F44] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Zoom & Reset */}
            <div className="flex items-center gap-1 p-0.5 rounded-sm border bg-[#F1F5F9] border-slate-300">
              <button
                onClick={zoomIn}
                title={t('maritimeZoomIn') || 'Aumentar Zoom'}
                className="w-7 h-7 flex items-center justify-center rounded transition-colors cursor-pointer text-slate-700 hover:text-[#0A1F44] hover:bg-slate-200 font-bold"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                onClick={zoomOut}
                title={t('maritimeZoomOut') || 'Diminuir Zoom'}
                className="w-7 h-7 flex items-center justify-center rounded transition-colors cursor-pointer text-slate-700 hover:text-[#0A1F44] hover:bg-slate-200 font-bold"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                onClick={resetZoom}
                title={t('maritimeResetZoom') || 'Redefinir Enquadramento'}
                className="w-7 h-7 flex items-center justify-center rounded transition-colors cursor-pointer text-slate-700 hover:text-[#0A1F44] hover:bg-slate-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={focusCoast}
                title="Focar Litoral de Angola"
                className="px-2.5 h-7 flex items-center gap-1 text-[11px] font-mono rounded transition-colors uppercase font-extrabold cursor-pointer text-[#1E5EFF] hover:bg-slate-200"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t('maritimeFocusCoast') || 'Litoral'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Status Sub-filter */}
        {(activeCategory === 'all' || activeCategory === 'blocks') && (
          <div className="max-w-7xl mx-auto mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-slate-700">
                {t('maritimeMapBlocksLabel') || 'Status dos Blocos'}:
              </span>
              {[
                { key: 'all' as const, label: t('maritimeAllBlocks') || 'Todos os Status', color: '#64748B' },
                ...Object.entries(BLOCK_STATUS_I18N).map(([k, v]) => ({
                  key: k as BlockStatus,
                  label: v.label,
                  color: v.color,
                })),
              ].map((f) => (
                <button
                  key={f.key}
                  onClick={() => onStatusFilter(f.key)}
                  className={`px-2.5 py-1 text-xs font-mono font-extrabold uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5 cursor-pointer ${
                    statusFilter === f.key
                      ? 'bg-[#0A1F44] text-white shadow-xs'
                      : 'bg-white text-slate-700 hover:text-[#0A1F44] border border-slate-300'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: f.color }} />
                  {f.label}
                </button>
              ))}
            </div>

            {/* Visual Layer Toggles */}
            <div className="flex items-center gap-3 text-xs font-mono font-bold text-slate-700">
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-[#0A1F44]">
                <input
                  type="checkbox"
                  checked={showEEZ}
                  onChange={(e) => setShowEEZ(e.target.checked)}
                  className="rounded bg-white border-slate-400 text-[#1E5EFF] focus:ring-0"
                />
                <span>{t('maritimeZEELabel') || 'ZEE (200 MN)'}</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-[#0A1F44]">
                <input
                  type="checkbox"
                  checked={showBathymetry}
                  onChange={(e) => setShowBathymetry(e.target.checked)}
                  className="rounded bg-white border-slate-400 text-[#1E5EFF] focus:ring-0"
                />
                <span>{t('maritimeBathymetryLabel') || 'Batimetria'}</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-[#0A1F44]">
                <input
                  type="checkbox"
                  checked={showBasins}
                  onChange={(e) => setShowBasins(e.target.checked)}
                  className="rounded bg-white border-slate-400 text-[#1E5EFF] focus:ring-0"
                />
                <span>{t('maritimeBasinsLabel') || 'Bacias'}</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-[#0A1F44]">
                <input
                  type="checkbox"
                  checked={showRoutes}
                  onChange={(e) => setShowRoutes(e.target.checked)}
                  className="rounded bg-white border-slate-400 text-[#1E5EFF] focus:ring-0"
                />
                <span>{t('maritimeRoutesLabel') || 'Rotas'}</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* ── Main Map Stage & Drawer ──────────────────────────────── */}
      <div className="w-full relative flex flex-col lg:flex-row min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] bg-[#F8FAFC]">
        {/* Detail Panel */}
        <AnimatePresence mode="wait">
          {(selectedActivity || selectedProvince) && (
            <motion.div
              key={selectedActivity ? `act-${selectedActivity.id}` : `prov-${selectedProvinceId}`}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
              className="lg:w-[380px] w-full backdrop-blur-md z-20 flex-shrink-0 bg-white/95 border-b lg:border-b-0 lg:border-r border-slate-200 shadow-md"
            >
              <div className="p-5 sm:p-6 h-full overflow-y-auto max-h-[360px] lg:max-h-[540px]">
                <button
                  onClick={() => {
                    onSelectActivity(null);
                    onSelectProvince(null);
                  }}
                  className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded transition-colors cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-[#0A1F44] font-bold"
                  aria-label="Fechar painel"
                >
                  <X className="w-4 h-4" />
                </button>

                {selectedActivity && (
                  <ActivityPanel
                    activity={selectedActivity}
                    language={language}
                    t={t}
                    onClose={() => onSelectActivity(null)}
                  />
                )}
                {selectedProvince && !selectedActivity && (
                  <ProvincePanel
                    province={selectedProvince}
                    stats={provinceStats[selectedProvince.id]}
                    activities={filteredActivities.filter((a) => a.provinceId === selectedProvince.id)}
                    language={language}
                    t={t}
                    onSelectActivity={handleActivityClick}
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SVG Map Container */}
        <div ref={mapContainerRef} className="flex-1 relative overflow-hidden min-h-[360px] sm:min-h-[420px] lg:min-h-[500px]">
          {/* Subtle grid overlay - estilo papel */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.18] bg-[linear-gradient(to_right,#CBD5E1_1px,transparent_1px),linear-gradient(to_bottom,#CBD5E1_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_30%,black_45%,transparent_78%)]" />

          <ComposableMap
            projection="geoMercator"
            projectionConfig={{ scale: 2200, center: [15.2, -11.5] }}
            width={920}
            height={480}
            style={{ width: '100%', height: '100%' }}
            onMouseMove={handleMapMouseMove}
          >
            <defs>
              <linearGradient id="atlanticGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EBF4FF" />
                <stop offset="50%" stopColor="#E2EEFC" />
                <stop offset="100%" stopColor="#D8E8FA" />
              </linearGradient>

              <filter id="coastGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="beaconGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g
              transform={`scale(${zoomLevel}) translate(${
                zoomLevel === 1 ? 0 : (920 * (1 - zoomLevel)) / 2 / zoomLevel
              }, ${(480 * (1 - zoomLevel)) / 2 / zoomLevel})`}
            >
              {/* Atlantic Ocean Background */}
              <rect x={0} y={0} width={920} height={480} fill="url(#atlanticGrad)" />

              {/* Graticule Latitude / Longitude lines */}
              <g opacity={0.3} stroke="#64748B" strokeWidth={0.6} strokeDasharray="3 4">
                {[-6, -8, -10, -12, -14, -16].map((lat) => {
                  const [x1, y] = projectPoint([8.0, lat]);
                  const [x2] = projectPoint([24.0, lat]);
                  return (
                    <g key={`lat-${lat}`}>
                      <line x1={x1} y1={y} x2={x2} y2={y} />
                      <text x={x1 + 10} y={y - 3} fill="#475569" fontSize={6.5} fontWeight={700} fontFamily="monospace">
                        {Math.abs(lat)}°S
                      </text>
                    </g>
                  );
                })}
                {[10, 12, 14, 16, 18, 20, 22].map((lon) => {
                  const [x, y1] = projectPoint([lon, -4.0]);
                  const [, y2] = projectPoint([lon, -18.0]);
                  return (
                    <g key={`lon-${lon}`}>
                      <line x1={x} y1={y1} x2={x} y2={y2} />
                      <text x={x + 3} y={y2 - 8} fill="#475569" fontSize={6.5} fontWeight={700} fontFamily="monospace">
                        {lon}°E
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Sedimentary Basins Underlay */}
              {showBasins &&
                SEDIMENTARY_BASIN_ZONES.map((basin) => {
                  const [cx, cy] = projectPoint(basin.center);
                  return (
                    <g key={basin.id} opacity={0.5}>
                      <circle cx={cx} cy={cy} r={55} fill={basin.color} opacity={0.10} />
                      <circle cx={cx} cy={cy} r={35} fill={basin.color} opacity={0.16} />
                      <text
                        x={cx - 40}
                        y={cy}
                        fill="#0A1F44"
                        fontSize={7}
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={800}
                        opacity={0.9}
                        letterSpacing="1px"
                      >
                        {basin.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}

              {/* Bathymetry Isobaths */}
              {showBathymetry && (
                <g opacity={0.45}>
                  {/* 200m Shelf Break */}
                  <path
                    d={
                      'M ' +
                      MARITIME_BATHYMETRY_LINES.shelf200m
                        .map((pt) => projectPoint(pt).join(','))
                        .join(' L ')
                    }
                    fill="none"
                    stroke="#475569"
                    strokeWidth={0.9}
                    strokeDasharray="2 2"
                  />
                  <text
                    x={projectPoint(MARITIME_BATHYMETRY_LINES.shelf200m[4])[0] - 50}
                    y={projectPoint(MARITIME_BATHYMETRY_LINES.shelf200m[4])[1]}
                    fill="#334155"
                    fontSize={6}
                    fontFamily="monospace"
                    fontWeight={700}
                  >
                    -200m (Plataforma Continental)
                  </text>

                  {/* 1000m Deepwater */}
                  <path
                    d={
                      'M ' +
                      MARITIME_BATHYMETRY_LINES.deep1000m
                        .map((pt) => projectPoint(pt).join(','))
                        .join(' L ')
                    }
                    fill="none"
                    stroke="#334155"
                    strokeWidth={0.8}
                    strokeDasharray="4 3"
                  />

                  {/* 2500m Ultra Deep */}
                  <path
                    d={
                      'M ' +
                      MARITIME_BATHYMETRY_LINES.ultraDeep2500m
                        .map((pt) => projectPoint(pt).join(','))
                        .join(' L ')
                    }
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth={0.7}
                  />
                </g>
              )}

              {/* Exclusive Economic Zone (ZEE - 200 Nautical Miles) */}
              {showEEZ && (
                <g>
                  <path
                    d={
                      'M ' +
                      MARITIME_EEZ_COORDS.map((pt) => projectPoint(pt).join(',')).join(' L ') +
                      ' Z'
                    }
                    fill="#38B6FF"
                    fillOpacity={0.08}
                    stroke="#1E5EFF"
                    strokeWidth={1.4}
                    strokeDasharray="5 4"
                    opacity={0.8}
                  />
                  <text
                    x={projectPoint([8.4, -11.0])[0]}
                    y={projectPoint([8.4, -11.0])[1]}
                    fill="#1E5EFF"
                    fontSize={7.5}
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={800}
                    letterSpacing="1.5px"
                  >
                    ZEE DE ANGOLA · 200 MILHAS NÁUTICAS
                  </text>
                </g>
              )}

              {/* Maritime Cabotage & Navigation Corridors */}
              {showRoutes &&
                MARITIME_CABOTAGE_ROUTES.map((route) => {
                  const pathData =
                    'M ' + route.waypoints.map((pt) => projectPoint(pt).join(',')).join(' L ');
                  return (
                    <g key={route.id} opacity={0.8}>
                      <path
                        d={pathData}
                        fill="none"
                        stroke={route.color}
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={0.25}
                      />
                      <path
                        d={pathData}
                        fill="none"
                        stroke={route.color}
                        strokeWidth={1.2}
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })}

              {/* Angola Provinces Polygons */}
              <Geographies geography={ANGOLA_PROVINCES_GEO_DATA}>
                {({ geographies }) =>
                  geographies.map((geo: any) => {
                    const geoName: string = geo.properties.shapeName || geo.properties.NAME_1;
                    const isCoastal = COASTAL_GEO_NAMES.has(geoName);
                    const isSelected = selectedProvince?.geoName === geoName;

                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill={getProvinceColor(geoName)}
                        stroke={getProvinceStroke(geoName)}
                        strokeWidth={isSelected ? 1.6 : isCoastal ? 1.1 : 0.5}
                        style={{
                          default: {
                            outline: 'none',
                            cursor: isCoastal ? 'pointer' : 'default',
                            transition: 'all 200ms ease',
                          },
                          hover: {
                            outline: 'none',
                            cursor: isCoastal ? 'pointer' : 'default',
                            filter: isCoastal ? 'brightness(1.08)' : 'none',
                          },
                          pressed: { outline: 'none' },
                        }}
                        onMouseEnter={() => isCoastal && setHoveredProvince(geoName)}
                        onMouseLeave={() => setHoveredProvince(null)}
                        onClick={() => handleProvinceClick(geoName)}
                        aria-label={isCoastal ? `Província de ${geoName}` : undefined}
                      />
                    );
                  })
                }
              </Geographies>

              {/* Coastal Shoreline Highlight Line */}
              <path
                d={
                  'M ' +
                  [
                    [12.19, -5.55], // Cabinda
                    [12.25, -6.0],
                    [12.37, -6.13], // Soyo
                    [12.8, -7.5],
                    [13.1, -8.2],
                    [13.37, -8.48], // Barra do Dande
                    [13.23, -8.78], // Luanda
                    [13.5, -9.8],
                    [13.75, -10.72], // Porto Amboim
                    [13.85, -11.2], // Sumbe
                    [13.55, -12.35], // Lobito
                    [13.4, -12.6], // Benguela
                    [12.8, -13.8],
                    [12.15, -15.19], // Namibe
                    [11.85, -15.80], // Tômbua
                    [11.75, -17.3], // Foz Rio Cunene
                  ]
                    .map((pt) => projectPoint(pt as [number, number]).join(','))
                    .join(' L ')
                }
                fill="none"
                stroke="#1E5EFF"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#coastGlow)"
                opacity={0.9}
              />

              {/* Coastal Province Labels & Badges */}
              {showProvincesLabels &&
                COASTAL_PROVINCES.map((prov) => {
                  const [lng, lat] = getProvinceLabelPos(prov.geoName);
                  const isSelected = selectedProvinceId === prov.id;
                  const isHovered = hoveredProvince === prov.geoName;
                  const stats = provinceStats[prov.id];

                  return (
                    <Marker key={prov.id} coordinates={[lng, lat]}>
                      <g
                        className="cursor-pointer select-none"
                        onClick={() => handleProvinceClick(prov.geoName)}
                        onMouseEnter={() => setHoveredProvince(prov.geoName)}
                        onMouseLeave={() => setHoveredProvince(null)}
                      >
                        <rect
                          x={-34}
                          y={-9}
                          width={68}
                          height={18}
                          rx={3}
                          fill={isSelected ? '#1E5EFF' : isHovered ? '#F1F5F9' : '#FFFFFF'}
                          stroke={
                            isSelected
                              ? '#D4AF37'
                              : isHovered
                              ? '#1E5EFF'
                              : '#0A1F44'
                          }
                          strokeWidth={isSelected ? 1.4 : 1.0}
                          opacity={0.98}
                        />
                        <text
                          x={0}
                          y={-0.5}
                          textAnchor="middle"
                          fontSize={6.5}
                          fontWeight={800}
                          fontFamily="JetBrains Mono, monospace"
                          fill={isSelected ? '#FFFFFF' : '#0A1F44'}
                        >
                          {prov.name.toUpperCase()}
                        </text>
                        {stats && stats.total > 0 && (
                          <text
                            x={0}
                            y={6}
                            textAnchor="middle"
                            fontSize={4.8}
                            fontWeight={700}
                            fontFamily="JetBrains Mono, monospace"
                            fill={isSelected ? '#BFDBFE' : '#1E5EFF'}
                          >
                            {stats.total} {stats.total === 1 ? 'ativo' : 'ativos'}
                          </text>
                        )}
                      </g>
                    </Marker>
                  );
                })}

              {/* Maritime Activities Markers */}
              {filteredActivities.map((activity) => {
                const isPort = activity.type === 'port' || activity.type === 'terminal';
                const isBlock = activity.type === 'oil_block';
                const isRefinery = activity.type === 'refinery';

                let color = '#D97706';
                if (isBlock) {
                  const cfg = BLOCK_STATUS_I18N[activity.status as BlockStatus];
                  color = cfg?.color || '#059669';
                } else if (isRefinery) {
                  color = '#E11D48';
                } else if (activity.type === 'terminal') {
                  color = '#7C3AED';
                }

                const isSelected = selectedActivity?.id === activity.id;
                const isHovered = hoveredActivity === activity.id;
                const isDimmed = selectedProvinceId && activity.provinceId !== selectedProvinceId;

                const baseRadius = isPort ? 5 : isRefinery ? 5.5 : 4;
                const isProducing = activity.status === 'producao';

                return (
                  <Marker
                    key={activity.id}
                    coordinates={activity.coordinates}
                    onMouseEnter={() => setHoveredActivity(activity.id)}
                    onMouseLeave={() => setHoveredActivity(null)}
                  >
                    <g
                      onClick={() => handleActivityClick(activity)}
                      className="cursor-pointer"
                      opacity={isDimmed ? 0.2 : 1}
                    >
                      {(isProducing || isSelected) && !reduce && (
                        <motion.circle
                          r={baseRadius + 6}
                          fill="none"
                          stroke={color}
                          strokeWidth={1.4}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: [0, 0.7, 0], scale: [0.9, 1.4, 1.8] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                        />
                      )}

                      <circle
                        r={baseRadius + 2.5}
                        fill={color}
                        opacity={isSelected ? 0.4 : isHovered ? 0.3 : 0.15}
                      />

                      <circle
                        r={baseRadius}
                        fill={color}
                        stroke={isSelected ? '#D4AF37' : '#0A1F44'}
                        strokeWidth={isSelected ? 2 : 1.2}
                        filter={isSelected ? 'url(#beaconGlow)' : undefined}
                      />

                      {isPort && <circle r={baseRadius * 0.35} fill="#FFFFFF" />}
                      {isRefinery && <rect x={-1.5} y={-1.5} width={3} height={3} fill="#FFFFFF" />}

                      {(isSelected || isHovered) && (
                        <g>
                          <rect
                            x={baseRadius + 6}
                            y={-11}
                            width={Math.min(activity.name.length * 5.5 + 16, 130)}
                            height={24}
                            fill="#FFFFFF"
                            stroke={color}
                            strokeWidth={1.2}
                            rx={2}
                            opacity={0.98}
                          />
                          <text
                            x={baseRadius + 11}
                            y={1.5}
                            fontSize={7}
                            fontWeight={800}
                            fontFamily="JetBrains Mono, monospace"
                            fill="#0A1F44"
                          >
                            {activity.name.length > 22 ? activity.name.slice(0, 22) + '…' : activity.name}
                          </text>
                          <text
                            x={baseRadius + 11}
                            y={8.5}
                            fontSize={5.2}
                            fontFamily="JetBrains Mono, monospace"
                            fill={color}
                            fontWeight={700}
                          >
                            {activity.type === 'oil_block'
                              ? BLOCK_STATUS_CONFIG[activity.status as BlockStatus]?.label
                              : activity.type === 'refinery'
                              ? t('maritimePortTypeRefinaria') || 'Refinaria'
                              : activity.type === 'terminal'
                              ? t('maritimePortTypeTerminal') || 'Terminal'
                              : t('maritimePortTypeComercial') || 'Porto'}
                          </text>
                        </g>
                      )}
                    </g>
                  </Marker>
                );
              })}
            </g>
          </ComposableMap>

          {/* ── Legend (bottom-left, like homepage) ──────────── */}
          <div className="absolute bottom-3 left-3 z-10 hidden sm:flex items-center gap-3 bg-white border-t border-slate-200 px-3 py-2 text-[10px] font-mono">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#E8873A]" /> {t('maritimePortTypeComercial') || 'Porto'}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#4FB6A6]" /> {t('maritimeStatBlocks') || 'Bloco'}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#F43F5E]" /> {t('maritimePortTypeRefinaria') || 'Refinaria'}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#818CF8]" /> {t('maritimePortTypeTerminal') || 'Terminal'}</span>
          </div>

          {/* ── NAV Coordinates (bottom-right) ──────────── */}
          <div className="absolute bottom-3 right-3 z-10 bg-white/90 backdrop-blur-sm border border-slate-200 px-2.5 py-1 text-[10px] font-mono text-slate-600 flex items-center gap-1.5">
            <Compass className="w-3 h-3 text-[#1E5EFF]" />
            {mouseCoords
              ? `${Math.abs(mouseCoords.lat)}°S · ${mouseCoords.lng}°E`
              : 'Litoral Atlântico'}
          </div>
        </div>
      </div>

      {/* ── Bottom Stats Strip (like homepage) ─────────────────────── */}
      <div className="relative z-20 border-t border-slate-200 bg-white px-3 sm:px-5 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t('maritimeStatPorts') || 'Portos'}</div>
          <div className="text-xs font-bold text-[#0A1F44] flex items-center gap-1.5 mt-1"><Anchor className="w-3.5 h-3.5 text-[#E8873A]" /> {MARITIME_PORTS.length} {t('maritimeStatPorts') || 'instalados'}</div>
        </div>
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t('maritimeStatBlocks') || 'Blocos Offshore'}</div>
          <div className="text-xs font-bold text-[#1E5EFF] flex items-center gap-1.5 mt-1"><Waves className="w-3.5 h-3.5" /> {OIL_BLOCKS.length} {t('maritimeBlocos') || 'concessões'}</div>
        </div>
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t('maritimeStatRefineries') || 'Refinarias'}</div>
          <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mt-1"><Fuel className="w-3.5 h-3.5 text-[#F43F5E]" /> {REFINERIES.length} {t('maritimeStatRefinaries') || 'unidades'}</div>
        </div>
        <div className="sm:text-right">
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">{t('maritimeStatCoastline') || 'Costa'}</div>
          <div className="text-xs font-bold text-emerald-600 flex items-center sm:justify-end gap-1.5 mt-1"><Radio className="w-3 h-3 animate-pulse" /> 1.650 km</div>
        </div>
      </div>
    </div>
  );
};

/* ─── Activity Detail Panel ──────────────────────────────────── */

const ActivityPanel: React.FC<{
  activity: MaritimeActivity;
  language: string;
  t: (key: string) => string;
  onClose: () => void;
}> = ({ activity, language, t }) => {
  const color =
    activity.type === 'oil_block'
      ? BLOCK_STATUS_CONFIG[activity.status as BlockStatus]?.color || '#059669'
      : activity.type === 'refinery'
      ? '#E11D48'
      : activity.type === 'terminal'
      ? '#7C3AED'
      : '#D97706';

  const provinceName = COAST_PROVINCES.find((p) => p.id === activity.provinceId)?.name || '';

  return (
    <div className="space-y-4 text-left">
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-mono font-extrabold uppercase tracking-widest px-2.5 py-1 rounded"
          style={{ color, background: `${color}1A`, border: `1px solid ${color}40` }}
        >
          {activity.type === 'oil_block'
            ? BLOCK_STATUS_CONFIG[activity.status as BlockStatus]?.label || activity.status
            : activity.type === 'refinery'
            ? t('maritimePortTypeRefinaria') || 'Refinaria'
            : activity.type === 'terminal'
            ? t('maritimePortTypeTerminal') || 'Terminal de Exportação'
            : t('maritimePortTypeComercial') || 'Porto Comercial'}
        </span>
      </div>

      <div>
        <h3 className="text-xl font-extrabold tracking-tight text-[#0A1F44]">{activity.name}</h3>
        <p className="text-xs font-mono font-bold mt-1 flex items-center gap-1 text-slate-600">
          <MapPin className="w-3.5 h-3.5 text-[#1E5EFF]" />
          {provinceName} · {activity.coordinates[0].toFixed(2)}°E, {Math.abs(activity.coordinates[1]).toFixed(2)}°S
        </p>
      </div>

      {activity.type === 'oil_block' && (
        <div className="grid grid-cols-2 gap-2 border-y border-slate-200 py-3">
          <div className="p-2.5 border rounded bg-[#F8FAFC] border-slate-200">
            <div className="text-[10px] uppercase font-mono font-bold text-slate-600">
              {t('maritimeOperador') || 'Operador'}
            </div>
            <div className="text-xs font-extrabold mt-0.5 truncate text-[#0A1F44]">
              {activity.details['Operador'] || activity.description}
            </div>
          </div>
          <div className="p-2.5 border rounded bg-[#F8FAFC] border-slate-200">
            <div className="text-[10px] uppercase font-mono font-bold text-slate-600">
              {t('maritimeBacia') || 'Bacia'}
            </div>
            <div className="text-xs font-extrabold mt-0.5 truncate text-[#1E5EFF]">
              {activity.details['Bacia'] || 'Bacia Offshore'}
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2 border-t border-slate-200 pt-3">
        <span className="text-xs font-mono font-extrabold uppercase tracking-widest block text-slate-700">
          {t('maritimeDetailsTitle') || 'ESPECIFICAÇÕES TÉCNICAS'}
        </span>
        <div className="space-y-1.5">
          {Object.entries(activity.details).map(([k, v]) => (
            <div
              key={k}
              className="flex justify-between items-start text-xs font-mono p-2 rounded border bg-[#F8FAFC] border-slate-200"
            >
              <span className="text-slate-600 font-bold">
                {translateMaritimeDetailKey(k, language as 'pt' | 'en' | 'fr')}
              </span>
              <span className="font-extrabold text-right max-w-[60%] text-[#0A1F44]">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── Province Detail Panel ─────────────────────────────────── */

const ProvincePanel: React.FC<{
  province: { id: string; name: string; geoName: string };
  stats: { total: number; ports: number; blocks: number; refineries: number; terminals: number } | undefined;
  activities: MaritimeActivity[];
  language: string;
  t: (key: string) => string;
  onSelectActivity: (a: MaritimeActivity) => void;
}> = ({ province, stats, activities, language, t, onSelectActivity }) => {
  return (
    <div className="space-y-4 text-left">
      <div>
        <div className="flex items-center gap-1.5 text-xs font-mono font-extrabold uppercase tracking-widest mb-1 text-[#D4AF37]">
          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{t('maritimeProvince') || 'PROVÍNCIA COSTEIRA'}</span>
        </div>
        <h3 className="text-2xl font-extrabold text-[#0A1F44]">{province.name}</h3>
        <p className="text-xs font-mono font-bold mt-0.5 text-slate-600">
          {stats?.total || 0} {t('maritimeActivities') || 'infraestruturas e ativos marítimos'}
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-2 gap-2 border-y border-slate-200 py-3">
          <div className="p-3 border rounded bg-[#F8FAFC] border-slate-200">
            <div className="text-[10px] uppercase font-mono font-bold text-slate-600">
              {t('maritimeStatPorts') || 'Portos'}
            </div>
            <div className="text-xl font-extrabold font-mono text-[#D97706] mt-0.5">{stats.ports}</div>
          </div>
          <div className="p-3 border rounded bg-[#F8FAFC] border-slate-200">
            <div className="text-[10px] uppercase font-mono font-bold text-slate-600">
              {t('maritimeStatBlocks') || 'Blocos'}
            </div>
            <div className="text-xl font-extrabold font-mono text-[#0284C7] mt-0.5">{stats.blocks}</div>
          </div>
          <div className="p-3 border rounded bg-[#F8FAFC] border-slate-200">
            <div className="text-[10px] uppercase font-mono font-bold text-slate-600">
              {t('maritimeStatRefineries') || 'Refinarias'}
            </div>
            <div className="text-xl font-extrabold font-mono text-[#E11D48] mt-0.5">{stats.refineries}</div>
          </div>
          <div className="p-3 border rounded bg-[#F8FAFC] border-slate-200">
            <div className="text-[10px] uppercase font-mono font-bold text-slate-600">
              {t('maritimePortTypeTerminal') || 'Terminais'}
            </div>
            <div className="text-xl font-extrabold font-mono text-[#7C3AED] mt-0.5">{stats.terminals}</div>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <span className="text-xs font-mono font-extrabold uppercase tracking-widest block text-slate-700">
          {t('maritimeFeaturedActivities') || 'ATIVIDADES NESTA REGIÃO'}
        </span>
        <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
          {activities.map((a) => {
            const clr =
              a.type === 'oil_block'
                ? BLOCK_STATUS_CONFIG[a.status as BlockStatus]?.color || '#059669'
                : a.type === 'refinery'
                ? '#E11D48'
                : a.type === 'terminal'
                ? '#7C3AED'
                : '#D97706';
            return (
              <button
                key={a.id}
                onClick={() => onSelectActivity(a)}
                className="w-full text-left p-2.5 border rounded transition-all flex items-center justify-between group cursor-pointer bg-[#F8FAFC] hover:bg-slate-100 border-slate-200"
              >
                <div>
                  <div className="text-xs font-extrabold transition-colors text-[#0A1F44] group-hover:text-[#1E5EFF]">
                    {a.name}
                  </div>
                  <div className="text-[10px] font-mono font-semibold truncate max-w-[200px] text-slate-600">
                    {a.description}
                  </div>
                </div>
                <span
                  className="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded"
                  style={{ color: clr, background: `${clr}20` }}
                >
                  {a.type === 'oil_block'
                    ? 'BLOCO'
                    : a.type === 'refinery'
                    ? 'REFINARIA'
                    : a.type === 'terminal'
                    ? 'TERMINAL'
                    : 'PORTO'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AngolaCoastMap;
