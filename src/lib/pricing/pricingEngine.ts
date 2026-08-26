import { TariffItem } from '../../types/tariff';
import { PricingParameters, CalculatedPriceResult, CartPricingSummary } from '../../types/pricing';
import { RequestItem } from '../../types/request';

/**
 * Authoritative Pricing Engine for All Brokerage Solutions (ABS)
 * Guarantees strict calculation integrity, preventing client-side forgery of rates.
 */
export function calculateTariffPrice(
  tariff: TariffItem,
  params: PricingParameters = {}
): CalculatedPriceResult {
  const quantity = Math.max(1, params.quantity || 1);
  let subtotal = 0;
  let total = 0;
  let appliedQuantity = quantity;
  let formula = '';
  const breakdownNotes: string[] = [];

  switch (tariff.pricingModel) {
    case 'fixed': {
      subtotal = tariff.price * quantity;
      total = subtotal;
      formula = `${quantity} × USD ${tariff.price.toFixed(2)}`;
      break;
    }

    case 'per_unit': {
      let baseRate = tariff.price;
      appliedQuantity = quantity;

      // Handle specific units
      if (tariff.unit.includes('hour') && params.durationHours) {
        appliedQuantity = params.durationHours;
      } else if (tariff.unit.includes('day') && params.durationDays) {
        appliedQuantity = params.durationDays;
      } else if (tariff.unit.includes('Sqm') && params.areaSqm) {
        const duration = params.durationMonths || params.durationDays || 1;
        appliedQuantity = params.areaSqm * duration;
      } else if (tariff.unit.includes('HS code') && params.hsCodesCount) {
        appliedQuantity = params.hsCodesCount;
      } else if (tariff.unit.includes('page') && params.pagesCount) {
        appliedQuantity = params.pagesCount;
      }

      subtotal = baseRate * appliedQuantity;
      total = subtotal;

      // Apply minimum boundary if applicable
      if (tariff.minimumPrice && total < tariff.minimumPrice) {
        breakdownNotes.push(`Aplicado valor mínimo obrigatório de tabela: USD ${tariff.minimumPrice.toFixed(2)}.`);
        total = tariff.minimumPrice;
      }

      formula = `${appliedQuantity} ${tariff.unit} × USD ${baseRate.toFixed(2)}`;
      break;
    }

    case 'percentage_cif': {
      const cif = Math.max(0, params.cifValueUsd || 0);
      const calculatedPct = (cif * tariff.price) / 100;
      subtotal = calculatedPct;
      total = calculatedPct;

      if (tariff.minimumPrice && total < tariff.minimumPrice) {
        breakdownNotes.push(`Valor CIF inferior ao piso: aplicado valor mínimo de USD ${tariff.minimumPrice.toFixed(2)}.`);
        total = tariff.minimumPrice;
      } else if (tariff.maximumPrice && total > tariff.maximumPrice) {
        breakdownNotes.push(`Valor CIF excedeu o teto: limitado ao valor máximo de USD ${tariff.maximumPrice.toFixed(2)}.`);
        total = tariff.maximumPrice;
      }

      formula = `${tariff.price.toFixed(2)}% sobre Valor CIF (USD ${cif.toLocaleString('en-US', { minimumFractionDigits: 2 })})`;
      break;
    }

    case 'percentage_outlays': {
      const outlays = Math.max(0, params.outlaysUsd || 0);
      const commission = (outlays * tariff.price) / 100;
      subtotal = commission;
      total = commission;
      formula = `${tariff.price.toFixed(2)}% sobre Desembolsos (USD ${outlays.toLocaleString('en-US', { minimumFractionDigits: 2 })})`;
      break;
    }

    case 'weight_tiered': {
      const weight = Math.max(0, params.weightKg || quantity);
      appliedQuantity = weight;
      let rate = tariff.price;

      if (tariff.budgetCode === 'AGFFR0061' && weight > 1000) {
        rate = 0.30;
        breakdownNotes.push('Carga superior a 1000 kg: aplicada tarifa reduzida AGFFR0062 de USD 0.30/kg.');
      }

      subtotal = weight * rate;
      total = subtotal;

      if (tariff.minimumPrice && total < tariff.minimumPrice) {
        breakdownNotes.push(`Carga ligeira: aplicado valor mínimo de manuseamento aeroportuário de USD ${tariff.minimumPrice.toFixed(2)}.`);
        total = tariff.minimumPrice;
      }

      formula = `${weight.toFixed(1)} kg × USD ${rate.toFixed(2)}/kg`;
      break;
    }

    case 'duration_tiered': {
      const baseCallPrice = tariff.price;
      const extraDays = Math.max(0, params.extraDays || 0);
      const extraCost = extraDays * 75; // Official AGAGR0072/AGAGR0073 daily fee
      subtotal = baseCallPrice + extraCost;
      total = subtotal;

      if (extraDays > 0) {
        breakdownNotes.push(`Inclui ${extraDays} dias extras @ USD 75.00/dia.`);
      }

      formula = `Base da Escala (USD ${baseCallPrice.toFixed(2)}) + ${extraDays} dias extras`;
      break;
    }

    case 'as_per_receipt':
    default: {
      subtotal = 0;
      total = 0;
      formula = 'Conforme consumo real / Fatura a débito';
      breakdownNotes.push('Serviço faturado à posteriori com base nos recibos oficiais das entidades intervenientes.');
      break;
    }
  }

  return {
    tariffId: tariff.id,
    budgetCode: tariff.budgetCode,
    serviceName: tariff.name.pt,
    currency: 'USD',
    unitPrice: tariff.price,
    unitLabel: tariff.unit,
    appliedQuantity,
    subtotal: Number(subtotal.toFixed(2)),
    applicableMinimum: tariff.minimumPrice,
    applicableMaximum: tariff.maximumPrice,
    total: Number(total.toFixed(2)),
    formulaDescription: formula,
    breakdownNotes,
    isAuthoritative: true,
  };
}

/**
 * Re-validates the entire cart on submission, ensuring financial integrity.
 */
export function calculateCartSummary(items: RequestItem[]): CartPricingSummary {
  let subtotal = 0;

  for (const item of items) {
    if (item.type === 'service') {
      const calculated = calculateTariffPrice(item.item.tariff, item.item.parameters);
      subtotal += calculated.total;
    }
  }

  return {
    itemsSubtotal: Number(subtotal.toFixed(2)),
    currency: 'USD',
    estimatedOutlaysCommission: 0,
    totalEstimated: Number(subtotal.toFixed(2)),
    isFormalQuotationRequired: items.length > 0,
    generatedAt: new Date().toISOString(),
  };
}
