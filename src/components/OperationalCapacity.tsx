import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Anchor, Truck, Building2, Compass, CheckCircle2, ShieldCheck, Gauge, Layers, Radio, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedCounter } from './ui/animated-counter';
import { OperationalAsset } from '../types/services';

interface AssetCardProps {
  asset: OperationalAsset;
  idx: number;
  isSelected: boolean;
  onVisible: (idx: number) => void;
  iconNode: React.ReactNode;
}

const AssetCard: React.FC<AssetCardProps> = ({ asset, idx, isSelected, onVisible, iconNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-35% 0px -35% 0px' });

  useEffect(() => {
    if (inView) {
      onVisible(idx);
    }
  }, [inView, idx, onVisible]);

  return (
    <div
      ref={ref}
      onClick={() => onVisible(idx)}
      className={`p-6 sm:p-7 rounded-sm border transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'bg-slate-50/90 border-[#1E5EFF] shadow-lg ring-1 ring-[#1E5EFF]/30 scale-[1.01]'
          : 'bg-white hover:bg-slate-50/50 border-slate-200 opacity-75 hover:opacity-100'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-sm shrink-0 flex items-center justify-center transition-colors ${
            isSelected
              ? 'bg-[#1E5EFF] text-white shadow-md'
              : 'bg-blue-50 text-[#1E5EFF]'
          }`}
        >
          {iconNode}
        </div>

        <div className="space-y-2 flex-1">
          <div className="flex items-center justify-between">
            <h3 className={`text-lg sm:text-xl font-bold ${isSelected ? 'text-[#0A1F44]' : 'text-slate-700'}`}>
              {asset.title}
            </h3>
            <span className="text-xs font-mono font-bold text-[#1E5EFF]">
              0{idx + 1}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            {asset.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            {asset.features.map((spec, sIdx) => (
              <span
                key={sIdx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-white border border-slate-200 text-xs font-mono text-slate-700 shadow-2xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>{spec}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const OperationalCapacity: React.FC = () => {
  const { language, operationalAssets } = useLanguage();
  const [selectedAssetIndex, setSelectedAssetIndex] = useState<number>(0);
  const selectedAsset = operationalAssets[selectedAssetIndex] || operationalAssets[0];

  const getAssetIcon = (icon: string) => {
    switch (icon) {
      case 'Anchor':
        return <Anchor className="w-5 h-5" />;
      case 'Truck':
        return <Truck className="w-5 h-5" />;
      case 'Building2':
        return <Building2 className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      default:
        return <Anchor className="w-5 h-5" />;
    }
  };

  const assetImages = [
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1541888946425-d0fbb186f5f8?auto=format&fit=crop&w=1200&q=80',
  ];

  const labelsMap = {
    pt: {
      eyebrow: 'CAPACIDADE OPERACIONAL',
      title: 'Infraestrutura própria e frota dimensionada para a indústria.',
      accentWord: 'dimensionada',
      desc: 'Investimento contínuo em tecnologia de movimentação pesada, bases de apoio portuárias e sistemas de gestão de ativos em tempo real com rastreabilidade 24/7.',
      telemetryConsole: 'TELEMETRIA DE ATIVOS & INFRAESTRUTURA',
    },
    en: {
      eyebrow: 'OPERATIONAL CAPACITY',
      title: 'Owned infrastructure and fleet sized for the industry.',
      accentWord: 'sized',
      desc: 'Continuous investment in heavy lifting technology, port support bases, and real-time asset management systems with 24/7 traceability.',
      telemetryConsole: 'ASSET TELEMETRY & INFRASTRUCTURE',
    },
    fr: {
      eyebrow: 'CAPACITÉ OPÉRATIONNELLE',
      title: 'Infrastructures propres et flotte dimensionnée pour l’industrie.',
      accentWord: 'dimensionnée',
      desc: 'Investissement continu dans la technologie de levage lourd, bases portuaires et systèmes de gestion en temps réel avec traçabilité 24/7.',
      telemetryConsole: 'TÉLÉMÉTRIE DES ACTIFS & INFRASTRUCTURE',
    },
  };

  const labels = labelsMap[language] || labelsMap.pt;

  return (
    <section id="capacidade-operacional-section" className="py-20 lg:py-28 bg-white text-[#0A1F44] border-t border-slate-200 relative overflow-clip">
      {/* Absolute decorative logistics marks */}
      <div className="pointer-events-none absolute top-12 right-12 text-[10px] font-mono text-slate-400 tracking-widest hidden lg:block">
        HEAVY LIFT SPEC // CRANE CAPACITY 600t
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-16">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#1E5EFF]" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF]">
              {labels.eyebrow}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A1F44] leading-tight mb-4">
            Infraestrutura própria e frota <em className="accent-word">{labels.accentWord}</em> para a indústria.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* 2-Column Sticky Storytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Scrollable Asset Cards with in-view triggers */}
          <div className="lg:col-span-6 space-y-6">
            {operationalAssets.map((asset, idx) => (
              <AssetCard
                key={idx}
                asset={asset}
                idx={idx}
                isSelected={selectedAssetIndex === idx}
                onVisible={setSelectedAssetIndex}
                iconNode={getAssetIcon(asset.icon)}
              />
            ))}
          </div>

          {/* Right Column: Sticky Asset Console with Telemetry and High-Impact Image */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="bg-[#050B18] text-white rounded-sm border border-blue-900/50 shadow-2xl overflow-hidden hairline-light corner-ticks">
              {/* Asset Photographic Monitor with Fade Transition */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-900">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedAssetIndex}
                    src={assetImages[selectedAssetIndex % assetImages.length]}
                    alt={selectedAsset.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent" />

                {/* Live Telemetry Tag */}
                <div className="absolute top-4 left-4 bg-[#0A1F44]/90 backdrop-blur-md px-3 py-1.5 rounded-sm border border-blue-900/50 flex items-center gap-2">
                  <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-200">
                    {labels.telemetryConsole}
                  </span>
                </div>
              </div>

              {/* Console Data Metrics */}
              <div className="p-6 sm:p-7 space-y-6">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#38B6FF] mb-1">
                    ATIVO SELECIONADO
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-tight">
                    {selectedAsset.title}
                  </h4>
                </div>

                {/* 3 High-Impact Capacity Gauges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-white/10 py-4 font-mono">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                    <div className="text-[10px] text-slate-400 uppercase">Içamento Max</div>
                    <div className="text-lg font-bold text-[#38B6FF]">
                      <AnimatedCounter value={600} suffix=" t" />
                    </div>
                  </div>

                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                    <div className="text-[10px] text-slate-400 uppercase">Pátio Alfandegado</div>
                    <div className="text-lg font-bold text-white">
                      <AnimatedCounter value={85000} suffix=" m²" />
                    </div>
                  </div>

                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                    <div className="text-[10px] text-slate-400 uppercase">Disponibilidade</div>
                    <div className="text-lg font-bold text-emerald-400">
                      <AnimatedCounter value={99.8} suffix="%" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <ShieldCheck className="w-4 h-4 text-[#38B6FF]" />
                    Padrão DNV GL & ISO 9001
                  </span>
                  <span className="text-emerald-400 font-bold">24/7 Standby</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
