import React, { useState } from 'react';
import { ArrowRight, Ship, Truck, Boxes, Weight, Warehouse, Zap, Check, X } from 'lucide-react';
import { ServiceItem, PageId } from '../types';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

interface ServicesSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: (serviceId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { language, servicesData } = useLanguage();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Ship':
        return <Ship className="w-5 h-5" />;
      case 'Truck':
        return <Truck className="w-5 h-5" />;
      case 'Boxes':
        return <Boxes className="w-5 h-5" />;
      case 'Weight':
        return <Weight className="w-5 h-5" />;
      case 'Warehouse':
        return <Warehouse className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <Ship className="w-5 h-5" />;
    }
  };

  const labelsMap = {
    pt: {
      eyebrow: "NOSSOS SERVIÇOS",
      title: "Soluções integradas de frete e transporte para o setor energético.",
      accentWord: "integradas",
      desc: "Cada operação é planeada com precisão de engenharia, garantindo a conformidade total com normas de segurança offshore e prazos críticos.",
      btnSpecs: "Especificações Técnicas",
      btnQuote: "Cotação Rápida",
      bannerTitle: "Necessita de uma operação combinada com múltiplos modais?",
      bannerDesc: "A nossa equipa desenvolve planos de transporte sob medida para cargas de projeto e mobilizações completas.",
      bannerBtn: "Ver Catálogo Completo de Serviços",
      modalService: "SERVIÇO",
      modalDescTitle: "Descrição Técnica",
      modalCapsTitle: "Capacidades Operacionais Chave",
      modalStandardsTitle: "Normas e Conformidades",
      modalEquipTitle: "Equipamentos & Frota",
      modalBtnClose: "Fechar",
      modalBtnQuote: "Solicitar Cotação Deste Serviço"
    },
    en: {
      eyebrow: "OUR SERVICES",
      title: "Integrated freight and transport solutions for the energy sector.",
      accentWord: "integrated",
      desc: "Each operation is planned with engineering precision, ensuring full compliance with offshore safety standards and critical deadlines.",
      btnSpecs: "Technical Specs",
      btnQuote: "Quick Quote",
      bannerTitle: "Need a combined operation with multiple modes?",
      bannerDesc: "Our team develops custom transport plans for project cargo and complete mobilizations.",
      bannerBtn: "View Full Service Catalog",
      modalService: "SERVICE",
      modalDescTitle: "Technical Description",
      modalCapsTitle: "Key Operational Capabilities",
      modalStandardsTitle: "Standards and Compliances",
      modalEquipTitle: "Equipment & Fleet",
      modalBtnClose: "Close",
      modalBtnQuote: "Request Quote for this Service"
    },
    fr: {
      eyebrow: "NOS SERVICES",
      title: "Solutions intégrées de fret et de transport pour le secteur de l'énergie.",
      accentWord: "intégrées",
      desc: "Chaque opération est planifiée avec une précision d'ingénierie, garantissant la conformité totale avec les normes de sécurité offshore et les délais critiques.",
      btnSpecs: "Spécifications Techniques",
      btnQuote: "Devis Rapide",
      bannerTitle: "Besoin d'une opération combinée multi-modale?",
      bannerDesc: "Notre équipe développe des plans de transport sur mesure pour les cargaisons de projet et les mobilisations complètes.",
      bannerBtn: "Voir le catalogue complet de services",
      modalService: "SERVICE",
      modalDescTitle: "Description Technique",
      modalCapsTitle: "Capacités Opérationnelles Clés",
      modalStandardsTitle: "Normes et Conformités",
      modalEquipTitle: "Équipements & Flotte",
      modalBtnClose: "Fermer",
      modalBtnQuote: "Demander un Devis pour ce Service"
    }
  };
  const labels = labelsMap[language] ?? labelsMap['pt'];

  return (
    <section id="servicos-section" className="py-20 lg:py-28 bg-[#F8FAFC] text-[#0A1F44] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-3">
            {labels.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44] leading-tight mb-4">
            Soluções <em className="accent-word">{labels.accentWord}</em> de frete e transporte para o setor energético.
          </h2>
          <p className="text-base text-slate-600 font-normal leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* 3-Column Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, idx) => (
            <Reveal
              as="div"
              delay={(idx % 3) * 80}
              key={service.id}
              className="bg-white overflow-hidden hairline hover:border-[#1E5EFF]/50 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Card Image with subtle zoom */}
              <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/60 via-transparent to-transparent" />
                
                {/* Number Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-md text-xs font-mono font-bold text-[#0A1F44] shadow-sm">
                  {service.number}
                </div>

                {/* Icon Badge */}
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-[#1E5EFF] text-white flex items-center justify-center shadow-md">
                  {getServiceIcon(service.iconName)}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Card Action Links */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5EFF] hover:text-[#0B3FD1] transition-colors group-hover:translate-x-0.5 cursor-pointer"
                  >
                    <span>{labels.btnSpecs}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onOpenQuote(service.id)}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0A1F44] transition-colors cursor-pointer"
                  >
                    {labels.btnQuote}
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Banner to Full Catalog */}
        <div className="mt-14 p-6 sm:p-8 bg-[#0A1F44] text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <h4 className="text-lg font-bold text-white mb-1">
              {labels.bannerTitle}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300">
              {labels.bannerDesc}
            </p>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="shrink-0 px-6 py-3 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <span>{labels.bannerBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1F44]/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="relative h-48 bg-[#0A1F44]">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#38B6FF]">
                  {labels.modalService} {selectedService.number}
                </span>
                <h3 className="text-2xl font-bold text-white">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-[#0A1F44]">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {labels.modalDescTitle}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedService.fullDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  {labels.modalCapsTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.capabilities.map((cap, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <Check className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E5EFF] block mb-1">
                    {labels.modalStandardsTitle}
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedService.standards.map((std, idx) => (
                      <span key={idx} className="px-2 py-1 bg-white rounded text-[11px] font-semibold text-slate-700 border border-blue-200">
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                    {labels.modalEquipTitle}
                  </span>
                  <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside mt-2">
                    {selectedService.equipmentTypes.map((eq, idx) => (
                      <li key={idx}>{eq}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {labels.modalBtnClose}
                </button>
                <button
                  onClick={() => {
                    const srvId = selectedService.id;
                    setSelectedService(null);
                    onOpenQuote(srvId);
                  }}
                  className="px-6 py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>{labels.modalBtnQuote}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
