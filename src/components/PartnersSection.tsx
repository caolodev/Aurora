import React from 'react';
import { PARTNER_LOGOS } from '../data/mockData';
import { Reveal } from './Reveal';

export const PartnersSection: React.FC = () => {
  return (
    <section id="parceiros-section" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            CONFIADO POR OPERADORAS & MULTINACIONAIS DE ENERGIA
          </span>
        </Reveal>

        {/* Minimalist grayscale grid — quiet, no cards, no shadows */}
        <Reveal delay={80} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center opacity-75 hover:opacity-100 transition-opacity">
          {PARTNER_LOGOS.map((partner, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-4 text-center group"
            >
              <span className="text-base sm:text-lg font-extrabold tracking-tighter text-slate-400 group-hover:text-[#0A1F44] transition-colors font-sans">
                {partner.name}
              </span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                {partner.category}
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};
