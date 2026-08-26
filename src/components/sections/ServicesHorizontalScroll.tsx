import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Anchor, ShieldCheck, Compass, CheckCircle2, ChevronRight, Boxes } from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';
import { routes } from '../../lib/routes';
import { useLanguage } from '../../context/LanguageContext';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface ServicesHorizontalScrollProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const ServicesHorizontalScroll: React.FC<ServicesHorizontalScrollProps> = ({ onOpenQuote }) => {
  const { language } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Transform vertical progress (0 to 1) into horizontal translation (-68%)
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66%']);

  const labelsMap = {
    pt: {
      eyebrow: 'SERVIÇOS DE ENGENHARIA & LOGÍSTICA',
      title: 'Capacidades técnicas e soluções de transporte offshore.',
      accentWord: 'técnicas',
      desc: 'Cada operação é planeada com precisão militar, integrando agenciamento, frete heavy-lift, bases de apoio e despacho aduaneiro sem desvios de conformidade.',
      quoteBtn: 'Cotação Imediata',
      specsBtn: 'Ver Ficha Técnica',
      catalogText: 'Procura um plano logístico multimodal integrado com afretamento dedicado?',
      catalogBtn: 'Ver Catálogo Completo',
      indicator: 'DESLIZE PARA NAVEGAR',
    },
    en: {
      eyebrow: 'ENGINEERING & LOGISTICS SERVICES',
      title: 'Technical capabilities and offshore transport solutions.',
      accentWord: 'capabilities',
      desc: 'Every operation is planned with military precision, integrating agency, heavy-lift freight, supply bases, and customs clearance with zero compliance deviation.',
      quoteBtn: 'Immediate Quote',
      specsBtn: 'View Technical Specs',
      catalogText: 'Looking for an integrated multimodal logistics plan with dedicated chartering?',
      catalogBtn: 'View Full Catalog',
      indicator: 'SCROLL TO EXPLORE',
    },
    fr: {
      eyebrow: "SERVICES D'INGÉNIERIE & LOGISTIQUE",
      title: 'Capacités techniques et solutions de transport offshore.',
      accentWord: 'techniques',
      desc: 'Chaque opération est planifiée avec une précision militaire, intégrant agence, fret lourd, bases de soutien et dédouanement sans écart.',
      quoteBtn: 'Devis Immédiat',
      specsBtn: 'Fiche Technique',
      catalogText: 'Vous recherchez un plan logistique multimodal intégré avec affrètement dédié ?',
      catalogBtn: 'Catalogue Complet',
      indicator: 'DÉFILEZ POUR EXPLORER',
    },
  };

  const labels = labelsMap[language] || labelsMap.pt;

  return (
    <section id="servicos-section" className="relative bg-[#0A1F44] text-white">
      {/* Top Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 pb-8 text-left">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#1E5EFF] animate-ping" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#38B6FF]">
                {labels.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Capacidades <em className="accent-word accent-word--white">{labels.accentWord}</em> e soluções de transporte offshore.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl">
              {labels.desc}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link to={routes.services}>
              <Button
                variant="outline"
                size="md"
                className="border-white/20 text-white hover:bg-white/10 hover:border-white/40"
                withArrow
              >
                {labels.catalogBtn}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Scroll-Driven Horizontal Track (hidden on mobile, visible on lg+) */}
      {!prefersReduced ? (
        <div ref={containerRef} className="hidden lg:block relative h-[300vh]">
          {/* Sticky Viewport Container */}
          <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
            {/* Blueprint Grid Texture */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* Scroll Indicator Label */}
            <div className="absolute top-24 right-12 z-20 flex items-center gap-3 font-mono text-xs text-[#38B6FF] tracking-widest uppercase">
              <span className="w-12 h-[1px] bg-[#38B6FF]/50" />
              <span>{labels.indicator}</span>
              <span className="w-3 h-3 rounded-full border border-[#38B6FF] animate-pulse" />
            </div>

            {/* Horizontal Moving Track */}
            <motion.div
              style={{ x }}
              className="flex items-center gap-8 pl-8 sm:pl-16 pr-32 select-none"
            >
              {SERVICES_DATA.map((service, idx) => (
                <div
                  key={service.id}
                  className="w-[460px] shrink-0 bg-[#050B18]/90 backdrop-blur-md rounded-sm border border-blue-900/50 hover:border-[#38B6FF]/70 shadow-2xl transition-all duration-300 group hairline-light corner-ticks flex flex-col overflow-hidden"
                >
                  {/* Image Header with Index Tag */}
                  <div className="relative h-60 overflow-hidden bg-slate-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/40 to-transparent" />

                    <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-sm text-xs font-mono font-bold text-white border border-white/20">
                      {service.number}
                    </div>

                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-sm bg-[#1E5EFF] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Anchor className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#38B6FF] mb-1">
                        SETOR OFFSHORE · OIL & GAS
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#38B6FF] transition-colors leading-snug mb-2">
                        {service.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                        {service.shortDesc}
                      </p>
                    </div>

                    {/* Capabilities list */}
                    {service.capabilities && (
                      <div className="py-2 border-y border-white/10 space-y-1.5 text-xs text-slate-300 font-mono">
                        {service.capabilities.slice(0, 2).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#38B6FF]" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="pt-2 flex items-center justify-between">
                      <Link
                        to={routes.serviceDetail(service.slug)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] hover:text-white transition-colors"
                      >
                        <span>{labels.specsBtn}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => onOpenQuote(service.id)}
                        className="px-3 py-1.5 rounded-sm bg-white/10 hover:bg-[#1E5EFF] text-white text-xs font-mono font-semibold transition-colors cursor-pointer"
                      >
                        {labels.quoteBtn}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      ) : null}

      {/* Mobile / Reduced Motion Fallback: Responsive Touch Carousel / Grid */}
      <div className={`${!prefersReduced ? 'lg:hidden' : ''} px-4 sm:px-6 py-12`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-[#050B18] rounded-sm border border-blue-900/50 p-6 space-y-4 text-left hairline-light"
            >
              <div className="relative h-48 rounded-sm overflow-hidden mb-4">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/15 backdrop-blur-md px-2.5 py-0.5 rounded-sm text-xs font-mono font-bold text-white">
                  {service.number}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white">{service.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{service.shortDesc}</p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <Link
                  to={routes.serviceDetail(service.slug)}
                  className="text-xs font-mono font-bold uppercase text-[#38B6FF] flex items-center gap-1"
                >
                  <span>{labels.specsBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={() => onOpenQuote(service.id)}
                  className="px-3 py-1.5 bg-[#1E5EFF] text-white text-xs font-mono font-semibold rounded-sm"
                >
                  {labels.quoteBtn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
