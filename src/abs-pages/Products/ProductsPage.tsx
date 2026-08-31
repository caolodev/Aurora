import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Check, Package, Lock } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { useRequestCart } from '../../context/RequestContext';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { EngagementGate } from '../../components/engagement/EngagementGate';
import { ProductItem } from '../../types/products';

export const ProductsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const { addItem, items, isIdentified } = useRequestCart();
  const { t, productsData } = useLanguage();
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [pendingProduct, setPendingProduct] = useState<ProductItem | null>(null);

  const categories: { id: string; label: string }[] = [
    { id: 'todos', label: t('productsCategoryAll') },
    { id: 'octg-pipes', label: t('productsCategoryOctg') },
    { id: 'subsea-valves', label: t('productsCategorySubsea') },
    { id: 'dnv-containers', label: t('productsCategoryDnv') },
    { id: 'rigging-lifting', label: t('productsCategoryRigging') },
    { id: 'pumps-flow', label: t('productsCategoryPumps') },
    { id: 'safety-ppe', label: t('productsCategorySafety') },
    { id: 'chemicals-fluids', label: t('productsCategoryChemicals') },
    { id: 'marine-equipment', label: t('productsCategoryMarine') },
  ];

  const filteredProducts = productsData.filter((p) => {
    const matchesCat = activeCategory === 'todos' || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const isProductInCart = (prodId: string) => {
    return items.some((item) => item.type === 'product' && item.item.product.id === prodId);
  };

  const handleAdd = (prod: ProductItem) => {
    if (isIdentified) {
      addItem(prod, 1);
    } else {
      setPendingProduct(prod);
      setIsGateOpen(true);
    }
  };

  const handleGateUnlock = () => {
    setIsGateOpen(false);
    if (pendingProduct) {
      addItem(pendingProduct, 1);
      setPendingProduct(null);
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.products.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t('productsPageBadge')}</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('productsPageTitlePrefix')} <em className="accent-word accent-word--white">{t('productsPageTitleAccent')}</em>{t('productsPageTitleSuffix')}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t('productsPageSubtitle')}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="sticky top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex overflow-x-auto gap-2 no-scrollbar w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-bold font-mono uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#1E5EFF] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="w-full md:w-64 shrink-0">
            <Input
              placeholder={t('productsPageSearchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftElement={<Search className="w-4 h-4" />}
            />
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <Package className="w-12 h-12 mx-auto text-slate-400" />
              <h3 className="text-lg font-bold text-[#0A1F44]">{t('productsPageEmptyTitle')}</h3>
              <p className="text-xs text-slate-500">{t('productsPageEmptyDesc')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => {
                const inCart = isProductInCart(prod.id);

                return (
                  <div
                    key={prod.id}
                    className="bg-slate-50 border border-slate-200 hover:border-[#1E5EFF] rounded-sm overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 card-luxury-hover text-left"
                  >
                    <div className="space-y-3">
                      {/* Image */}
                      <Link to={routes.productDetail(prod.slug)} className="block relative h-48 overflow-hidden bg-white">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2 left-2">
                          <span className="text-[9px] font-mono font-bold bg-[#0A1F44] text-white px-2 py-0.5 rounded-sm">
                            {prod.sku}
                          </span>
                        </div>
                      </Link>

                      {/* Content */}
                      <div className="px-4 space-y-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1E5EFF]">
                          {prod.categoryName}
                        </span>

                        <Link to={routes.productDetail(prod.slug)}>
                          <h3 className="text-sm font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug line-clamp-2">
                            {prod.name}
                          </h3>
                        </Link>

                        <p className="text-xs text-slate-500 line-clamp-2">
                          {prod.shortDesc}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="p-4 pt-3 border-t border-slate-200 mt-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                        <span>{t('productsPageAvailabilityLabel')}</span>
                        <span className="text-[#1E5EFF]">{prod.availability}</span>
                      </div>

                      {isIdentified ? (
                        <Button
                          variant={inCart ? 'secondary' : 'primary'}
                          size="sm"
                          onClick={() => addItem(prod, 1)}
                          className="w-full justify-center"
                          leftIcon={inCart ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        >
                          {inCart ? t('productsPageAdded') : t('productsPageAddToRfq')}
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAdd(prod)}
                          className="w-full justify-center gap-1.5"
                        >
                          <Lock className="w-3.5 h-3.5 text-[#1E5EFF]" />
                          <span>{t('engagementGateViewPricing')}</span>
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Engagement Gate */}
      <EngagementGate
        isOpen={isGateOpen}
        onClose={() => {
          setIsGateOpen(false);
          setPendingProduct(null);
        }}
        onUnlock={handleGateUnlock}
        context="product"
      />
    </div>
  );
};
