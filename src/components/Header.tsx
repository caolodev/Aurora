import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShieldCheck, ChevronDown, ChevronRight, ArrowRight } from 'lucide-react';
import logoAsset from '../assets/logo.png'; // ajusta este caminho conforme a tua estrutura de pastas
import type { PageId } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: (serviceId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const isHeroOverlay = !isScrolled;

  const navLinkClass = (extra = '') =>
    `route-link relative px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
      isHeroOverlay ? 'text-slate-200 hover:text-white' : 'text-[#0A1F44] hover:text-[#1E5EFF]'
    } ${extra}`;

  const languages = ['pt', 'en', 'fr'] as const;

  return (
    <>
      <style>{`
        .route-link::after {
          content: '';
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 4px;
          height: 1.5px;
          background: #38B6FF;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .route-link:hover::after {
          transform: scaleX(1);
        }
        @keyframes dropDownIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .group:hover .dropdown-panel {
          animation: dropDownIn 0.18s ease forwards;
        }
      `}</style>

      {/* Faixa operacional superior */}
      <div className="bg-[#06142E] text-slate-300 text-[11px] py-3 border px-4 sm:px-8 border-b border-blue-950/40 hidden md:block select-none font-mono">
        <div className="max-w-375 mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium tracking-tight">
              <span className="w-1.5 h-1.5 bg-emerald-400 animate-pulse" />
              {t('status247')}
            </span>
            <span className="text-slate-500 text-[10px] tracking-wide">
              {t('logisticCorridor')}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+244923000000"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#1E5EFF]" />
              <span className="font-semibold text-slate-200">{t('hotshotCentral')}</span>
              <span>+244 923 000 000</span>
            </a>
            <span className="text-slate-700">/</span>
            <span className="flex items-center gap-1 text-slate-300 mr-2">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> {t('certificationsStrip')}
            </span>
            <span className="text-slate-700">/</span>

            <div className="flex items-center gap-1.5 text-[10px] font-black tracking-wide">
              {languages.map((lng, i) => (
                <React.Fragment key={lng}>
                  {i > 0 && <span className="text-slate-600">/</span>}
                  <button
                    onClick={() => setLanguage(lng)}
                    className={`transition-colors cursor-pointer pb-0.5 border-b ${
                      language === lng
                        ? 'text-white border-[#38B6FF]'
                        : 'text-slate-500 border-transparent hover:text-white'
                    }`}
                  >
                    {lng.toUpperCase()}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navbar principal fixa */}
      <header
        id="global-header"
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 py-3'
            : 'bg-[#0A1F44]/90 backdrop-blur-md border-b border-white/10 py-4'
        }`}
        >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => handleNavClick('home')}
            className="focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]/40 text-left"
            aria-label="ABS Início"
          >
            <img
              src={logoAsset}
              alt="ABS - All Brokerage Solutions"
              className="h-9 lg:h-10 w-auto object-contain"
            />
          </button>

          <nav className="hidden lg:flex items-center">
            <button onClick={() => handleNavClick('home')} className={navLinkClass()}>
              {t('navHome')}
            </button>

            <div className="relative group">
              <button className={navLinkClass('flex items-center gap-1')}>
                <span>{t('navCompany')}</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>
              <div className="dropdown-panel absolute left-0 mt-px w-64 bg-white border border-slate-200 border-t-2 border-t-[#1E5EFF] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-150 z-50">
                {[
                  { id: 'about' as PageId, label: t('navAboutUs') },
                  { id: 'org-structure' as PageId, label: t('navOrgStructure') },
                  { id: 'social-responsibility' as PageId, label: t('navSocialResponsibility') },
                  { id: 'hse' as PageId, label: t('navHse') },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="group/item w-full flex items-center justify-between text-left px-4 py-2.5 text-xs font-semibold uppercase text-slate-700 hover:text-[#1E5EFF] hover:bg-slate-50 border-b border-slate-100 last:border-0 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <div className="relative group">
              <button className={navLinkClass('flex items-center gap-1')}>
                <span>{t('navServices')}</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>
              <div className="dropdown-panel absolute left-0 mt-px w-64 bg-white border border-slate-200 border-t-2 border-t-[#1E5EFF] shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-150 z-50">
                {[
                  { id: 'services' as PageId, label: t('navAllServices') },
                  { id: 'operations' as PageId, label: t('navOpsCapacity') },
                  { id: 'coverage' as PageId, label: t('navGeoCoverage') },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="group/item w-full flex items-center justify-between text-left px-4 py-2.5 text-xs font-semibold uppercase text-slate-700 hover:text-[#1E5EFF] hover:bg-slate-50 border-b border-slate-100 last:border-0 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => handleNavClick('projects')} className={navLinkClass()}>
              {t('navProjects')}
            </button>
            <button onClick={() => handleNavClick('news')} className={navLinkClass()}>
              {t('navInsights')}
            </button>
            <button onClick={() => handleNavClick('contact')} className={navLinkClass()}>
              {t('navContact')}
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              id="header-cta-quote"
              onClick={() => onOpenQuote()}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#1E5EFF] hover:bg-[#0B3FD1] active:scale-[0.98] transition-all cursor-pointer group/cta"
            >
              {t('btnRequestService')}
              <ArrowRight className="w-3.5 h-3.5 -translate-x-1 opacity-0 group-hover/cta:opacity-100 group-hover/cta:translate-x-0 transition-all" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors cursor-pointer ${
                isHeroOverlay ? 'text-white hover:bg-white/10' : 'text-[#0A1F44] hover:bg-slate-100'
              }`}
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl animate-in slide-in-from-top duration-200 z-50 max-h-[85vh] overflow-y-auto">
            <div className="px-6 py-6 space-y-2">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                  Idioma / Language
                </span>
                <div className="flex items-center gap-3 text-xs font-black">
                  {languages.map((lng) => (
                    <button
                      key={lng}
                      onClick={() => setLanguage(lng)}
                      className={`pb-0.5 border-b-2 cursor-pointer ${
                        language === lng ? 'text-[#1E5EFF] border-[#1E5EFF]' : 'text-slate-500 border-transparent'
                      }`}
                    >
                      {lng.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-[11px] font-bold tracking-wider uppercase text-slate-400 pt-2 px-1">
                Navegação
              </div>

              <button
                onClick={() => handleNavClick('home')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
              >
                <span>{t('navHome')}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <div>
                <button
                  onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0A1F44] hover:bg-slate-50 text-left border-b border-slate-100"
                >
                  <span>{t('navCompany')}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileCompanyOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileCompanyOpen && (
                  <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#1E5EFF]/30 ml-2">
                    <button onClick={() => handleNavClick('about')} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#1E5EFF]">
                      {t('navAboutUs')}
                    </button>
                    <button onClick={() => handleNavClick('org-structure')} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#1E5EFF]">
                      {t('navOrgStructure')}
                    </button>
                    <button onClick={() => handleNavClick('social-responsibility')} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#1E5EFF]">
                      {t('navSocialResponsibility')}
                    </button>
                    <button onClick={() => handleNavClick('hse')} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#1E5EFF]">
                      {t('navHse')}
                    </button>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0A1F44] hover:bg-slate-50 text-left border-b border-slate-100"
                >
                  <span>{t('navServices')}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#1E5EFF]/30 ml-2">
                    <button onClick={() => handleNavClick('services')} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#1E5EFF]">
                      {t('navAllServices')}
                    </button>
                    <button onClick={() => handleNavClick('operations')} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#1E5EFF]">
                      {t('navOpsCapacity')}
                    </button>
                    <button onClick={() => handleNavClick('coverage')} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#1E5EFF]">
                      {t('navGeoCoverage')}
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleNavClick('projects')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
              >
                <span>{t('navProjects')}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => handleNavClick('news')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
              >
                <span>{t('navInsights')}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => handleNavClick('contact')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#0A1F44] hover:bg-slate-50"
              >
                <span>{t('navContact')}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full py-3 text-sm font-bold uppercase tracking-wider text-white bg-[#1E5EFF] hover:bg-[#0B3FD1] transition-colors text-center cursor-pointer"
                >
                  {t('btnRequestService')}
                </button>
                <div className="text-center">
                  <a href="tel:+244923000000" className="text-xs font-semibold text-slate-600 hover:text-[#1E5EFF]">
                    Hot-Shot 24/7: <span className="text-[#0A1F44]">+244 923 000 000</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};