import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Search, Tag, ArrowRight } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';

export const InsightsPage: React.FC = () => {
  const { t, newsArticles } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('__ALL__');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(newsArticles.map((a) => a.category)));
    return cats;
  }, [newsArticles]);

  const filtered = useMemo(() => {
    return newsArticles.filter((a) => {
      const matchesCategory = activeCategory === '__ALL__' || a.category === activeCategory;
      if (!matchesCategory) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      const haystack = `${a.title} ${a.summary} ${a.category} ${(a.tags || []).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [newsArticles, search, activeCategory]);

  const featured = filtered.find((a) => a.featured);
  const rest = filtered.filter((a) => !a.featured);

  // If filtering hides featured but results exist, show no featured section
  const showFeatured = !!featured;
  const hasResults = filtered.length > 0;

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.insights.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t('insightsPageBadge')}</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('insightsPageTitlePrefix')}<em className="accent-word accent-word--white">{t('insightsPageTitleAccent')}</em>{t('insightsPageTitleSuffix')}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t('insightsPageSubtitle')}
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <section className="py-6 bg-white border-b border-slate-200 sticky top-[68px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Search */}
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('insightsSearchPlaceholder')}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]/30 focus:border-[#1E5EFF] placeholder:text-slate-400"
            />
          </div>
          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 shrink-0 hidden sm:inline">{t('insightsFilterCategory')}:</span>
            <button
              onClick={() => setActiveCategory('__ALL__')}
              className={`px-3.5 py-1.5 rounded-sm text-xs font-bold font-mono uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${activeCategory === '__ALL__' ? 'bg-[#1E5EFF] text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {t('insightsFilterAll')}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-bold font-mono uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${activeCategory === cat ? 'bg-[#1E5EFF] text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {!hasResults ? (
        <section className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-slate-500">{t('insightsNoResults')}</p>
          </div>
        </section>
      ) : (
        <>
          {/* Featured Article */}
          {showFeatured && featured && (
            <section className="py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link
                  to={routes.articleDetail(featured.slug)}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-6 relative h-80 sm:h-[420px] rounded-sm overflow-hidden hairline bg-[#0A1F44]">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="blue">{t('insightsFeaturedBadge')}</Badge>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-4 text-left">
                    <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                      <span className="text-[#1E5EFF] font-bold">{featured.category}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{featured.readTime}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{featured.date}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug">
                      {featured.title}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {featured.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(featured.tags || []).map((tag, idx) => (
                        <span key={idx} className="text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-sm">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E5EFF] group-hover:translate-x-1 transition-transform">
                      <span>{t('insightsReadFullArticle')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </div>
            </section>
          )}

          {/* Articles Grid */}
          <section className="py-20 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rest.map((article) => (
                  <Link
                    key={article.id}
                    to={routes.articleDetail(article.slug)}
                    className="bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col group hover:border-[#1E5EFF] hover:shadow-lg transition-all duration-300"
                  >
                    <div className="relative h-52 overflow-hidden bg-[#0A1F44]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                          <span className="text-[#1E5EFF] font-bold">{article.category}</span>
                          <span>·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug">
                          {article.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {article.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-500 font-mono">{article.date}</span>
                        <span className="font-bold text-[#1E5EFF] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          {t('insightsReadMore')} <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
