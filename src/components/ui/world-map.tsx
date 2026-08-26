import React, { useId, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DottedMap from 'dotted-map';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { Anchor, Globe2, Radio, Ship, ArrowRight } from 'lucide-react';

export interface WorldPoint {
  lat: number;
  lng: number;
  label?: string;
  sublabel?: string;
  type?: 'primary' | 'secondary' | 'international';
  activeOps?: number;
}

export interface WorldRoute {
  id: string;
  start: WorldPoint;
  end: WorldPoint;
  lineColor?: string;
  label?: string;
  cargoType?: string;
  frequency?: string;
}

export interface WorldMapProps {
  routes?: WorldRoute[];
  hubs?: WorldPoint[];
  activeRouteId?: string;
  onSelectRoute?: (routeId: string) => void;
  className?: string;
}

// Convert Lat/Lng to SVG coordinates (width 800, height 400)
export function projectCoordinates(lat: number, lng: number, width = 800, height = 400) {
  const x = ((lng + 180) * (width / 360));
  const latRad = (lat * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  // Scaled equirectangular adjusted projection
  const y = height / 2 - (mercN * (height / 2)) / Math.PI;
  // Clamp within bounds
  return {
    x: Math.max(10, Math.min(width - 10, x)),
    y: Math.max(10, Math.min(height - 10, y * 1.05 + 10)),
  };
}

export function createCurvedPath(
  start: { x: number; y: number },
  end: { x: number; y: number }
) {
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2 - Math.abs(end.x - start.x) * 0.18;
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export const DEFAULT_ABS_HUBS: WorldPoint[] = [
  { lat: -8.8399, lng: 13.2894, label: 'Luanda Base Central', sublabel: 'HQ Operacional · 40.000m²', type: 'primary', activeOps: 28 },
  { lat: -6.1349, lng: 12.3689, label: 'Kwanda Base (Soyo)', sublabel: 'Offshore Support Terminal', type: 'primary', activeOps: 19 },
  { lat: -5.5567, lng: 12.1974, label: 'Cabinda / Malongo', sublabel: 'Deepwater Quick Response', type: 'primary', activeOps: 14 },
  { lat: -12.3524, lng: 13.5456, label: 'Porto do Lobito', sublabel: 'Corredor Ferroviário & OCTG', type: 'primary', activeOps: 9 },
  { lat: 29.7604, lng: -95.3698, label: 'Houston Hub (EUA)', sublabel: 'Consolidação de Compras & MWS', type: 'international', activeOps: 35 },
  { lat: 38.7223, lng: -9.1393, label: 'Lisboa Coord. (Europa)', sublabel: 'Engenharia & Despacho Aduaneiro', type: 'international', activeOps: 22 },
  { lat: 1.3521, lng: 103.8198, label: 'Singapura (Ásia-Pacífico)', sublabel: 'Procurement Marítimo & Sobressalentes', type: 'international', activeOps: 16 },
  { lat: 51.9244, lng: 4.4777, label: 'Roterdão (Mar do Norte)', sublabel: 'Heavy Lift Consolidation', type: 'international', activeOps: 18 },
];

export const DEFAULT_ABS_ROUTES: WorldRoute[] = [
  {
    id: 'houston-luanda',
    start: { lat: 29.7604, lng: -95.3698, label: 'Houston' },
    end: { lat: -8.8399, lng: 13.2894, label: 'Luanda' },
    label: 'Corredor Transatlântico Golfo-África',
    cargoType: 'Equipamentos Subsea & Árvores de Natal Molhadas',
    frequency: 'Voos Cargueiros & Linhas Regulares Semanais',
    lineColor: '#D4AF37', // Gold for primary transatlantic
  },
  {
    id: 'lisbon-luanda',
    start: { lat: 38.7223, lng: -9.1393, label: 'Lisboa' },
    end: { lat: -8.8399, lng: 13.2894, label: 'Luanda' },
    label: 'Linha Europa-Atlântico Sul',
    cargoType: 'Sobressalentes Críticos, MWS & Despacho Expresso',
    frequency: 'Frequência Bissemanal',
    lineColor: '#38B6FF',
  },
  {
    id: 'rotterdam-soyo',
    start: { lat: 51.9244, lng: 4.4777, label: 'Roterdão' },
    end: { lat: -6.1349, lng: 12.3689, label: 'Soyo Kwanda' },
    label: 'Rota Heavy-Lift Mar do Norte',
    cargoType: 'Tubagem Pesada OCTG & Módulos Topside',
    frequency: 'Afretamentos Dedicados',
    lineColor: '#1E5EFF',
  },
  {
    id: 'singapore-luanda',
    start: { lat: 1.3521, lng: 103.8198, label: 'Singapura' },
    end: { lat: -8.8399, lng: 13.2894, label: 'Luanda' },
    label: 'Corredor Ásia-África Ocidental',
    cargoType: 'Válvulas de Alta Pressão & Amarras Marítimas',
    frequency: 'Transit Time Otimizado',
    lineColor: '#38B6FF',
  },
  {
    id: 'cabinda-luanda-coastal',
    start: { lat: -5.5567, lng: 12.1974, label: 'Cabinda' },
    end: { lat: -8.8399, lng: 13.2894, label: 'Luanda' },
    label: 'Linha Costeira Angola Offshore',
    cargoType: 'Cabotagem & Suporte Diário a Plataformas',
    frequency: '24/7 Supply Vessels (PSV)',
    lineColor: '#D4AF37',
  },
  {
    id: 'luanda-lobito-coastal',
    start: { lat: -8.8399, lng: 13.2894, label: 'Luanda' },
    end: { lat: -12.3524, lng: 13.5456, label: 'Lobito' },
    label: 'Conexão Corredor do Lobito',
    cargoType: 'Cargas de Projeto & Granéis Líquidos',
    frequency: 'Trânsito Ferroviário-Portuário Integrado',
    lineColor: '#38B6FF',
  },
];

export const WorldMap: React.FC<WorldMapProps> = ({
  routes = DEFAULT_ABS_ROUTES,
  hubs = DEFAULT_ABS_HUBS,
  activeRouteId: externalActiveRouteId,
  onSelectRoute,
  className = '',
}) => {
  const gradientId = useId();
  const prefersReduced = usePrefersReducedMotion();
  const [internalActiveRouteId, setInternalActiveRouteId] = useState<string>(routes[0]?.id || 'houston-luanda');
  const [hoveredHub, setHoveredHub] = useState<WorldPoint | null>(null);

  const activeRouteId = externalActiveRouteId ?? internalActiveRouteId;
  const activeRoute = routes.find((r) => r.id === activeRouteId) || routes[0];

  // Generate SVG Dotted Map Points once
  const dottedSvgString = useMemo(() => {
    try {
      const map = new DottedMap({ height: 55, grid: 'diagonal' });
      return map.getSVG({
        radius: 0.22,
        color: 'rgba(56, 182, 255, 0.22)',
        shape: 'circle',
        backgroundColor: 'transparent',
      });
    } catch {
      return '';
    }
  }, []);

  const handleRouteClick = (routeId: string) => {
    setInternalActiveRouteId(routeId);
    onSelectRoute?.(routeId);
  };

  return (
    <div className={`relative w-full rounded-sm overflow-hidden bg-[#050B18] text-white border border-blue-900/40 hairline-light shadow-2xl ${className}`}>
      {/* Background blueprint subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:32px_32px]" />

      {/* Radial soft lighting */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#1E5EFF]/10 blur-[100px] rounded-full" />

      {/* Header Bar: Telemetry & Corridor Selector */}
      <div className="relative z-20 border-b border-white/10 bg-[#0A1F44]/90 backdrop-blur-md px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-sm bg-[#1E5EFF]/20 border border-[#1E5EFF]/50 text-[#38B6FF] flex items-center justify-center">
            <Globe2 className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#38B6FF]">
                GLOBAL LOGISTICS TELEMETRY
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-xs text-[9px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                LIVE
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Rotas Internacionais & Bases Portuárias Estratégicas
            </h4>
          </div>
        </div>

        {/* Route Quick Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {routes.slice(0, 4).map((route) => {
            const isSelected = route.id === activeRouteId;
            return (
              <button
                key={route.id}
                onClick={() => handleRouteClick(route.id)}
                className={`px-3 py-1.5 rounded-sm text-xs font-mono font-medium transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#1E5EFF] text-white border-[#38B6FF] shadow-[0_0_12px_rgba(30,94,255,0.5)]'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {route.start.label} → {route.end.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map SVG Viewport */}
      <div className="relative w-full aspect-[2/1] min-h-[360px] sm:min-h-[460px] lg:min-h-[520px] flex items-center justify-center p-2 sm:p-6 overflow-hidden">
        {/* Dotted Map Base Layer */}
        {dottedSvgString ? (
          <div
            className="absolute inset-0 w-full h-full opacity-40 mix-blend-screen pointer-events-none flex items-center justify-center scale-105"
            dangerouslySetInnerHTML={{ __html: dottedSvgString }}
          />
        ) : null}

        {/* Dynamic Vector Overlay */}
        <svg
          viewBox="0 0 800 400"
          className="relative z-10 w-full h-full overflow-visible"
        >
          <defs>
            {/* Route Gradients */}
            <linearGradient id={`${gradientId}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#F5D77F" stopOpacity="1" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id={`${gradientId}-cyan`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E5EFF" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#38B6FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#7FC4FF" stopOpacity="0.4" />
            </linearGradient>

            {/* Glow Filter */}
            <filter id={`${gradientId}-glow`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Render All Secondary Routes */}
          {routes.map((route) => {
            const isSelected = route.id === activeRouteId;
            const startPt = projectCoordinates(route.start.lat, route.start.lng);
            const endPt = projectCoordinates(route.end.lat, route.end.lng);
            const pathD = createCurvedPath(startPt, endPt);
            const color = route.lineColor === '#D4AF37' ? `url(#${gradientId}-gold)` : `url(#${gradientId}-cyan)`;

            return (
              <g key={route.id} onClick={() => handleRouteClick(route.id)} className="cursor-pointer">
                {/* Background Shadow / Track Path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isSelected ? 'rgba(56, 182, 255, 0.25)' : 'rgba(255, 255, 255, 0.06)'}
                  strokeWidth={isSelected ? 3 : 1}
                  strokeDasharray={isSelected ? undefined : '4,4'}
                />

                {/* Animated Foreground Route */}
                {prefersReduced ? (
                  <path
                    d={pathD}
                    fill="none"
                    stroke={color}
                    strokeWidth={isSelected ? 2.5 : 1.2}
                    filter={isSelected ? `url(#${gradientId}-glow)` : undefined}
                    opacity={isSelected ? 1 : 0.4}
                  />
                ) : (
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke={color}
                    strokeWidth={isSelected ? 2.5 : 1.2}
                    filter={isSelected ? `url(#${gradientId}-glow)` : undefined}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: isSelected ? 1 : 0.85,
                      opacity: isSelected ? 1 : 0.4,
                    }}
                    transition={{
                      duration: isSelected ? 2.2 : 1.5,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Render All Hubs / Nodes */}
          {hubs.map((hub, idx) => {
            const pt = projectCoordinates(hub.lat, hub.lng);
            const isHovered = hoveredHub?.label === hub.label;
            const isPrimary = hub.type === 'primary';
            const isAngolaHub = hub.lng > 11 && hub.lng < 15 && hub.lat < -4 && hub.lat > -14;

            return (
              <g
                key={idx}
                transform={`translate(${pt.x}, ${pt.y})`}
                onMouseEnter={() => setHoveredHub(hub)}
                onMouseLeave={() => setHoveredHub(null)}
                className="cursor-pointer"
              >
                {/* Radar pulsing ring */}
                {!prefersReduced && (
                  <motion.circle
                    r={isAngolaHub ? 9 : 6}
                    fill="none"
                    stroke={isAngolaHub ? '#D4AF37' : '#38B6FF'}
                    strokeWidth={1}
                    initial={{ scale: 0.6, opacity: 0.9 }}
                    animate={{ scale: [1, 2.2, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{
                      duration: isAngolaHub ? 2 : 2.8,
                      repeat: Infinity,
                      delay: idx * 0.25,
                      ease: 'easeOut',
                    }}
                  />
                )}

                {/* Core Dot */}
                <circle
                  r={isAngolaHub ? 4.5 : 3.5}
                  fill={isAngolaHub ? '#D4AF37' : isPrimary ? '#1E5EFF' : '#38B6FF'}
                  stroke="#050B18"
                  strokeWidth={1.5}
                />

                {/* Small pin label for primary hubs */}
                <text
                  x={8}
                  y={4}
                  fill={isAngolaHub ? '#F5D77F' : '#E2E8F0'}
                  fontSize={isAngolaHub ? '10px' : '8.5px'}
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight={isAngolaHub ? '700' : '500'}
                  className="select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
                >
                  {hub.label?.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Hovered / Active Hub Floating Data HUD */}
        <AnimatePresence>
          {hoveredHub && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-4 left-4 sm:left-6 z-30 max-w-sm bg-[#0A1F44]/95 backdrop-blur-md p-4 rounded-sm border border-[#38B6FF]/40 shadow-2xl hairline corner-ticks"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300">
                  {hoveredHub.type === 'primary' ? 'Base Operacional Angola' : 'Hub Internacional'}
                </span>
              </div>
              <div className="text-sm font-bold text-white font-sans mb-1">
                {hoveredHub.label}
              </div>
              <div className="text-xs text-slate-300 leading-relaxed mb-2 font-mono">
                {hoveredHub.sublabel}
              </div>
              {hoveredHub.activeOps && (
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-[#1E5EFF]/30 text-[#7FC4FF] text-[10px] font-mono font-bold">
                  <span>{hoveredHub.activeOps} Movimentações em Curso</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Route Detail Telemetry Footer */}
      {activeRoute && (
        <div className="relative z-20 border-t border-white/10 bg-[#0A1F44]/95 backdrop-blur-md p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#38B6FF] block">
              CORREDOR EM DESTAQUE
            </span>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>{activeRoute.start.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{activeRoute.end.label}</span>
            </div>
            <p className="text-xs text-slate-300 font-mono">{activeRoute.label}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">
              ESPECIFICAÇÃO DE CARGA
            </span>
            <div className="text-xs font-semibold text-slate-200">
              {activeRoute.cargoType}
            </div>
          </div>

          <div className="space-y-1 sm:text-right">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">
              REGIME OPERACIONAL
            </span>
            <div className="text-xs font-mono font-bold text-emerald-400">
              {activeRoute.frequency}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
