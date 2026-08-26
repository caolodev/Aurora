import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { INSIGHTS_ARTICLES_DATA } from '../../data/insights';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const InsightsPage: React.FC = () => {
  const featured = INSIGHTS_ARTICLES_DATA.find((a) => a.featured);
  const rest = INSIGHTS_ARTICLES_DATA.filter((a) => !a.featured);

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.insights.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">INSIGHTS & ARTIGOS TÉCNICOS</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Conhecimento técnico e <em className="accent-word accent-word--white">análise</em> do setor energético.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Artigos, notícias e estudos elaborados pelas equipas técnicas e de HSE da ABS para a indústria de petróleo e gás.
          </p>
        </div>
      </div>

      {/* Featured Article */}
      {featured && (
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
                  <Badge variant="blue">Destaque</Badge>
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
                  {featured.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-sm">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E5EFF] group-hover:translate-x-1 transition-transform">
                  <span>Ler Artigo Completo</span>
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
                      Ler <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
