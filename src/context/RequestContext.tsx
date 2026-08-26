import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ProductItem } from '../types/products';
import { TariffItem } from '../types/tariff';
import { PricingParameters, CalculatedPriceResult, CartPricingSummary } from '../types/pricing';
import { RequestItem, QuoteFormData, SubmittedRfqReceipt } from '../types/request';
import { calculateTariffPrice, calculateCartSummary } from '../lib/pricing/pricingEngine';
import { APP_CONFIG } from '../lib/constants';
import { generateRfqProtocol } from '../lib/utils';
import { sanitizeObject } from '../lib/security/sanitization';

interface RequestContextType {
  items: RequestItem[];
  totalCount: number;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  addItem: (product: ProductItem, quantity?: number, notes?: string) => void;
  addServiceItem: (
    tariff: TariffItem,
    parameters?: PricingParameters,
    notes?: string,
    location?: string
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartSummary: CartPricingSummary;
  submitRfq: (formData: QuoteFormData) => Promise<SubmittedRfqReceipt>;
  lastSubmittedRfq: SubmittedRfqReceipt | null;
  resetLastSubmittedRfq: () => void;
}

const RequestContext = createContext<RequestContextType | undefined>(undefined);

export const RequestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<RequestItem[]>(() => {
    try {
      const saved = localStorage.getItem(APP_CONFIG.storageKeys.requestCart);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Normalize legacy items if any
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
      console.error('Failed to load request cart from localStorage', err);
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
      const saved = JSON.stringify(items);
      localStorage.setItem(APP_CONFIG.storageKeys.requestCart, saved);
    } catch (err) {
      console.error('Failed to save request cart to localStorage', err);
    }
  }, [items]);

  const totalCount = items.reduce((acc, item) => {
    if (item.type === 'product') {
      return acc + item.item.quantity;
    }
    return acc + (item.item.parameters.quantity || 1);
  }, 0);

  const cartSummary = useMemo(() => calculateCartSummary(items), [items]);

  const addItem = (product: ProductItem, quantity = 1, notes?: string) => {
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
  };

  const addServiceItem = (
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
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId && (i.type === 'product' ? i.item.product.id !== itemId : true)));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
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
  };

  const clearCart = () => {
    setItems([]);
  };

  const submitRfq = async (rawFormData: QuoteFormData): Promise<SubmittedRfqReceipt> => {
    // 1. Sanitize form data
    const formData = sanitizeObject(rawFormData);

    // 2. Authoritatively recompute all items and totals
    const authoritativeSummary = calculateCartSummary(items);

    const itemsSummary = items.map((item) => {
      if (item.type === 'product') {
        return {
          title: item.item.product.name,
          quantity: item.item.quantity,
        };
      } else {
        return {
          title: item.item.tariff.name.pt,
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
      date: new Date().toLocaleDateString('pt-PT', {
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
    clearCart();
    return receipt;
  };

  const resetLastSubmittedRfq = () => {
    setLastSubmittedRfq(null);
  };

  return (
    <RequestContext.Provider
      value={{
        items,
        totalCount,
        isDrawerOpen,
        setIsDrawerOpen,
        addItem,
        addServiceItem,
        removeItem,
        updateQuantity,
        clearCart,
        cartSummary,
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
