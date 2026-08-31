import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, PackageOpen, Tag, MapPin, Calculator, ShieldCheck } from 'lucide-react';
import { useRequestCart } from '../../context/RequestContext';
import { useLanguage } from '../../context/LanguageContext';
import { Drawer } from '../ui/Drawer';
import { Button } from '../ui/Button';
import { routes } from '../../lib/routes';

export const RequestCartDrawer: React.FC = () => {
  const {
    items,
    totalCount,
    isDrawerOpen,
    setIsDrawerOpen,
    removeItem,
    updateQuantity,
    clearCart,
    cartSummary,
  } = useRequestCart();

  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const handleProceedToRequest = () => {
    setIsDrawerOpen(false);
    navigate(routes.request);
  };

  return (
    <Drawer
      isOpen={isDrawerOpen}
      onClose={() => setIsDrawerOpen(false)}
      eyebrow={t('cartEyebrow')}
      title={`RFQ Basket (${totalCount} ${totalCount === 1 ? t('cartTitleItemSingular') : t('cartTitleItemPlural')})`}
      position="right"
      maxWidth="md"
    >
      <div className="flex flex-col h-full justify-between font-sans text-left">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 text-slate-500">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <PackageOpen className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-base text-[#0A1F44]">{t('cartEmptyTitle')}</h4>
              <p className="text-xs text-slate-500 max-w-xs">
                {t('cartEmptyDesc')}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigate(routes.services);
                }}
              >
                {t('cartViewServices')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigate(routes.products);
                }}
              >
                {t('cartViewProducts')}
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="space-y-3 overflow-y-auto pr-1 flex-1">
              {items.map((cartItem) => {
                if (cartItem.type === 'service') {
                  const service = cartItem.item;
                  return (
                    <div
                      key={cartItem.id}
                      className="p-4 bg-slate-50 border border-slate-200 rounded-xs space-y-2.5 group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1E5EFF] block">
                            {service.tariff.budgetCode} · {service.tariff.categoryLabel[language]}
                          </span>
                          <h4 className="text-xs font-bold text-[#0A1F44] leading-snug">
                            {service.tariff.name[language]}
                          </h4>
                        </div>
                        <button
                          onClick={() => removeItem(cartItem.id)}
                          className="text-slate-400 hover:text-red-500 p-1 transition-colors cursor-pointer"
                          aria-label={t('ariaRemoveItem')}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Location & Quantity Meta */}
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 border-t border-slate-200/80 pt-2">
                        {service.location && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span>{service.location}</span>
                          </div>
                        )}
                        <span className="font-bold text-[#0A1F44]">
                          {service.calculatedPrice.formulaDescription}
                        </span>
                      </div>

                      {/* Estimated Total for Item */}
                      <div className="flex items-center justify-between bg-[#0A1F44] text-white p-2.5 rounded-xs font-mono">
                        <span className="text-[10px] text-[#38B6FF] uppercase">{t('cartItemEstimatedTotal')}</span>
                        <span className="text-sm font-black">
                          USD {service.calculatedPrice.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  );
                }

                // Product Item
                const prod = cartItem.item;
                return (
                  <div
                    key={cartItem.id}
                    className="p-3.5 bg-slate-50 border border-slate-200 rounded-xs flex gap-3.5 items-start group"
                  >
                    <img
                      src={prod.product.image}
                      alt={prod.product.name}
                      className="w-14 h-14 object-cover rounded-xs border border-slate-200 shrink-0 bg-white"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-[#0A1F44] leading-snug line-clamp-2">
                          {prod.product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(cartItem.id)}
                          className="text-slate-400 hover:text-red-500 p-1 transition-colors cursor-pointer"
                          aria-label={t('ariaRemoveItem')}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-[10px] font-mono text-slate-500 block">
                        SKU: {prod.product.sku}
                      </span>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center border border-slate-300 rounded-xs bg-white">
                          <button
                            onClick={() => updateQuantity(cartItem.id, prod.quantity - 1)}
                            className="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono font-bold text-[#0A1F44]">
                            {prod.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(cartItem.id, prod.quantity + 1)}
                            className="px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Drawer Footer Actions */}
            <div className="border-t border-slate-200 pt-4 space-y-3 font-mono">
              {cartSummary.itemsSubtotal > 0 && (
                <div className="bg-[#050B18] text-white p-3.5 rounded-xs border border-blue-900/50 space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{t('cartBaseEstimate')}</span>
                    <span>USD {cartSummary.itemsSubtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-bold text-white border-t border-white/10 pt-1">
                    <span className="text-[#38B6FF]">{t('cartPreliminaryTotal')}</span>
                    <span className="text-base font-black">
                      USD {cartSummary.totalEstimated.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-slate-500 font-sans">
                <span>{totalCount} {totalCount === 1 ? t('cartItemSelectedSingular') : t('cartItemSelectedPlural')}</span>
                <button
                  onClick={clearCart}
                  className="text-xs text-red-600 hover:underline font-semibold cursor-pointer"
                >
                  {t('cartClear')}
                </button>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full justify-center gap-2"
                onClick={handleProceedToRequest}
              >
                <span>{t('cartFinalize')}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </>
        )}
      </div>
    </Drawer>
  );
};
