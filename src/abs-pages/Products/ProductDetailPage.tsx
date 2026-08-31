import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Plus, Minus, Lock } from 'lucide-react';
import { routes } from '../../lib/routes';
import { useRequestCart } from '../../context/RequestContext';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EngagementGate } from '../../components/engagement/EngagementGate';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addItem, items, isIdentified } = useRequestCart();
  const { t, productsData } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [isGateOpen, setIsGateOpen] = useState(false);

  const product = productsData.find((p) => p.slug === slug || p.id === slug || p.sku === slug);

  if (!product) {
    return <Navigate to={routes.products} replace />;
  }

  const inCart = items.some((i) => i.type === 'product' && i.item.product.id === product.id);

  const handleAddToCart = () => {
    if (isIdentified) {
      addItem(product, quantity, notes);
    } else {
      setIsGateOpen(true);
    }
  };

  const handleGateUnlock = () => {
    setIsGateOpen(false);
    addItem(product, quantity, notes);
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <Link
            to={routes.products}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-500 hover:text-[#1E5EFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('productDetailBack')}</span>
          </Link>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            {/* Left Column: Product Image */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-96 sm:h-[460px] bg-slate-50 border border-slate-200 rounded-sm overflow-hidden flex items-center justify-center p-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="navy">{product.sku}</Badge>
                </div>
              </div>
            </div>

            {/* Right Column: Title, Specs & RFQ Action */}
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#1E5EFF] font-bold uppercase">
                  <span>{product.categoryName}</span>
                  <span>·</span>
                  <span>{t('productDetailOriginPrefix')} {product.origin}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A1F44] leading-tight">
                  {product.name}
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {product.fullDesc}
                </p>

                {/* Standards Chips */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {product.standards.map((std, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono font-bold px-2.5 py-1 bg-blue-50 text-[#1E5EFF] border border-blue-200 rounded-sm"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              {/* RFQ Basket Add Box */}
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
                    {t('productDetailAvailabilityLabel')}
                  </span>
                  <span className="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm border border-emerald-200">
                    {product.availability}
                  </span>
                </div>

                {isIdentified ? (
                  <>
                    {/* Quantity */}
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-[#0A1F44] uppercase tracking-wider">
                        {t('productDetailQuantityLabel')}
                      </span>
                      <div className="inline-flex items-center border border-slate-300 rounded-sm bg-white">
                        <button
                          onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                          className="p-2 text-slate-600 hover:text-[#1E5EFF] cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 text-sm font-mono font-bold text-[#0A1F44] select-none">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity((prev) => prev + 1)}
                          className="p-2 text-slate-600 hover:text-[#1E5EFF] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => addItem(product, quantity, notes)}
                      className="w-full justify-center"
                      leftIcon={<ShoppingBag className="w-4 h-4" />}
                    >
                      {inCart ? t('productDetailAddMore') : t('productDetailAddToCart')}
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleAddToCart}
                    className="w-full justify-center gap-2"
                  >
                    <Lock className="w-4 h-4 text-[#1E5EFF]" />
                    <span>{t('engagementGateViewPricing')}</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Table Section */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
              {t('productDetailSpecsEyebrow')}
            </span>
            <h2 className="text-2xl font-bold text-[#0A1F44]">
              {t('productDetailSpecsTitle')}
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-xs">
            <table className="w-full text-xs sm:text-sm divide-y divide-slate-200">
              <tbody className="divide-y divide-slate-100">
                {product.specifications.map((spec, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'}>
                    <td className="px-6 py-3.5 font-bold text-[#0A1F44] w-1/3 font-mono">
                      {spec.label}
                    </td>
                    <td className="px-6 py-3.5 text-slate-700 font-medium">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Engagement Gate */}
      <EngagementGate
        isOpen={isGateOpen}
        onClose={() => setIsGateOpen(false)}
        onUnlock={handleGateUnlock}
        context="product"
      />
    </div>
  );
};
