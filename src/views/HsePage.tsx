import React from "react";
import { ShieldCheck, AlertTriangle, Leaf } from "lucide-react";
import type { PageId } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface HsePageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: () => void;
}

export const HsePage: React.FC<HsePageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { t, certificationsData } = useLanguage();

  return (
    <div className="bg-white text-[#0A1F44]">
      {/* Header */}
      <section className="bg-[#0A1F44] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-3">
              {t("hseSubtitle")}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              {t("hseTitle")}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              {t("hseHeroDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* Main Pillars */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E5EFF] flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
              {t("hsePillar1Title")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t("hsePillar1Text")}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
              {t("hsePillar2Title")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t("hsePillar2Text")}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
              {t("hsePillar3Title")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t("hsePillar3Text")}
            </p>
          </div>
        </div>

        {/* Certifications Full Table */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-2">
            {t("hseCertTitle")}
          </div>
          <h2 className="text-2xl font-extrabold text-[#0A1F44] mb-6">
            {t("hseCertSubtitle")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1E5EFF]">
                    {cert.category}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {cert.issuer}
                  </span>
                </div>
                <h4 className="text-base font-bold text-[#0A1F44] font-mono">
                  {cert.code}
                </h4>
                <p className="text-xs text-slate-600">{cert.description}</p>
                <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                  <strong className="text-slate-700">{t("hseScope")}</strong>{" "}
                  {cert.scope}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
