import React, { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker, Annotation } from "react-simple-maps";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../../context/LanguageContext";
import { Plus, Minus, RotateCcw } from "lucide-react";
import {
  MARITIME_PORTS,
  OIL_BLOCKS,
  PORT_TYPE_CONFIG,
  BlockStatus,
  OilBlock,
  MaritimePort,
} from "../../../data/geography/maritimeCoast";
import { getLocalizedMaritimeStatus, translateMaritimeDetailKey } from "../../../data/translations";

const WORLD_GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

// Posições reais aproximadas para blocos offshore (lng, lat) por bacia
function getBlockCoords(block: OilBlock): [number, number] {
  const hash = block.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const jitter = (hash % 10) * 0.08;
  if (block.basin.includes("Baixo Congo")) return [11.8 + jitter, -5.8 - jitter * 0.5];
  if (block.basin.includes("Kwanza")) return [12.6 + jitter, -9.2 - jitter * 0.7];
  if (block.basin.includes("Benguela")) return [12.4 + jitter * 0.6, -12.2 - jitter * 0.5];
  if (block.basin.includes("Namibe")) return [11.6 + jitter, -14.8 - jitter * 0.4];
  return [12.0 + jitter, -8.5];
}

// Lat/lng reais dos portos (convertidos de MAP_LOCATIONS e dados marítimos)
const PORT_LNGLAT: Record<string, [number, number]> = {
  "porto-cabinda": [12.19, -5.55],
  "porto-caio": [12.05, -5.25],
  "terminal-malongo": [12.15, -5.39],
  "porto-soyo": [12.37, -6.13],
  "terminal-lng": [12.42, -6.10],
  "porto-dande": [13.37, -8.48],
  "porto-luanda": [13.23, -8.78],
  "porto-amboim": [13.75, -10.72],
  "porto-lobito": [13.55, -12.35],
  "porto-namibe": [12.15, -15.19],
  "porto-tombua": [11.85, -15.80],
};

