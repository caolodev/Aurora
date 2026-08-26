export type Language = 'pt' | 'en' | 'fr';

export type PageId =
  | 'home'
  | 'about'
  | 'teams'
  | 'services'
  | 'business'
  | 'projects'
  | 'certifications'
  | 'gallery'
  | 'products'
  | 'careers'
  | 'insights'
  | 'contact'
  | 'request'
  | 'org-structure'
  | 'social-responsibility'
  | 'hse';

export interface MetricItem {
  value: string;
  label: string;
  subtext: string;
}

export interface PartnerItem {
  name: string;
  category: string;
  logo?: string;
}

export interface OperationalHub {
  id: string;
  name: string;
  type: 'Base Principal' | 'Base de Apoio' | 'Porto Estratégico' | 'Hub Internacional';
  region: string;
  country: string;
  lat: number;
  lng: number;
  facilities: string[];
  activeOperations: number;
}
