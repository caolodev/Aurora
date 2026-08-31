import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Radio } from "lucide-react";
import { motion } from "framer-motion";
import { assets } from "../../assets";
import { routes } from "../../lib/routes";
import { FadeIn } from "../../components/motion/FadeIn";
import { SlideUp } from "../../components/motion/SlideUp";
import { Button } from "../../components/ui/Button";
import { useLanguage } from "../../context/LanguageContext";

interface HeroSectionProps {
  onOpenQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote }) => {
  const { t } = useLanguage();

  return (
    <section
      id="hero-section"
      className="relative min-h-[88vh] lg:min-h-[94vh] flex items-center bg-[#050B18] text-white overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${assets.home.hero})` }}
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={assets.home.hero}
        aria-hidden="true"
      >
        <source src="/hero-video/hero.mp4" type="video/mp4" />
        <source src="/hero-video/hero.webm" type="video/webm" />
      </video>

      {/* Deep contrast gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent opacity-85" />

      {/* Radial subtle blue illumination */}
      <div className="pointer-events-none absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-[#1E5EFF]/15 blur-3xl" />

      {/* Floating coordinate mark */}
      <div className="pointer-events-none absolute top-8 right-8 text-[10px] font-mono text-slate-500 tracking-widest hidden lg:block">
        {t("heroCoordinateMark")}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-left">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          {/* Left Column: Command Statement */}
          <div className="space-y-6">
            <FadeIn>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm bg-white/10 backdrop-blur-md text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#7FC4FF] border border-white/15">
                
                <span>{t("heroEyebrow")}</span>
              </div>
            </FadeIn>

            <SlideUp delay={0.15}>
              <h1 className="text-4xl sm:text-6xl lg:text-[4.2rem] font-bold tracking-tight leading-[1.04] text-white">
                {t("heroTitle").split("offshore")[0]}
                <em className="accent-word accent-word--white">
                  offshore
                </em>.
              </h1>
            </SlideUp>

            <SlideUp delay={0.3}>
              <p className="max-w-xl text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
                {t("heroDesc")}
              </p>
            </SlideUp>

            <SlideUp
              delay={0.45}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <Button
                variant="light"
                size="lg"
                onClick={onOpenQuote}
                withArrow
              >
                {t("heroCtaPrimary")}
              </Button>

              <Link to={routes.services}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 hover:border-white w-full sm:w-auto"
                >
                  {t("heroCtaSecondary")}
                </Button>
              </Link>
            </SlideUp>

            {/* Badges Strip */}
            <FadeIn
              delay={0.6}
              className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400"
            >
              <span className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#38B6FF]" />
                {t("heroCerts")}
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300">{t("certificationsStrip")}</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400 font-semibold">
                {t("heroZeroLTI")}
              </span>
            </FadeIn>
          </div>

          {/* Right Column: Live Operational Command Card */}
          <SlideUp delay={0.3} className="hidden lg:block">
            <div className="bg-[#0A1F44]/90 backdrop-blur-md p-7 rounded-sm border border-blue-900/50 shadow-2xl space-y-6 text-white hairline-light corner-ticks">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {t("heroLiveCommandDeck")}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">
                  {t("hero247Standby")}
                </span>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between">
                  <span className="text-slate-300 font-sans">
                    {t("heroActiveVessels")}
                  </span>
                  <span className="font-bold text-[#38B6FF]">
                    {t("heroActiveVesselsValue")}
                  </span>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between">
                  <span className="text-slate-300 font-sans">
                    {t("heroHotshotTurnaround")}
                  </span>
                  <span className="font-bold text-emerald-400">
                    {t("heroHotshotTurnaroundValue")}
                  </span>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between">
                  <span className="text-slate-300 font-sans">
                    {t("heroSupportBases")}
                  </span>
                  <span className="font-bold text-white">
                    {t("heroSupportBasesValue")}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={routes.products}
                  className="w-full py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 block text-center"
                >
                  <span>{t("heroExploreCatalog")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </SlideUp>
        </div>
      </div>
    </section>
  );
};