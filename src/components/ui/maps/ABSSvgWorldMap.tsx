import React, { useMemo, useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Graticule,
  Sphere,
  useMapContext,
} from "react-simple-maps";
import { MapLocation, MapRoute } from "../../../types/geography";
import {
  ABS_COUNTRIES,
  ABS_HUBS,
  ABS_ROUTES,
  getCountryStatus,
  getCountryFill,
  getCountryStroke,
  generateCurvedRoute,
} from "../../../data/maps/absMapData";
import { MapHub } from "./MapHub";
import { MapTelemetry } from "./MapTelemetry";
import { useLanguage } from "../../../context/LanguageContext";
import {
  Plus,
  Minus,
  RotateCcw,
  Compass,
  Globe,
  Radio,
  Anchor,
} from "lucide-react";

// CDN world atlas - 110m for performance
const WORLD_GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Fallback local if needed could be imported
// import worldAtlas from "world-atlas/countries-110m.json";

function RoutesOverlay({
  routes,
  activeRouteId,
  hoveredRouteId,
  onRouteClick,
  onRouteHover,
}: {
  routes: MapRoute[];
  activeRouteId: string | null;
  hoveredRouteId: string | null;
  onRouteClick: (r: MapRoute) => void;
  onRouteHover: (id: string | null) => void;
}) {
  const { path } = useMapContext();
  const reduce = useReducedMotion();

  return (
    <g>
      <defs>
        <filter id="abs-route-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {routes.map((route) => {
        const curved = generateCurvedRoute(route.from, route.to, 48);
        const feature: GeoJSON.Feature<GeoJSON.LineString> = {
          type: "Feature",
          geometry: { type: "LineString", coordinates: curved },
          properties: {},
        };
        const d = (path as any)(feature) || "";
        const isActive = route.id === activeRouteId;
        const isDimmed = activeRouteId !== null && !isActive;
        const color = route.color || "#38B6FF";
        if (!d) return null;
        return (
          <g
            key={route.id}
            onMouseEnter={() => onRouteHover(route.id)}
            onMouseLeave={() => onRouteHover(null)}
            onClick={() => onRouteClick(route)}
            className="cursor-pointer"
            opacity={isDimmed ? 0.24 : 1}
          >
            {/* outer glow */}
            <path
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={isActive ? 7 : 3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={isActive ? 0.14 : 0.05}
              style={{ filter: isActive ? "blur(2px)" : undefined }}
            />
            {/* core line */}
            {!reduce ? (
              <motion.path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={isActive ? 1.9 : 1.05}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={isActive ? "0" : "6 7"}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: isActive ? 1 : 0.62 }}
                transition={{ duration: isActive ? 1.4 : 0.9, ease: "easeInOut" }}
                filter={isActive ? "url(#abs-route-glow)" : undefined}
              />
            ) : (
              <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={isActive ? 1.9 : 1.05}
                strokeLinecap="round"
                strokeDasharray={isActive ? undefined : "6 7"}
                opacity={isActive ? 1 : 0.55}
              />
            )}
            {/* traveling dot for active */}
            {isActive && !reduce && (
              <motion.circle
                r={3.2}
                fill={color}
                stroke="#FFFFFF"
                strokeWidth={1.1}
                initial={{ offsetDistance: "0%" }}
                animate={{ offsetDistance: "100%" }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
                style={{ offsetPath: `path("${d}")` } as any}
              />
            )}
            {/* hit area */}
            <path d={d} fill="none" stroke="transparent" strokeWidth={14} />
          </g>
        );
      })}
    </g>
  );
}

