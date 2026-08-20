import React from 'react';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export const Metrics: React.FC = () => {
  const { metricsData } = useLanguage();

  return (
    <section
      id="metrics-strip"
      className="bg-[#0A1F44] text-white border-y border-blue-900/40 relative z-20 py-12 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {metricsData.map((item, idx) => (
            <Reveal
              as="div"
              delay={idx * 60}
              key={idx}
              className={`flex flex-col ${idx !== 0 ? 'pt-6 md:pt-0 md:pl-6' : ''} ${
                idx === metricsData.length - 1 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-2 font-data">
                <span className="text-[#38B6FF]">{item.value.startsWith('+') ? '+' : ''}</span>
                <span>{item.value.replace('+', '')}</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-1">
                {item.label}
              </div>
              <div className="text-[11px] text-slate-400 font-normal leading-relaxed">
                {item.subtext}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
