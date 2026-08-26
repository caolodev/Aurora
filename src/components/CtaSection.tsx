import React from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { PageId } from '../types';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

interface CtaSectionProps {
  onOpenQuote: () => void;
  onNavigate: (page: PageId) => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  onOpenQuote,
  onNavigate,
}) => {
  const { language } = useLanguage();

  const labelsMap = {
    pt: {
      badge: "DISPONIBILIDADE IMEDIATA & HOT-SHOT 24/7",
      title: "Precisa de uma solução logística para a sua operação?",
      accentWord: "logística",
      desc: "Converse diretamente com os nossos engenheiros de logística e gestores de frota para planear mobilizações seguras e sem contratempos.",
      btnTeam: "Falar com a Nossa Equipa",
      btnBases: "Contactos das Bases"
    },
    en: {
      badge: "IMMEDIATE AVAILABILITY & 24/7 HOT-SHOT",
      title: "Need a logistics solution for your operation?",
      accentWord: "logistics",
      desc: "Speak directly with our logistics engineers and fleet managers to plan safe and seamless mobilizations.",
      btnTeam: "Speak with Our Team",
      btnBases: "Base Contacts"
    },
    fr: {
      badge: "DISPONIBILITÉ IMMÉDIATE & HOT-SHOT 24/7",
      title: "Besoin d'une solution logistique pour votre opération?",
      accentWord: "logistique",
      desc: "Parlez directement avec nos ingénieurs logistiques et gestionnaires de flotte pour planifier des mobilisations sûres et sans heurts.",
      btnTeam: "Parler avec notre équipe",
      btnBases: "Contacts des Bases"
    }
  };
  const labels = labelsMap[language] ?? labelsMap['pt'];

  return (
    <section id="cta-final-section" className="relative py-20 lg:py-28 bg-[#1E5EFF] text-white overflow-hidden">
      {/* Background Graphic Blueprint / Subtle Wave Accent */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:20px_20px]" />
      {/* Hairline corner frame instead of a soft glow orb */}
      <div className="hidden sm:block absolute top-8 left-8 w-16 h-16 border-t border-l border-white/25" />
      <div className="hidden sm:block absolute bottom-8 right-8 w-16 h-16 border-b border-r border-white/25" />

      <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-white mb-6 border border-white/20">
          {labels.badge}
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white mb-6 leading-tight">
          Precisa de uma solução <em className="accent-word accent-word--white">{labels.accentWord}</em> para a sua operação?
        </h2>

        <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          {labels.desc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenQuote}
            className="w-full sm:w-auto px-9 py-4 bg-white text-[#0A1F44] hover:bg-slate-100 text-sm font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>{labels.btnTeam}</span>
            <ArrowRight className="w-4 h-4 text-[#1E5EFF] group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto px-8 py-4 bg-[#0A1F44] text-white hover:bg-[#071329] text-sm font-semibold tracking-wide rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-[#38B6FF]" />
            <span>{labels.btnBases}</span>
          </button>
        </div>
      </Reveal>
    </section>
  );
};
