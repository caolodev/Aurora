export type PageId = 
  | 'home'
  | 'about'
  | 'services'
  | 'operations'
  | 'coverage'
  | 'hse'
  | 'projects'
  | 'news'
  | 'contact'
  | 'org-structure'
  | 'social-responsibility';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  iconName: string;
  capabilities: string[];
  standards: string[];
  equipmentTypes: string[];
  keyBenefit: string;
}

export interface TransportStep {
  step: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  deliverables: string[];
  timing: string;
}

export interface OperationalAsset {
  id: string;
  title: string;
  capacity: string;
  description: string;
  icon: string;
  features: string[];
}

export interface MetricItem {
  value: string;
  label: string;
  subtext: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  category: 'Offshore' | 'Heavy Lift' | 'Hot-Shot' | 'Terrestre';
  location: string;
  cargoType: string;
  weight: string;
  timeline: string;
  result: string;
  description: string;
  challenge: string;
  solution: string;
  image: string;
  badge: string;
}

export interface Certification {
  code: string;
  title: string;
  category: string;
  description: string;
  issuer: string;
  scope: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  content: string[];
  image: string;
  author: string;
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

export interface QuoteFormData {
  company: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  origin: string;
  destination: string;
  weightKg: string;
  dimensions: string;
  isDangerousGoods: boolean;
  imoClass?: string;
  urgency: 'Standard (3-7 dias)' | 'Prioritário (24-48h)' | 'Hot-Shot Crítico (< 24h)';
  comments: string;
}
