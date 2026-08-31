import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  ArrowRight,
  Radio,
  Compass,
  Layers,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { Reveal } from "./Reveal";
import { Badge } from "./ui/Badge";
import { TransportStep } from "../types/service";

interface StepItemProps {
  step: TransportStep;
  idx: number;
  isActive: boolean;
  onVisible: (idx: number) => void;
  badgeStatus: string;
}

const StepItem: React.FC<StepItemProps> = ({
  step,
  idx,
  isActive,
  onVisible,
  badgeStatus,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-35% 0px -35% 0px" });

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
          ? "bg-white border-[#1E5EFF] shadow-xl shadow-blue-900/5 ring-1 ring-[#1E5EFF]/40 scale-[1.01]"
          : "bg-white/60 hover:bg-white border-slate-200/90 opacity-70 hover:opacity-100"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-sm shrink-0 flex items-center justify-center font-mono font-bold text-base transition-colors ${
            isActive
              ? "bg-[#1E5EFF] text-white shadow-md"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {step.step}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            
            {isActive && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-xs border border-emerald-200">
                
                {badgeStatus}
              </span>
            )}
          </div>

          <h3
            className={`text-lg sm:text-xl font-bold ${isActive ? "text-[#0A1F44]" : "text-slate-700"}`}
          >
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
  const { t, transportCycleSteps } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep =
    transportCycleSteps[activeStepIndex] || transportCycleSteps[0];

  return (
    <section
      id="ciclo-transporte-section"
      className="py-20 lg:py-28 bg-[#F9F8F6] text-[#0A1F44] border-t border-slate-200 relative overflow-clip"
    >
      {/* Absolute decorative logistics marks */}
      <div className="pointer-events-none absolute top-12 left-10 text-[10px] font-mono text-slate-400 tracking-widest hidden lg:block">
        {t("transportCycleMethodologyLabel")}
      </div>

      <div className="pointer-events-none absolute bottom-12 right-12 text-[10px] font-mono text-slate-400 tracking-widest hidden lg:block">
        {t("transportCycleMwsLabel")}
      </div>

      {/* Subtle blueprint grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#0A1F44_1px,transparent_1px),linear-gradient(to_bottom,#0A1F44_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-16 text-left">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#1E5EFF]" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF]">
              {t("transportCycleEyebrow")}
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A1F44] leading-tight mb-4"
            dangerouslySetInnerHTML={{
              __html: t("transportCycleTitle")
                .replace(
                  "integrado",
                  '<em className="accent-word">integrado</em>',
                )
                .replace(
                  "integrated",
                  '<em className="accent-word">integrated</em>',
                )
                .replace("intégré", '<em className="accent-word">intégré</em>'),
            }}
          />
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            {t("transportCycleDesc")}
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
                    {t("transportCycleTelemetryTitle")}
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
                      {t("transportCyclePhaseLabel")}
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {activeStep.title}
                    </h3>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="space-y-3 bg-[#0A1F44]/80 p-5 rounded-sm border border-blue-900/40 font-mono">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#38B6FF] flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      <span>{t("transportCycleDeliverablesTitle")}</span>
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
                      <div className="text-[10px] text-slate-400 uppercase">
                        {t("transportCycleComplianceLabel")}
                      </div>
                      <div className="font-bold text-[#38B6FF]">
                        {t("transportCycleComplianceValue")}
                      </div>
                    </div>
                    <div className="p-3 bg-white/5 border border-white/10 rounded-sm">
                      <div className="text-[10px] text-slate-400 uppercase">
                        {t("transportCycleTraceabilityLabel")}
                      </div>
                      <div className="font-bold text-emerald-400">
                        {t("transportCycleTraceabilityValue")}
                      </div>
                    </div>
                  </div>

                  {/* Operational Quote */}
                  <div className="border-l-2 border-[#1E5EFF] pl-4 py-1 text-xs text-slate-300 italic font-serif">
                    {t("transportCycleQuoteText")}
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
                badgeStatus={t("transportCycleBadgeStatus")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
