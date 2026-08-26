import React, { useState } from 'react';
import { Anchor, Globe2, Radio, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { OPERATIONAL_HUBS } from '../data/mockData';
import { OperationalHub } from '../types';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { WorldMap } from './map/WorldMap';
import { MAP_LOCATIONS } from '../data/geography/locations';
import { MapLocation } from '../types/geography';

const angolaHubs = OPERATIONAL_HUBS.filter((h) => h.country === 'Angola');

export const GeographicCoverage: React.FC = () => {
  const { language } = useLanguage();
  const [selectedHub, setSelectedHub] = useState<OperationalHub>(angolaHubs[0]);

  const labelsMap = {
    pt: {
      eyebrow: 'PRESENÇA GLOBAL & BASES ESTRATÉGICAS',
      title: 'Cobertura integrada nos principais portos e bacias offshore de Angola e rotas globais.',
      accentWord: 'integrada',
      desc: 'Rede de bases marítimas e pátios alfandegados interligados aos grandes corredores de abastecimento internacional (Houston, Europa e Médio Oriente).',
      angolaTitle: 'Bases Nacionais em Angola',
      facilities: 'Instalações & Recursos da Base:',
    },
    en: {
      eyebrow: 'GLOBAL PRESENCE & STRATEGIC BASES',
      title: 'Integrated coverage across major ports, Angola offshore basins, and global routes.',
      accentWord: 'integrated',
      desc: 'Network of maritime bases and bonded yards connected to major international supply corridors (Houston, Europe, and Middle East).',
      angolaTitle: 'National Bases in Angola',
      facilities: 'Base Facilities & Resources:',
    },
    fr: {
      eyebrow: 'PRÉSENCE MONDIALE & BASES STRATÉGIQUES',
      title: 'Couverture intégrée dans les principaux ports, bassins offshore d’Angola et routes mondiales.',
      accentWord: 'intégrée',
      desc: 'Réseau de bases maritimes et entrepôts sous douane reliés aux grands corridors internationaux (Houston, Europe et Moyen-Orient).',
      angolaTitle: 'Bases Nationales en Angola',
      facilities: 'Installations & Ressources de la Base :',
    },
  };

  const labels = labelsMap[language] || labelsMap.pt;

  // Handle Location selection from map
  const handleMapLocationSelect = (location: MapLocation | null) => {
    if (!location) return;
    const matchingHub = angolaHubs.find(
      (h) => h.id.toLowerCase().includes(location.id.replace('port-', '')) || h.name.toLowerCase().includes(location.name.toLowerCase().split(' ')[0])
    );
    if (matchingHub) {
      setSelectedHub(matchingHub);
    }
  };

  return (
    <section id="cobertura-geografica-section" className="py-20 lg:py-28 bg-[#050B18] text-white relative overflow-hidden">
      {/* Background blueprint grid & radial ambience */}
      <div className="pointer-events-none absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="pointer-events-none absolute top-1/3 -left-20 w-[600px] h-[600px] bg-[#1E5EFF]/10 blur-[120px] rounded-full" />

      {/* Floating decorative logistics marks */}
      <div className="pointer-events-none absolute top-12 right-12 text-[10px] font-mono text-slate-500 tracking-widest hidden lg:block">
        LOGISTICS GRID // 08°50′S · 13°17′E [PORT NETWORK]
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-12">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#38B6FF] animate-ping" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#38B6FF]">
              {labels.eyebrow}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
            Presença global e cobertura <em className="accent-word accent-word--white">{labels.accentWord}</em> em Angola.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* 1. Global Interactive World Map (MapLibre GL JS) */}
        <div className="mb-16">
          <WorldMap onLocationSelect={handleMapLocationSelect} />
        </div>

        {/* 2. Domestic Bases & Detailed Infrastructure Inspection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Angola Hub Selectors */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#38B6FF] block mb-2">
              {labels.angolaTitle}
            </span>

            {angolaHubs.map((hub) => {
              const isSelected = selectedHub.id === hub.id;
              return (
                <div
                  key={hub.id}
                  onClick={() => setSelectedHub(hub)}
                  className={`p-4 sm:p-5 rounded-sm border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0A1F44] border-[#38B6FF] shadow-lg ring-1 ring-[#38B6FF]/30'
                      : 'bg-white/5 hover:bg-white/10 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-sm flex items-center justify-center font-mono ${
                          isSelected ? 'bg-[#1E5EFF] text-white' : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        <Anchor className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-white">
                          {hub.name}
                        </h4>
                        <span className="text-xs text-slate-400 font-mono">
                          {hub.region}
                        </span>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs">
                      <span className="text-emerald-400 font-bold">{hub.activeOperations} Ops</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Selected Hub Facilities & Live Operational Details */}
          <div className="lg:col-span-7">
            <div className="bg-[#0A1F44]/95 backdrop-blur-md p-6 sm:p-8 rounded-sm border border-blue-900/50 shadow-2xl hairline-light corner-ticks space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#38B6FF] block mb-1">
                    BASE SELECIONADA · {selectedHub.type.toUpperCase()}
                  </span>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {selectedHub.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/30">
                    <Radio className="w-3.5 h-3.5 animate-pulse" />
                    <span>{selectedHub.activeOperations} Movimentações Ativas</span>
                  </span>
                </div>
              </div>

              {/* Facilities Checklist */}
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 block">
                  {labels.facilities}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedHub.facilities.map((facility, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-start gap-2.5 text-xs text-slate-200 font-mono"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#38B6FF] shrink-0 mt-0.5" />
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hub Metrics & Standards Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 font-mono">
                <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                  <div className="text-[10px] text-slate-400 uppercase">Coordenação</div>
                  <div className="text-sm font-bold text-white">24/7/365</div>
                </div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                  <div className="text-[10px] text-slate-400 uppercase">Segurança</div>
                  <div className="text-sm font-bold text-emerald-400">Zero LTI</div>
                </div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-sm col-span-2 sm:col-span-1">
                  <div className="text-[10px] text-slate-400 uppercase">Desalfandegamento</div>
                  <div className="text-sm font-bold text-[#38B6FF]">Alfandegado</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
