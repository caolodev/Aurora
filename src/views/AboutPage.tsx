import React from "react";
import { Target, Eye, Award, CheckCircle2, ArrowRight } from "lucide-react";
import type { PageId } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white text-[#0A1F44]">
      {/* Reduced Minimalist Hero */}
      <section className="bg-[#0A1F44] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-3">
              {t("aboutTitle").toUpperCase()}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              {t("aboutSubtitle")}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              {t("aboutTextHero")}
            </p>
          </div>
        </div>
      </section>

      {/* Main Corporate Overview */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF]">
              {t("aboutOriginTitle")}
            </div>
            <h2 className="text-3xl font-extrabold text-[#0A1F44] leading-tight">
              {t("aboutOriginHeading")}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t("aboutOriginText1")}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t("aboutOriginText2")}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-2xl font-black text-[#1E5EFF] font-mono">
                  +500
                </div>
                <div className="text-xs font-bold uppercase text-[#0A1F44] mt-1">
                  {t("aboutStat1")}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-2xl font-black text-[#1E5EFF] font-mono">
                  100%
                </div>
                <div className="text-xs font-bold uppercase text-[#0A1F44] mt-1">
                  {t("aboutStat2")}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80"
                alt="Embarcações ABS em operação offshore"
                className="w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E5EFF] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
                {t("aboutMissionTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t("aboutMissionText")}
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E5EFF] flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
                {t("aboutVisionTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t("aboutVisionText")}
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E5EFF] flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
                {t("aboutValuesTitle")}
              </h3>
              <ul className="text-xs sm:text-sm text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E5EFF]" />{" "}
                  {t("aboutValue1")}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E5EFF]" />{" "}
                  {t("aboutValue2")}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E5EFF]" />{" "}
                  {t("aboutValue3")}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E5EFF]" />{" "}
                  {t("aboutValue4")}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4">
        <h3 className="text-2xl font-bold text-[#0A1F44] mb-4">
          {t("aboutCtaTitle")}
        </h3>
        <button
          onClick={onOpenQuote}
          className="px-8 py-3.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
        >
          <span>{t("aboutCtaBtn")}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
