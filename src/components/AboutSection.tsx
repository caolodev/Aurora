import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { PageId } from "../types";
import { Reveal } from "./Reveal";
import { useLanguage } from "../context/LanguageContext";

interface AboutSectionProps {
  onNavigate: (page: PageId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const contentObj = {
    pt: {
      eyebrow: "QUEM SOMOS",
      title: "Experiência que atravessa o setor energético.",
      accentWord: "atravessa",
      desc: "A ABS (All Brokerage Solutions) é uma referência em agenciamento marítimo, gestão de frete e soluções logísticas integradas para a indústria de petróleo, gás e energias offshore. Combinamos rigor de engenharia, frota dedicada e conhecimento aprofundado dos regimes aduaneiros para garantir entregas pontuais e seguras nos ambientes mais exigentes.",
      safetyLabel: "Padrão de Segurança",
      safetyValue: "Zero Acidentes com Baixa (LTI)",
      safetyAudit: "Auditado 2026",
      year1Title: "Fundação & Início",
      year1Desc:
        "Início das operações de agenciamento e suporte a bases de apoio.",
      year2Title: "Expansão Offshore",
      year2Desc:
        "Frota de supply vessels e operações em águas ultra-profundas.",
      year3Title: "Liderança B2B",
      year3Desc: "Hubs internacionais e certificações integradas ISO & DNV.",
      cta: "Conheça a história e estrutura corporativa completa",
    },
    en: {
      eyebrow: "ABOUT US",
      title: "Experience that spans the energy sector.",
      accentWord: "spans",
      desc: "ABS (All Brokerage Solutions) is a reference in shipping agency, freight management, and integrated logistics solutions for the oil, gas, and offshore energy industries. We combine engineering rigor, a dedicated fleet, and in-depth knowledge of customs regimes to ensure timely and safe deliveries in the most demanding environments.",
      safetyLabel: "Safety Standard",
      safetyValue: "Zero Lost Time Injuries (LTI)",
      safetyAudit: "Audited 2026",
      year1Title: "Foundation & Incep.",
      year1Desc:
        "Beginning of agency operations and support to logistics bases.",
      year2Title: "Offshore Expansion",
      year2Desc: "Fleet of supply vessels and operations in ultra-deep waters.",
      year3Title: "B2B Leadership",
      year3Desc: "International hubs and integrated ISO & DNV certifications.",
      cta: "Learn about our history and full corporate structure",
    },
    fr: {
      eyebrow: "QUI SOMMES-NOUS",
      title: "Une expérience au service du secteur de l'énergie.",
      accentWord: "au service",
      desc: "ABS (All Brokerage Solutions) est une référence en agence maritime, gestion de fret et solutions logistiques intégrées pour l'industrie du pétrole, du gaz et des énergies offshore. Nous combinons rigueur d'ingénierie, flotte dédiée et connaissance approfondie des régimes douaniers pour garantir des livraisons sûres dans les environnements les plus exigeants.",
      safetyLabel: "Norme de Sécurité",
      safetyValue: "Zéro Accident avec Arrêt (LTI)",
      safetyAudit: "Audité 2026",
      year1Title: "Fondation & Début",
      year1Desc:
        "Début des opérations d'agence maritime et soutien aux bases de soutien.",
      year2Title: "Expansion Offshore",
      year2Desc:
        "Flotte de supply vessels et opérations en eaux ultra-profondes.",
      year3Title: "Leadership B2B",
      year3Desc: "Hubs internationaux et certifications intégrées ISO & DNV.",
      cta: "Découvrez notre histoire et notre structure d'entreprise complète",
    },
  };

  const content = contentObj[language] || contentObj["pt"];

  return (
    <section
      id="sobre-nos-section"
      className="py-20 lg:py-28 bg-white text-[#0A1F44]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Industrial Photography */}
          <Reveal as="div" className="lg:col-span-6 relative">
            <div className="relative overflow-hidden hairline group">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
                alt="Operações de Engenharia e Logística Portuária ABS"
                className="w-full h-[420px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Subtle Blue Tint Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/70 via-transparent to-transparent" />

              {/* Overlay Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-xl border border-slate-200/80 shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {content.safetyLabel}
                    </div>
                    <div className="text-sm font-extrabold text-[#0A1F44]">
                      {content.safetyValue}
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline-flex text-xs font-bold text-[#1E5EFF] bg-blue-50 px-2.5 py-1 rounded-md">
                  {content.safetyAudit}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Narrative & Institutional Milestones */}
          <Reveal
            as="div"
            delay={100}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Eyebrow */}
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-3">
              {content.eyebrow}
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0A1F44] leading-tight mb-6">
              Experiência que{" "}
              <em className="accent-word">{content.accentWord}</em> o setor
              energético.
            </h2>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed mb-8">
              {content.desc}
            </p>

            {/* 3 Institutional Milestones */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 pb-8 border-y border-slate-150">
              <div className="space-y-1">
                <div className="text-xl font-extrabold text-[#1E5EFF] font-mono">
                  2014
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                  {content.year1Title}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {content.year1Desc}
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-xl font-extrabold text-[#1E5EFF] font-mono">
                  2019
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                  {content.year2Title}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {content.year2Desc}
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-xl font-extrabold text-[#1E5EFF] font-mono">
                  2024+
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0A1F44]">
                  {content.year3Title}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {content.year3Desc}
                </p>
              </div>
            </div>

            {/* Navigation Button */}
            <div className="pt-8">
              <button
                onClick={() => onNavigate("about")}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1E5EFF] hover:text-[#0B3FD1] group transition-colors cursor-pointer"
              >
                <span>{content.cta}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
