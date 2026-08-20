import React, { useState } from "react";
import {
  ArrowRight,
  X,
  MapPin,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import type { PageId, ProjectCase } from "../types";
import { Reveal } from "./Reveal";
import { useLanguage } from "../context/LanguageContext";

interface ProjectsSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { language, projectCases } = useLanguage();
  const [selectedCase, setSelectedCase] = useState<ProjectCase | null>(null);

  const labels =
    {
      pt: {
        eyebrow: "CASOS DE SUCESSO & PROJETOS",
        title: "Execuções reais de alta complexidade técnica.",
        accentWord: "alta complexidade",
        btnAll: "Ver Todos os Estudos de Caso",
        cargoLabel: "Carga:",
        modalLoc: "Localização:",
        modalWeight: "Peso Total:",
        modalTimeline: "Prazo de Execução:",
        modalPerformance: "Desempenho:",
        modalNoIncidents: "Zero Incidentes",
        modalFraming: "Enquadramento da Operação",
        modalChallenge: "Desafio Crítico Encontrado",
        modalSolution: "Solução de Engenharia ABS",
        modalResult: "Resultado Final:",
        modalClose: "Fechar",
        modalPlanSimilar: "Planeie um Projeto Semelhante",
      },
      en: {
        eyebrow: "SUCCESS CASES & PROJECTS",
        title: "Real executions of high technical complexity.",
        accentWord: "high complexity",
        btnAll: "View All Case Studies",
        cargoLabel: "Cargo:",
        modalLoc: "Location:",
        modalWeight: "Total Weight:",
        modalTimeline: "Execution Timeline:",
        modalPerformance: "Performance:",
        modalNoIncidents: "Zero Incidents",
        modalFraming: "Operation Framing",
        modalChallenge: "Critical Challenge Encountered",
        modalSolution: "ABS Engineering Solution",
        modalResult: "Final Result:",
        modalClose: "Close",
        modalPlanSimilar: "Plan a Similar Project",
      },
      fr: {
        eyebrow: "CAS DE SUCCÈS & PROJETS",
        title: "Exécutions réelles de haute complexité technique.",
        accentWord: "haute complexité",
        btnAll: "Voir tous les cas d'étude",
        cargoLabel: "Cargaison :",
        modalLoc: "Localisation :",
        modalWeight: "Poids Total :",
        modalTimeline: "Délai d'exécution :",
        modalPerformance: "Performance :",
        modalNoIncidents: "Zéro Incident",
        modalFraming: "Cadre de l'opération",
        modalChallenge: "Défi Critique Rencontré",
        modalSolution: "Solution d'Ingénierie ABS",
        modalResult: "Résultat Final :",
        modalClose: "Fermer",
        modalPlanSimilar: "Planifier un projet similaire",
      },
    }[language] || labels["pt"];

  return (
    <section
      id="projetos-section"
      className="py-20 lg:py-28 bg-white text-[#0A1F44]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-3">
              {labels.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A1F44] leading-tight">
              Execuções reais de{" "}
              <em className="accent-word">{labels.accentWord}</em> técnica.
            </h2>
          </div>
          <button
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E5EFF] hover:text-[#0B3FD1] transition-colors cursor-pointer"
          >
            <span>{labels.btnAll}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>

        {/* 3 Large Case Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectCases.map((item, idx) => (
            <Reveal
              as="div"
              delay={(idx % 3) * 80}
              key={item.id}
              onClick={() => setSelectedCase(item)}
              className="group relative h-[460px] overflow-hidden shadow-lg cursor-pointer transition-all duration-300 hover:brightness-105 hairline"
            >
              {/* Background Real Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Engineered Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071329]/95 via-[#071329]/60 to-transparent" />

              {/* Top Category Badge */}
              <div className="absolute top-6 left-6 z-10">
                <span className="px-3 py-1 rounded-md bg-[#1E5EFF] text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  {item.badge}
                </span>
              </div>

              {/* Overlaid Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 z-10 flex flex-col justify-end text-white">
                <div className="flex items-center gap-2 text-xs text-blue-300 font-medium mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug group-hover:text-blue-200 transition-colors">
                  {item.title}
                </h3>

                <div className="text-xs text-slate-300 mb-4 line-clamp-2">
                  <strong className="text-white">{labels.cargoLabel}</strong>{" "}
                  {item.cargoType} ({item.weight})
                </div>

                <div className="pt-3 border-t border-white/20 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-400">
                    {item.result}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/20 group-hover:bg-[#1E5EFF] text-white flex items-center justify-center transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Detailed Modal */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1F44]/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="relative h-60 bg-[#0A1F44]">
              <img
                src={selectedCase.image}
                alt={selectedCase.title}
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="px-2.5 py-1 rounded bg-[#1E5EFF] text-[10px] font-bold uppercase tracking-wider">
                  {selectedCase.category}
                </span>
                <h3 className="text-2xl font-bold text-white mt-2">
                  {selectedCase.title}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-[#0A1F44]">
              {/* Key Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                <div>
                  <div className="text-slate-500 font-medium">
                    {labels.modalLoc}
                  </div>
                  <div className="font-bold text-[#0A1F44] mt-0.5">
                    {selectedCase.location}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 font-medium">
                    {labels.modalWeight}
                  </div>
                  <div className="font-bold text-[#1E5EFF] font-mono mt-0.5">
                    {selectedCase.weight}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 font-medium">
                    {labels.modalTimeline}
                  </div>
                  <div className="font-bold text-[#0A1F44] mt-0.5">
                    {selectedCase.timeline}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 font-medium">
                    {labels.modalPerformance}
                  </div>
                  <div className="font-bold text-emerald-600 mt-0.5">
                    {labels.modalNoIncidents}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  {labels.modalFraming}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedCase.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-red-50/60 p-4 rounded-xl border border-red-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-red-700 mb-1.5">
                    {labels.modalChallenge}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedCase.challenge}
                  </p>
                </div>

                <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1E5EFF] mb-1.5">
                    {labels.modalSolution}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedCase.solution}
                  </p>
                </div>
              </div>

              <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="text-xs font-semibold text-emerald-900">
                  <strong className="font-bold">{labels.modalResult}</strong>{" "}
                  {selectedCase.result}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedCase(null)}
                  className="px-5 py-2.5 border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  {labels.modalClose}
                </button>
                <button
                  onClick={() => {
                    setSelectedCase(null);
                    onOpenQuote();
                  }}
                  className="px-6 py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  {labels.modalPlanSimilar}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
