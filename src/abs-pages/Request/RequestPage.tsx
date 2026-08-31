import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, CheckCircle2, ArrowRight, ShieldCheck, Tag, MapPin, Calculator, FileCheck, User, Mail, Briefcase } from 'lucide-react';
import { useRequestCart } from '../../context/RequestContext';
import { useLanguage } from '../../context/LanguageContext';
import { routes } from '../../lib/routes';
import { DynamicServiceForm } from '../../components/forms/DynamicServiceForm';
import { TARIFF_CATEGORIES } from '../../data/tariffs/absTariffs2026';
import { QuoteFormData, SubmittedRfqReceipt } from '../../types/request';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const RequestPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { language, t } = useLanguage();

  const { items, totalCount, removeItem, updateQuantity, clearCart, cartSummary, submitRfq, customerProfile, isIdentified } = useRequestCart();
  const initialCategory = searchParams.get('category') || 'airfreight';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedRfqReceipt | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formValues: Record<string, any>) => {
    setIsSubmitting(true);
    try {
      // Use customer profile from context (collected via EngagementGate)
      const quoteData: QuoteFormData = {
        company: customerProfile?.company || formValues.company || '',
        name: customerProfile?.name || formValues.name || '',
        email: customerProfile?.email || formValues.email || '',
        phone: customerProfile?.phone || formValues.phone || '',
        customer: customerProfile || undefined,
        serviceCategory: selectedCategory,
        serviceParameters: formValues,
        urgency: formValues.urgency || 'priority',
        comments: formValues.cargoDescription || formValues.applicantFullName || '',
        _hp_verification: formValues._hp_verification,
      };

      const receipt = await submitRfq(quoteData);
      setSubmittedReceipt(receipt);
    } catch (err) {
      console.error('Failed to submit RFQ', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div className="bg-[#050B18] text-white py-14 border-b border-blue-950/60 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="blue">{t('rfqBadge')}</Badge>
            <span className="text-xs font-mono text-emerald-400 font-bold border border-emerald-500/30 px-2 py-0.5 rounded-xs bg-emerald-500/10">
              {t('rfqAuditBadge')}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t('rfqPageTitle')}
          </h1>
          <p className="text-sm text-slate-300 font-normal max-w-2xl">
            {t('rfqPageDesc')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Customer Profile Summary (if identified) */}
        {isIdentified && customerProfile && (
          <div className="mb-8 p-4 bg-white rounded-xs border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1E5EFF]" />
                  <span className="text-slate-500">{t('rfqReceiptContact')}:</span>
                  <span className="font-bold text-[#0A1F44]">{customerProfile.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#1E5EFF]" />
                  <span className="text-slate-500">{t('rfqReceiptCompany')}:</span>
                  <span className="font-bold text-[#0A1F44]">{customerProfile.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#1E5EFF]" />
                  <span className="text-slate-500">{t('rfqReceiptEmail')}:</span>
                  <span className="font-bold text-[#1E5EFF]">{customerProfile.email}</span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-xs border border-emerald-200">
                {t('rfqAuditBadge')}
              </span>
            </div>
          </div>
        )}

        {submittedReceipt ? (
          /* Submission Success State */
          <div className="max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-xs border border-emerald-200 shadow-lg text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <FileCheck className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-600 block">
                {t('rfqSuccessBadge')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
                {t('rfqProtocolPrefix')} <span className="font-mono text-[#1E5EFF]">{submittedReceipt.protocol}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                {t('rfqSuccessDesc').replace('{date}', submittedReceipt.date)}
              </p>
            </div>

            {/* Receipt Summary Box */}
            <div className="bg-[#050B18] text-white p-6 rounded-xs border border-blue-900/50 text-left font-mono space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs text-slate-300">
                <span>{t('rfqReceiptCompany')}</span>
                <span className="font-bold text-white">{submittedReceipt.formData.company}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs text-slate-300">
                <span>{t('rfqReceiptContact')}</span>
                <span className="font-bold text-white">{submittedReceipt.formData.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs text-slate-300">
                <span>{t('rfqReceiptEmail')}</span>
                <span className="font-bold text-[#38B6FF]">{submittedReceipt.formData.email}</span>
              </div>
              {submittedReceipt.totalEstimatedUsd !== undefined && submittedReceipt.totalEstimatedUsd > 0 && (
                <div className="flex items-center justify-between pt-1 text-sm font-bold text-white">
                  <span className="text-[#38B6FF]">{t('rfqReceiptTotal')}</span>
                  <span className="text-lg font-black text-emerald-400">
                    USD {submittedReceipt.totalEstimatedUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-4 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setSubmittedReceipt(null)}
              >
                {t('rfqNewRequest')}
              </Button>
              <Link to={routes.services}>
                <Button variant="outline" size="md">
                  {t('rfqBackToServices')}
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          /* Main RFQ Form and Cart Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Category Selector & Schema-driven Dynamic Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xs border border-slate-200 shadow-sm space-y-6 text-left">
              {/* Category Switcher Tabs */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
                  {t('rfqSelectScope')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                  {TARIFF_CATEGORIES.slice(0, 6).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-2.5 rounded-xs text-left border transition-all cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-[#0A1F44] text-white border-[#1E5EFF] font-bold shadow-2xs'
                          : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="block truncate">{cat.title[language]}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {cat.budgetCodePrefix} ({cat.itemCount})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Service Form */}
              <DynamicServiceForm
                category={selectedCategory}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
              />
            </div>

            {/* Right Column: Attached Items Basket & Authoritative Summary */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="bg-white p-6 rounded-xs border border-slate-200 shadow-sm space-y-4 font-sans">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#1E5EFF]" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0A1F44] font-mono">
                      {t('rfqAttachedItems')} ({totalCount})
                    </h3>
                  </div>
                  {items.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-xs text-red-600 hover:underline font-semibold cursor-pointer font-mono"
                    >
                      {t('rfqClearCart')}
                    </button>
                  )}
                </div>

                {items.length === 0 ? (
                  <div className="py-8 text-center text-slate-500 space-y-2">
                    <p className="text-xs">{t('rfqEmptyCart')}</p>
                    <p className="text-[11px] text-slate-400">
                      {t('rfqEmptyCartDesc')}
                    </p>
                    <div className="pt-2">
                      <Link to={routes.services}>
                        <Button variant="outline" size="sm" className="font-mono">
                          {t('rfqAddServices')}
                        </Button>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                    {items.map((cartItem) => {
                      if (cartItem.type === 'service') {
                        const srv = cartItem.item;
                        return (
                          <div
                            key={cartItem.id}
                            className="p-3.5 bg-slate-50 border border-slate-200 rounded-xs space-y-2"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="space-y-0.5">
                                <span className="text-[10px] font-mono font-bold uppercase text-[#1E5EFF] block">
                                  {srv.tariff.budgetCode}
                                </span>
                                <h4 className="text-xs font-bold text-[#0A1F44] leading-snug">
                                  {srv.tariff.name[language]}
                                </h4>
                              </div>
                              <button
                                onClick={() => removeItem(cartItem.id)}
                                className="text-slate-400 hover:text-red-500 p-1 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center justify-between text-xs font-mono pt-1 border-t border-slate-200">
                              <span className="text-slate-500">{srv.calculatedPrice.formulaDescription}</span>
                              <span className="font-bold text-[#0A1F44]">
                                USD {srv.calculatedPrice.total.toFixed(2)}
                              </span>
                            </div>
                          </div>
                        );
                      }

                      const prod = cartItem.item;
                      return (
                        <div
                          key={cartItem.id}
                          className="p-3 bg-slate-50 border border-slate-200 rounded-xs flex items-center justify-between"
                        >
                          <div>
                            <h4 className="text-xs font-bold text-[#0A1F44]">{prod.product.name}</h4>
                            <span className="text-[10px] font-mono text-slate-500">{t('rfqQty')} {prod.quantity}</span>
                          </div>
                          <button
                            onClick={() => removeItem(cartItem.id)}
                            className="text-slate-400 hover:text-red-500 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Subtotal Strip */}
                {cartSummary.itemsSubtotal > 0 && (
                  <div className="bg-[#050B18] text-white p-4 rounded-xs border border-blue-900/50 space-y-1 font-mono">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>{t('rfqTableEstimate')}</span>
                      <span className="text-base font-bold text-emerald-400">
                        USD {cartSummary.totalEstimated.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Regulatory Assurance Strip */}
              <div className="p-4 bg-slate-100 rounded-xs border border-slate-200 text-xs text-slate-600 space-y-1.5 font-mono">
                <div className="flex items-center gap-2 font-bold text-[#0A1F44]">
                  <ShieldCheck className="w-4 h-4 text-[#1E5EFF]" />
                  <span>{t('rfqComplianceTitle')}</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  {t('rfqComplianceDesc')}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
