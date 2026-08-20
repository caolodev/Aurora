import React, { useState } from 'react';
import { ChevronRight, CheckCircle2, Clock, FileText } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

export const TransportCycle: React.FC = () => {
  const { language, transportCycleSteps } = useLanguage();
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep = transportCycleSteps[activeStepIndex];

  const labels = {
    pt: {
      eyebrow: "COMO TRABALHAMOS",
      title: "Ciclo integrado de transporte offshore",
      accentWord: "integrado",
      desc: "Metodologia estruturada em 7 fases rigorosas que assegura previsibilidade, controlo e conformidade documental total.",
      phasePrefix: "Fase",
      phaseSuffix: "do Ciclo de Transporte",
      deliverablesTitle: "Entregáveis & Garantias Desta Etapa:",
      btnPrev: "← Etapa Anterior",
      btnNext: "Próxima Etapa",
      ofWord: "de",
      quoteText: "“Não transportamos apenas materiais — planeamos e controlamos todo o processo.”",
      quoteLabel: "COMPROMISSO OPERACIONAL ABS"
    },
    en: {
      eyebrow: "HOW WE WORK",
      title: "Integrated offshore transport cycle",
      accentWord: "integrated",
      desc: "Structured methodology in 7 rigorous phases ensuring predictability, control, and full documentary compliance.",
      phasePrefix: "Phase",
      phaseSuffix: "of the Transport Cycle",
      deliverablesTitle: "Deliverables & Guarantees of this Step:",
      btnPrev: "← Previous Step",
      btnNext: "Next Step",
      ofWord: "of",
      quoteText: "“We don't just transport materials — we plan and control the entire process.”",
      quoteLabel: "ABS OPERATIONAL COMMITMENT"
    },
    fr: {
      eyebrow: "COMMENT NOUS TRAVAILLONS",
      title: "Cycle de transport offshore intégré",
      accentWord: "intégré",
      desc: "Méthodologie structurée en 7 phases rigoureuses assurant prévisibilité, contrôle et conformité documentaire totale.",
      phasePrefix: "Phase",
      phaseSuffix: "du Cycle de Transport",
      deliverablesTitle: "Livrables & Garanties de cette étape :",
      btnPrev: "← Étape Précédente",
      btnNext: "Étape Suivante",
      ofWord: "sur",
      quoteText: "« Nous ne transportons pas seulement des matériaux — nous planifions et contrôlons tout le processus. »",
      quoteLabel: "ENGAGEMENT OPÉRATIONNEL ABS"
    }
  }[language] || labels['pt'];

  return (
    <section id="ciclo-transporte-section" className="py-20 lg:py-28 bg-[#F5F7FA] text-[#0A1F44]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-3">
            {labels.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44] leading-tight mb-4">
            Ciclo <em className="accent-word">{labels.accentWord}</em> de transporte offshore
          </h2>
          <p className="text-base text-slate-600 font-normal leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* 7-Step Navigation Strip (Horizontal on Desktop) */}
        <div className="relative mb-12">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-6 left-12 right-12 h-[2px] bg-slate-200 z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
            {transportCycleSteps.map((step, idx) => {
              const isSelected = activeStepIndex === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex flex-col items-center text-center p-3.5 rounded-xl transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white shadow-lg border border-[#1E5EFF]/30 ring-2 ring-[#1E5EFF]/20'
                      : 'bg-white/60 hover:bg-white border border-slate-200/80'
                  }`}
                >
                  {/* Number Circle in Royal Blue */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-mono font-bold text-sm mb-3 transition-all ${
                      isSelected
                        ? 'bg-[#1E5EFF] text-white shadow-md scale-110'
                        : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#1E5EFF]'
                    }`}
                  >
                    {step.step}
                  </div>
                  <div className={`text-xs font-bold ${isSelected ? 'text-[#1E5EFF]' : 'text-[#0A1F44]'} mb-1`}>
                    {step.title}
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-tight hidden sm:block">
                    {step.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Active Step Detail Card */}
        {activeStep && (
          <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm max-w-4xl mx-auto mb-16 transition-all duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#1E5EFF] text-white flex items-center justify-center font-mono font-extrabold text-xl shadow-md">
                  {activeStep.step}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E5EFF]">
                    {labels.phasePrefix} {activeStep.step} {labels.phaseSuffix}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0A1F44]">
                    {activeStep.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 px-3.5 py-1.5 rounded-lg border border-slate-200">
                <Clock className="w-4 h-4 text-[#1E5EFF]" />
                <span>{activeStep.timing}</span>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-base text-slate-700 leading-relaxed">
                {activeStep.detailedDesc}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1E5EFF]" /> {labels.deliverablesTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeStep.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-[#0A1F44] bg-slate-50 p-3 rounded-lg border border-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#1E5EFF] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stepper Footer Controls */}
            <div className="flex items-center justify-between pt-8 border-t border-slate-100 mt-8">
              <button
                onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeStepIndex === 0}
                className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#0A1F44] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                {labels.btnPrev}
              </button>
              <span className="text-xs font-mono text-slate-400">
                {activeStepIndex + 1} {labels.ofWord} {transportCycleSteps.length}
              </span>
              <button
                onClick={() => setActiveStepIndex((prev) => Math.min(transportCycleSteps.length - 1, prev + 1))}
                disabled={activeStepIndex === transportCycleSteps.length - 1}
                className="text-xs font-bold uppercase tracking-wider text-[#1E5EFF] hover:text-[#0B3FD1] disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>{labels.btnNext}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Centered Closing Statement */}
        <Reveal className="text-center max-w-2xl mx-auto pt-6">
          <blockquote className="text-xl sm:text-2xl font-bold tracking-tight text-[#0A1F44] italic leading-snug">
            {labels.quoteText}
          </blockquote>
          <div className="mt-3 text-xs font-bold uppercase tracking-widest text-[#1E5EFF]">
            {labels.quoteLabel}
          </div>
        </Reveal>

      </div>
    </section>
  );
};
