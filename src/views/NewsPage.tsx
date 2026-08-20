import React, { useState } from 'react';
import { Clock, Calendar, ArrowRight, X, User } from 'lucide-react';
import type { NewsArticle, PageId } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface NewsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: () => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onNavigate, onOpenQuote }) => {
  const { t, language, newsArticles } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const getReadArticleLabel = () => {
    if (language === 'en') return 'Read Full Article';
    if (language === 'fr') return "Lire l'article complet";
    return 'Ler Artigo Completo';
  };

  const getCloseArticleLabel = () => {
    if (language === 'en') return 'Close Article';
    if (language === 'fr') return "Fermer l'article";
    return 'Fechar Artigo';
  };

  const getReadTimePrefix = () => {
    if (language === 'en') return 'Read time:';
    if (language === 'fr') return 'Lecture:';
    return 'Leitura de';
  };

  return (
    <div className="bg-white text-[#0A1F44]">
      {/* Header */}
      <section className="bg-[#0A1F44] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-3">
              {t('navInsights').toUpperCase()}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              {language === 'en' ? 'Offshore Industry Insights' : language === 'fr' ? 'Actualités du Secteur Offshore' : 'Atualizações do Setor Offshore'}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              {language === 'en' 
                ? 'Technical articles, corporate announcements, and logistics innovations for the energy industry.' 
                : language === 'fr' 
                ? 'Articles techniques, communiqués corporatifs et innovations logistiques pour l\'industrie de l\'énergie.' 
                : 'Artigos técnicos, comunicados institucionais e inovações em logística para a indústria de energia.'}
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#1E5EFF] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                  {art.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#1E5EFF]" /> {art.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {art.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors mb-2 leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E5EFF] flex items-center gap-1">
                    <span>{getReadArticleLabel()}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal Article Reader */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1F44]/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="relative h-64 bg-[#0A1F44]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="px-2.5 py-1 rounded bg-[#1E5EFF] text-[10px] font-bold uppercase tracking-wider">
                  {selectedArticle.category}
                </span>
                <h3 className="text-2xl font-bold text-white mt-2 leading-tight">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-4 flex-1 text-[#0A1F44]">
              <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <span className="flex items-center gap-1.5 font-medium">
                  <User className="w-3.5 h-3.5 text-[#1E5EFF]" /> {selectedArticle.author}
                </span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{getReadTimePrefix()} {selectedArticle.readTime}</span>
              </div>

              <div className="space-y-4 text-sm text-slate-700 leading-relaxed pt-2">
                {selectedArticle.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-[#1E5EFF] text-white text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
                >
                  {getCloseArticleLabel()}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
