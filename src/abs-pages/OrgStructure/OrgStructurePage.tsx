import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets";
import { routes } from "../../lib/routes";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useLanguage } from "../../context/LanguageContext";
import { OrgChart } from "../../components/org/OrgChart";

export const OrgStructurePage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      <div className="relative py-20 bg-[#050B18] text-white bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url(${assets.about.hero})` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t("orgStructBadge")}</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t("orgStructHeroTitle")} <em className="accent-word accent-word--white">{t("orgStructHeroAccent")}</em>.
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">{t("orgStructHeroDesc")}</p>
        </div>
      </div>
      <OrgChart />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-0 bg-[#F5F7FA] text-center">
        <Link to={routes.teams}>
          <Button variant="primary" withArrow>{t("orgStructBtnTeams")}</Button>
        </Link>
      </div>
    </div>
  );
};