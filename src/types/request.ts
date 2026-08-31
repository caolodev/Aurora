import { ProductItem } from './products';
import { TariffItem } from './tariff';
import { PricingParameters, CalculatedPriceResult } from './pricing';

export interface CustomerProfile {
  name: string;
  company: string;
  email: string;
  phone?: string;
}

export interface ServiceRequestItem {
  id: string; // Unique cart line ID
  tariff: TariffItem;
  parameters: PricingParameters;
  calculatedPrice: CalculatedPriceResult;
  notes?: string;
  targetDate?: string;
  location?: string;
}

export interface ProductRequestItem {
  product: ProductItem;
  quantity: number;
  specificationsNotes?: string;
  targetDate?: string;
  deliveryLocation?: string;
}

// Unified Request Item supporting both products and configured services
export type RequestItem =
  | {
      type: 'product';
      item: ProductRequestItem;
      id: string;
    }
  | {
      type: 'service';
      item: ServiceRequestItem;
      id: string;
    };

export interface QuoteFormData {
  company: string;
  name: string;
  email: string;
  phone: string;
  customer?: CustomerProfile;
  serviceCategory?: string;
  budgetCode?: string;
  serviceType?: string;
  origin?: string;
  destination?: string;
  weightKg?: string;
  dimensions?: string;
  isDangerousGoods?: boolean;
  imoClass?: string;
  serviceParameters?: Record<string, any>;
  urgency: 'standard' | 'priority' | 'hotshot' | 'Standard (3-7 dias)' | 'Prioritário (24-48h)' | 'Hot-Shot Crítico (< 24h)';
  comments?: string;
  _hp_verification?: string; // Honeypot field for bot prevention
  products?: {
    sku: string;
    name: string;
    quantity: number;
    notes?: string;
  }[];
}

export interface SubmittedRfqReceipt {
  protocol: string;
  date: string;
  formData: QuoteFormData;
  itemsCount: number;
  totalEstimatedUsd?: number;
  itemsSummary: {
    title: string;
    budgetCode?: string;
    quantity: number;
    unitPriceUsd?: number;
    totalUsd?: number;
  }[];
}
