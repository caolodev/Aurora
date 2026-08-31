import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Anchor, Ship, Fuel, Waves, MapPin, ChevronRight,
  Radio, Globe2, ArrowLeft, CheckCircle2, BarChart3,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../../components/ui/Badge';
import { AnimatedCounter } from '../../components/ui/animated-counter';
import { assets } from '../../assets';
import { AngolaCoastMap } from '../../components/ui/maps/AngolaCoastMap';
import {
  MARITIME_PORTS, OIL_BLOCKS, REFINERIES,
  MARITIME_STATS, BASIN_COLORS,
  BlockStatus, OilBlock, MaritimePort,
} from '../../data/geography/maritimeCoast';
import { getLocalizedMaritimeStatus, translateMaritimeDetailKey } from '../../data/translations';
import { routes } from '../../lib/routes';

const statusFilters: { key: BlockStatus | 'all'; labelKey: string }[] = [
  { key: 'all', labelKey: 'maritimeAllBlocks' },
  { key: 'producao', labelKey: 'maritimeStatusProd' },
  { key: 'desenvolvimento', labelKey: 'maritimeStatusDev' },
  { key: 'exploracao', labelKey: 'maritimeStatusExpl' },
  { key: 'negociacao', labelKey: 'maritimeStatusNeg' },
];

