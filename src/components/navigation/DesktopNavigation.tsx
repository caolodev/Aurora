'use client';

import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { NAVIGATION_DATA } from '../../data/navigation';
import { MegaMenu } from './MegaMenu';
import { routes } from '../../lib/routes';
import { cn } from '../../lib/utils';

export interface DesktopNavigationProps { isHeroOverlay: boolean; onMenuChange?: (menu: MenuKey | null) => void; showMegaMenu?: boolean; }
type MenuKey = 'company' | 'services' | 'business';

export const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ isHeroOverlay, onMenuChange, showMegaMenu = true }) => {
  const [activeMegaMenu, setActiveMegaMenu] = useState<MenuKey | null>(null);
  const navLinkClass = (isActive: boolean) => cn(
    'route-link relative px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors duration-500 cursor-pointer select-none inline-flex items-center gap-2',
    isHeroOverlay ? (isActive ? 'text-white' : 'text-slate-100 hover:text-[#1E5EFF]') : (isActive ? 'text-[#1E5EFF]' : 'text-[#1A1A1A] hover:text-[#1E5EFF]')
  );
  const menuButton = (key: MenuKey, label: string) => (
    <button onMouseEnter={() => { setActiveMegaMenu(key); onMenuChange?.(key); }} onClick={() => setActiveMegaMenu((prev) => prev === key ? null : key)} className={navLinkClass(activeMegaMenu === key)} aria-expanded={activeMegaMenu === key}>
      <span>{label}</span><ChevronDown className={cn('w-3 h-3 opacity-70 transition-transform duration-300', activeMegaMenu === key && 'rotate-180')} />
    </button>
  );

  return (
    <nav className="relative hidden min-w-0 flex-1 lg:flex flex-col items-center" onMouseLeave={() => setActiveMegaMenu(null)}>
      <div className="flex items-center justify-center gap-0.5 xl:gap-1">
        {menuButton('company', 'Empresa')}
        {menuButton('services', 'Serviços')}
        {menuButton('business', 'Negócios')}
        <NavLink to={routes.projects} className={({ isActive }) => navLinkClass(isActive)} onMouseEnter={() => setActiveMegaMenu(null)}>Projetos</NavLink>
        <NavLink to={routes.products} className={({ isActive }) => navLinkClass(isActive)} onMouseEnter={() => setActiveMegaMenu(null)}><span className="flex items-center gap-1"><span>Produtos</span><span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF]" /></span></NavLink>
        <NavLink to={routes.insights} className={({ isActive }) => navLinkClass(isActive)} onMouseEnter={() => setActiveMegaMenu(null)}>Insights</NavLink>
        <NavLink to={routes.careers} className={({ isActive }) => navLinkClass(isActive)} onMouseEnter={() => setActiveMegaMenu(null)}>Carreiras</NavLink>
        <NavLink to={routes.contact} className={({ isActive }) => navLinkClass(isActive)} onMouseEnter={() => setActiveMegaMenu(null)}>Contacto</NavLink>
      </div>
      {showMegaMenu && <div className={cn('flex w-full justify-center overflow-hidden transition-[max-height,opacity,margin] duration-500 ease-out', activeMegaMenu ? 'max-h-[520px] opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0')}>
        {activeMegaMenu === 'company' && <MegaMenu isOpen onClose={() => setActiveMegaMenu(null)} categories={NAVIGATION_DATA.company.categories} featuredBanner={{ title: '1.5M Horas Sem Acidentes LTI', description: 'Conheça os padrões internacionais e a política incondicional de Stop Work Authority.', linkText: 'Ver Política HSE', linkHref: routes.hse }} />}
        {activeMegaMenu === 'services' && <MegaMenu isOpen onClose={() => setActiveMegaMenu(null)} categories={NAVIGATION_DATA.services.categories} featuredBanner={{ title: 'Central Hot-Shot 24/7 Ativa', description: 'Atendimento emergencial aéreo e marítimo para evitar paragens não programadas em sondas.', linkText: 'Contactar Plantão', linkHref: routes.contact }} />}
        {activeMegaMenu === 'business' && <MegaMenu isOpen onClose={() => setActiveMegaMenu(null)} categories={NAVIGATION_DATA.business.categories} featuredBanner={{ title: 'Cadeia de Valor Integrada', description: 'Soluções de engenharia desde a exploração offshore até ao abastecimento de refinarias.', linkText: 'Explorar Áreas', linkHref: routes.business }} />}
      </div>}
    </nav>
  );
};
