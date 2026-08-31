import React, { useState } from 'react';
import { MapPin, Maximize2 } from 'lucide-react';
import { assets } from '../../assets';
import { GalleryCategory } from '../../types/gallery';
import { ImageViewerModal } from '../../components/modals/ImageViewerModal';
import { Badge } from '../../components/ui/Badge';
import { useLanguage } from '../../context/LanguageContext';

export const GalleryPage: React.FC = () => {
  const { t, galleryData } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todos');
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  const categories: { id: GalleryCategory; label: string }[] = [
    { id: 'todos', label: t('galleryFilterAll') },
    { id: 'operacoes', label: t('galleryCategoryOperacoes') },
    { id: 'logistica', label: t('galleryCategoryLogistica') },
    { id: 'offshore', label: t('galleryCategoryOffshore') },
    { id: 'onshore', label: t('galleryCategoryOnshore') },
    { id: 'equipamentos', label: t('galleryCategoryEquipamentos') },
    { id: 'projetos', label: t('galleryCategoryProjetos') },
    { id: 'equipa', label: t('galleryCategoryEquipa') },
    { id: 'eventos', label: t('galleryCategoryEventos') },
  ];

  const filteredItems =
    activeCategory === 'todos'
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  const activeItem = selectedItemIndex !== null ? filteredItems[selectedItemIndex] : null;

  const handlePrev = () => {
    if (selectedItemIndex !== null && selectedItemIndex > 0) {
      setSelectedItemIndex(selectedItemIndex - 1);
    }
  };

  const handleNext = () => {
    if (selectedItemIndex !== null && selectedItemIndex < filteredItems.length - 1) {
      setSelectedItemIndex(selectedItemIndex + 1);
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.gallery.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t('galleryPageBadge')}</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('galleryPageTitle')} <em className="accent-word accent-word--white">{t('galleryPageTitleAccent')}</em>
            {t('galleryPageTitleSuffix')}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t('galleryPageSubtitle')}
          </p>
        </div>
      </div>

      {/* Filter Tabs Bar */}
      <div className="sticky top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedItemIndex(null);
              }}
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
      </div>

      {/* Masonry / Grid Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setSelectedItemIndex(idx)}
                className="group relative h-80 rounded-sm overflow-hidden bg-[#0A1F44] cursor-pointer hairline hover:border-[#1E5EFF] transition-all duration-300 shadow-sm hover:shadow-lg"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/90 via-transparent to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <Badge variant="blue">{item.categoryLabel}</Badge>
                </div>

                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-sm bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Title & Location */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-left text-white space-y-1">
                  <h3 className="text-sm font-bold leading-snug group-hover:text-[#38B6FF] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <MapPin className="w-3 h-3 text-[#38B6FF]" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <ImageViewerModal
        item={activeItem}
        onClose={() => setSelectedItemIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={selectedItemIndex !== null && selectedItemIndex > 0}
        hasNext={selectedItemIndex !== null && selectedItemIndex < filteredItems.length - 1}
      />
    </div>
  );
};
