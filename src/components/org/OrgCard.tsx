import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

type OrgLevel = "strategic" | "executive" | "department";
type IconType = React.ComponentType<{ size?: number; strokeWidth?: number }>;
type ViewMode = "vertical" | "horizontal";

interface OrgUnit {
  id: string;
  title: string;
  person?: string;
  photo?: string;
  description: string;
  level: OrgLevel;
  icon: IconType;
  children?: OrgUnit[];
}

const LEVEL_LABEL_KEY: Record<OrgLevel, string> = {
  strategic: "orgStructLevelStrategicLabel",
  executive: "orgStructLevelExecutiveLabel",
  department: "orgStructLevelDepartmentLabel",
};

const LEVEL_CARD_CLASS_VERTICAL: Record<OrgLevel, string> = {
  strategic: "bg-[#0A1F44] border-[#D4AF37]/40 text-white w-full max-w-[560px] min-h-[148px]",
  executive: "bg-[#1E5EFF] border-blue-300/30 text-white w-full max-w-[560px] min-h-[148px]",
  department: "bg-white border-slate-200 text-[#0A1F44] w-full max-w-[560px] min-h-[140px]",
};

const LEVEL_CARD_CLASS_HORIZONTAL: Record<OrgLevel, string> = {
  strategic: "bg-[#0A1F44] border-[#D4AF37]/40 text-white w-[280px] min-h-[152px]",
  executive: "bg-[#1E5EFF] border-blue-300/30 text-white w-[260px] min-h-[152px]",
  department: "bg-white border-slate-200 text-[#0A1F44] w-[232px] min-h-[152px]",
};

function getInitials(name: string): string {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export const OrgCard: React.FC<{
  unit: OrgUnit;
  hasChildren: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  reduceMotion: boolean;
  viewMode: ViewMode;
  iconMap: Record<string, IconType>;
}> = ({ unit, hasChildren, isExpanded, onToggle, reduceMotion, viewMode, iconMap }) => {
  const { t } = useLanguage();
  const Icon = (iconMap[unit.icon as unknown as string] as IconType) || (unit.icon as IconType);
  const isDept = unit.level === "department";
  const hasNamedLeader = !!unit.person && unit.person !== t("orgStructToBeDefined");
  const isUnassigned = unit.person === t("orgStructToBeDefined");
  const childCount = unit.children?.length ?? 0;
  const levelClass = viewMode === "vertical" ? LEVEL_CARD_CLASS_VERTICAL[unit.level] : LEVEL_CARD_CLASS_HORIZONTAL[unit.level];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!hasChildren) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <div
      role={hasChildren ? "button" : undefined}
      tabIndex={hasChildren ? 0 : undefined}
      aria-expanded={hasChildren ? isExpanded : undefined}
      aria-controls={hasChildren ? `branch-${unit.id}` : undefined}
      onClick={hasChildren ? onToggle : undefined}
      onKeyDown={hasChildren ? handleKeyDown : undefined}
      className={`org-card relative text-left rounded-lg border shadow-sm p-4 flex flex-col
        ${levelClass}
        ${hasChildren ? "cursor-pointer hover:shadow-md hover:border-[#1E5EFF]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5EFF] focus-visible:ring-offset-2 transition-all" : ""}
      `}
    >
      <div className="flex items-start gap-3 mb-2.5">
        <div
          className={
            isDept
              ? "shrink-0 w-11 h-11 rounded-full bg-slate-100 text-[#1E5EFF] flex items-center justify-center overflow-hidden"
              : "shrink-0 w-11 h-11 rounded-full bg-white/10 ring-2 ring-white/20 text-white flex items-center justify-center overflow-hidden"
          }
        >
          {hasNamedLeader ? (
            unit.photo ? (
              <img src={unit.photo} alt={unit.person} className="w-full h-full object-cover" />
            ) : (
              <span className="text-[13px] font-bold">{getInitials(unit.person as string)}</span>
            )
          ) : (
            <Icon size={18} strokeWidth={1.6} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className={`text-[10px] font-mono font-semibold uppercase tracking-widest ${isDept ? "text-[#1E5EFF]" : "text-white/70"}`}>
            {t(LEVEL_LABEL_KEY[unit.level])}
          </div>
          <div className="font-bold text-[13px] leading-tight">{unit.title}</div>
          {hasChildren && (
            <div className={`text-[11px] font-medium mt-0.5 ${isDept ? "text-slate-400" : "text-white/60"}`}>
              {childCount} {childCount === 1 ? t("orgStructTeamSingular") : t("orgStructTeamPlural")} · {isExpanded ? t("orgStructCollapse") : t("orgStructExpand")}
            </div>
          )}
        </div>
        {hasChildren && (
          <motion.button
            type="button"
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            aria-expanded={isExpanded}
            aria-controls={`branch-${unit.id}`}
            aria-label={isExpanded ? `${t("orgStructAriaCollapse")} ${unit.title}` : `${t("orgStructAriaExpand")} ${unit.title}`}
            className="org-card__toggle shrink-0 w-9 h-9 rounded-full bg-white border border-slate-200 text-[#1E5EFF] flex items-center justify-center shadow-sm hover:bg-slate-50 hover:border-[#1E5EFF]/30 -mr-1 -mt-1"
            whileHover={reduceMotion ? undefined : { scale: 1.06 }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          >
            <motion.span className="flex items-center justify-center" animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeInOut" }}>
              <ChevronDown size={16} strokeWidth={2.2} />
            </motion.span>
          </motion.button>
        )}
      </div>
      {unit.person && (
        <div className={`text-xs font-medium mb-1.5 ${isDept ? "text-slate-600" : "text-white/90"}`}>
          {isUnassigned ? "Indefinido" : unit.person}
        </div>
      )}
      <p className={`text-xs leading-relaxed flex-1 ${isDept ? "text-slate-500" : "text-white/70"}`}>
        {unit.description}
      </p>
    </div>
  );
};