import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { CheckCircle2, Clock, FileText, ShieldCheck, ArrowRight, Radio, Compass, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { Reveal } from './Reveal';
import { Badge } from './ui/Badge';
import { TransportStep } from '../types/services';

interface StepItemProps {
  step: TransportStep;
  idx: number;
  isActive: boolean;
  onVisible: (idx: number) => void;
  badgeStatus: string;
}

const StepItem: React.FC<StepItemProps> = ({ step, idx, isActive, onVisible, badgeStatus }) => {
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
      className={`p-6 sm:p-7 rounded-sm border transition-all duration-300 cursor-pointer text-left ${
        isActive
          ? 'bg-white border-[#1E5EFF] shadow-xl shadow-blue-900/5 ring-1 ring-[#1E5EFF]/40 scale-[1.01]'
          : 'bg-white/60 hover:bg-white border-slate-200/90 opacity-70 hover:opacity-100'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-sm shrink-0 flex items-center justify-center font-mono font-bold text-base transition-colors ${
            isActive
              ? 'bg-[#1E5EFF] text-white shadow-md'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {step.step}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#1E5EFF]">
              Fase 0{idx + 1} de 07
            </span>
            {isActive && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-xs border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                {badgeStatus}
              </span>
            )}
          </div>

          <h3 className={`text-lg sm:text-xl font-bold ${isActive ? 'text-[#0A1F44]' : 'text-slate-700'}`}>
            {step.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            {step.shortDesc}
          </p>
        </div>
      </div>
    </div>
  );
};

export const TransportCycle: React.FC = () => {
  const { language, transportCycleSteps } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep = transportCycleSteps[activeStepIndex] || transportCycleSteps[0];

  const labelsMap = {
    pt: {
      eyebrow: 'METODOLOGIA DE OPERAÇÕES',
      title: 'Ciclo integrado de transporte offshore em 7 fases.',
      accentWord: 'integrado',
      desc: 'Do planeamento de engenharia e MWS à entrega no cais ou plataforma marítima, cada etapa obedece a protocolos auditáveis de conformidade e segurança.',
      deliverablesTitle: 'Entregáveis & Garantias Desta Etapa:',
      badgeStatus: 'ETAPA ATIVA',
      quoteText: '“Não transportamos apenas materiais — planeamos e controlamos todo o processo.”',
      quoteLabel: 'COMPROMISSO OPERACIONAL ABS',
      telemetryTitle: 'CONSOLE DE MONITORIZAÇÃO OPERACIONAL',
    },
    en: {
      eyebrow: 'OPERATIONS METHODOLOGY',
      title: 'Integrated 7-phase offshore transport cycle.',
      accentWord: 'integrated',
      desc: 'From engineering planning and MWS to delivery at port or maritime rig, every step strictly follows auditable compliance and safety protocols.',
      deliverablesTitle: 'Deliverables & Guarantees of this Phase:',
      badgeStatus: 'ACTIVE PHASE',
      quoteText: "“We don't just transport materials — we plan and control the entire process.”",
      quoteLabel: 'ABS OPERATIONAL COMMITMENT',
      telemetryTitle: 'OPERATIONAL MONITORING CONSOLE',
    },
    fr: {
      eyebrow: 'MÉTHODOLOGIE OPÉRATIONNELLE',
      title: 'Cycle de transport offshore intégré en 7 phases.',
      accentWord: 'intégré',
      desc: "De l'ingénierie et MWS à la livraison au quai ou sur plateforme, chaque étape suit des protocoles auditables de conformité et de sécurité.",
      deliverablesTitle: 'Livrables & Garanties de cette étape :',
      badgeStatus: 'ÉTAPE ACTIVE',
      quoteText: '« Nous ne transportons pas seulement des matériaux — nous planifions et contrôlons tout le processus. »',
      quoteLabel: 'ENGAGEMENT OPÉRATIONNEL ABS',
      telemetryTitle: 'CONSOLE DE SUIVI OPÉRATIONNEL',
    },
  };

  const labels = labelsMap[language] || labelsMap.pt;

  return (
    <section id="ciclo-transporte-section" className="py-20 lg:py-28 bg-[#F9F8F6] text-[#0A1F44] border-t border-slate-200 relative overflow-clip">
      {/* Absolute decorative logistics marks */}
      <div className="pointer-events-none absolute top-12 left-10 text-[10px] font-mono text-slate-400 tracking-widest hidden lg:block">
        METHODOLOGY RIGOR // STAGE PROGRESSION 01→07
      </div>

      <div className="pointer-events-none absolute bottom-12 right-12 text-[10px] font-mono text-slate-400 tracking-widest hidden lg:block">
        MWS AUDIT // 100% TRACEABLE
      </div>

      {/* Subtle blueprint grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#0A1F44_1px,transparent_1px),linear-gradient(to_bottom,#0A1F44_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-16 text-left">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#1E5EFF]" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF]">
              {labels.eyebrow}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A1F44] leading-tight mb-4">
            Ciclo <em className="accent-word">{labels.accentWord}</em> de transporte offshore em 7 fases.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* 2-Column Layout – agora com sticky à esquerda */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
          {/* COLUNA DA ESQUERDA – Console (sticky enquanto a direita se move) */}
          <div className="lg:col-span-6 lg:order-1 lg:sticky lg:top-28">
            <div className="bg-[#050B18] text-white p-7 sm:p-8 rounded-sm border border-blue-900/50 shadow-2xl hairline-light corner-ticks space-y-6 text-left">
              {/* Header Telemetry bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#38B6FF]">
                    {labels.telemetryTitle}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400 font-bold">
                  FASE {activeStep.step} / 07
                </span>
              </div>

              {/* Dynamic Phase Content Transition */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1">
                      PROTOCOLO EM EXECUÇÃO
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {activeStep.title}
                    </h3>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="space-y-3 bg-[#0A1F44]/80 p-5 rounded-sm border border-blue-900/40 font-mono">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#38B6FF] flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      <span>{labels.deliverablesTitle}</span>
                    </div>

                    <div className="space-y-2 pt-2 text-xs text-slate-200">
                      {activeStep.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Standard Compliance Strip */}
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                      <div className="text-[10px] text-slate-400 uppercase">Conformidade</div>
                      <div className="font-bold text-[#38B6FF]">ISO & DNV 2.7-1</div>
                    </div>
                    <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                      <div className="text-[10px] text-slate-400 uppercase">Rastreabilidade</div>
                      <div className="font-bold text-emerald-400">100% Digital / 24h</div>
                    </div>
                  </div>

                  {/* Operational Quote */}
                  <div className="border-l-2 border-[#1E5EFF] pl-4 py-1 text-xs text-slate-300 italic font-serif">
                    {labels.quoteText}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* COLUNA DA DIREITA – 7 Stages (scroll livre) */}
          <div className="lg:col-span-6 lg:order-2 space-y-6">
            {transportCycleSteps.map((step, idx) => (
              <StepItem
                key={step.step}
                step={step}
                idx={idx}
                isActive={activeStepIndex === idx}
                onVisible={setActiveStepIndex}
                badgeStatus={labels.badgeStatus}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};