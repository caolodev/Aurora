import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Anchor, Sparkles } from 'lucide-react';
import { MegaMenuCategory } from '../../data/navigation';
import { cn } from '../../lib/utils';

export interface MegaMenuProps {
  categories: MegaMenuCategory[];
  isOpen: boolean;
  onClose: () => void;
  isHeroOverlay?: boolean;
  featuredBanner?: {
    title: string;
    description: string;
    linkText: string;
    linkHref: string;
    image?: string;
  };
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  categories,
  isOpen,
  onClose,
  featuredBanner,
  isHeroOverlay = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onMouseLeave={onClose}
      className={cn('relative z-50 w-full max-w-7xl border-b animate-in fade-in slide-in-from-top-3 duration-500', isHeroOverlay ? 'border-white/15 bg-transparent text-white' : 'border-[#1A1A1A]/12 bg-transparent text-[#1A1A1A]')}
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Categories Columns */}
          <div className={cn(featuredBanner ? 'md:col-span-8' : 'md:col-span-12', 'grid grid-cols-1 sm:grid-cols-2 gap-8')}>
            {categories.map((cat, idx) => (
              <div key={idx} className="space-y-3">
                <div className={cn('text-[11px] font-bold uppercase tracking-widest pb-2 font-mono', isHeroOverlay ? 'text-white/80 border-white/20' : 'text-[#1E5EFF] border-slate-100')}>
                  {cat.title}
                </div>

                <div className="space-y-1">
                  {cat.links.map((link, lIdx) => (
                    <Link
                      key={lIdx}
                      to={link.href}
                      onClick={onClose}
                      className={cn('group flex items-start justify-between border-b py-3 pr-2 transition-colors', isHeroOverlay ? 'border-white/10 hover:text-white' : 'border-[#1A1A1A]/8 hover:text-[#1E5EFF]')}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className={cn('text-xs font-bold transition-colors', isHeroOverlay ? 'text-white group-hover:text-[#1E5EFF]' : 'text-[#0A1F44] group-hover:text-[#1E5EFF]')}>
                            {link.title}
                          </span>
                          {link.badge && (
                            <span className="text-[9px] font-bold font-mono uppercase px-1.5 py-0.2 rounded-sm bg-blue-50 text-[#1E5EFF] border border-blue-200/60">
                              {link.badge}
                            </span>
                          )}
                        </div>
                        <p className={cn('text-[11px] line-clamp-1 leading-tight', isHeroOverlay ? 'text-white/70' : 'text-slate-500')}>
                          {link.desc}
                        </p>
                      </div>

                      <ArrowRight className="w-3.5 h-3.5 text-white/50 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#1E5EFF] transition-all shrink-0 mt-1" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Feature Banner Column (if present) */}
          {featuredBanner && (
            <div className={cn('md:col-span-4 p-7 relative overflow-hidden flex flex-col justify-between h-full', isHeroOverlay ? 'bg-[#050B18]/80 text-white' : 'bg-[#1A1A1A] text-white')}>
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/80 font-mono">
                  <Sparkles className="w-3 h-3 text-white/80" />
                  Destaque ABS
                </span>
                <h4 className="text-base font-bold text-white leading-snug">
                  {featuredBanner.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {featuredBanner.description}
                </p>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-white/10">
                <Link
                  to={featuredBanner.linkHref}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white transition-colors group/cta"
                >
                  <span>{featuredBanner.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/cta:translate-x-1" />
                </Link>
              </div>

              {/* Background gradient graphic */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-[#1E5EFF]/20 blur-2xl pointer-events-none" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