export const AngolaCoastMap: React.FC<{
  selectedPort: MaritimePort | null;
  selectedBlock: OilBlock | null;
  onSelectPort: (p: MaritimePort) => void;
  onSelectBlock: (b: OilBlock) => void;
  statusFilter: BlockStatus | "all";
  onStatusFilter: (s: BlockStatus | "all") => void;
}> = ({ selectedPort, selectedBlock, onSelectPort, onSelectBlock, statusFilter, onStatusFilter }) => {
  const { t, language } = useLanguage();
  const reduce = useReducedMotion();
  const [hoveredPort, setHoveredPort] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const BLOCK_STATUS_I18N = getLocalizedMaritimeStatus(language as any);

  const filteredBlocks = useMemo(
    () => (statusFilter === "all" ? OIL_BLOCKS : OIL_BLOCKS.filter((b) => b.status === statusFilter)),
    [statusFilter]
  );

  return (
    <div className="w-full bg-[#F8FAFC]">
      {/* Top bar filtros - flat sem rounded */}
      <div className="w-full bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 hidden sm:inline">{t('maritimeMapBlocksLabel')}</span>
            <div className="flex items-center gap-1">
              {[
                { key: "all" as const, label: t("maritimeAllBlocks") },
                ...Object.entries(BLOCK_STATUS_I18N).map(([k, v]) => ({ key: k as BlockStatus, label: v.label, color: v.color })),
              ].map((f: any) => (
                <button
                  key={f.key}
                  onClick={() => onStatusFilter(f.key)}
                  className={`px-3 py-1.5 text-xs font-mono font-bold transition-colors ${statusFilter === f.key ? "bg-[#0A1F44] text-white" : "bg-slate-50 text-slate-500 hover:bg-white"}`}
                >
                  {f.color && <span className="inline-block w-2 h-2 mr-1.5" style={{ background: f.color }} />}
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
            <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-widest text-slate-400">{t('maritimeMapPortsLabel')}</span>
            {Object.entries(PORT_TYPE_CONFIG).slice(0, 3).map(([k, v]: any) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 inline-block" style={{ background: v.color }} />
                {translateMaritimeDetailKey(v.label, language as any)}
              </span>
            ))}
            <div className="hidden sm:flex items-center gap-1 ml-2 border-l border-slate-200 pl-3">
              <button onClick={() => setZoomLevel((z) => Math.min(2, z + 0.2))} aria-label="Zoom in" className="w-8 h-8 bg-slate-50 hover:bg-white text-slate-600 hover:text-[#0A1F44] flex items-center justify-center transition-colors">
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setZoomLevel((z) => Math.max(0.85, z - 0.2))} aria-label="Zoom out" className="w-8 h-8 bg-slate-50 hover:bg-white text-slate-600 hover:text-[#0A1F44] flex items-center justify-center transition-colors">
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setZoomLevel(1)} aria-label="Reset" className="w-8 h-8 bg-slate-50 hover:bg-white text-slate-600 hover:text-[#0A1F44] flex items-center justify-center transition-colors">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mapa Angola real - ocupa pai, flat */}
      <div className="w-full bg-[#F8FAFC] border-b border-slate-200">
        <div className="w-full max-w-6xl mx-auto">
          <div className="relative w-full bg-[#F8FAFC] overflow-hidden" style={{ height: 560 }}>
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{ scale: 2400, center: [13.8, -11.2] }}
              width={800}
              height={560}
              style={{ width: "100%", height: "100%" }}
            >
              {/* Zoom wrapper */}
              <g transform={`scale(${zoomLevel}) translate(${zoomLevel === 1 ? 0 : (800 * (1 - zoomLevel)) / 2 / zoomLevel}, ${560 * (1 - zoomLevel) / 2 / zoomLevel})`}>
                {/* Países - Angola em destaque */}
                <Geographies geography={WORLD_GEO_URL}>
                  {({ geographies }) =>
                    geographies.map((geo: any) => {
                      const name: string = geo.properties.name;
                      const isAngola = name === "Angola";
                      const isNeighbor = ["Congo", "Dem. Rep. Congo", "Zambia", "Namibia", "Gabon"].includes(name);
                      if (!isAngola && !isNeighbor && name !== "Angola") {
                        // Não renderiza resto do mundo para foco, mas mantém oceano leve
                        return null;
                      }
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={isAngola ? "#0A1F44" : "#E2E8F0"}
                          stroke={isAngola ? "#D4AF37" : "#FFFFFF"}
                          strokeWidth={isAngola ? 1 : 0.6}
                          style={{
                            default: { outline: "none" },
                            hover: { fill: isAngola ? "#122A5A" : "#E2E8F0", outline: "none" },
                            pressed: { outline: "none" },
                          }}
                        />
                      );
                    })
                  }
                </Geographies>

                {/* Blocos offshore - flat sem rounded */}
                {filteredBlocks.map((block) => {
                  const [lng, lat] = getBlockCoords(block);
                  const cfg = BLOCK_STATUS_I18N[block.status];
                  const isSelected = selectedBlock?.id === block.id;
                  return (
                    <Marker key={block.id} coordinates={[lng, lat]}>
                      <g onClick={() => onSelectBlock(block)} className="cursor-pointer">
                        <rect
                          x={-22}
                          y={-10}
                          width={44}
                          height={18}
                          fill={isSelected ? cfg.color : cfg.color + "22"}
                          stroke={cfg.color}
                          strokeWidth={isSelected ? 1.4 : 1}
                          opacity={isSelected ? 1 : 0.9}
                        />
                        <text
                          x={0}
                          y={3}
                          textAnchor="middle"
                          fontSize={6.5}
                          fontWeight={700}
                          fontFamily="JetBrains Mono, monospace"
                          fill={isSelected ? "#FFFFFF" : "#0A1F44"}
                        >
                          {block.name.replace("Bloco ", "").replace("Blocos ", "").slice(0, 10)}
                        </text>
                        {isSelected && !reduce && (
                          <motion.rect
                            x={-22}
                            y={-10}
                            width={44}
                            height={18}
                            fill="none"
                            stroke={cfg.color}
                            strokeWidth={1}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.6, 0] }}
                            transition={{ duration: 1.6, repeat: Infinity }}
                          />
                        )}
                      </g>
                    </Marker>
                  );
                })}

                {/* Portos - hubs flat */}
                {MARITIME_PORTS.map((port) => {
                  const lngLat = PORT_LNGLAT[port.id] || [port.x, port.y];
                  const cfg = PORT_TYPE_CONFIG[port.type];
                  const isSelected = selectedPort?.id === port.id;
                  const isHovered = hoveredPort === port.id;
                  return (
                    <Marker
                      key={port.id}
                      coordinates={lngLat as [number, number]}
                      onMouseEnter={() => setHoveredPort(port.id)}
                      onMouseLeave={() => setHoveredPort(null)}
                    >
                      <g onClick={() => onSelectPort(port)} className="cursor-pointer">
                        <circle r={isSelected ? 8 : isHovered ? 7 : 5.5} fill={cfg.color} stroke="#FFFFFF" strokeWidth={1.4} />
                        <circle r={2.2} fill="#FFFFFF" />
                        {/* label - sem fundo rounded */}
                        <text
                          x={10}
                          y={4}
                          fontSize={7.5}
                          fontWeight={700}
                          fontFamily="JetBrains Mono, monospace"
                          fill="#0A1F44"
                          paintOrder="stroke"
                          stroke="#FFFFFF"
                          strokeWidth={2.2}
                          strokeLinejoin="round"
                        >
                          {port.name.replace("Porto ", "").replace("Terminal ", "")}
                        </text>
                        {isSelected && (
                          <circle r={11} fill="none" stroke={cfg.color} strokeWidth={1} strokeDasharray="3 3" opacity={0.6} />
                        )}
                      </g>
                    </Marker>
                  );
                })}
              </g>
            </ComposableMap>

            {/* Legenda flat sem rounded */}
            <div className="absolute bottom-3 left-3 bg-white border-t border-slate-200 px-3 py-2 flex items-center gap-3 text-[10px] font-mono">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#0A1F44] border border-[#D4AF37]" /> {t('maritimeLegendAngola')}</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#E2E8F0] border border-white" /> {t('maritimeLegendVizinhos')}</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#4FB6A6]" /> {t('maritimeLegendBloco')}</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#E8873A]" /> {t('maritimeLegendPorto')}</span>
            </div>
            <div className="absolute top-3 right-3 bg-white border border-slate-200 px-2.5 py-1 text-[10px] font-mono text-slate-500">
              {t('maritimeCoastKmBlocos')} · {OIL_BLOCKS.length} {t('maritimeBlocos')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
