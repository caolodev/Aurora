import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, ShieldCheck, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { routes } from '../lib/routes';

export const Footer: React.FC = () => {
  const { t, servicesData } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="global-footer" className="bg-[#07142E] text-slate-300 pt-16 pb-8 border-t border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">

          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to={routes.home}
              className="focus:outline-none focus:ring-2 focus:ring-[#1E5EFF]/40 rounded-lg inline-block"
              aria-label="ABS Início"
            >
              <img
                src="/abs-assets/logo.png"
                alt="ABS — All Brokerage Solutions"
                className="h-11 w-auto object-contain"
              />
            </Link>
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
              {[
                { label: t('navAboutUs'), to: routes.about },
                { label: t('navOrgStructure'), to: routes.orgStructure },
                { label: t('navSocialResponsibility'), to: routes.socialResponsibility },
                { label: 'HSE', to: routes.hse },
                { label: t('navProjects'), to: routes.projects },
                { label: t('navInsights'), to: routes.insights },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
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
                  <Link
                    to={routes.services}
                    className="text-slate-400 hover:text-[#38B6FF] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to={routes.request}
                  className="text-xs font-bold text-[#38B6FF] hover:underline"
                >
                  {t('btnQuoteB2B')}
                </Link>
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
              <Link
                to={routes.contact}
                className="block w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold transition-colors text-center border border-white/10"
              >
                {t('btnOpenMap')}
              </Link>
            </div>
          </div>

        </div>

        {/* Legal & Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} ABS (All Brokerage Solutions). {t('footerLegal')}
          </div>

          <div className="flex items-center gap-6">
            <Link to={routes.contact} className="hover:text-white transition-colors">
              {t('footerPrivacy')}
            </Link>
            <Link to={routes.contact} className="hover:text-white transition-colors">
              {t('footerTerms')}
            </Link>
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

        {/* Powered By Strip */}
        <div className="pt-5 flex items-center justify-center text-[11px] font-mono text-slate-500 tracking-wider">
          <span>Powered by </span>
          <a
            href="https://gsaplatform.co"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 font-bold text-[#38B6FF] hover:text-white transition-colors"
          >
            GSAPLATFORM
          </a>
        </div>

      </div>
    </footer>
  );
};
