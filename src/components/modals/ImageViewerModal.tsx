import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react';
import { GalleryItem } from '../../types/gallery';
import { useLanguage } from '../../context/LanguageContext';

export interface ImageViewerModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export const ImageViewerModal: React.FC<ImageViewerModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev = true,
  hasNext = true,
}) => {
  const { t } = useLanguage();
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050B18]/90 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl w-full bg-[#0A1F44] text-white rounded-sm overflow-hidden shadow-2xl border border-blue-900/50 flex flex-col z-10 max-h-[92vh]"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 flex items-center justify-between border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38B6FF] px-2 py-0.5 rounded-sm bg-blue-500/20 border border-blue-400/30">
                {item.categoryLabel}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                {item.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-sm hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={t('galleryModalClose')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image & Navigation area */}
          <div className="relative flex-1 bg-black/40 flex items-center justify-center min-h-[320px] max-h-[65vh] overflow-hidden group">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="max-h-[65vh] w-auto max-w-full object-contain mx-auto"
            />

            {/* Prev button */}
            {onPrev && (
              <button
                onClick={onPrev}
                disabled={!hasPrev}
                className="absolute left-4 p-3 rounded-sm bg-[#050B18]/70 hover:bg-[#1E5EFF] text-white backdrop-blur-xs transition-all disabled:opacity-20 cursor-pointer shadow-lg"
                aria-label={t('galleryModalPrev')}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Next button */}
            {onNext && (
              <button
                onClick={onNext}
                disabled={!hasNext}
                className="absolute right-4 p-3 rounded-sm bg-[#050B18]/70 hover:bg-[#1E5EFF] text-white backdrop-blur-xs transition-all disabled:opacity-20 cursor-pointer shadow-lg"
                aria-label={t('galleryModalNext')}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Footer Caption & Metadata */}
          <div className="px-6 py-4 bg-[#050B18] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shrink-0">
            <div className="space-y-1">
              <p className="text-slate-300 leading-relaxed max-w-2xl">{item.caption}</p>
              <div className="flex items-center gap-4 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#38B6FF]" />
                  {item.location}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {item.date}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
