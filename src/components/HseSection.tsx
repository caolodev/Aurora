import React from "react";
import {
  ShieldCheck,
  AlertTriangle,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import type { PageId } from "../types";
import { Reveal } from "./Reveal";
import { useLanguage } from "../context/LanguageContext";

interface HseSectionProps {
  onNavigate: (page: PageId) => void;
}

export const HseSection: React.FC<HseSectionProps> = ({ onNavigate }) => {
  const { language, certificationsData } = useLanguage();

  const labels =
    {
      pt: {
        eyebrow: "SEGURANÇA & COMPLIANCE",
        title: "Padrões internacionais e tolerância zero a incidentes.",
        accentWord: "tolerância zero",
        desc: "As nossas operações são regidas por rigorosos sistemas de gestão integrada de Qualidade, Saúde, Segurança e Meio Ambiente (QHSE).",
        auditor: "Auditor:",
        pillar1Title: "Stop Work Authority (SWA)",
        pillar1Text:
          "Todos os colaboradores e contratados têm autoridade e dever incondicional de interromper qualquer manobra perigosa sem receio de penalização.",
        pillar2Title: "Journey Management (JMP)",
        pillar2Text:
          "Nenhuma viagem terrestre ou marítima tem início sem plano formal aprovado, avaliação de rota e checklist de prontidão física e mecânica.",
        pillar3Title: "Prevenção Ambiental Marinha",
        pillar3Text:
          "Planos de resposta a derrames (SOPEP), contenção secundária em todas as unidades de carga e descarte sustentável de resíduos oleosos.",
        quote:
          "“Segurança não é um valor declarado — faz parte do processo operacional.”",
        quoteLabel: "POLÍTICA INTEGRADA DE HSE DA ABS",
        btnPolicy: "Consultar Manuais & Política de Sustentabilidade Completa",
      },
      en: {
        eyebrow: "SAFETY & COMPLIANCE",
        title: "International standards and zero tolerance for incidents.",
        accentWord: "zero tolerance",
        desc: "Our operations are governed by rigorous integrated Quality, Health, Safety, and Environment (QHSE) management systems.",
        auditor: "Auditor:",
        pillar1Title: "Stop Work Authority (SWA)",
        pillar1Text:
          "All employees and contractors have unconditional authority and duty to halt any hazardous maneuver without fear of reprisal.",
        pillar2Title: "Journey Management (JMP)",
        pillar2Text:
          "No road or sea trip begins without an approved formal plan, route assessment, and physical/mechanical readiness checklist.",
        pillar3Title: "Marine Environmental Prevention",
        pillar3Text:
          "Spill response plans (SOPEP), secondary containment on all cargo units, and sustainable disposal of oily waste.",
        quote:
          "“Safety is not a declared value — it is part of the operational process.”",
        quoteLabel: "ABS INTEGRATED HSE POLICY",
        btnPolicy: "Consult Manuals & Full Sustainability Policy",
      },
      fr: {
        eyebrow: "SÉCURITÉ & CONFORMITÉ",
        title: "Normes internationales et tolérance zéro pour les incidents.",
        accentWord: "tolérance zéro",
        desc: "Nos opérations sont régies par des systèmes rigoureux de gestion intégrée de la Qualité, de la Santé, de la Sécurité et de l'Environnement (QHSE).",
        auditor: "Auditeur :",
        pillar1Title: "Stop Work Authority (SWA)",
        pillar1Text:
          "Tous les employés et sous-traitants ont l'autorité et le devoir inconditionnel d'interrompre toute manœuvre dangereuse sans crainte de pénalité.",
        pillar2Title: "Journey Management (JMP)",
        pillar2Text:
          "Aucun trajet terrestre ou maritime ne débute sans plan formel approuvé, évaluation d'itinéraire et check-list de préparation physique et mécanique.",
        pillar3Title: "Prévention Environnementale Marine",
        pillar3Text:
          "Plans de réponse aux déversements (SOPEP), confinement secondaire sur toutes les unités de chargement et élimination durable des déchets huileux.",
        quote:
          "« La sécurité n'est pas une valeur déclarée — elle fait partie du processus opérationnel. »",
        quoteLabel: "POLITIQUE HSE INTÉGRÉE ABS",
        btnPolicy:
          "Consulter les manuels & la politique complète de durabilité",
      },
    }[language] || labels["pt"];

  return (
    <section
      id="hse-section"
      className="py-20 lg:py-28 bg-[#0A1F44] text-white relative z-20 overflow-hidden"
    >
      {/* Background Decorative Blueprint Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-3">
            {labels.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
            Padrões internacionais e{" "}
            <em className="accent-word accent-word--white">
              {labels.accentWord}
            </em>{" "}
            a incidentes.
          </h2>
          <p className="text-base text-slate-300 font-normal leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* 4 Certification Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certificationsData.slice(0, 4).map((cert, idx) => (
            <Reveal
              as="div"
              delay={idx * 70}
              key={idx}
              className="bg-white/5 hover:bg-white/10 hairline-light hover:border-[#38B6FF]/50 p-6 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-400/30 text-[#38B6FF] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#38B6FF] mb-1">
                  {cert.category}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-mono">
                  {cert.code}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                <span>{labels.auditor}</span>
                <span className="font-semibold text-white">{cert.issuer}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3 Core HSE Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white/5 p-6 hairline-light">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">
                {labels.pillar1Title}
              </h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {labels.pillar1Text}
            </p>
          </div>

          <div className="bg-white/5 p-6 hairline-light">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center font-bold">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">
                {labels.pillar2Title}
              </h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {labels.pillar2Text}
            </p>
          </div>

          <div className="bg-white/5 p-6 hairline-light">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">
                {labels.pillar3Title}
              </h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {labels.pillar3Text}
            </p>
          </div>
        </div>

        {/* Mandatory Centered Key Statement */}
        <Reveal className="text-center max-w-3xl mx-auto pt-6 border-t border-white/10">
          <blockquote className="text-xl sm:text-2xl font-bold tracking-tight text-white italic leading-snug mb-3">
            {labels.quote}
          </blockquote>
          <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-6">
            {labels.quoteLabel}
          </div>
          <button
            onClick={() => onNavigate("hse")}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#38B6FF] transition-colors cursor-pointer"
          >
            <span>{labels.btnPolicy}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};
