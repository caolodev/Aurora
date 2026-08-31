import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { ProjectTimelineStep } from '../../../types/projects';
import { cn } from '../../../lib/utils';
import { Badge } from '../../ui/Badge';
import { useLanguage } from '../../../context/LanguageContext';

export interface ProjectTimelineProps {
  steps: ProjectTimelineStep[];
  className?: string;
}

export const ProjectTimeline: React.FC<ProjectTimelineProps> = ({
  steps,
  className,
}) => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  if (!steps || steps.length === 0) return null;

  const currentStep = steps[activeIndex];

  return (
    <div className={cn('w-full space-y-8 select-none', className)}>
      {/* 1. Desktop Horizontal Stepper Bar */}
      <div className="hidden lg:block relative pt-4 pb-2">
        {/* Background Connecting Line */}
        <div className="absolute top-9 left-12 right-12 h-[2px] bg-slate-200 z-0" />
        
        {/* Active Progress Line */}
        <div
          className="absolute top-9 left-12 h-[2px] bg-[#1E5EFF] z-0 transition-all duration-500 ease-out"
          style={{
            width: `${(activeIndex / Math.max(1, steps.length - 1)) * 88}%`,
          }}
        />

        <div className="grid grid-cols-5 gap-4 relative z-10">
          {steps.map((s, idx) => {
            const isActive = activeIndex === idx;
            const isCompleted = idx < activeIndex;

            return (
              <button
                key={s.step}
                onClick={() => setActiveIndex(idx)}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                <div
                  className={cn(
                    'w-11 h-11 rounded-full flex items-center justify-center font-mono font-bold text-xs transition-all duration-300',
                    isActive
                      ? 'bg-[#1E5EFF] text-white ring-4 ring-blue-200/70 scale-110 shadow-md'
                      : isCompleted
                      ? 'bg-[#0A1F44] text-white'
                      : 'bg-white border-2 border-slate-300 text-slate-500 group-hover:border-[#1E5EFF]'
                  )}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : s.step}
                </div>

                <span
                  className={cn(
                    'text-[10px] font-bold uppercase tracking-wider mt-3 font-mono',
                    isActive ? 'text-[#1E5EFF]' : 'text-slate-500'
                  )}
                >
                  {s.phase}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Mobile Step Selector Buttons */}
      <div className="lg:hidden flex overflow-x-auto gap-2 pb-2 no-scrollbar">
        {steps.map((s, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={s.step}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'px-3.5 py-2 rounded-sm text-xs font-bold font-mono uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors',
                isActive
                  ? 'bg-[#1E5EFF] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              {s.step} — {s.phase}
            </button>
          );
        })}
      </div>

      {/* 3. Interactive Active Step Showcase Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-sm border border-slate-200 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Image / Photo of the stage */}
          {currentStep.image && (
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0A1F44]">
              <img
                src={currentStep.image}
                alt={currentStep.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <Badge variant="blue">
                  {t('projectDetailStepLabel')} {currentStep.step}
                </Badge>
              </div>
            </div>
          )}

          {/* Right Column: Step Description & Deliverables */}
          <div className={cn(currentStep.image ? 'lg:col-span-7' : 'lg:col-span-12', 'p-6 sm:p-8 space-y-5 text-left')}>
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
                {t('projectDetailPhaseLabel')} {currentStep.step}: {currentStep.phase}
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-[#0A1F44] mt-1 leading-snug">
                {currentStep.title}
              </h4>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {currentStep.description}
            </p>

            {/* Deliverables List */}
            {currentStep.deliverables && currentStep.deliverables.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  {t('projectDetailDeliverables')}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentStep.deliverables.map((deliv, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-center gap-2 text-xs text-[#0A1F44] bg-slate-50 p-2.5 rounded-sm border border-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF] shrink-0" />
                      <span className="font-medium">{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step Navigation controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-6 text-xs">
              <button
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeIndex === 0}
                className="font-bold uppercase tracking-wider text-slate-400 hover:text-[#0A1F44] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                ← {t('projectDetailPrev')}
              </button>

              <span className="font-mono text-slate-400">
                {activeIndex + 1} {t('projectDetailOf')} {steps.length}
              </span>

              <button
                onClick={() => setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                disabled={activeIndex === steps.length - 1}
                className="font-bold uppercase tracking-wider text-[#1E5EFF] hover:text-[#0B3FD1] disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
              >
                <span>{t('projectDetailNext')}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
