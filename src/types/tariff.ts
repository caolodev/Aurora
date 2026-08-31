export type TariffCategory =
  | 'visa'
  | 'husbandry'
  | 'accommodation'
  | 'airfreight'
  | 'despatchante'
  | 'seafreight'
  | 'trucking'
  | 'warehousing'
  | 'maritime_agency'
  | 'temporary_importation';

export type PricingModel =
  | 'fixed'
  | 'per_unit'
  | 'percentage_outlays'
  | 'percentage_cif'
  | 'weight_tiered'
  | 'duration_tiered'
  | 'as_per_receipt';

export interface TariffItem {
  id: string; // e.g. "item-1.1.1"
  budgetCode: string; // e.g. "AGVSR0001", "AGTRR0101", "GHL0000004", "AGFFR0060"
  serviceId?: string; // Parent service ID (e.g. "srv-offshore-marine")
  category: TariffCategory;
  categoryLabel: {
    pt: string;
    en: string;
    fr: string;
  };
  name: {
    pt: string;
    en: string;
    fr: string;
  };
  description?: {
    pt: string;
    en: string;
    fr: string;
  };
  currency: 'USD';
  price: number; // Base rate or percentage value (e.g. 7.5 for 7.5%, 1 for 1%)
  pricingModel: PricingModel;
  unit: string; // e.g. "Per file", "Per pax", "Per visa", "Per hour", "Per Vehicle/day", "Per Kg", "CIF value"
  unitLocalized?: {
    pt: string;
    en: string;
    fr: string;
  };
  minimumPrice?: number;
  maximumPrice?: number;
  notes?: string;
  validityPeriod: '01/01/2026 to 31/12/2026';
  isOfficialTariff: true;
}

export interface TariffCategoryMeta {
  id: TariffCategory;
  title: {
    pt: string;
    en: string;
    fr: string;
  };
  subtitle: {
    pt: string;
    en: string;
    fr: string;
  };
  itemCount: number;
  budgetCodePrefix: string;
  iconName: string;
}
