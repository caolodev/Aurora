import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { ScaleReveal } from "../motion/ScaleReveal";
import { SlideUp } from "../motion/SlideUp";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { useLanguage } from "../../context/LanguageContext";
import { routes } from "../../lib/routes";
import { assets } from "../../assets";

export const AboutIntroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 lg:py-32 bg-[#050B18] text-white overflow-hidden border-b border-blue-900/40">
      {/* Network Particles */}
      <div className="pointer-events-none absolute inset-0">
        <canvas id="network-particles-canvas" className="w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Photo with Floating Stat */}
          <div className="lg:col-span-6 relative">
            <div className="hidden sm:block absolute -top-8 -left-4 text-[11px] font-mono text-slate-500 tracking-widest select-none">
              {t("aboutIntroCoordinateLabel")}
            </div>

            <ScaleReveal>
              <div className="relative overflow-hidden hairline-light rounded-sm group bg-slate-900 shadow-2xl">
                <img
                  src={assets.home.operations}
                  alt={t("aboutIntroImageAlt")}
                  className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/90 via-[#050B18]/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 bg-[#0A1F44]/95 backdrop-blur-md p-5 rounded-sm border border-blue-900/50 shadow-xl flex items-center justify-between hairline-light">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-sm bg-[#1E5EFF]/20 border border-[#1E5EFF]/40 text-[#38B6FF] flex items-center justify-center font-bold">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        {t("aboutIntroBadgeTitle")}
                      </div>
                      <div className="text-sm font-extrabold text-white">
                        {t("aboutIntroBadgeDesc")}
                      </div>
                    </div>
                  </div>
                  <Badge variant="blue">{t("aboutIntroBadgeLabel")}</Badge>
                </div>
              </div>
            </ScaleReveal>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <SlideUp delay={0.1}>
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#38B6FF]">
                  {t("aboutIntroEyebrow")}
                </span>
              </div>
            </SlideUp>

            <SlideUp delay={0.2}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight" dangerouslySetInnerHTML={{
                  __html: t("aboutIntroTitle")
                    .replace(
                      "atravessa",
                      '<em class="accent-word accent-word--white">atravessa</em>',
                    )
                    .replace(
                      "spans",
                      '<em class="accent-word accent-word--white">spans</em>',
                    )
                    .replace(
                      "traverse",
                      '<em class="accent-word accent-word--white">traverse</em>',
                    ),
                }}>
               
              </h2>
            </SlideUp>

            <SlideUp delay={0.3}>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal" dangerouslySetInnerHTML={{ __html: t("aboutIntroText") }} />
            </SlideUp>

            {/* 3 Milestones */}
            <SlideUp delay={0.4}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 pb-4 border-y border-white/10 font-mono">
                <div className="space-y-1">
                  <div className="text-xl font-bold text-[#38B6FF]">2014</div>
                  <div className="text-xs font-bold uppercase text-white">
                    {t("aboutMilestone2014Title")}
                  </div>
                  <p className="text-xs text-slate-400 font-sans">
                    {t("aboutMilestone2014Desc")}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="text-xl font-bold text-[#38B6FF]">2019</div>
                  <div className="text-xs font-bold uppercase text-white">
                    {t("aboutMilestone2019Title")}
                  </div>
                  <p className="text-xs text-slate-400 font-sans">
                    {t("aboutMilestone2019Desc")}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="text-xl font-bold text-[#D4AF37]">
                    2024+
                  </div>
                  <div className="text-xs font-bold uppercase text-white">
                    {t("aboutMilestone2024Title")}
                  </div>
                  <p className="text-xs text-slate-400 font-sans">
                    {t("aboutMilestone2024Desc")}
                  </p>
                </div>
              </div>
            </SlideUp>

            <SlideUp
              delay={0.5}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <Link to={routes.about}>
                <Button variant="light" withArrow>
                  {t("aboutIntroBtnHistory")}
                </Button>
              </Link>
              <Link to={routes.teams}>
                <Button
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  {t("aboutIntroBtnTeams")}
                </Button>
              </Link>
            </SlideUp>
          </div>
        </div>
      </div>
    </section>
  );
};