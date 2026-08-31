import { MAP_LOCATIONS } from "../geography/locations";
import { MAP_ROUTES } from "../geography/routes";
import { MARKETS_DATA } from "../geography/markets";
import { MapLocation, MapRoute } from "../../types/geography";

// Re-export original data for convenience
export { MAP_LOCATIONS, MAP_ROUTES, MARKETS_DATA };

export type CountryStatus = "primary" | "operational" | "strategic" | "partner" | "inactive";

export interface ABSGeoCountry {
  id: string; // numeric topojson id like "024"
  isoA3: string;
  name: string;
  status: CountryStatus;
  highlightColor?: string;
}

// Mapping from ISO3 to numeric ID + name as in world-atlas
const COUNTRY_META: Record<string, { id: string; name: string }> = {
  AGO: { id: "024", name: "Angola" },
  PRT: { id: "620", name: "Portugal" },
  USA: { id: "840", name: "United States of America" },
  ARE: { id: "784", name: "United Arab Emirates" },
  SGP: { id: "702", name: "Singapore" }, // not in 110m but kept
  NLD: { id: "528", name: "Netherlands" },
  NAM: { id: "516", name: "Namibia" },
  COG: { id: "178", name: "Congo" },
  // additional strategic
  COD: { id: "180", name: "Dem. Rep. Congo" },
};

export const ABS_COUNTRIES: ABSGeoCountry[] = MARKETS_DATA.map((m) => {
  const meta = COUNTRY_META[m.countryCode];
  let status: CountryStatus = "inactive";
  if (m.countryCode === "AGO") status = "primary";
  else if (["PRT", "USA", "NLD"].includes(m.countryCode)) status = "operational";
  else if (["NAM", "COG"].includes(m.countryCode)) status = "strategic";
  else if (["ARE", "SGP"].includes(m.countryCode)) status = "partner";
  return {
    id: meta?.id ?? m.countryCode,
    isoA3: m.countryCode,
    name: meta?.name ?? m.name,
    status,
    highlightColor: m.highlightColor,
  };
});

export const ABS_HUBS = MAP_LOCATIONS;
export const ABS_ROUTES = MAP_ROUTES;

// Helper to get country status by geo id or name
export function getCountryStatus(geo: any): CountryStatus | null {
  const id: string = geo.id;
  const name: string = geo.properties?.name;
  const found = ABS_COUNTRIES.find((c) => c.id === id || c.name === name);
  // fallback by iso matching name includes
  if (!found && name) {
    if (name === "United States of America") {
      const usa = ABS_COUNTRIES.find((c) => c.isoA3 === "USA");
      return usa?.status ?? null;
    }
    if (name === "Congo") {
      return "strategic";
    }
    if (name === "Dem. Rep. Congo") {
      return "strategic";
    }
  }
  return found?.status ?? null;
}

export function getCountryFill(status: CountryStatus | null, isHovered: boolean, isSelected: boolean): string {
  if (status === "primary") return isSelected ? "#0A1F44" : isHovered ? "#1A3355" : "#0A1F44";
  if (status === "operational") return isSelected ? "#1E5EFF" : isHovered ? "#3B77FF" : "#1E5EFF";
  if (status === "strategic") return isSelected ? "#38B6FF" : isHovered ? "#5AC5FF" : "#1E5EFF";
  if (status === "partner") return isSelected ? "#D4AF37" : isHovered ? "#E6C45A" : "#C9A82A";
  return isHovered ? "#D9E1EA" : "#E8EEF4";
}

export function getCountryStroke(status: CountryStatus | null): string {
  if (!status) return "#FFFFFF";
  if (status === "primary") return "#D4AF37";
  return "#FFFFFF";
}

// Hub helpers
export type HubType = MapLocation["type"];

export function getHubColor(hub: MapLocation): string {
  if (hub.countryCode === "AGO" && hub.type === "port") return "#D4AF37";
  if (hub.isPrimaryHub) return "#1E5EFF";
  return "#38B6FF";
}

// Corridors / routes already data-driven from MAP_ROUTES
export const CORRIDORS = MAP_ROUTES.map((r) => ({
  id: r.id,
  label: r.label || `${r.fromName} → ${r.toName}`,
  from: r.fromName,
  to: r.toName,
  cargo: r.cargoType,
  frequency: r.frequency,
  color: r.color,
}));

// Generate curved route - great-arc approx
export function generateCurvedRoute(
  from: [number, number],
  to: [number, number],
  numPoints = 48
): [number, number][] {
  const [lng1, lat1] = from;
  const [lng2, lat2] = to;
  const midLng = (lng1 + lng2) / 2;
  const midLat = (lat1 + lat2) / 2;
  const dist = Math.sqrt(Math.pow(lng2 - lng1, 2) + Math.pow(lat2 - lat1, 2));
  const arcHeight = Math.min(14, dist * 0.16);
  const points: [number, number][] = [];
  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * midLng + t * t * lng2;
    const baseLat = (1 - t) * lat1 + t * lat2;
    const offset = Math.sin(t * Math.PI) * arcHeight;
    const lat = baseLat + offset;
    points.push([lng, lat]);
  }
  return points;
}
