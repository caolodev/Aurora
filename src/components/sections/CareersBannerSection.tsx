import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { useLanguage } from "../../context/LanguageContext";
import { routes } from "../../lib/routes";

export const CareersBannerSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      className="py-16 text-white border-t border-blue-900/50 relative overflow-hidden bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=85)",
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-[#050B18]/80 z-0" />

      {/* Floating telemetry marks */}
      <div className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 w-48 h-48 border border-white/5 rounded-full z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3 text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#38B6FF] block">
              {t("careersEyebrow")}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {t("careersTitle")}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl font-normal">
              {t("careersText")}
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <Link to={routes.careers}>
              <Button variant="light" size="lg" withArrow>
                {t("careersBtn")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};