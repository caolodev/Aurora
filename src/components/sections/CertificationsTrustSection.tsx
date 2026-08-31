import React from "react";
import { Link } from "react-router-dom";
import { StaggerChildren } from "../motion/StaggerChildren";
import { Button } from "../ui/Button";
import { useLanguage } from "../../context/LanguageContext";
import { routes } from "../../lib/routes";

export const CertificationsTrustSection: React.FC = () => {
  const { t, certificationsData } = useLanguage();

  return (
    <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] font-mono block mb-1">
              {t("certsTrustEyebrow")}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
              {t("certsTrustTitle")}
            </h3>
          </div>
          <Link to={routes.certifications}>
            <Button variant="ghost" size="sm" withArrow>
              {t("certsTrustBtnViewAll")}
            </Button>
          </Link>
        </div>

        <StaggerChildren className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
          {certificationsData.slice(0, 4).map((cert, idx) => (
            <div
              key={cert.code}
              className="p-5 bg-white border border-slate-200 rounded-sm shadow-2xs space-y-2 hairline hover:-translate-y-1 transition-transform"
            >
              <div className="text-xs font-bold text-[#1E5EFF]">
                {cert.code}
              </div>
              <div className="text-sm font-bold text-[#0A1F44] font-sans">
                {cert.title}
              </div>
              <div className="text-[11px] text-slate-500">
                Auditor: {cert.issuer}
              </div>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
};