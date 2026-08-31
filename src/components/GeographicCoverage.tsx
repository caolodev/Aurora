import React from 'react';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { ABSSvgWorldMap } from './ui/maps/ABSSvgWorldMap';

export const GeographicCoverage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="cobertura-geografica-section"
      className="bg-[#F8FAFC] text-[#0A1F44] relative overflow-hidden"
    >
      {/* Header - alinhado esquerda, estilo flat easy */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 pb-8 relative z-10 text-left">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF]">
              {t('vesselFlowEyebrow')}
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A1F44] leading-tight mb-4"
            dangerouslySetInnerHTML={{
              __html: t('vesselFlowSectionTitle')
                .replace('comunicação', '<em class="accent-word">comunicação</em>')
                .replace('communication', '<em class="accent-word">communication</em>')
                .replace('communication', '<em class="accent-word">communication</em>'),
            }}
          />
          <p className="text-sm sm:text-base text-slate-500 font-normal leading-relaxed">
            {t('vesselFlowSectionDesc')}
          </p>
        </Reveal>
      </div>

      {/* Mapa - sai da borda, ocupa 100% do pai, flat */}
      <div className="w-full relative z-10">
        <ABSSvgWorldMap />
      </div>
    </section>
  );
};
