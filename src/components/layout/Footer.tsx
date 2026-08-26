import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, ShieldCheck, ArrowUp, ArrowRight } from 'lucide-react';
import { routes } from '../../lib/routes';
import { SERVICES_DATA } from '../../data/services';
import { useLanguage } from '../../context/LanguageContext';

export interface FooterProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuote }) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="global-footer" className="bg-[#050B18] text-slate-300 pt-16 pb-8 border-t border-blue-950/60 font-sans select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Corporate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          
          {/* Column 1: Brand & Credentials (Col Span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to={routes.home} aria-label="ABS Início" className="inline-block">
              <img
                src="/abs-assets/logo.png"
                alt="ABS — All Brokerage Solutions"
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              All Brokerage Solutions (ABS) — Soluções integradas de agenciamento marítimo, procurement técnico, transporte pesado e logística offshore para a indústria de energia.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#38B6FF] shrink-0" />
                <span className="font-semibold text-white">Certificações ISO 9001 · 14001 · 45001</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF]" />
                <span>Contentores & Rigging DNV 2.7-1 / EN 12079</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38B6FF]" />
                <span>TRACE International Anti-Bribery Compliance</span>
              </div>
            </div>
          </div>

          {/* Column 2: Empresa & Governança (Col Span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Empresa
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to={routes.about} className="text-slate-400 hover:text-white transition-colors">
                  Sobre a ABS
                </Link>
              </li>
              <li>
                <Link to={routes.teams} className="text-slate-400 hover:text-[#38B6FF] transition-colors flex items-center gap-1.5">
                  <span>Equipas</span>
                  <span className="text-[9px] px-1 bg-blue-500/20 text-[#38B6FF] rounded-xs font-mono">Novo</span>
                </Link>
              </li>
              <li>
                <Link to={routes.orgStructure} className="text-slate-400 hover:text-white transition-colors">
                  Estrutura Organizacional
                </Link>
              </li>
              <li>
                <Link to={routes.socialResponsibility} className="text-slate-400 hover:text-white transition-colors">
                  Responsabilidade Social
                </Link>
              </li>
              <li>
                <Link to={routes.hse} className="text-slate-400 hover:text-white transition-colors">
                  Segurança & HSE
                </Link>
              </li>
              <li>
                <Link to={routes.certifications} className="text-slate-400 hover:text-white transition-colors">
                  Certificações
                </Link>
              </li>
              <li>
                <Link to={routes.gallery} className="text-slate-400 hover:text-white transition-colors">
                  Galeria Operacional
                </Link>
              </li>
              <li>
                <Link to={routes.careers} className="text-slate-400 hover:text-white transition-colors">
                  Carreiras & Vagas
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Serviços & Negócios (Col Span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Serviços & Negócios
            </div>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={routes.serviceDetail(srv.slug)}
                    className="text-slate-400 hover:text-[#38B6FF] transition-colors line-clamp-1"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={routes.products} className="text-[#38B6FF] hover:underline font-bold pt-1 block">
                  → Catálogo de Produtos & RFQ
                </Link>
              </li>
              <li>
                <Link to={routes.business} className="text-slate-400 hover:text-white transition-colors">
                  Cadeia de Valor Oil & Gas
                </Link>
              </li>
              <li>
                <Link to={routes.insights} className="text-slate-400 hover:text-white transition-colors">
                  Insights & Artigos Técnicos
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contactos & Plantões 24h (Col Span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Contactos & Bases
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38B6FF] shrink-0 mt-0.5" />
                <span>Base Central: Terminal Polivalente do Porto de Luanda, Angola</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#38B6FF] shrink-0" />
                <span>Hot-Shot 24h: <strong className="text-white">+244 923 000 000</strong></span>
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
                onClick={() => onOpenQuote()}
                className="w-full py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white rounded-sm text-xs font-bold uppercase tracking-wider transition-colors text-center cursor-pointer shadow-sm"
              >
                Solicitar Cotação B2B
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} ABS (All Brokerage Solutions). Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <Link to={routes.contact} className="hover:text-white transition-colors">
              Privacidade & Compliance
            </Link>
            <Link to={routes.contact} className="hover:text-white transition-colors">
              Termos de Serviço
            </Link>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-sm bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer font-mono text-[11px]"
              aria-label="Voltar ao topo"
            >
              <span>Topo</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
