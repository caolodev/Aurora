import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Phone, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { getNavigationData, MegaMenuLink } from '../../data/navigation';
import { routes } from '../../lib/routes';
import { Language } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useRequestCart } from '../../context/RequestContext';
import { Button } from '../ui/Button';

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  onOpenQuote,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { totalCount, setIsDrawerOpen } = useRequestCart();
  const NAVIGATION_DATA = getNavigationData(language);

  const [companyOpen, setCompanyOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);

  if (!isOpen) return null;

  const languages: Language[] = ['pt', 'en', 'fr'];

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-[#050B18]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white text-[#0A1F44] shadow-2xl flex flex-col overflow-y-auto">
        {/* Mobile Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-[#0A1F44] text-white">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              {t('mobileLangLabel')}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
              {languages.map((lng, idx) => (
                <React.Fragment key={lng}>
                  {idx > 0 && <span className="text-slate-500">/</span>}
                  <button
                    onClick={() => setLanguage(lng)}
                    className={`pb-0.5 border-b cursor-pointer ${
                      language === lng
                        ? 'text-[#38B6FF] border-[#38B6FF]'
                        : 'text-slate-400 border-transparent hover:text-white'
                    }`}
                  >
                    {lng.toUpperCase()}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-sm hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={t('ariaCloseMenu')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="p-4 space-y-1 flex-1 overflow-y-auto">
          <NavLink
            to={routes.home}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
          >
            <span>{t('navHome')}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </NavLink>

          {/* Empresa Accordion */}
          <div>
            <button
              onClick={() => setCompanyOpen(!companyOpen)}
              className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100 text-left cursor-pointer"
            >
              <span>{t('navCompany')}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                  companyOpen ? 'rotate-180 text-[#1E5EFF]' : ''
                }`}
              />
            </button>
            {companyOpen && (
              <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 border-l-2 border-[#1E5EFF] my-1">
                {(() => {
                  const links = NAVIGATION_DATA.company.categories.flatMap((cat) => cat.links) as MegaMenuLink[];
                  return links.map((link: MegaMenuLink, idx: number) => (
                    <Link
                      key={idx}
                      to={link.href}
                      onClick={handleLinkClick}
                      className="block px-3 py-2 text-xs font-bold text-slate-700 hover:text-[#1E5EFF]"
                    >
                      {link.title}
                    </Link>
                  ));
                })()}
              </div>
            )}
          </div>

          {/* Serviços Accordion */}
          <div>
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100 text-left cursor-pointer"
            >
              <span>{t('navServices')}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#1E5EFF]' : ''
                }`}
              />
            </button>
            {servicesOpen && (
              <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 border-l-2 border-[#1E5EFF] my-1">
                <Link
                  to={routes.services}
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-xs font-bold text-[#1E5EFF]"
                >
                  {t('mobileViewAllServices')}
                </Link>
                {(() => {
                  const links = NAVIGATION_DATA.services.categories.flatMap((cat) => cat.links) as MegaMenuLink[];
                  return links.map((link: MegaMenuLink, idx: number) => (
                    <Link
                      key={idx}
                      to={link.href}
                      onClick={handleLinkClick}
                      className="block px-3 py-2 text-xs font-bold text-slate-700 hover:text-[#1E5EFF]"
                    >
                      {link.title}
                    </Link>
                  ));
                })()}
              </div>
            )}
          </div>

          {/* Negócios Accordion */}
          <div>
            <button
              onClick={() => setBusinessOpen(!businessOpen)}
              className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100 text-left cursor-pointer"
            >
              <span>{t('navBusiness')}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                  businessOpen ? 'rotate-180 text-[#1E5EFF]' : ''
                }`}
              />
            </button>
            {businessOpen && (
              <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 border-l-2 border-[#1E5EFF] my-1">
                <Link
                  to={routes.business}
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-xs font-bold text-[#1E5EFF]"
                >
                  {t('mobileBusinessCoverage')}
                </Link>
                {(() => {
                  const links = NAVIGATION_DATA.business.categories.flatMap((cat) => cat.links) as MegaMenuLink[];
                  return links.map((link: MegaMenuLink, idx: number) => (
                    <Link
                      key={idx}
                      to={link.href}
                      onClick={handleLinkClick}
                      className="block px-3 py-2 text-xs font-bold text-slate-700 hover:text-[#1E5EFF]"
                    >
                      {link.title}
                    </Link>
                  ));
                })()}
              </div>
            )}
          </div>

          <NavLink
            to={routes.projects}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
          >
            <span>{t('mobileProjectsCases')}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </NavLink>

          <NavLink
            to={routes.products}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
          >
            <span className="flex items-center gap-2">
              <span>{t('mobileProductsCatalog')}</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-blue-50 text-[#1E5EFF] rounded-sm font-mono">
                RFQ
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </NavLink>

          <NavLink
            to={routes.insights}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
          >
            <span>{t('mobileInsightsNews')}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </NavLink>

          <NavLink
            to={routes.careers}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50 border-b border-slate-100"
          >
            <span>{t('mobileCareersOpportunities')}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </NavLink>

          <NavLink
            to={routes.contact}
            onClick={handleLinkClick}
            className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-bold text-[#0A1F44] hover:bg-slate-50"
          >
            <span>{t('mobileContactsBases')}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </NavLink>
        </div>

        {/* Mobile Drawer Bottom Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3 shrink-0">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onClose();
                setIsDrawerOpen(true);
              }}
              className="flex-1"
              leftIcon={<ShoppingBag className="w-3.5 h-3.5" />}
            >
              {t('mobileCartLabel')} ({totalCount})
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="flex-1"
            >
              {t('mobileQuickQuote')}
            </Button>
          </div>

          <div className="text-center pt-1">
            <a
              href="tel:+244923000000"
              className="text-xs font-semibold text-slate-600 hover:text-[#1E5EFF] inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#1E5EFF]" />
              <span>{t('mobileHotshotLabel')} +244 923 000 000</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
