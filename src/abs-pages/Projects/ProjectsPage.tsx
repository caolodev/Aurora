import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../../components/ui/Badge';

export const ProjectsPage: React.FC = () => {
  const { t, projectCases } = useLanguage();
  const [filter, setFilter] = useState<string>('all');

  const categories = ['all', 'Offshore', 'Heavy Lift', 'Hot-Shot'] as const;

  const filteredCases =
    filter === 'all' ? projectCases : projectCases.filter((c) => c.category === filter);

  const getFilterLabel = (cat: string) => {
    if (cat === 'all') return t('projectsPageFilterAll');
    return cat;
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.projects.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t('projectsPageBadge')}</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('projectsPageTitle')}{' '}
            <em className="accent-word accent-word--white">{t('projectsPageTitleAccent')}</em>
            {t('projectsPageTitleSuffix')}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t('projectsPageDesc')}
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#1E5EFF] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {getFilterLabel(cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Cases List */}
      <section className="py-10 lg:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          {filteredCases.length === 0 ? (
            <p className="text-sm text-slate-500">{t('projectsPageNoResults')}</p>
          ) : (
            filteredCases.map((item) => (
              <div
                key={item.id}
                className="bg-slate-50 border border-slate-200 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                {/* Image */}
                <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-[#0A1F44]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="blue">{item.badge}</Badge>
                  </div>
                </div>

                {/* Text & Specs */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-[#1E5EFF]" />
                      <span>{item.location}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200 text-xs">
                      <div>
                        <span className="text-slate-400 font-mono block">
                          {t('projectsPageCargoLabel')}
                        </span>
                        <span className="font-bold text-[#0A1F44]">{item.cargoType}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-mono block">
                          {t('projectsPageWeightLabel')}
                        </span>
                        <span className="font-bold text-[#0A1F44]">{item.weight}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-mono block">
                          {t('projectsPageTimelineLabel')}
                        </span>
                        <span className="font-bold text-[#1E5EFF]">{item.timeline}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
                    <span className="text-xs font-bold text-emerald-600">
                      {t('projectsPageResultLabel')} {item.result}
                    </span>
                    <Link
                      to={routes.projectDetail(item.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5EFF] hover:text-[#0A1F44] transition-colors"
                    >
                      <span>{t('projectsPageExplore')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
