import React from 'react';
import { Anchor, Truck, Building2, Compass, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export const OperationalCapacity: React.FC = () => {
  const { language, operationalAssets } = useLanguage();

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

  const labels = {
    pt: {
      eyebrow: "CAPACIDADE OPERACIONAL",
      title: "Infraestrutura própria e ativos dimensionados para a indústria.",
      accentWord: "dimensionados",
      desc: "Investimento contínuo em tecnologia de movimentação pesada, bases de apoio estratégicas e sistemas de gestão de ativos em tempo real.",
      leftEyebrow: "Ativos de Alta Capacidade",
      leftText: "Pronto atendimento para mobilizações imediatas em portos e bases operacionais.",
      specLift: "Capacidade Máxima de Içamento",
      specLiftVal: "600 Toneladas",
      specStorage: "Área de Armazenagem",
      specStorageVal: "85.000 m²"
    },
    en: {
      eyebrow: "OPERATIONAL CAPACITY",
      title: "Owned infrastructure and assets sized for the industry.",
      accentWord: "sized",
      desc: "Continuous investment in heavy lifting technology, strategic support bases, and real-time asset management systems.",
      leftEyebrow: "High Capacity Assets",
      leftText: "Ready support for immediate mobilizations at ports and operational bases.",
      specLift: "Max Lifting Capacity",
      specLiftVal: "600 Tons",
      specStorage: "Storage Area",
      specStorageVal: "85,000 m²"
    },
    fr: {
      eyebrow: "CAPACITÉ OPÉRATIONNELLE",
      title: "Infrastructures propres et actifs dimensionnés pour l'industrie.",
      accentWord: "dimensionnés",
      desc: "Investissement continu dans la technologie de manutention lourde, bases de soutien stratégiques et systèmes de gestion en temps réel.",
      leftEyebrow: "Actifs de Haute Capacité",
      leftText: "Prise en charge immédiate pour les mobilisations dans les ports et bases opérationnelles.",
      specLift: "Capacité de levage maximale",
      specLiftVal: "600 Tonnes",
      specStorage: "Surface de Stockage",
      specStorageVal: "85 000 m²"
    }
  }[language] || labels['pt'];

  return (
    <section id="capacidade-operacional-section" className="py-20 lg:py-28 bg-white text-[#0A1F44]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-3">
            {labels.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44] leading-tight mb-4">
            Infraestrutura própria e ativos <em className="accent-word">{labels.accentWord}</em> para a indústria.
          </h2>
          <p className="text-base text-slate-600 font-normal leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* 2-Column Divided Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Industrial Asset Imagery */}
          <Reveal as="div" className="lg:col-span-5 space-y-4">
            <div className="relative overflow-hidden hairline group">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                alt="Equipamentos e Linhas Modulares SPMT ABS"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#38B6FF] block mb-1">
                  {labels.leftEyebrow}
                </span>
                <p className="text-sm font-semibold text-slate-200">
                  {labels.leftText}
                </p>
              </div>
            </div>

            {/* Quick Specs Highlight Box */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">{labels.specLift}</div>
                <div className="text-2xl font-black text-[#0A1F44] font-mono">{labels.specLiftVal}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold uppercase text-slate-500">{labels.specStorage}</div>
                <div className="text-2xl font-black text-[#1E5EFF] font-mono">{labels.specStorageVal}</div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Clean List with Line Icons */}
          <div className="lg:col-span-7 space-y-6">
            {operationalAssets.map((asset, idx) => (
              <Reveal
                as="div"
                delay={idx * 70}
                key={asset.id}
                className="p-5 sm:p-6 hairline bg-white hover:border-[#1E5EFF]/40 hover:bg-slate-50/50 transition-all duration-200 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E5EFF] flex items-center justify-center shrink-0 mt-0.5 border border-blue-100">
                    {getAssetIcon(asset.icon)}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                      <h3 className="text-lg font-bold text-[#0A1F44]">
                        {asset.title}
                      </h3>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1E5EFF] bg-blue-50 px-2.5 py-1 rounded-md w-fit">
                        {asset.capacity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                      {asset.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {asset.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
