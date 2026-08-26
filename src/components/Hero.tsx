import React from "react";
import { ArrowRight, ShieldCheck, Radio } from "lucide-react";
import type { PageId } from "../types";
import { useLanguage } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { assets } from "../assets";

interface HeroProps {
  onOpenQuote: () => void;
  onNavigate: (page: PageId) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote, onNavigate }) => {
  const { t } = useLanguage();

  return (
    <section
      id="hero-section"
      className="relative min-h-[80vh] sm:min-h-[85vh] lg:min-h-[90vh] flex items-center bg-[#050B18] text-white overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${assets.home.hero})` }}
    >
      {/* Overlay de gradiente para contraste */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B18]/90 via-[#050B18]/60 to-[#050B18]/90" />

      {/* Blueprint grid — mantém o toque industrial, sem foto de stock */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Glow radial suave no canto, substitui o overlay de foto */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-[#1E5EFF]/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-cover">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-10 items-center">
          {/* Coluna de conteúdo */}
          <div>
            <Reveal className="inline-flex items-center gap-2.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#7FC4FF] mb-6 font-mono">
              <span className="w-1.5 h-1.5 bg-[#1E5EFF] animate-pulse" />
              {t("heroEyebrow")}
            </Reveal>

            <div className="max-w-2xl">
              <Reveal delay={0.2}>
                <h1 className="text-4xl sm:text-6xl lg:text-[4.2rem] font-extrabold tracking-tight leading-[1.05] sm:leading-[0.98] text-white">
                  {t("heroTitle").split("offshore")[0]}
                  <span className="text-[#38B6FF] italic font-normal">
                    offshore
                  </span>
                  .
                </h1>
              </Reveal>

              <Reveal delay={0.4}>
                <p className="mt-6 max-w-xl text-base sm:text-xl text-slate-300 font-normal leading-relaxed">
                  {t("heroDesc")}
                </p>
              </Reveal>

              <Reveal
                delay={0.6}
                className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <button
                  id="hero-primary-cta"
                  onClick={onOpenQuote}
                  className="px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#050B18] bg-white hover:bg-[#7FC4FF] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group text-center cursor-pointer shadow-md"
                >
                  <span>{t("heroCtaPrimary")}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="hero-secondary-cta"
                  onClick={() => onNavigate("services")}
                  className="px-8 py-4 text-sm font-semibold tracking-wide text-white border border-white/25 hover:border-white/60 active:scale-[0.98] transition-all text-center cursor-pointer backdrop-blur-sm bg-white/5"
                >
                  {t("heroCtaSecondary")}
                </button>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Rodapé de certificação, integrado em vez de flutuante */}
        <Reveal
          delay={0.9}
          className="mt-14 pt-6 border-t border-white/10 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400"
        >
          <ShieldCheck className="w-4 h-4 text-[#38B6FF]" />
          {t("heroCerts")}
        </Reveal>
      </div>

      <style>{`
        .route-draw {
          animation: drawRoute 2.2s ease forwards 0.5s;
        }
        @keyframes drawRoute {
          to { stroke-dashoffset: 0; }
        }
        .node-pulse {
          animation: nodePulse 2s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        @keyframes nodePulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.3); }
        }
      `}</style>
    </section>
  );
};
