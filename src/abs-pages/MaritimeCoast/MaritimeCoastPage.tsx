import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Anchor,
  Ship,
  Fuel,
  Waves,
  MapPin,
  ChevronRight,
  Radio,
  ArrowLeft,
  BarChart3,
  Activity,
  ArrowRight,
  Compass,
  Layers,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { AnimatedCounter } from '../../components/ui/animated-counter';
import { assets } from '../../assets';
import { AngolaCoastMap } from '../../components/ui/maps/AngolaCoastMap';
import {
  OIL_BLOCKS,
  REFINERIES,
  MARITIME_STATS,
  BASIN_COLORS,
  COASTAL_PROVINCES,
  MARITIME_ACTIVITIES,
  COAST_PROVINCES,
  BLOCK_STATUS_CONFIG,
  BlockStatus,
  MaritimeActivity,
} from '../../data/geography/maritimeCoast';
import { getLocalizedMaritimeStatus, translateMaritimeDetailKey } from '../../data/translations';
import { routes } from '../../lib/routes';

export const MaritimeCoastPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<BlockStatus | 'all'>('all');
  const [selectedProvinceId, setSelectedProvinceId] = useState<string | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<MaritimeActivity | null>(null);

  const BLOCK_STATUS_I18N = getLocalizedMaritimeStatus(language as 'pt' | 'en' | 'fr');

  const filteredActivities = useMemo(() => {
    if (statusFilter === 'all') return MARITIME_ACTIVITIES;
    return MARITIME_ACTIVITIES.filter(
      (a) => a.status === statusFilter || a.type === 'port' || a.type === 'refinery'
    );
  }, [statusFilter]);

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

  const filteredStats = useMemo(() => {
    const acts = statusFilter === 'all' ? MARITIME_ACTIVITIES : filteredActivities;
    const provinces = new Set(acts.map((a) => a.provinceId));
    return {
      total: acts.length,
      provinces: provinces.size,
      ports: acts.filter((a) => a.type === 'port').length,
      blocks: acts.filter((a) => a.type === 'oil_block').length,
      refineries: acts.filter((a) => a.type === 'refinery').length,
      terminals: acts.filter((a) => a.type === 'terminal').length,
    };
  }, [statusFilter, filteredActivities]);

  const selectedProvince = selectedProvinceId
    ? COAST_PROVINCES.find((p) => p.id === selectedProvinceId)
    : null;

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* ── Hero Header ─────────────────────────────────────────── */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.about.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/85 to-[#050B18]/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <div className="flex items-center gap-2.5">
            <Badge variant="blue">{t('maritimeEyebrow')}</Badge>
            <span className="text-[11px] font-mono text-[#38B6FF] font-bold border border-[#38B6FF]/30 px-2 py-0.5 rounded-xs bg-[#38B6FF]/10 hidden sm:inline">
              1.650 km · 4 Bacias · 10 Portos
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('maritimeTitle')}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            {t('maritimeDesc')}
          </p>

          <div className="pt-2 flex items-center gap-4 flex-wrap">
            <Link
              to={routes.home}
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-[#38B6FF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t('maritimeBackHome')}
            </Link>
          </div>
        </div>
      </div>

      {/* ── Key Insights & Metrics Section (Unified Design) ────── */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Eyebrow & Title */}
          <div className="max-w-3xl mb-10 text-left space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF] block">
              {t('maritimeActiveInsightsEyebrow') || 'PANORAMA COSTEIRO & ESTATÍSTICAS'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F44]">
              {t('maritimeActiveInsightsTitle') || 'Indicadores-Chave da Orla Marítima'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              {t('maritimeActiveInsightsSubtitle') ||
                'Consolidação de activos, infraestruturas portuárias e capacidade produtiva ao longo de 1.650 km de costa atlântica.'}
            </p>
          </div>

          {/* Unified 6-Card Insight Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                value: MARITIME_STATS.totalPorts,
                label: t('maritimeStatPorts'),
                subtext: 'Bases & Terminais',
                icon: <Anchor className="w-5 h-5 text-[#1E5EFF]" />,
                accentColor: '#1E5EFF',
                iconBg: 'bg-[#1E5EFF]/10 border-[#1E5EFF]/20',
              },
              {
                value: MARITIME_STATS.totalBlocks,
                label: t('maritimeStatBlocks'),
                subtext: 'Concessões Petrolíferas',
                icon: <Waves className="w-5 h-5 text-[#0284C7]" />,
                accentColor: '#0284C7',
                iconBg: 'bg-[#0284C7]/10 border-[#0284C7]/20',
              },
              {
                value: MARITIME_STATS.totalRefineries,
                label: t('maritimeStatRefineries'),
                subtext: 'Complexos Nacionais',
                icon: <Fuel className="w-5 h-5 text-[#E11D48]" />,
                accentColor: '#E11D48',
                iconBg: 'bg-[#E11D48]/10 border-[#E11D48]/20',
              },
              {
                value: MARITIME_STATS.blocksInProduction,
                label: t('maritimeStatProd'),
                subtext: 'Activos Operacionais',
                icon: <Radio className="w-5 h-5 text-[#059669]" />,
                accentColor: '#059669',
                iconBg: 'bg-[#059669]/10 border-[#059669]/20',
              },
              {
                value: MARITIME_STATS.coastlineKm,
                label: t('maritimeStatCoastline'),
                subtext: 'Costa Atlântica',
                icon: <MapPin className="w-5 h-5 text-[#D97706]" />,
                accentColor: '#D97706',
                iconBg: 'bg-[#D97706]/10 border-[#D97706]/20',
              },
              {
                value: MARITIME_STATS.productionBPD,
                suffix: 'M',
                label: t('maritimeStatBPD'),
                subtext: 'Extração Diária',
                icon: <BarChart3 className="w-5 h-5 text-[#7C3AED]" />,
                accentColor: '#7C3AED',
                iconBg: 'bg-[#7C3AED]/10 border-[#7C3AED]/20',
              },
            ].map((s, idx) => (
              <Card
                key={idx}
                variant="white"
                hasTicks
                isHoverable
                className="p-5 text-left flex flex-col justify-between space-y-3 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-9 h-9 rounded-sm border flex items-center justify-center ${s.iconBg}`}>
                    {s.icon}
                  </div>
                  <span className="text-[11px] font-mono text-slate-600 font-extrabold tracking-wider">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <div
                    className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight"
                    style={{ color: s.accentColor }}
                  >
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-xs font-extrabold text-[#0A1F44] uppercase tracking-wider mt-1.5">
                    {s.label}
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-slate-600 mt-0.5">
                    {s.subtext}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Map Section ─────────────────────── */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF] block">
                {t('maritimeMapEyebrow')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1F44] leading-tight">
                {t('maritimeMapTitle')}
              </h2>
              <p className="text-sm text-slate-500 font-normal leading-relaxed">
                Cartografia detalhada dos 1.650 km de orla marítima de Angola, bacias de exploração, principais portos comerciais e terminais petrolíferos.
              </p>
            </div>
          </div>
        </div>

        {/* The Interactive Map */}
        <div className="w-full">
          <AngolaCoastMap
            statusFilter={statusFilter}
            onStatusFilter={setStatusFilter}
            selectedProvinceId={selectedProvinceId}
            onSelectProvince={setSelectedProvinceId}
            selectedActivity={selectedActivity}
            onSelectActivity={setSelectedActivity}
          />
        </div>
      </section>

      {/* ── Dynamic Content Below Map (Province Details) ─── */}
      <AnimatePresence mode="wait">
        {selectedProvince && (
          <motion.section
            key={`province-${selectedProvinceId}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="py-16 bg-white border-t border-slate-200"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-sm bg-amber-50 border border-amber-200 flex items-center justify-center text-[#D4AF37]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-[#D4AF37] block">
                    {t('maritimeProvinceOverview') || 'VISÃO GERAL DA PROVÍNCIA'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1F44]">
                    {selectedProvince.name}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  {
                    value: provinceStats[selectedProvinceId!]?.total || 0,
                    label: t('maritimeActivities') || 'Actividades',
                    color: '#1E5EFF',
                  },
                  {
                    value: provinceStats[selectedProvinceId!]?.ports || 0,
                    label: t('maritimeStatPorts') || 'Portos',
                    color: '#E8873A',
                  },
                  {
                    value: provinceStats[selectedProvinceId!]?.blocks || 0,
                    label: t('maritimeStatBlocks') || 'Blocos',
                    color: '#0284C7',
                  },
                  {
                    value: provinceStats[selectedProvinceId!]?.refineries || 0,
                    label: t('maritimeStatRefineries') || 'Refinarias',
                    color: '#E11D48',
                  },
                ].map((s, i) => (
                  <Card key={i} variant="white" hasTicks className="p-5">
                    <div
                      className="text-3xl font-extrabold font-mono"
                      style={{ color: s.color }}
                    >
                      <AnimatedCounter value={s.value} />
                    </div>
                    <div className="text-xs font-mono font-extrabold uppercase tracking-wider text-slate-700 mt-1.5">
                      {s.label}
                    </div>
                  </Card>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-6">
                <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-slate-600 block mb-4">
                  {t('maritimeFeaturedActivities') || 'ACTIVIDADES EM DESTAQUE'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredActivities
                    .filter((a) => a.provinceId === selectedProvinceId)
                    .map((activity) => {
                      const color =
                        activity.type === 'oil_block'
                          ? BLOCK_STATUS_CONFIG[activity.status as BlockStatus]?.color || '#059669'
                          : activity.type === 'refinery'
                          ? '#E11D48'
                          : activity.type === 'terminal'
                          ? '#7C3AED'
                          : '#D97706';
                      return (
                        <Card
                          key={activity.id}
                          variant="white"
                          hasTicks
                          isHoverable
                          className="p-5 cursor-pointer border-l-4 transition-all"
                          style={{ borderLeftColor: color }}
                          onClick={() => setSelectedActivity(activity)}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-extrabold text-[#0A1F44]">
                              {activity.name}
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-500" />
                          </div>
                          <span
                            className="text-xs font-mono font-extrabold"
                            style={{ color }}
                          >
                            {activity.type === 'oil_block'
                              ? BLOCK_STATUS_CONFIG[activity.status as BlockStatus]?.label
                              : activity.type === 'refinery'
                              ? t('maritimePortTypeRefinaria')
                              : activity.type === 'terminal'
                              ? t('maritimePortTypeTerminal')
                              : t('maritimePortTypeComercial')}
                          </span>
                        </Card>
                      );
                    })}
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Coastal Province Overview ────────────────────── */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF] block">
              {t('maritimeCoastalProvinces') || 'PROVÍNCIAS COSTEIRAS'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44]">
              {t('maritimeCoastalProvincesTitle') || 'Presença ao Longo da Costa'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Cobertura operacional completa desde a província de Cabinda no norte até ao Namibe no
              extremo sul.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COASTAL_PROVINCES.map((prov) => {
              const stats = provinceStats[prov.id] || {
                total: 0,
                ports: 0,
                blocks: 0,
                refineries: 0,
                terminals: 0,
              };
              const isSelected = selectedProvinceId === prov.id;
              return (
                <Card
                  key={prov.id}
                  variant="white"
                  hasTicks
                  isHoverable
                  className={`p-6 cursor-pointer text-left transition-all ${
                    isSelected ? 'ring-2 ring-[#1E5EFF] shadow-md' : ''
                  }`}
                  onClick={() => {
                    setSelectedProvinceId(isSelected ? null : prov.id);
                    setSelectedActivity(null);
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-base font-extrabold text-[#0A1F44]">{prov.name}</h4>
                    <span className="text-xs font-mono font-extrabold text-[#1E5EFF]">
                      {stats.total} {stats.total === 1 ? 'ativo' : 'ativos'}
                    </span>
                  </div>

                  <div className="space-y-2 border-t border-slate-100 pt-3 text-xs font-mono text-slate-700">
                    <div className="flex items-center justify-between font-semibold">
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <Anchor className="w-3.5 h-3.5 text-[#D97706]" /> Portos & Terminais
                      </span>
                      <span className="font-extrabold text-[#0A1F44]">
                        {stats.ports + stats.terminals}
                      </span>
                    </div>
                    <div className="flex items-center justify-between font-semibold">
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <Waves className="w-3.5 h-3.5 text-[#0284C7]" /> Blocos Petrolíferos
                      </span>
                      <span className="font-extrabold text-[#0A1F44]">{stats.blocks}</span>
                    </div>
                    <div className="flex items-center justify-between font-semibold">
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <Fuel className="w-3.5 h-3.5 text-[#E11D48]" /> Refinarias
                      </span>
                      <span className="font-extrabold text-[#0A1F44]">{stats.refineries}</span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Refineries Section ───────────────────────────── */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#E11D48] block">
              {t('maritimeRefineriesEyebrow')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44]">
              {t('maritimeRefineriesTitle')}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Infraestrutura industrial de refinação e processamento para auto-suficiência e
              exportação.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REFINERIES.map((ref) => (
              <Card key={ref.id} variant="white" hasTicks isHoverable className="p-6 text-left space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-sm bg-rose-50 border border-rose-100 flex items-center justify-center text-[#E11D48]">
                    <Fuel className="w-5 h-5" />
                  </div>
                  <Badge variant={ref.details['Estado'] === 'Em operação' ? 'emerald' : 'blue'}>
                    {ref.details['Estado'] || 'Previsto'}
                  </Badge>
                </div>

                <div>
                  <h4 className="text-base font-extrabold text-[#0A1F44]">{ref.name}</h4>
                  <span className="text-xs font-mono font-bold text-slate-600">{ref.province}</span>
                </div>

                <div className="space-y-1.5 border-t border-slate-100 pt-3">
                  {Object.entries(ref.details).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between text-xs font-mono border-b border-slate-50 py-1.5"
                    >
                      <span className="text-slate-600 font-bold">
                        {translateMaritimeDetailKey(k, language as 'pt' | 'en' | 'fr')}
                      </span>
                      <span className="text-[#0A1F44] font-extrabold text-right max-w-[60%]">
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Basin Distribution ───────────────────────────── */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF] block">
              {t('maritimeBasinChartEyebrow')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44]">
              {t('maritimeBasinChartTitle')}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Distribuição geológica e concentração de blocos nas principais bacias sedimentares da
              margem continental.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Object.entries(BASIN_COLORS).map(([basin, color]) => {
              const count = OIL_BLOCKS.filter((b) => b.basin === basin).length;
              const pct = Math.round((count / OIL_BLOCKS.length) * 100);
              return (
                <Card key={basin} variant="white" hasTicks isHoverable className="p-6 text-left space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-extrabold text-[#0A1F44]">{basin}</span>
                    <span className="text-sm font-extrabold font-mono" style={{ color }}>
                      {count} {t('maritimeBlocos')}
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden border border-slate-300/60">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>

                  <div className="flex justify-between text-xs font-mono text-slate-700 font-semibold">
                    <span>Quota de Concessões</span>
                    <span className="font-extrabold" style={{ color }}>
                      {pct}%
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Final Industrial Call to Action Section ───────── */}
      <section className="py-20 bg-[#0A1F44] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#38BDF820_1px,transparent_1px),linear-gradient(to_bottom,#38BDF820_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <Badge variant="blue" className="mx-auto">
            {t('maritimeCtaBadge') || 'COBERTURA PORTUÁRIA INTEGRADA'}
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-2xl mx-auto">
            {t('maritimeCtaTitle') ||
              'Precisa de agenciamento marítimo ou apoio logístico na costa de Angola?'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            {t('maritimeCtaDesc') ||
              'A ABS assegura apoio completo em todos os portos estratégicos, bases petrolíferas e terminais offshore de Angola, com frota dedicada e conformidade internacional.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link to={routes.request}>
              <Button variant="primary" withArrow>
                {t('maritimeCtaBtnPrimary') || 'Solicitar Cotação / RFQ'}
              </Button>
            </Link>
            <Link to={routes.contact}>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                {t('maritimeCtaBtnSecondary') || 'Contactar Bases Portuárias'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MaritimeCoastPage;