export const MaritimeCoastPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedBlock, setSelectedBlock] = useState<OilBlock | null>(OIL_BLOCKS[0]);
  const [selectedPort, setSelectedPort] = useState<MaritimePort | null>(MARITIME_PORTS[0]);
  const [statusFilter, setStatusFilter] = useState<BlockStatus | 'all'>('all');

  const BLOCK_STATUS_I18N = getLocalizedMaritimeStatus(language as any);

  const filteredBlocks = statusFilter === 'all'
    ? OIL_BLOCKS
    : OIL_BLOCKS.filter((b) => b.status === statusFilter);

  const stats = MARITIME_STATS;

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Hero - base no padrão AboutPage/HsePage */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.about.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t('maritimeEyebrow')}</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('maritimeTitle')}
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            {t('maritimeDesc')}
          </p>
          <Link to={routes.home} className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-[#38B6FF] transition-colors pt-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('maritimeBackHome')}
          </Link>
        </div>
      </div>

      {/* Stats Strip - flat sem rounded, bordas mínimas */}
      <section className="py-10 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 divide-x divide-slate-200">
            {[
              { value: stats.totalPorts, label: t('maritimeStatPorts'), icon: <Anchor className="w-4 h-4" /> },
              { value: stats.totalBlocks, label: t('maritimeStatBlocks'), icon: <Waves className="w-4 h-4" /> },
              { value: stats.totalRefineries, label: t('maritimeStatRefineries'), icon: <Fuel className="w-4 h-4" /> },
              { value: stats.blocksInProduction, label: t('maritimeStatProd'), icon: <Radio className="w-3.5 h-3.5" /> },
              { value: stats.coastlineKm, label: t('maritimeStatCoastline'), icon: <MapPin className="w-4 h-4" /> },
              { value: stats.productionBPD, label: t('maritimeStatBPD'), icon: <BarChart3 className="w-4 h-4" />, suffix: 'M' },
            ].map((s, i) => (
              <div key={i} className="px-4 py-6 text-center bg-slate-200 mx-px">
                <div className="flex justify-center text-[#1E5EFF] mb-2">{s.icon}</div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#1E5EFF]">
                  <AnimatedCounter value={s.value} suffix={s.suffix} className="text-[#1E5EFF]" />
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1E5EFF] mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mapa Angola real - ocupa pai, flat como no mundo */}
      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6 text-left">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block">
              {t('maritimeMapEyebrow')}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#0A1F44] leading-tight">
              {t('maritimeMapTitle')}
            </h2>
          </div>
        </div>
        <AngolaCoastMap
          selectedPort={selectedPort}
          selectedBlock={selectedBlock}
          onSelectPort={setSelectedPort}
          onSelectBlock={setSelectedBlock}
          statusFilter={statusFilter}
          onStatusFilter={setStatusFilter}
        />
      </section>

      {/* Port Detail + Block Distribution - flat */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <div className="bg-[#F8FAFC] border-t border-slate-200 p-6">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block mb-3">
                  {t('maritimePortDetail')}
                </span>
                <h3 className="text-xl font-bold text-[#0A1F44] mb-1">{selectedPort?.name}</h3>
                <p className="text-xs text-slate-400 font-mono mb-4">
                  {selectedPort?.province} · {selectedPort?.coords}
                </p>
                <div className="space-y-2">
                  {selectedPort && Object.entries(selectedPort.details).map(([k, v]) => (
                    <div key={k} className="flex justify-between text-xs font-mono border-t border-slate-200 pt-2">
                      <span className="text-slate-400">{translateMaritimeDetailKey(k, language as any)}</span>
                      <span className="text-[#0A1F44] font-semibold text-right max-w-[60%]">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {MARITIME_PORTS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPort(p)}
                      className={`px-2.5 py-1 text-[10px] font-mono font-bold transition-colors ${selectedPort?.id === p.id ? 'bg-[#0A1F44] text-white' : 'bg-white text-slate-500 hover:text-[#0A1F44] border-t border-slate-200'}`}
                    >
                      {p.name.split(' ').slice(-1)[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F8FAFC] border-t border-slate-200 p-6">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block mb-3">
                  {t('maritimeBlockDist')}
                </span>
                <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                  {filteredBlocks.map((block) => {
                    const cfg = BLOCK_STATUS_I18N[block.status];
                    const isActive = selectedBlock?.id === block.id;
                    return (
                      <div
                        key={block.id}
                        onClick={() => setSelectedBlock(block)}
                        className={`p-3 border-t transition-colors cursor-pointer ${isActive ? 'bg-white border-slate-300' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 inline-block" style={{ background: cfg.color }} />
                            <span className="text-sm font-bold text-[#0A1F44]">{block.name}</span>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5" style={{ background: cfg.color + '18', color: cfg.color }}>
                            {cfg.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
                          <span>{block.operator}</span>
                          <span>·</span>
                          <span>{block.basin}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Refineries - flat */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block mb-2">
            {t('maritimeRefineriesEyebrow')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] mb-8">{t('maritimeRefineriesTitle')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-slate-200">
            {REFINERIES.map((ref) => (
              <div key={ref.id} className="p-5 bg-white border-r border-slate-200 last:border-r-0 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Fuel className="w-4 h-4 text-[#D0607F]" />
                  <span className="text-xs font-mono text-slate-400">{ref.province}</span>
                </div>
                <h4 className="text-sm font-bold text-[#0A1F44] mb-3">{ref.name}</h4>
                <div className="space-y-1">
                  {Object.entries(ref.details).map(([k, v]) => (
                    <div key={k} className="flex justify-between text-[10px] font-mono border-t border-slate-100 pt-1.5">
                      <span className="text-slate-400">{translateMaritimeDetailKey(k, language as any)}</span>
                      <span className="text-[#0A1F44] font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Basin Chart - flat */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block mb-2">
            {t('maritimeBasinChartEyebrow')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] mb-8">{t('maritimeBasinChartTitle')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-slate-200">
            {Object.entries(BASIN_COLORS).map(([basin, color]) => {
              const count = OIL_BLOCKS.filter((b) => b.basin === basin).length;
              const pct = Math.round((count / OIL_BLOCKS.length) * 100);
              return (
                <div key={basin} className="p-5 bg-[#F8FAFC] border-r border-slate-200 last:border-r-0 even:bg-white">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-mono text-slate-600">{basin}</span>
                    <span className="text-sm font-bold font-mono" style={{ color }}>{count} {t('maritimeBlocos')}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 overflow-hidden">
                    <motion.div
                      className="h-full"
                      style={{ background: color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                  <div className="text-right text-[10px] font-mono text-slate-400 mt-1">{pct}%</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Block Detail - flat */}
      {selectedBlock && (
        <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border-t border-slate-200 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block mb-1">
                    {t('maritimeBlockDetail')}
                  </span>
                  <h3 className="text-2xl font-bold text-[#0A1F44]">{selectedBlock.name}</h3>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold"
                  style={{
                    background: BLOCK_STATUS_I18N[selectedBlock.status].color + '18',
                    color: BLOCK_STATUS_I18N[selectedBlock.status].color,
                  }}
                >
                  <Radio className="w-3.5 h-3.5" />
                  {BLOCK_STATUS_I18N[selectedBlock.status].label}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 border-t border-slate-200 mb-6">
                <div className="p-4 bg-[#F8FAFC] border-r border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">{t('maritimeOperador')}</div>
                  <div className="text-sm font-bold text-[#0A1F44]">{selectedBlock.operator}</div>
                </div>
                <div className="p-4 bg-white border-r border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">{t('maritimeBacia')}</div>
                  <div className="text-sm font-bold text-[#0A1F44]">{selectedBlock.basin}</div>
                </div>
                {Object.entries(selectedBlock.details).slice(0, 2).map(([k, v], idx) => (
                  <div key={k} className={`p-4 ${idx % 2 === 0 ? 'bg-[#F8FAFC]' : 'bg-white'} border-r border-slate-200 last:border-r-0`}>
                    <div className="text-[10px] text-slate-400 uppercase font-mono">{translateMaritimeDetailKey(k, language as any)}</div>
                    <div className="text-sm font-bold text-[#0A1F44]">{v}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-slate-200">
                {Object.entries(selectedBlock.details).slice(2).map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs font-mono border-b border-slate-200 py-3 px-4 bg-white">
                    <span className="text-slate-400">{translateMaritimeDetailKey(k, language as any)}</span>
                    <span className="text-[#0A1F44] font-semibold text-right max-w-[65%]">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
