import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Tag, ArrowRight, Share2 } from 'lucide-react';
import { routes } from '../../lib/routes';
import { Badge } from '../../components/ui/Badge';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useLanguage } from '../../context/LanguageContext';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { progress } = useScrollProgress();
  const { t, newsArticles } = useLanguage();

  const article = newsArticles.find((a) => a.slug === slug || a.id === slug);
  const related = newsArticles.filter((a) => a.id !== article?.id).slice(0, 2);

  if (!article) {
    return (
      <div className="w-full bg-[#F8FAFC] text-[#0A1F44] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl font-bold">{t('articleDetailNotFound')}</h2>
          <p className="text-sm text-slate-600">{t('articleDetailNotFoundDesc')}</p>
          <Link to={routes.insights} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E5EFF] hover:underline">
            <ArrowLeft className="w-4 h-4" /> {t('articleDetailGoBack')}
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = { title: article.title, text: article.summary, url };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#1E5EFF] z-50 transition-all duration-100"
        style={{ width: `${progress * 100}%` }}
      />

      {/* Hero Image + Header */}
      <div className="relative h-[55vh] min-h-[360px] bg-[#050B18] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end pb-10 px-4 sm:px-8 max-w-4xl mx-auto">
          <Link
            to={routes.insights}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('articleDetailBack')}</span>
          </Link>

          <Badge variant="blue" className="mb-3 w-fit">{article.category}</Badge>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 mt-4 text-xs text-slate-300 font-mono">
            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-[#38B6FF]" />{article.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#38B6FF]" />{article.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#38B6FF]" />{article.readTime}</span>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        {/* Summary Lead */}
        <p className="text-lg sm:text-xl font-semibold text-slate-700 leading-relaxed border-l-4 border-[#1E5EFF] pl-6 py-1">
          {article.summary}
        </p>

        {/* Full Content Paragraphs */}
        <div className="space-y-6 text-base text-slate-700 leading-relaxed">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="pt-8 border-t border-slate-200 flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mr-2">{t('articleDetailTagsLabel')}</span>
          {(article.tags || []).map((tag, idx) => (
            <span key={idx} className="text-xs font-mono font-bold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-sm border border-slate-200">
              #{tag}
            </span>
          ))}
          <button
            onClick={handleShare}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5EFF] hover:text-[#0A1F44] transition-colors cursor-pointer"
            aria-label={t('articleDetailShareLabel')}
          >
            <Share2 className="w-4 h-4" /> {t('articleDetailShare')}
          </button>
        </div>

        {/* Author Bio */}
        <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#1E5EFF] text-white flex items-center justify-center font-bold text-lg shrink-0">
            {article.author.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-bold text-[#0A1F44]">{article.author}</div>
            <div className="text-xs text-slate-500">{article.authorRole || t('articleDetailAuthorFallback')}</div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-white border-t border-slate-200 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-8">{t('articleDetailRelatedTitle')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={routes.articleDetail(rel.slug)}
                  className="group flex gap-4 p-5 bg-slate-50 border border-slate-200 rounded-sm hover:border-[#1E5EFF] transition-all"
                >
                  <div className="w-24 h-20 rounded-sm overflow-hidden bg-[#0A1F44] shrink-0">
                    <img src={rel.image} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-mono font-bold text-[#1E5EFF]">{rel.category}</span>
                    <h4 className="text-sm font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug line-clamp-2">{rel.title}</h4>
                    <span className="text-[11px] text-slate-400 font-mono">{rel.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
