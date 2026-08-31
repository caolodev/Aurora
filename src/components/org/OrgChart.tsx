import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Crown, FileText, ShieldCheck, Users, Building2, Workflow, Landmark, Cpu, BadgeCheck, Handshake, Warehouse, Home, Ship, Plane, Ticket, Container, FolderKanban, Truck, Wallet, Calculator, PiggyBank, ReceiptText, Maximize2, Minimize2, RotateCcw, Rows3, StretchHorizontal, MoveHorizontal,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { OrgCard } from "./OrgCard";

type ViewMode = "vertical" | "horizontal";
type IconType = React.ComponentType<{ size?: number; strokeWidth?: number }>;
type OrgLevel = "strategic" | "executive" | "department";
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

const ICON_MAP: Record<string, IconType> = {
  Crown, FileText, ShieldCheck, Users, Building2, Workflow, Landmark, Cpu, BadgeCheck, Handshake, Warehouse, Home, Ship, Plane, Ticket, Container, FolderKanban, Truck, Wallet, Calculator, PiggyBank, ReceiptText,
};

function collectBranchIds(unit: any): string[] {
  if (!unit.children || unit.children.length === 0) return [];
  return [unit.id, ...unit.children.flatMap((c: any) => collectBranchIds(c))];
}

const OrgBranch: React.FC<{
  unit: OrgUnit;
  expandedIds: Set<string>;
  onToggle: (id: string) => void;
  reduceMotion: boolean;
  viewMode: ViewMode;
}> = ({ unit, expandedIds, onToggle, reduceMotion, viewMode }) => {
  const hasChildren = !!unit.children && unit.children.length > 0;
  const isExpanded = hasChildren && expandedIds.has(unit.id);
  const iconMap = ICON_MAP as any;
  // map string icon from data to component
  const mappedUnit = { ...unit, icon: iconMap[unit.icon as unknown as string] || unit.icon } as any;

  return (
    <li>
      <OrgCard unit={mappedUnit} hasChildren={hasChildren} isExpanded={isExpanded} onToggle={() => onToggle(unit.id)} reduceMotion={reduceMotion} viewMode={viewMode} iconMap={ICON_MAP} />
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.ul key="branch" id={`branch-${unit.id}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.4, 0, 0.2, 1] }} style={{ overflow: "hidden" }}>
            {unit.children!.map((child) => (
              <OrgBranch key={child.id} unit={child as OrgUnit} expandedIds={expandedIds} onToggle={onToggle} reduceMotion={reduceMotion} viewMode={viewMode} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

export const OrgChart: React.FC = () => {
  const { t, orgData } = useLanguage();
  const reduceMotion = !!useReducedMotion();
  const treeScrollRef = useRef<HTMLDivElement>(null);

  const allBranchIds = useMemo(() => collectBranchIds(orgData), [orgData]);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(["md"]));
  const [viewMode, setViewMode] = useState<ViewMode>("vertical");
  const [resetKey, setResetKey] = useState(0);

  const isAllExpanded = allBranchIds.length > 0 && allBranchIds.every((id) => expandedIds.has(id));
  const isAllCollapsed = expandedIds.size === 0;

  const toggle = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const expandAll = () => { if (!isAllExpanded) setExpandedIds(new Set(allBranchIds)); };
  const collapseAll = () => { if (!isAllCollapsed) setExpandedIds(new Set()); };
  const resetView = () => {
    setExpandedIds(new Set(["md"]));
    setResetKey((k) => k + 1);
    if (viewMode === "horizontal") {
      treeScrollRef.current?.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
    } else {
      treeScrollRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const btnBase = "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide px-4 py-2.5 rounded-lg border transition-colors select-none";
  const btnActive = "border-[#1E5EFF]/30 text-[#1E5EFF] bg-white hover:bg-[#1E5EFF]/10";
  const btnDone = "border-[#1E5EFF]/15 text-[#1E5EFF]/40 bg-[#1E5EFF]/[0.03] cursor-default";
  const hoverLift = reduceMotion ? undefined : { scale: 1.05, y: -2 };
  const tapPress = reduceMotion ? undefined : { scale: 0.95 };
  const spring = { type: "spring" as const, stiffness: 400, damping: 22 };

  return (
    <section className="py-12 lg:py-16 bg-[#F5F7FA]">
      <style>{ORG_TREE_CSS}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-10">
          <div className="text-left space-y-3 max-w-[560px] shrink-0">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">{t("orgStructFlowEyebrow")}</span>
            <h2 className="text-3xl font-bold tracking-tight text-[#0A1F44] leading-tight">{t("orgStructFlowTitle")}</h2>
            <p className="text-sm text-slate-500 leading-relaxed">{t("orgStructFlowDesc")}</p>
            <div className="flex items-center gap-3 flex-wrap text-[11px] font-medium text-slate-600 pt-2 border-t border-slate-200/70 mt-4">
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#0A1F44] border border-[#D4AF37]/30 inline-block" />{t("orgStructLegendStrategic")}</span>
              <span className="w-px h-3 bg-slate-200 hidden sm:inline-block" />
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#1E5EFF] inline-block" />{t("orgStructLegendExecutive")}</span>
              <span className="w-px h-3 bg-slate-200 hidden sm:inline-block" />
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-white border border-slate-200 inline-block" />{t("orgStructLegendDepartment")}</span>
              <span className="w-px h-3 bg-slate-200 hidden sm:inline-block" />
              <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-slate-50 border border-dashed border-slate-300 inline-block" />{t("orgStructLegendOpen")}</span>
            </div>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3 lg:pt-1 w-full lg:w-auto">
            <div className="hidden lg:flex items-center gap-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 mr-1">{t("orgStructViewLabel")}</span>
              <div className="inline-flex items-center p-1 rounded-full bg-white border border-slate-200 shadow-sm">
                <button type="button" onClick={() => setViewMode("vertical")} aria-pressed={viewMode === "vertical"} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${viewMode === "vertical" ? "bg-[#0A1F44] text-white shadow" : "text-slate-500 hover:text-[#0A1F44] hover:bg-slate-50"}`}>
                  <Rows3 size={14} strokeWidth={1.8} />{t("orgStructViewVertical")}
                </button>
                <button type="button" onClick={() => setViewMode("horizontal")} aria-pressed={viewMode === "horizontal"} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${viewMode === "horizontal" ? "bg-[#0A1F44] text-white shadow" : "text-slate-500 hover:text-[#0A1F44] hover:bg-slate-50"}`}>
                  <StretchHorizontal size={14} strokeWidth={1.8} />{t("orgStructViewHorizontal")}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap lg:justify-end">
              <motion.button type="button" onClick={expandAll} disabled={isAllExpanded} whileHover={isAllExpanded || reduceMotion ? undefined : hoverLift} whileTap={isAllExpanded || reduceMotion ? undefined : tapPress} transition={spring} className={`${btnBase} ${isAllExpanded ? btnDone : btnActive}`}>
                <motion.span animate={isAllExpanded ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeInOut" }} className="flex items-center justify-center"><Maximize2 size={14} strokeWidth={1.8} /></motion.span>{t("orgStructExpandAll")}
              </motion.button>
              <motion.button type="button" onClick={collapseAll} disabled={isAllCollapsed} whileHover={isAllCollapsed || reduceMotion ? undefined : hoverLift} whileTap={isAllCollapsed || reduceMotion ? undefined : tapPress} transition={spring} className={`${btnBase} ${isAllCollapsed ? btnDone : btnActive}`}>
                <motion.span animate={isAllCollapsed ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeInOut" }} className="flex items-center justify-center"><Minimize2 size={14} strokeWidth={1.8} /></motion.span>{t("orgStructCollapseAll")}
              </motion.button>
              <motion.button type="button" onClick={resetView} whileHover={reduceMotion ? undefined : hoverLift} whileTap={reduceMotion ? undefined : tapPress} transition={spring} className={`${btnBase} border-slate-300 text-slate-500 bg-white hover:bg-slate-100`}>
                <motion.span key={resetKey} initial={reduceMotion ? undefined : { rotate: 0 }} animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }} transition={{ duration: 0.5, ease: "easeInOut" }} className="flex items-center justify-center"><RotateCcw size={14} strokeWidth={1.8} /></motion.span>{t("orgStructReset")}
              </motion.button>
            </div>
            {viewMode === "horizontal" && (
              <div className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 bg-white border border-slate-200 rounded-full px-3 py-1.5">
                <MoveHorizontal size={14} strokeWidth={1.8} /><span>{t("orgStructDragHint")}</span><span className="animate-pulse">→</span>
              </div>
            )}
          </div>
        </div>
        <div className="h-px bg-slate-200/60 w-full" />
        <div className={`org-tree-wrap ${viewMode === "vertical" ? "org-tree-wrap--vertical" : "org-tree-wrap--horizontal"}`} ref={treeScrollRef}>
          <div className={`org-tree ${viewMode === "vertical" ? "org-tree--vertical" : "org-tree--horizontal"}`}>
            <ul><OrgBranch unit={orgData as OrgUnit} expandedIds={expandedIds} onToggle={toggle} reduceMotion={reduceMotion} viewMode={viewMode} /></ul>
          </div>
        </div>
        <p className="text-[11px] text-slate-400 text-center">{viewMode === "vertical" ? t("orgStructTipVertical") : t("orgStructTipHorizontal")}</p>
      </div>
    </section>
  );
};

const ORG_TREE_CSS = `
.org-tree-wrap--vertical{overflow:visible;padding-bottom:8px;position:relative;}
.org-tree--vertical{display:block;max-width:640px;margin:0 auto;text-align:center;}
.org-tree--vertical ul{position:relative;display:flex;flex-direction:column;align-items:center;gap:0;padding:0;}
.org-tree--vertical li{display:flex;flex-direction:column;align-items:center;list-style:none;position:relative;width:100%;padding:16px 0 0 0;}
.org-tree--vertical ul ul{position:relative;width:100%;padding-left:20px;margin-left:20px;border-left:2px solid #E2E8F0;gap:14px;padding-top:14px;align-items:stretch;}
.org-tree--vertical ul ul li{position:relative;align-items:stretch;}
.org-tree--vertical ul ul li::before{content:"";position:absolute;left:-20px;top:32px;width:20px;height:2px;background:#E2E8F0;}
.org-tree--vertical ul ul li::after{ display:none; }
.org-tree--vertical li::before,.org-tree--vertical li::after,.org-tree--vertical ul ul::before{ display:none; }
.org-tree--vertical .org-card{width:100% !important;max-width:560px !important;margin:0 auto;}
.org-tree-wrap--horizontal{overflow-x:auto;overflow-y:hidden;padding-bottom:24px;position:relative;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#CBD5E1 transparent;}
.org-tree-wrap--horizontal::-webkit-scrollbar{ height:6px; }
.org-tree-wrap--horizontal::-webkit-scrollbar-thumb{ background:#CBD5E1; border-radius:999px; }
.org-tree--horizontal{ display:inline-block; min-width:100%; text-align:center; }
.org-tree--horizontal ul{padding-top:40px;position:relative;display:flex;justify-content:center;}
.org-tree--horizontal li{display:flex;flex-direction:column;align-items:center;list-style:none;position:relative;padding:40px 10px 0 10px;}
.org-tree--horizontal li::before,.org-tree--horizontal li::after{content:"";position:absolute;top:0;right:50%;width:50%;height:40px;border-top:2px solid #CBD5E1;}
.org-tree--horizontal li::after{right:auto;left:50%;border-left:2px solid #CBD5E1;}
.org-tree--horizontal li:only-child::before,.org-tree--horizontal li:only-child::after{ display:none; }
.org-tree--horizontal li:only-child{ padding-top:0; }
.org-tree--horizontal li:first-child::before,.org-tree--horizontal li:last-child::after{ border:0 none; }
.org-tree--horizontal li:last-child::before{border-right:2px solid #CBD5E1;border-radius:0 6px 0 0;}
.org-tree--horizontal li:first-child::after{ border-radius:6px 0 0 0; }
.org-tree--horizontal ul ul::before{content:"";position:absolute;top:0;left:50%;width:0;height:40px;border-left:2px solid #CBD5E1;}
.org-tree--horizontal .org-card{ margin:0; }
.org-card__toggle{ cursor:pointer; }
.org-card__toggle:focus-visible{ outline:2px solid #1E5EFF; outline-offset:2px; }
.org-card:focus-visible{ outline:none; }
@media (max-width: 1024px){
  .org-tree-wrap--horizontal{overflow:visible;overflow-x:hidden;padding-bottom:8px;}
  .org-tree--horizontal{display:block;min-width:0;max-width:640px;margin:0 auto;}
  .org-tree--horizontal ul{flex-direction:column;align-items:center;padding-top:0;gap:0;}
  .org-tree--horizontal li{padding:16px 0 0 0;width:100%;align-items:center;}
  .org-tree--horizontal li::before,.org-tree--horizontal li::after,.org-tree--horizontal ul ul::before{ display:none; }
  .org-tree--horizontal li:only-child{ padding-top:16px; }
  .org-tree--horizontal li:first-child::after,.org-tree--horizontal li:last-child::before{ display:none; }
  .org-tree--horizontal ul ul{position:relative;width:100%;padding-left:20px;margin-left:20px;border-left:2px solid #E2E8F0;gap:14px;padding-top:14px;align-items:stretch;}
  .org-tree--horizontal ul ul li{position:relative;align-items:stretch;}
  .org-tree--horizontal ul ul li::before{display:block;content:"";position:absolute;left:-20px;top:32px;width:20px;height:2px;background:#E2E8F0;border:none;right:auto;}
  .org-tree--horizontal ul ul li::after{ display:none; }
  .org-tree--horizontal .org-card{width:100% !important;max-width:560px !important;margin:0 auto;}
}
@media (max-width: 480px){
  .org-tree--vertical, .org-tree--horizontal{ max-width:100%; }
  .org-tree--vertical ul ul, .org-tree--horizontal ul ul{ margin-left:12px; padding-left:14px; }
  .org-tree--vertical ul ul li::before, .org-tree--horizontal ul ul li::before{ left:-14px; width:14px; }
}
@media (prefers-reduced-motion: reduce){
  .org-tree * { transition:none !important; }
}
`;