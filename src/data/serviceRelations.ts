import { ServiceItem } from '../types/service';
import { TariffItem, TariffCategory } from '../types/tariff';
import { ProductItem, ProductCategory } from '../types/products';
import { SERVICE_CATALOGUE } from './services/serviceCatalogue';
import { ABS_TARIFFS_2026 } from './tariffs/absTariffs2026';
import { PRODUCTS_DATA } from './products';

// ─── Service ↔ Tariff mapping (derived from budgetCodes) ───

const _serviceByBudgetCode = new Map<string, ServiceItem>();
const _tariffsByServiceId = new Map<string, TariffItem[]>();
const _tariffByBudgetCode = new Map<string, TariffItem>();
const _servicesByCategory = new Map<TariffCategory, ServiceItem[]>();
const _productsByCategory = new Map<ProductCategory, ProductItem[]>();

function ensureInitialized() {
  if (_serviceByBudgetCode.size > 0) return;

  // Map budget codes → service
  for (const svc of SERVICE_CATALOGUE) {
    for (const code of svc.budgetCodes) {
      _serviceByBudgetCode.set(code, svc);
    }
    // Map serviceId → tariffs
    const tariffs = ABS_TARIFFS_2026.filter(
      (t) => svc.budgetCodes.includes(t.budgetCode) || t.category === svc.category
    );
    _tariffsByServiceId.set(svc.id, tariffs);

    // Map category → services
    const existing = _servicesByCategory.get(svc.category) || [];
    existing.push(svc);
    _servicesByCategory.set(svc.category, existing);
  }

  // Map budgetCode → tariff
  for (const tariff of ABS_TARIFFS_2026) {
    _tariffByBudgetCode.set(tariff.budgetCode, tariff);
  }

  // Map product category → products
  for (const prod of PRODUCTS_DATA) {
    const existing = _productsByCategory.get(prod.category) || [];
    existing.push(prod);
    _productsByCategory.set(prod.category, existing);
  }
}

// ─── Public helpers ───

/** Get all tariffs associated with a service (by service ID) */
export function getServiceTariffs(serviceId: string): TariffItem[] {
  ensureInitialized();
  return _tariffsByServiceId.get(serviceId) || [];
}

/** Get the service that owns a given tariff (by budget code) */
export function getServiceByTariffBudgetCode(budgetCode: string): ServiceItem | undefined {
  ensureInitialized();
  return _serviceByBudgetCode.get(budgetCode);
}

/** Get a service by its ID */
export function getServiceById(serviceId: string): ServiceItem | undefined {
  return SERVICE_CATALOGUE.find((s) => s.id === serviceId);
}

/** Get a tariff by its budget code */
export function getTariffByBudgetCode(budgetCode: string): TariffItem | undefined {
  ensureInitialized();
  return _tariffByBudgetCode.get(budgetCode);
}

/** Get all services in a tariff category */
export function getServicesByCategory(category: TariffCategory): ServiceItem[] {
  ensureInitialized();
  return _servicesByCategory.get(category) || [];
}

/** Get all products in a category */
export function getProductsByCategory(category: ProductCategory): ProductItem[] {
  ensureInitialized();
  return _productsByCategory.get(category) || [];
}

/** Get a product by its ID or slug */
export function getProductById(productId: string): ProductItem | undefined {
  return PRODUCTS_DATA.find((p) => p.id === productId || p.slug === productId || p.sku === productId);
}

/** Get the total tariff count for a service */
export function getServiceTariffCount(serviceId: string): number {
  return getServiceTariffs(serviceId).length;
}
