import React from 'react';
import { Mail, Phone, MapPin, Globe, ShieldCheck, ArrowUp } from 'lucide-react';
import { AbsLogo } from './AbsLogo';
import type { PageId } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: (serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuote }) => {
  const { t, servicesData } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: PageId) => {
    onNavigate(page);
  };

  return (
    <footer id="global-footer" className="bg-[#07142E] text-slate-300 pt-16 pb-8 border-t border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => handleNav('home')}
              className="focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]/40 rounded-lg text-left"
              aria-label="ABS Início"
            >
              <AbsLogo variant="white" size="md" showTagline={true} />
            </button>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t('footerBrandDesc')}
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#38B6FF]" />
                {t('certificationsStrip')}
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-[#38B6FF] font-semibold">DNV 2.7-1 Certified</span>
            </div>
          </div>

          {/* Column 2: Empresa Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              {t('footerCompanyTitle')}
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navAboutUs')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('org-structure')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navOrgStructure')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('social-responsibility')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navSocialResponsibility')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('operations')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navOpsCapacity')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('coverage')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navGeoCoverage')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('hse')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navHse')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('projects')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navProjects')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('news')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('navInsights')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Serviços Quick List */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              {t('footerServicesTitle')}
            </div>
            <ul className="space-y-2 text-xs">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => {
                      handleNav('services');
                    }}
                    className="text-slate-400 hover:text-[#38B6FF] transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => onOpenQuote()}
                  className="text-xs font-bold text-[#38B6FF] hover:underline cursor-pointer"
                >
                  {t('btnQuoteB2B')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contactos & Plantões */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              {t('footerContactsTitle')}
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38B6FF] shrink-0 mt-0.5" />
                <span>{t('baseAddress')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#38B6FF] shrink-0" />
                <span>{t('hotshotCentral')} +244 923 000 000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38B6FF] shrink-0" />
                <span>operacoes@abs-brokerage.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#38B6FF] shrink-0" />
                <span>Soyo · Cabinda · Lisboa · Houston</span>
              </li>
            </ul>

            <div className="pt-3">
              <button
                onClick={() => handleNav('contact')}
                className="w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold transition-colors text-center border border-white/10 cursor-pointer"
              >
                {t('btnOpenMap')}
              </button>
            </div>
          </div>

        </div>

        {/* Legal & Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} ABS (All Brokerage Solutions). {t('footerLegal')}
          </div>
          
          <div className="flex items-center gap-6">
            <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
              {t('footerPrivacy')}
            </button>
            <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
              {t('footerTerms')}
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              aria-label="Voltar ao topo"
            >
              <span>{t('footerBackToTop')}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
