import React from "react";
import { useLanguage } from "../../context/LanguageContext";

export const PartnersMarqueeSection: React.FC = () => {
  const { t, partnerLogosData } = useLanguage();

  return (
    <section className="py-14 bg-white border-t border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
          {t("partnersEyebrow")}
        </span>
      </div>

      <div className="marquee-wrap overflow-hidden flex">
        <div className="marquee-track flex items-center gap-12 sm:gap-16">
          {[...partnerLogosData, ...partnerLogosData].map((p, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center shrink-0"
            >
              <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-400 hover:text-[#0A1F44] transition-colors font-sans">
                {p.name}
              </span>
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                {p.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};