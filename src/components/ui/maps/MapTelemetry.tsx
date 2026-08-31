import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio, Anchor, Globe, Compass, Building2, Users } from "lucide-react";
import { MapLocation, MapRoute } from "../../../types/geography";
import { useLanguage } from "../../../context/LanguageContext";

export const MapTelemetry: React.FC<{
  selectedHub: MapLocation | null;
  activeRoute: MapRoute | null;
  totalHubs: number;
  totalCountries: number;
  totalRoutes: number;
  onClearHub: () => void;
}> = ({ selectedHub, activeRoute, totalHubs, totalCountries, totalRoutes, onClearHub }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full lg:w-[340px] shrink-0 flex flex-col gap-3">
      {/* Corridor in focus - sem rounded, borda mínima */}
      <div className="bg-white border-t border-slate-200 p-4 text-left relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Radio className="w-3 h-3 text-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
              {t("absMapCorridorFocus")}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {activeRoute ? (
              <motion.div
                key={activeRoute.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-3"
              >
                <div className="text-sm font-bold text-[#0A1F44] leading-tight">
                  {activeRoute.label}
                </div>
                <div className="text-[11px] text-slate-500 font-mono leading-relaxed">
                  {activeRoute.name}
                </div>
                <div className="h-px bg-slate-200" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">{t("absMapCargoProfile")}</div>
                  <div className="text-xs font-semibold text-[#0A1F44] leading-snug">{activeRoute.cargoType}</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">{t("absMapOperationalMode")}</div>
                  <div className="text-xs font-mono font-bold text-emerald-600">{activeRoute.frequency}</div>
                </div>
                <div
                  className="w-full h-1.5 overflow-hidden bg-slate-100"
                  style={{ backgroundColor: `${activeRoute.color}14` }}
                >
                  <div className="h-full" style={{ width: "68%", background: activeRoute.color }} />
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 text-center"
              >
                <Compass className="w-6 h-6 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-400 font-mono leading-relaxed">{t("absMapSelectHint")}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Selected hub detail - sem rounded */}
      <AnimatePresence>
        {selectedHub && (
          <motion.div
            initial={{ opacity: 0, y: 12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            transition={{ duration: 0.28 }}
            className="bg-white border-t border-slate-200 p-4 text-left overflow-hidden"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-slate-50 border border-slate-200 flex items-center justify-center">
                  {selectedHub.type === "port" ? <Anchor className="w-3.5 h-3.5 text-[#D4AF37]" /> : selectedHub.type === "office" ? <Building2 className="w-3.5 h-3.5 text-[#1E5EFF]" /> : <Users className="w-3.5 h-3.5 text-emerald-600" />}
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase text-[#1E5EFF]">{selectedHub.countryCode} · {selectedHub.type}</div>
                  <div className="text-xs font-bold text-[#0A1F44] leading-tight">{selectedHub.name}</div>
                </div>
              </div>
              <button onClick={onClearHub} className="text-[10px] font-mono text-slate-400 hover:text-[#0A1F44] px-2 py-1 bg-slate-50">
                ×
              </button>
            </div>
            {selectedHub.role && <div className="text-xs font-mono font-semibold text-[#D4AF37] mb-1.5">{selectedHub.role}</div>}
            <p className="text-xs text-slate-500 leading-relaxed mb-2">{selectedHub.description}</p>
            {selectedHub.facilities && (
              <div className="space-y-1">
                {selectedHub.facilities.slice(0, 3).map((f, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600 font-mono bg-slate-50 px-2.5 py-1.5">
                    <span className="w-1 h-1 bg-[#1E5EFF] mt-1.5 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom indicators - sem rounded, sem borda excessiva */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white border-t border-slate-200 p-2.5 text-center">
          <div className="text-[10px] font-mono uppercase text-slate-400">{t("absMapActiveRoutes")}</div>
          <div className="text-lg font-bold text-[#1E5EFF] font-mono">{String(totalRoutes).padStart(2, "0")}</div>
        </div>
        <div className="bg-white border-t border-slate-200 p-2.5 text-center">
          <div className="text-[10px] font-mono uppercase text-slate-400">{t("absMapGlobalHubs")}</div>
          <div className="text-lg font-bold text-[#0A1F44] font-mono">{String(totalHubs).padStart(2, "0")}</div>
        </div>
        <div className="bg-white border-t border-slate-200 p-2.5 text-center">
          <div className="text-[10px] font-mono uppercase text-slate-400">{t("absMapCountries")}</div>
          <div className="text-lg font-bold text-[#D4AF37] font-mono">{String(totalCountries).padStart(2, "0")}</div>
        </div>
      </div>
    </div>
  );
};
