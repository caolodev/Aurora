import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Compass, Anchor, Play, Pause } from 'lucide-react';
import { PROJECT_CASES_DATA } from '../../data/projects';
import { routes } from '../../lib/routes';
import { useLanguage } from '../../context/LanguageContext';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const ProjectsEditorialCarousel: React.FC = () => {
  const { language } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = PROJECT_CASES_DATA.length;
  const currentProject = PROJECT_CASES_DATA[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  // Autoplay Timer (5.5s)
  useEffect(() => {
    if (prefersReduced || isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, 5500);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, prefersReduced, total]);

  const labelsMap = {
    pt: {
      eyebrow: 'CASOS DE SUCESSO & PROJETOS',
      title: 'Execuções reais de alta complexidade técnica e rigor offshore.',
      accentWord: 'alta complexidade',
      desc: 'Histórico comprovado em mobilizações de plataformas, transporte de cargas sobredimensionadas e intervenções urgentes 24/7 sem paragens não programadas.',
      viewAll: 'Ver Todos os Casos',
      cargoLabel: 'Especificação da Carga:',
      tonnageLabel: 'Volume / Peso:',
      resultLabel: 'Resultado Auditado:',
      exploreProject: 'Explorar Estudo de Caso',
      autoplayTag: 'AUTOPLAY ATIVO',
    },
    en: {
      eyebrow: 'SUCCESS STORIES & PROJECTS',
      title: 'Real executions of high technical complexity and offshore rigor.',
      accentWord: 'high technical complexity',
      desc: 'Proven track record in rig mobilizations, oversized heavy-lift transports, and 24/7 emergency interventions with zero unscheduled downtime.',
      viewAll: 'View All Cases',
      cargoLabel: 'Cargo Specification:',
      tonnageLabel: 'Volume / Weight:',
      resultLabel: 'Audited Outcome:',
      exploreProject: 'Explore Case Study',
      autoplayTag: 'AUTOPLAY ACTIVE',
    },
    fr: {
      eyebrow: 'CAS DE SUCCÈS & PROJETS',
      title: 'Exécutions réelles de haute complexité technique et rigueur offshore.',
      accentWord: 'haute complexité',
      desc: "Expérience éprouvée dans les mobilisations de plates-formes, transports lourds surdimensionnés et interventions d'urgence 24/7.",
      viewAll: 'Tous les Cas',
      cargoLabel: 'Spécification de la cargaison :',
      tonnageLabel: 'Volume / Poids :',
      resultLabel: 'Résultat Audité :',
      exploreProject: 'Explorer l’Étude de Cas',
      autoplayTag: 'LECTURE AUTO',
    },
  };

  const labels = labelsMap[language] || labelsMap.pt;

  return (
    <section
      id="projetos-home-section"
      className="py-20 lg:py-28 bg-white text-[#0A1F44] border-t border-slate-200 overflow-hidden relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative Logistics background marks */}
      <div className="pointer-events-none absolute top-10 right-10 text-[10px] font-mono text-slate-400 tracking-widest hidden lg:block">
        PROJECT LOG // OFFSHORE RIGGING & HEAVY LIFT
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#1E5EFF]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#1E5EFF]">
                {labels.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A1F44] leading-tight">
              Execuções reais de <em className="accent-word">{labels.accentWord}</em> técnica.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              {labels.desc}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link to={routes.projects}>
              <Button variant="outline" size="sm" withArrow>
                {labels.viewAll}
              </Button>
            </Link>

            {/* Navigation Buttons + Pause toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous project"
                className="w-10 h-10 rounded-sm border border-slate-300 hover:border-[#1E5EFF] hover:bg-blue-50 text-[#0A1F44] hover:text-[#1E5EFF] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next project"
                className="w-10 h-10 rounded-sm border border-slate-300 hover:border-[#1E5EFF] hover:bg-blue-50 text-[#0A1F44] hover:text-[#1E5EFF] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Editorial Project Stage Showcase */}
        <div className="relative rounded-sm overflow-hidden bg-[#050B18] text-white border border-blue-900/40 shadow-2xl hairline corner-ticks">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
            {/* Left: Cinematic Photo Banner with Fade/Slide */}
            <div className="lg:col-span-7 relative overflow-hidden min-h-[320px] lg:min-h-[480px] bg-slate-900">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentProject.id}
                  src={currentProject.image}
                  alt={currentProject.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#050B18]" />

              {/* Tag & Index Badge */}
              <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                <Badge variant="blue">{currentProject.badge}</Badge>
                <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-xs text-xs font-mono font-bold text-white border border-white/20">
                  0{currentIndex + 1} / 0{total}
                </span>
                {!isPaused && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-black/50 px-2 py-1 rounded-xs border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    {labels.autoplayTag}
                  </span>
                )}
              </div>
            </div>

            {/* Right: Editorial Narrative & Specifications */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6 text-left relative z-10 bg-[#050B18]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#38B6FF]">
                    {currentProject.location} · {currentProject.timeline}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                    {currentProject.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {currentProject.description}
                  </p>

                  {/* Telemetry specs */}
                  <div className="space-y-2 py-4 border-y border-white/10 text-xs font-mono">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">{labels.cargoLabel}</span>
                      <span className="text-white font-bold">{currentProject.cargoType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">{labels.tonnageLabel}</span>
                      <span className="text-[#38B6FF] font-bold">{currentProject.weight}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-slate-400">{labels.resultLabel}</span>
                      <span className="text-emerald-400 font-bold">{currentProject.result}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Action and Progress Bar */}
              <div className="space-y-4 pt-2">
                <Link
                  to={routes.projectDetail(currentProject.slug)}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] hover:text-white transition-colors"
                >
                  <span>{labels.exploreProject}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Animated Progress Strip */}
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#1E5EFF] to-[#38B6FF]"
                    initial={false}
                    animate={{ width: `${((currentIndex + 1) / total) * 100}%` }}
                    transition={{ duration: 0.35 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
