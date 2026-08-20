import React, { useState } from "react";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import type { PageId } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { t, language, projectCases } = useLanguage();
  const [filter, setFilter] = useState<string>("all");

  const getFilterLabel = (f: string) => {
    if (f === "all") {
      if (language === "en") return "All";
      if (language === "fr") return "Tous";
      return "Todos";
    }
    return f;
  };

  const categories = ["all", "Offshore", "Heavy Lift", "Hot-Shot"];

  const filteredCases =
    filter === "all"
      ? projectCases
      : projectCases.filter((c) => c.category === filter);

  return (
    <div className="bg-white text-[#0A1F44]">
      {/* Header */}
      <section className="bg-[#0A1F44] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-3">
              {t("projectsSecEyebrow")}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              {t("projectsSecTitle")}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              {t("projectsSecSubtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filter === cat
                  ? "bg-[#1E5EFF] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {getFilterLabel(cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {filteredCases.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8"
            >
              <div className="lg:col-span-5 relative rounded-xl overflow-hidden h-64 sm:h-80">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#1E5EFF] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                  {item.badge}
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1E5EFF]" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A1F44] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200 mb-4">
                    <div>
                      <span className="text-slate-500 font-medium">
                        {t("projectCargo")} & {t("projectWeight")}
                      </span>
                      <div className="font-bold text-[#0A1F44] mt-0.5">
                        {item.cargoType} ({item.weight})
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium">
                        {t("projectTimeline")}:
                      </span>
                      <div className="font-bold text-[#1E5EFF] mt-0.5">
                        {item.timeline}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item.result}</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={onOpenQuote}
                    className="px-5 py-2.5 bg-[#0A1F44] hover:bg-[#1E5EFF] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>{t("aboutCtaBtn")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