function CalloutsOverlay({
  hubs,
  activeRoute,
}: {
  hubs: MapLocation[];
  activeRoute: MapRoute | null;
}) {
  const { projection } = useMapContext();
  const reduce = useReducedMotion();
  if (!projection || !activeRoute) return null;

  // Show callouts for origin and destination of active route plus primary Angola hubs
  const relevantHubs = hubs.filter(
    (h) =>
      (h.coordinates[0] === activeRoute.from[0] && h.coordinates[1] === activeRoute.from[1]) ||
      (h.coordinates[0] === activeRoute.to[0] && h.coordinates[1] === activeRoute.to[1])
  );

  return (
    <g pointerEvents="none">
      {relevantHubs.map((hub, idx) => {
        const coords = (projection as any)(hub.coordinates) as [number, number] | null;
        if (!coords) return null;
        const [x, y] = coords;
        const side = idx === 0 ? (x < 400 ? "right" : "left") : x > 400 ? "left" : "right";
        const offsetX = side === "right" ? 86 : side === "left" ? -86 : 0;
        const offsetY = hub.countryCode === "AGO" ? -26 : -18;
        const lx = x + offsetX;
        const ly = y + offsetY;
        const mx = x + offsetX * 0.32;
        const my = y + offsetY * 0.18;
        const d = `M ${x} ${y} L ${mx} ${my} L ${lx} ${ly}`;
        return (
          <g key={hub.id}>
            {!reduce ? (
              <motion.path
                d={d}
                fill="none"
                stroke="#38B6FF"
                strokeWidth={0.9}
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.92 }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
              />
            ) : (
              <path d={d} fill="none" stroke="#38B6FF" strokeWidth={0.9} strokeDasharray="4 4" opacity={0.7} />
            )}
            <circle r={2.3} fill="#D4AF37" stroke="#FFF" strokeWidth={0.9} cx={x} cy={y} />
            {/* label bg */}
            <g transform={`translate(${lx}, ${ly})`}>
              <rect
                x={side === "left" ? -118 : -8}
                y={-26}
                width={126}
                height={38}
                rx={0}
                fill="#0A1F44"
                stroke="#38B6FF"
                strokeWidth={0.9}
                opacity={0.97}
              />
              <text
                x={side === "left" ? -112 : 4}
                y={-10}
                fill="#38B6FF"
                fontSize="7.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                letterSpacing="0.06em"
              >
                {hub.countryCode} · {hub.type.toUpperCase()}
              </text>
              <text
                x={side === "left" ? -112 : 4}
                y={5}
                fill="white"
                fontSize="9.5"
                fontFamily="Inter, sans-serif"
                fontWeight="700"
              >
                {hub.name.length > 22 ? hub.name.slice(0, 22) + "…" : hub.name}
              </text>
              {hub.role && (
                <text
                  x={side === "left" ? -112 : 4}
                  y={16}
                  fill="#9CA3AF"
                  fontSize="7"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {hub.role.slice(0, 28)}
                </text>
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
}

export const ABSSvgWorldMap: React.FC<{
  onLocationSelect?: (loc: MapLocation | null) => void;
}> = ({ onLocationSelect }) => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeRouteId, setActiveRouteId] = useState<string>(ABS_ROUTES[0].id);
  const [hoveredRouteId, setHoveredRouteId] = useState<string | null>(null);
  const [selectedHub, setSelectedHub] = useState<MapLocation | null>(ABS_HUBS.find((h) => h.id === "port-luanda") || null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [showRoutes, setShowRoutes] = useState(true);
  const [filter, setFilter] = useState<"all" | "angola" | "international">("all");
  const [zoomLevel, setZoomLevel] = useState(1);

  const activeRoute = useMemo(
    () => ABS_ROUTES.find((r) => r.id === activeRouteId) || null,
    [activeRouteId]
  );

  const filteredHubs = useMemo(() => {
    if (filter === "angola") return ABS_HUBS.filter((h) => h.countryCode === "AGO");
    if (filter === "international") return ABS_HUBS.filter((h) => h.countryCode !== "AGO");
    // Global easy: sem províncias detalhadas — só Luanda HQ + hubs internacionais (detalhe de Cabinda/Namibe fica para Orla Marítima)
    const luanda = ABS_HUBS.find((h) => h.id === "port-luanda");
    const intl = ABS_HUBS.filter((h) => h.countryCode !== "AGO");
    return luanda ? [luanda, ...intl] : intl;
  }, [filter]);

  const filteredRoutes = useMemo(() => {
    if (filter === "angola") return ABS_ROUTES.filter((r) => r.fromName === "Cabinda" || r.toName === "Cabinda" || r.fromName === "Luanda" || r.toName === "Lobito");
    if (filter === "international") return ABS_ROUTES.filter((r) => r.fromName !== "Cabinda" && r.toName !== "Cabinda" && !r.label?.includes("Cabinda"));
    return ABS_ROUTES;
  }, [filter]);

  const handleCountryClick = useCallback(
    (geo: any) => {
      const name = geo.properties?.name;
      setSelectedCountry(name);
      // try to find hub in that country
      const hub = ABS_HUBS.find((h) => h.country.toLowerCase().includes(name?.toLowerCase().slice(0, 4)) || h.countryCode === "AGO" && name === "Angola");
      if (hub) {
        setSelectedHub(hub);
        onLocationSelect?.(hub);
      }
    },
    [onLocationSelect]
  );

  const handleHubClick = useCallback(
    (hub: MapLocation) => {
      setSelectedHub(hub);
      onLocationSelect?.(hub);
    },
    [onLocationSelect]
  );

  const handleRouteClick = useCallback((route: MapRoute) => {
    setActiveRouteId(route.id);
    // auto select destination hub
    const destHub = ABS_HUBS.find(
      (h) => h.coordinates[0] === route.to[0] && h.coordinates[1] === route.to[1]
    );
    if (destHub) setSelectedHub(destHub);
  }, []);

  return (
    <div className="w-full bg-[#F8FAFC] relative overflow-hidden">
      {/* Top bar - flat sem rounded, bordas mínimas */}
      <div className="relative z-20 bg-white border-y border-slate-200 px-3 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="hidden sm:inline text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">Filtrar:</span>
          <div className="flex items-center gap-1 p-1 bg-slate-50">
            <button
              onClick={() => setFilter("all")}
              className={`px-3.5 py-1.5 text-[11px] font-mono font-bold transition-colors ${filter === "all" ? "bg-[#0A1F44] text-white" : "text-slate-500 hover:text-[#0A1F44] hover:bg-white"}`}
            >
              {t("absMapAll")}
            </button>
            <button
              onClick={() => setFilter("angola")}
              className={`px-3.5 py-1.5 text-[11px] font-mono font-bold flex items-center gap-1.5 transition-colors ${filter === "angola" ? "bg-[#0A1F44] text-white" : "text-slate-500 hover:text-[#0A1F44] hover:bg-white"}`}
            >
              <span className="w-1.5 h-1.5 bg-[#D4AF37]" />
              {t("absMapAngola")}
            </button>
            <button
              onClick={() => setFilter("international")}
              className={`px-3.5 py-1.5 text-[11px] font-mono font-bold transition-colors ${filter === "international" ? "bg-[#0A1F44] text-white" : "text-slate-500 hover:text-[#0A1F44] hover:bg-white"}`}
            >
              {t("absMapGlobal")}
            </button>
          </div>
          <div className="hidden sm:block w-px h-6 bg-slate-200" />
          <button
            onClick={() => setShowRoutes((v) => !v)}
            className={`px-3 py-1.5 text-[11px] font-mono font-bold flex items-center gap-1.5 transition-colors ${showRoutes ? "bg-[#1E5EFF] text-white" : "bg-white text-slate-500 hover:text-[#0A1F44]"}`}
          >
            <Compass className="w-3.5 h-3.5" />
            Rotas
          </button>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide w-full lg:w-auto">
          <span className="hidden sm:inline text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 whitespace-nowrap">{t("absMapCorridorLabel")}</span>
          <div className="flex items-center gap-1.5">
            {ABS_ROUTES.slice(0, 6).map((r) => (
              <button
                key={r.id}
                onClick={() => handleRouteClick(r)}
                className={`px-3 py-1.5 text-[11px] font-mono font-semibold whitespace-nowrap transition-colors ${r.id === activeRouteId ? "bg-[#0A1F44] text-white" : "bg-slate-50 text-slate-600 hover:bg-white hover:text-[#0A1F44]"}`}
                style={{ borderLeft: r.id === activeRouteId ? `3px solid ${r.color}` : "1px solid #E2E8F0" }}
              >
                {r.label}
              </button>
            ))}
          </div>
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

      {/* Map area - flat, ocupa 100% da largura do pai */}
      <div className="relative flex flex-col lg:flex-row bg-[#F8FAFC]">
        {/* Map canvas - flat light */}
        <div className="flex-1 relative bg-[#F8FAFC] overflow-hidden min-h-[420px] sm:min-h-[520px] lg:min-h-[560px]">
          {/* Grid muito subtil - estilo papel */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.18] bg-[linear-gradient(to_right,#CBD5E1_1px,transparent_1px),linear-gradient(to_bottom,#CBD5E1_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_30%,black_45%,transparent_78%)]" />

          <ComposableMap
            projection="geoNaturalEarth1"
            projectionConfig={{ scale: 155, center: [18, 2] }}
            width={800}
            height={420}
            style={{ width: "100%", height: "100%" }}
            className="w-full h-full"
          >
            {/* Zoom wrapper */}
            <g transform={`scale(${zoomLevel}) translate(${zoomLevel === 1 ? 0 : (800 * (1 - zoomLevel)) / 2 / zoomLevel}, ${420 * (1 - zoomLevel) / 2 / zoomLevel})`}>
              <Graticule stroke="#E2E8F0" strokeWidth={0.4} opacity={0.45} />

              {/* Countries */}
              <Geographies geography={WORLD_GEO_URL}>
                {({ geographies }) =>
                  geographies.map((geo: any) => {
                    const status = getCountryStatus(geo);
                    const isHovered = hoveredCountry === geo.properties.name;
                    const isSelected = selectedCountry === geo.properties.name;
                    const fill = getCountryFill(status, isHovered, isSelected);
                    const stroke = getCountryStroke(status);
                    const isHighlighted = !!status;
                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        onMouseEnter={() => setHoveredCountry(geo.properties.name)}
                        onMouseLeave={() => setHoveredCountry(null)}
                        onClick={() => handleCountryClick(geo)}
                        style={{
                          default: {
                            fill: fill,
                            stroke: stroke,
                            strokeWidth: isHighlighted ? 0.9 : 0.45,
                            outline: "none",
                            transition: "all 250ms ease",
                          },
                          hover: {
                            fill: getCountryFill(status, true, isSelected),
                            stroke: stroke,
                            strokeWidth: isHighlighted ? 1.1 : 0.6,
                            outline: "none",
                          },
                          pressed: {
                            fill: getCountryFill(status, false, true),
                            outline: "none",
                          },
                        }}
                        className="cursor-pointer focus:outline-none"
                      />
                    );
                  })
                }
              </Geographies>

              {/* Routes */}
              {showRoutes && (
                <RoutesOverlay
                  routes={filteredRoutes}
                  activeRouteId={activeRouteId}
                  hoveredRouteId={hoveredRouteId}
                  onRouteClick={handleRouteClick}
                  onRouteHover={setHoveredRouteId}
                />
              )}

              {/* Callouts for active route */}
              {showRoutes && activeRoute && <CalloutsOverlay hubs={filteredHubs} activeRoute={activeRoute} />}

              {/* Hubs */}
              {filteredHubs.map((hub) => (
                <Marker key={hub.id} coordinates={hub.coordinates}>
                  <MapHub
                    hub={hub}
                    isActive={selectedHub?.id === hub.id}
                    isHovered={hoveredRouteId ? ABS_ROUTES.find((r) => r.id === hoveredRouteId)?.toName === hub.name.split(" ")[0] : false}
                    onClick={handleHubClick}
                    onHover={() => {}}
                  />
                </Marker>
              ))}
            </g>
          </ComposableMap>

          {/* Legend - sem rounded, borda mínima */}
          <div className="absolute bottom-3 left-3 z-10 hidden sm:flex items-center gap-3 bg-white border-t border-slate-200 px-3 py-2 text-[10px] font-mono">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#0A1F44] border border-[#D4AF37]" /> {t("absMapLegendAngola")}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#1E5EFF]" /> {t("absMapLegendOperational")}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#D4AF37]" /> {t("absMapLegendPartner")}</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#D4AF37] border border-white" /> Hub</span>
          </div>

          {/* Mobile hint */}
          <div className="absolute top-3 right-3 z-10 lg:hidden bg-white border border-slate-200 px-2.5 py-1 text-[10px] font-mono text-slate-500 flex items-center gap-1.5">
            <Globe className="w-3 h-3 text-[#1E5EFF]" /> {t("absMapDragHint")}
          </div>
        </div>

        {/* Telemetry panel - sem rounded, sem borda excessiva */}
        <div className="bg-[#F8FAFC] lg:border-l border-slate-200 p-3 sm:p-4 flex justify-center">
          <MapTelemetry
            selectedHub={selectedHub}
            activeRoute={activeRoute}
            totalHubs={ABS_HUBS.length}
            totalCountries={ABS_COUNTRIES.length}
            totalRoutes={ABS_ROUTES.length}
            onClearHub={() => setSelectedHub(null)}
          />
        </div>
      </div>

      {/* Footer telemetry - bordas mínimas, sem rounded */}
      <div className="relative z-20 border-t border-slate-200 bg-white px-3 sm:px-5 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Presença Nacional</div>
          <div className="text-xs font-bold text-[#0A1F44] flex items-center gap-1.5 mt-1"><Anchor className="w-3.5 h-3.5 text-[#D4AF37]" /> Cabinda → Namibe (6 bases)</div>
        </div>
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Hubs Internacionais</div>
          <div className="text-xs font-bold text-[#1E5EFF] flex items-center gap-1.5 mt-1"><Globe className="w-3.5 h-3.5" /> 5 centros globais</div>
        </div>
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Corredores</div>
          <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mt-1"><Compass className="w-3.5 h-3.5 text-[#1E5EFF]" /> {ABS_ROUTES.length} regulares</div>
        </div>
        <div className="sm:text-right">
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Estado</div>
          <div className="text-xs font-bold text-emerald-600 flex items-center sm:justify-end gap-1.5 mt-1"><Radio className="w-3 h-3 animate-pulse" /> 24/7 Ativo</div>
        </div>
      </div>
    </div>
  );
};
