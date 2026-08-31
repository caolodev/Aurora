import React, { useRef, useState, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Anchor,
  ShieldCheck,
  Plane,
  Truck,
  Warehouse,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { routes } from "../../lib/routes";
import { useLanguage } from "../../context/LanguageContext";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

export interface ServicesHorizontalScrollProps {
  onOpenQuote: (serviceId?: string) => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Anchor,
  ShieldCheck,
  Plane,
  Truck,
  Warehouse,
  Users,
};

export const ServicesHorizontalScroll: React.FC<ServicesHorizontalScrollProps> = ({
  onOpenQuote,
}) => {
  const { t, servicesData } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const isDraggingRef = useRef(false);

  const updateState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);

    // find closest card index
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;
    let closest = 0;
    let minDist = Infinity;
    const center = scrollLeft + clientWidth / 2;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    setActive(closest);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateState();
    el.addEventListener("scroll", updateState, { passive: true });
    window.addEventListener("resize", updateState);
    return () => {
      el.removeEventListener("scroll", updateState);
      window.removeEventListener("resize", updateState);
    };
  }, [updateState]);

  const scrollToIndex = useCallback((idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (!card) return;
    const left = card.offsetLeft - 16; // account padding
    el.scrollTo({ left, behavior: "smooth" });
  }, []);

  const scrollByDir = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = (el.children[0] as HTMLElement)?.offsetWidth || 360;
    const gap = 20;
    el.scrollBy({ left: dir * (cardWidth + gap), behavior: "smooth" });
  };

  // Autoplay - pausa em hover / interação / drag
  useEffect(() => {
    if (isPaused || isDraggingRef.current) return;
    const id = window.setInterval(() => {
      const next = (active + 1) % servicesData.length;
      scrollToIndex(next);
    }, 4200);
    return () => window.clearInterval(id);
  }, [active, isPaused, scrollToIndex, servicesData.length]);

  return (
    <section id="servicos-section" className="relative bg-[#F8FAFC] text-[#0A1F44] overflow-hidden">
      {/* vivacidade - elementos absolutos subtis */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* blobs suaves */}
        <div className="absolute -top-24 -left-20 w-[520px] h-[520px] bg-[#1E5EFF]/[0.06] rounded-full blur-[90px]" />
        <div className="absolute -bottom-40 -right-24 w-[640px] h-[640px] bg-[#38B6FF]/[0.05] rounded-full blur-[110px]" />
        {/* grelha muito leve */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] bg-[size:36px_36px] opacity-[0.18] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black_35%,transparent_75%)]" />
        {/* detalhe geométrico - anel */}
        <div className="hidden lg:block absolute top-16 right-[6%] w-20 h-20 rounded-2xl border border-slate-200/60 bg-white/40 backdrop-blur-sm rotate-6" />
        <div className="hidden lg:block absolute top-20 right-[7.2%] w-20 h-20 rounded-2xl border border-[#1E5EFF]/10 bg-[#1E5EFF]/[0.03] -rotate-3" />
        {/* pontilhado */}
        <div className="hidden lg:block absolute bottom-24 left-[3%] w-16 h-16 opacity-[0.12] bg-[radial-gradient(#0A1F44_1.5px,transparent_1.5px)] [background-size:10px_10px] rounded-lg" />
        {/* mini accent */}
        <div className="hidden sm:block absolute top-[42%] left-[1.5%] w-1.5 h-1.5 rounded-[2px] bg-[#1E5EFF]/25 rotate-45" />
        <div className="hidden sm:block absolute top-[46%] left-[2.8%] w-1 h-1 rounded-[1px] bg-[#38B6FF]/30 rotate-45" />
      </div>
      {/* linha superior elegante */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1E5EFF]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header - alinhado esquerda + CTA direita */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl text-left space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-1 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#1E5EFF] animate-pulse" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
                {t("servicesScrollEyebrow")}
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[0.95] text-[#0A1F44]"
              dangerouslySetInnerHTML={{
                __html: t("servicesScrollTitle")
                  .replace(
                    "técnicas",
                    '<em class="accent-word">técnicas</em>',
                  )
                  .replace(
                    "capabilities",
                    '<em class="accent-word">capabilities</em>',
                  )
                  .replace(
                    "techniques",
                    '<em class="accent-word">techniques</em>',
                  ),
              }}
            />
            <p className="text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-xl">
              {t("servicesScrollDesc")}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link to={routes.services}>
              <Button variant="outline" size="md" withArrow className="bg-white">
                {t("servicesScrollCatalogBtn")}
              </Button>
            </Link>
            {/* Desktop arrows - visíveis apenas lg+ */}
            <div className="hidden lg:flex items-center gap-2 ml-2">
              <button
                aria-label="Anterior"
                onClick={() => scrollByDir(-1)}
                disabled={!canScrollLeft}
                className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-600 hover:text-[#0A1F44] hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                aria-label="Próximo"
                onClick={() => scrollByDir(1)}
                disabled={!canScrollRight}
                className="w-10 h-10 rounded-full bg-[#0A1F44] border border-[#0A1F44] shadow-sm flex items-center justify-center text-white hover:bg-[#0A1F44]/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel - largura normal da section, scroll horizontal com snap */}
        <div className="relative -mx-4 sm:mx-0">
          {/* edge fades */}
          <div className="pointer-events-none hidden sm:block absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
          <div className="pointer-events-none hidden sm:block absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth px-4 sm:px-1 pb-6 pt-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => {
              isDraggingRef.current = true;
              setIsPaused(true);
            }}
            onTouchEnd={() => {
              isDraggingRef.current = false;
              setTimeout(() => setIsPaused(false), 2000);
            }}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {servicesData.map((service) => {
              const Icon = ICON_MAP[service.iconName] || Anchor;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative shrink-0 snap-start w-[86vw] sm:w-[360px] bg-white rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl hover:border-slate-200 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {/* Image */}
                  <div className="relative h-[190px] overflow-hidden bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/60 via-[#0A1F44]/10 to-transparent" />
                    {/* number pill */}
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[11px] font-mono font-bold text-[#0A1F44] shadow-sm border border-white/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF]" />
                      {service.number}
                    </div>
                    {/* icon bubble */}
                    <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-[#1E5EFF] group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1 gap-3 text-left">
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF] mb-1">
                        {t("servicesScrollSectorLabel")}
                      </div>
                      <h3 className="text-[16px] font-bold leading-snug text-[#0A1F44] line-clamp-2 min-h-[44px]">
                        {service.title}
                      </h3>
                      <p className="text-[13px] leading-relaxed text-slate-500 line-clamp-2 mt-1.5">
                        {service.shortDesc}
                      </p>
                    </div>

                    {service.capabilities?.length ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {service.capabilities.slice(0, 2).map((cap, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-full px-2.5 py-1 text-[11px] font-medium text-slate-600 max-w-full"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#1E5EFF] shrink-0" />
                            <span className="truncate max-w-[150px]">{cap}</span>
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                      <Link
                        to={routes.serviceDetail(service.slug)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A1F44] hover:text-[#1E5EFF] transition-colors"
                      >
                        {t("servicesScrollSpecsBtn")} <ArrowRight size={14} />
                      </Link>
                      <button
                        onClick={() => onOpenQuote(service.id)}
                        className="inline-flex items-center justify-center rounded-full bg-[#0A1F44] hover:bg-[#1E5EFF] text-white text-xs font-semibold px-4 py-2 transition-colors"
                      >
                        {t("servicesScrollQuoteBtn")}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Dots + progress + mobile arrows */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
          {/* Dots controlado - rounded ligeiro */}
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Navegação de serviços"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {servicesData.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                aria-label={`Ir para serviço ${i + 1}`}
                onClick={() => {
                  scrollToIndex(i);
                  setIsPaused(true);
                  setTimeout(() => setIsPaused(false), 3500);
                }}
                className={`transition-all duration-300 rounded-[4px] ${
                  active === i
                    ? "w-7 h-[7px] bg-[#0A1F44] shadow-sm"
                    : "w-[7px] h-[7px] bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          {/* progress line + mobile arrows */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="hidden sm:block h-px w-24 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#1E5EFF]"
                animate={{ width: `${((active + 1) / servicesData.length) * 100}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
            {/* Mobile arrows */}
            <div className="flex lg:hidden items-center gap-2 ml-auto">
              <button
                aria-label="Anterior"
                onClick={() => scrollByDir(-1)}
                disabled={!canScrollLeft}
                className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                aria-label="Próximo"
                onClick={() => scrollByDir(1)}
                disabled={!canScrollRight}
                className="w-9 h-9 rounded-full bg-[#0A1F44] text-white flex items-center justify-center disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <span className="hidden sm:inline text-xs font-mono text-slate-400 tabular-nums">
              {String(active + 1).padStart(2, "0")} / {String(servicesData.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <style>{` .scrollbar-hide::-webkit-scrollbar{display:none} .scrollbar-hide{ -ms-overflow-style:none; scrollbar-width:none; } `}</style>
    </section>
  );
};
