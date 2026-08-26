import { TariffItem } from './tariff';

export interface PricingParameters {
  quantity?: number;
  weightKg?: number;
  cifValueUsd?: number;
  outlaysUsd?: number;
  durationDays?: number;
  durationMonths?: number;
  durationHours?: number;
  areaSqm?: number;
  hsCodesCount?: number;
  pagesCount?: number;
  vesselType?: 'surfer' | 'psv_ahts_rig' | 'tanker_breakbulk';
  extraDays?: number;
  containerSize?: '10' | '20' | '40';
  storageType?: 'covered' | 'open_yard';
  urgencyMultiplier?: number;
}

export interface CalculatedPriceResult {
  tariffId: string;
  budgetCode: string;
  serviceName: string;
  currency: 'USD';
  unitPrice: number;
  unitLabel: string;
  appliedQuantity: number;
  subtotal: number;
  applicableMinimum?: number;
  applicableMaximum?: number;
  total: number;
  formulaDescription: string;
  breakdownNotes: string[];
  isAuthoritative: true;
}

export interface CartPricingSummary {
  itemsSubtotal: number;
  currency: 'USD';
  estimatedOutlaysCommission: number;
  totalEstimated: number;
  isFormalQuotationRequired: boolean;
  generatedAt: string;
}
