import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { ProductItem } from '../types/products';
import { TariffItem } from '../types/tariff';
import { PricingParameters, CalculatedPriceResult, CartPricingSummary } from '../types/pricing';
import { CustomerProfile, RequestItem, QuoteFormData, SubmittedRfqReceipt } from '../types/request';
import { calculateTariffPrice, calculateCartSummary } from '../lib/pricing/pricingEngine';
import { APP_CONFIG } from '../lib/constants';
import { generateRfqProtocol } from '../lib/utils';
import { sanitizeObject } from '../lib/security/sanitization';

interface RequestContextType {
  // ─── Customer / Lead ───
  customerProfile: CustomerProfile | null;
  isIdentified: boolean;
  setCustomerProfile: (profile: CustomerProfile) => void;
  clearCustomerProfile: () => void;

  // ─── Request Basket Items ───
  items: RequestItem[];
  totalCount: number;
  requestSummary: CartPricingSummary;
  /** @deprecated Use requestSummary */
  cartSummary: CartPricingSummary;

  // ─── Drawer ───
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;

  // ─── Item management ───
  addItem: (product: ProductItem, quantity?: number, notes?: string) => void;
  addServiceItem: (
    tariff: TariffItem,
    parameters?: PricingParameters,
    notes?: string,
    location?: string
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearRequest: () => void;
  /** @deprecated Use clearRequest */
  clearCart: () => void;

  // ─── RFQ Submission ───
  submitRfq: (formData: QuoteFormData) => Promise<SubmittedRfqReceipt>;
  lastSubmittedRfq: SubmittedRfqReceipt | null;
  resetLastSubmittedRfq: () => void;
}

const RequestContext = createContext<RequestContextType | undefined>(undefined);

export const RequestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // ─── Customer Profile (persisted in localStorage) ───
  const [customerProfile, setCustomerProfileState] = useState<CustomerProfile | null>(() => {
    try {
      const saved = localStorage.getItem(APP_CONFIG.storageKeys.customerProfile);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.name === 'string' && typeof parsed.company === 'string') {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return null;
  });

  const setCustomerProfile = useCallback((profile: CustomerProfile) => {
    const sanitized = {
      name: profile.name.trim(),
      company: profile.company.trim(),
      email: profile.email.trim(),
      phone: profile.phone?.trim() || '',
    };
    setCustomerProfileState(sanitized);
    try {
      localStorage.setItem(APP_CONFIG.storageKeys.customerProfile, JSON.stringify(sanitized));
    } catch {
      // ignore
    }
  }, []);

  const clearCustomerProfile = useCallback(() => {
    setCustomerProfileState(null);
    try {
      localStorage.removeItem(APP_CONFIG.storageKeys.customerProfile);
    } catch {
      // ignore
    }
  }, []);

  const isIdentified = customerProfile !== null && customerProfile.name.length > 0 && customerProfile.company.length > 0;

  // ─── Request Basket Items (persisted in localStorage) ───
  const [items, setItems] = useState<RequestItem[]>(() => {
    try {
      const saved = localStorage.getItem(APP_CONFIG.storageKeys.requestCart);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => {
            if (item.product && !item.type) {
              return {
                type: 'product',
                id: item.product.id || String(Math.random()),
                item: {
                  product: item.product,
                  quantity: item.quantity || 1,
                  specificationsNotes: item.specificationsNotes,
                },
              } as RequestItem;
            }
            return item;
          });
        }
      }
    } catch (err) {
      console.error('Failed to load request basket from localStorage', err);
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastSubmittedRfq, setLastSubmittedRfq] = useState<SubmittedRfqReceipt | null>(() => {
    try {
      const saved = localStorage.getItem(APP_CONFIG.storageKeys.submittedRfqs);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed[parsed.length - 1] : null;
      }
    } catch {
      // ignore
    }
    return null;
  });

  useEffect(() => {
    try {
      localStorage.setItem(APP_CONFIG.storageKeys.requestCart, JSON.stringify(items));
    } catch (err) {
      console.error('Failed to save request basket to localStorage', err);
    }
  }, [items]);

  // ─── Derived state ───
  const totalCount = items.reduce((acc, item) => {
    if (item.type === 'product') {
      return acc + item.item.quantity;
    }
    return acc + (item.item.parameters.quantity || 1);
  }, 0);

  const requestSummary = useMemo(() => calculateCartSummary(items), [items]);

  // ─── Item management ───
  const addItem = useCallback((product: ProductItem, quantity = 1, notes?: string) => {
    const newItem: RequestItem = {
      type: 'product',
      id: `prod-${product.id}`,
      item: {
        product,
        quantity,
        specificationsNotes: notes,
      },
    };

    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.type === 'product' && i.item.product.id === product.id
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        const existing = updated[existingIdx];
        if (existing.type === 'product') {
          updated[existingIdx] = {
            ...existing,
            item: {
              ...existing.item,
              quantity: existing.item.quantity + quantity,
              specificationsNotes: notes || existing.item.specificationsNotes,
            },
          };
          return updated;
        }
      }
      return [...prev, newItem];
    });

    setIsDrawerOpen(true);
  }, []);

  const addServiceItem = useCallback(
    (
      tariff: TariffItem,
      parameters: PricingParameters = {},
      notes?: string,
      location?: string
    ) => {
      const calculatedPrice = calculateTariffPrice(tariff, parameters);
      const newItem: RequestItem = {
        type: 'service',
        id: `srv-${tariff.budgetCode}-${Date.now()}`,
        item: {
          id: `srv-${tariff.budgetCode}-${Date.now()}`,
          tariff,
          parameters,
          calculatedPrice,
          notes,
          location,
        },
      };

      setItems((prev) => [...prev, newItem]);
      setIsDrawerOpen(true);
    },
    []
  );

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) =>
      prev.filter(
        (i) => i.id !== itemId && (i.type === 'product' ? i.item.product.id !== itemId : true)
      )
    );
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) =>
        prev.filter(
          (i) => i.id !== itemId && (i.type === 'product' ? i.item.product.id !== itemId : true)
        )
      );
      return;
    }
    setItems((prev) =>
      prev.map((i) => {
        if (i.id === itemId || (i.type === 'product' && i.item.product.id === itemId)) {
          if (i.type === 'product') {
            return { ...i, item: { ...i.item, quantity } };
          } else {
            const updatedParams = { ...i.item.parameters, quantity };
            const updatedCalc = calculateTariffPrice(i.item.tariff, updatedParams);
            return {
              ...i,
              item: {
                ...i.item,
                parameters: updatedParams,
                calculatedPrice: updatedCalc,
              },
            };
          }
        }
        return i;
      })
    );
  }, []);

  const clearRequest = useCallback(() => {
    setItems([]);
  }, []);

  // ─── RFQ Submission ───
  const submitRfq = useCallback(
    async (rawFormData: QuoteFormData): Promise<SubmittedRfqReceipt> => {
      const formData = sanitizeObject(rawFormData);

      // Auto-fill customer profile if available and not provided
      if (!formData.company && customerProfile?.company) {
        formData.company = customerProfile.company;
      }
      if (!formData.name && customerProfile?.name) {
        formData.name = customerProfile.name;
      }
      formData.customer = customerProfile || undefined;

      const authoritativeSummary = calculateCartSummary(items);

      const storedLang =
        (typeof window !== 'undefined'
          ? (localStorage.getItem('abs_language') as 'pt' | 'en' | 'fr' | null)
          : null) || 'pt';
      const dateLocale = storedLang === 'en' ? 'en-US' : storedLang === 'fr' ? 'fr-FR' : 'pt-PT';

      const itemsSummary = items.map((item) => {
        if (item.type === 'product') {
          return {
            title: item.item.product.name,
            quantity: item.item.quantity,
          };
        } else {
          return {
            title: item.item.tariff.name[storedLang] || item.item.tariff.name.pt,
            budgetCode: item.item.tariff.budgetCode,
            quantity: item.item.parameters.quantity || 1,
            unitPriceUsd: item.item.calculatedPrice.unitPrice,
            totalUsd: item.item.calculatedPrice.total,
          };
        }
      });

      await new Promise((resolve) => setTimeout(resolve, 600));

      const receipt: SubmittedRfqReceipt = {
        protocol: generateRfqProtocol(),
        date: new Date().toLocaleDateString(dateLocale, {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        formData,
        itemsCount: items.length,
        totalEstimatedUsd: authoritativeSummary.totalEstimated,
        itemsSummary,
      };

      try {
        const existingHistory = JSON.parse(
          localStorage.getItem(APP_CONFIG.storageKeys.submittedRfqs) || '[]'
        );
        localStorage.setItem(
          APP_CONFIG.storageKeys.submittedRfqs,
          JSON.stringify([...existingHistory, receipt])
        );
      } catch (err) {
        console.error('Failed to store RFQ history in localStorage', err);
      }

      setLastSubmittedRfq(receipt);
      setItems([]);
      return receipt;
    },
    [items, customerProfile]
  );

  const resetLastSubmittedRfq = useCallback(() => {
    setLastSubmittedRfq(null);
  }, []);

  return (
    <RequestContext.Provider
      value={{
        // Customer
        customerProfile,
        isIdentified,
        setCustomerProfile,
        clearCustomerProfile,
        // Items
        items,
        totalCount,
        requestSummary,
        cartSummary: requestSummary, // backward compat alias
        // Drawer
        isDrawerOpen,
        setIsDrawerOpen,
        // Item management
        addItem,
        addServiceItem,
        removeItem,
        updateQuantity,
        clearRequest,
        clearCart: clearRequest, // backward compat alias
        // RFQ
        submitRfq,
        lastSubmittedRfq,
        resetLastSubmittedRfq,
      }}
    >
      {children}
    </RequestContext.Provider>
  );
};

export const useRequestCart = () => {
  const context = useContext(RequestContext);
  if (!context) {
    throw new Error('useRequestCart must be used within a RequestProvider');
  }
  return context;
};
