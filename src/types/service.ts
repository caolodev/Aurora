import { TariffCategory, TariffItem } from './tariff';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  category: TariffCategory;
  title: {
    pt: string;
    en: string;
    fr: string;
  };
  shortDesc: {
    pt: string;
    en: string;
    fr: string;
  };
  fullDesc: {
    pt: string;
    en: string;
    fr: string;
  };
  image: string;
  iconName: string;
  budgetCodes: string[];
  primaryTariffId?: string;
  capabilities: {
    pt: string[];
    en: string[];
    fr: string[];
  };
  standards: string[];
  keyBenefit: {
    pt: string;
    en: string;
    fr: string;
  };
  relatedTariffs?: TariffItem[];
  tariffCount?: number; // Number of tariffs in this service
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

// Flat/localized version used by LanguageContext.servicesData (legacy)
export interface ServiceItemLocalized {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  iconName: string;
  capabilities: string[];
  standards: string[];
  equipmentTypes: string[];
  keyBenefit: string;
  category?: 'marine' | 'land' | 'project' | 'heavy' | 'storage' | 'emergency';
}
