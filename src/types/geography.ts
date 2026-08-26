export type LocationType = 'office' | 'port' | 'warehouse' | 'partner' | 'terminal';

export interface MapLocation {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  coordinates: [number, number]; // [longitude, latitude] GeoJSON format
  type: LocationType;
  role?: string;
  description: string;
  facilities?: string[];
  activeOperations?: number;
  contact?: {
    address: string;
    phone?: string;
    email?: string;
  };
  isPrimaryHub?: boolean;
}

export interface MapRoute {
  id: string;
  name: string;
  from: [number, number]; // [lng, lat]
  to: [number, number];   // [lng, lat]
  fromName: string;
  toName: string;
  label?: string;
  cargoType?: string;
  frequency?: string;
  color?: string;
}

export interface Market {
  id: string;
  countryCode: string; // ISO 3166-1 alpha-3 code (e.g., 'AGO', 'PRT', 'USA', 'ARE')
  name: string;
  active: boolean;
  role: string;
  description: string;
  highlightColor?: string;
}
