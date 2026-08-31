import React from "react";
import { Link } from "react-router-dom";
import { Compass, ArrowRight } from "lucide-react";
import { SlideUp } from "../motion/SlideUp";
import { StaggerChildren } from "../motion/StaggerChildren";
import { Button } from "../ui/Button";
import { useLanguage } from "../../context/LanguageContext";
import { routes } from "../../lib/routes";

export const BusinessAreasSection: React.FC = () => {
  const { t, businessAreasData } = useLanguage();

  return (
    <section className="py-20 lg:py-28 bg-[#0A1F44] text-white relative overflow-hidden">
      {/* diferenciação do AboutIntro (#050B18) - tom navy mais claro + textura subtil */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_10%,rgba(56,182,255,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.18] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_0%,black_40%,transparent_75%)]" />
        <div className="absolute -top-24 right-[-6%] w-[520px] h-[520px] bg-[#38B6FF]/[0.06] rounded-full blur-[90px]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SlideUp>
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] font-mono block">
                {t("bizAreasEyebrow")}
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight"
                dangerouslySetInnerHTML={{
                  __html: t("bizAreasTitle")
                    .replace(
                      "Oil & Gas",
                      '<em class="accent-word accent-word--white">Oil & Gas</em>',
                    )
                    .replace(
                      "Pétrole & Gaz",
                      '<em className="accent-word accent-word--white">Pétrole & Gaz</em>',
                    )
                    .replace("value chain", "value chain"),
                }}
              />
            </div>
          </SlideUp>

          <Link to={routes.business}>
            <Button
              variant="outline"
              size="sm"
              className="border-white/30 text-white hover:bg-white/10"
              withArrow
            >
              {t("bizAreasBtnViewAll")}
            </Button>
          </Link>
        </div>

        {/* 6 Business Area Cards Grid with Stagger */}
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessAreasData.map((biz) => (
            <Link
              key={biz.id}
              to={routes.businessDetail(biz.slug)}
              className="group relative h-80 overflow-hidden rounded-sm border border-white/10 bg-white/5 hover:border-[#38B6FF]/60 transition-all duration-300 flex flex-col justify-end p-6 select-none hairline-light corner-ticks hover:-translate-y-1"
            >
              {biz.image ? (
                <img
                  src={biz.image}
                  alt={biz.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/60 to-transparent" />

              <div className="relative z-10 space-y-2 text-left">
                <div className="w-10 h-10 rounded-sm bg-[#1E5EFF]/80 text-white flex items-center justify-center mb-2">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#38B6FF] transition-colors">
                  {biz.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {biz.shortDesc}
                </p>
                <div className="pt-2 flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] group-hover:translate-x-1 transition-transform">
                  <span>{t("bizAreasCardBtnExplore")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
};
