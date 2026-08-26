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
