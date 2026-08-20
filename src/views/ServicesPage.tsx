import React from "react";
import {
  ArrowRight,
  Check,
  Ship,
  Truck,
  Boxes,
  Weight,
  Warehouse,
  Zap,
} from "lucide-react";
import type { PageId } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: (serviceId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { t, servicesData } = useLanguage();

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Ship":
        return <Ship className="w-6 h-6" />;
      case "Truck":
        return <Truck className="w-6 h-6" />;
      case "Boxes":
        return <Boxes className="w-6 h-6" />;
      case "Weight":
        return <Weight className="w-6 h-6" />;
      case "Warehouse":
        return <Warehouse className="w-6 h-6" />;
      case "Zap":
        return <Zap className="w-6 h-6" />;
      default:
        return <Ship className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-white text-[#0A1F44]">
      {/* Page Header */}
      <section className="bg-[#0A1F44] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-3">
              {t("servicesSecEyebrow")}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              {t("servicesSecTitle")}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              {t("servicesSecSubtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Services List with Detailed Technical Breakdowns */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {servicesData.map((service, index) => (
          <div
            key={service.id}
            id={service.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm ${
              index % 2 === 1 ? "bg-slate-50/70" : "bg-white"
            }`}
          >
            {/* Image Column */}
            <div
              className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}
            >
              <div className="relative rounded-xl overflow-hidden shadow-md h-72 sm:h-80 group">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-md text-xs font-mono font-bold text-[#0A1F44]">
                  SERVIÇO {service.number}
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div
              className={`lg:col-span-7 space-y-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1E5EFF] flex items-center justify-center">
                  {getServiceIcon(service.iconName)}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1F44]">
                  {service.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.fullDesc}
              </p>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Capacidades & Escopo Operacional:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-700 bg-white p-2 rounded-lg border border-slate-200"
                    >
                      <Check className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-bold text-slate-500 mr-2">
                  {t("standardsLabel")}
                </span>
                {service.standards.map((std, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-blue-50 text-[#1E5EFF] text-xs font-semibold border border-blue-100"
                  >
                    {std}
                  </span>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => onOpenQuote(service.id)}
                  className="px-6 py-3 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t("btnQuoteService")}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
