import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';
import { RequestCartIndicator } from './RequestCartIndicator';
import { RequestCartDrawer } from './RequestCartDrawer';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../types';
import { routes } from '../../lib/routes';
import { Button } from '../ui/Button';
import { NAVIGATION_DATA } from '../../data/navigation';
import { MegaMenu } from './MegaMenu';

export interface HeaderProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<'company' | 'services' | 'business' | null>(null);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHeroOverlay = isHomePage && !isScrolled;
  const languages: Language[] = ['pt', 'en', 'fr'];

  return (
    <>
      {/* 1. Operational 24/7 Top Bar */}
      <div className="bg-[#050B18] text-slate-300 text-[11px] py-2 px-4 sm:px-8 border-b border-blue-950/60 hidden md:block select-none font-mono z-40 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Operações Offshore 24/7 Ativas
            </span>
            <span className="text-slate-500 text-[10px] hidden xl:inline">
              Bases: Luanda · Soyo · Cabinda · Lobito · Houston · Lisboa
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="tel:+244923000000"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#38B6FF]" />
              <span className="font-semibold text-slate-200">Hot-Shot 24h:</span>
              <span className="text-white font-bold">+244 923 000 000</span>
            </a>

            <span className="text-slate-700">|</span>

            <span className="flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38B6FF]" />
              <span>ISO 9001 · 14001 · 45001</span>
            </span>

            <span className="text-slate-700">|</span>

            {/* Language Switcher */}
            <div className="flex items-center gap-1.5 text-[10px] font-black">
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

      {/* 2. Main Sticky Navigation Bar */}
      <header
        id="global-header"
        className={`sticky top-0 z-40 w-full transition-all duration-700 ${
          isHeroOverlay
            ? 'bg-[#050B18]/95 backdrop-blur-md border-b border-white/15 py-5'
            : 'bg-[#F9F8F6]/96 backdrop-blur-md border-b border-[#1A1A1A]/12 py-3 text-[#1A1A1A]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
          <div className="flex w-full items-center justify-between">
          {/* Logo */}
          <Link
            to={routes.home}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5EFF] shrink-0"
            aria-label="ABS Início"
          >
            <img
              src="/abs-assets/logo.png"
              alt="ABS — All Brokerage Solutions"
              className="h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation with MegaMenus */}
          <DesktopNavigation isHeroOverlay={isHeroOverlay} onMenuChange={setActiveMegaMenu} showMegaMenu={false} />

          {/* Right Action Icons & CTA */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Request Cart Basket Indicator */}
            <RequestCartIndicator />

            {/* Quote CTA Button */}
            <Button
              variant={isHeroOverlay ? 'light' : 'primary'}
              size="sm"
              onClick={() => onOpenQuote()}
              className="hidden md:inline-flex"
              withArrow
            >
              Solicitar Cotação
            </Button>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`lg:hidden p-2 rounded-sm transition-colors cursor-pointer ${
                isHeroOverlay
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#1A1A1A] hover:bg-[#1A1A1A]/8'
              }`}
              aria-label="Abrir menu mobile"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
          </div>
          <div className={`w-full overflow-hidden transition-[max-height,opacity] duration-500 ease-out ${activeMegaMenu ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'}`} onMouseLeave={() => setActiveMegaMenu(null)}>
            {activeMegaMenu === 'company' && <MegaMenu isOpen isHeroOverlay={isHeroOverlay} onClose={() => setActiveMegaMenu(null)} categories={NAVIGATION_DATA.company.categories} featuredBanner={{ title: '1.5M Horas Sem Acidentes LTI', description: 'Conheça os padrões internacionais e a política incondicional de Stop Work Authority.', linkText: 'Ver Política HSE', linkHref: routes.hse }} />}
            {activeMegaMenu === 'services' && <MegaMenu isOpen isHeroOverlay={isHeroOverlay} onClose={() => setActiveMegaMenu(null)} categories={NAVIGATION_DATA.services.categories} featuredBanner={{ title: 'Central Hot-Shot 24/7 Ativa', description: 'Atendimento emergencial aéreo e marítimo para evitar paragens não programadas em sondas.', linkText: 'Contactar Plantão', linkHref: routes.contact }} />}
            {activeMegaMenu === 'business' && <MegaMenu isOpen isHeroOverlay={isHeroOverlay} onClose={() => setActiveMegaMenu(null)} categories={NAVIGATION_DATA.business.categories} featuredBanner={{ title: 'Cadeia de Valor Integrada', description: 'Soluções de engenharia desde a exploração offshore até ao abastecimento de refinarias.', linkText: 'Explorar Áreas', linkHref: routes.business }} />}
          </div>
        </div>
      </header>

      {/* 3. Global Request Cart Drawer */}
      <RequestCartDrawer />

      {/* 4. Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenQuote={() => {
          setMobileMenuOpen(false);
          onOpenQuote();
        }}
      />
    </>
  );
};
