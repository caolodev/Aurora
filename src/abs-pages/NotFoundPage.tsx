import React from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../lib/routes';
import { Compass, ArrowRight, RotateCcw } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#050B18] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      {/* Technical Grid Background */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#1E5EFF 1px, transparent 1px), linear-gradient(90deg, #1E5EFF 1px, transparent 1px)', backgroundSize: '48px 48px' }} />

      {/* Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#1E5EFF]/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#1E5EFF]/15" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-[#1E5EFF]/20" />

      <div className="relative z-10 space-y-8 max-w-lg">
        {/* Status Code */}
        <div className="space-y-1">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#38B6FF]">
            STATUS: 404 — ROTA NÃO ENCONTRADA
          </span>
          <div className="text-[120px] sm:text-[160px] font-black text-[#0A1F44] leading-none select-none" style={{ WebkitTextStroke: '2px #1E5EFF', color: 'transparent' }}>
            404
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Coordenadas fora do alcance operacional
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            A rota que solicitou não está mapeada na nossa infraestrutura. Regresse ao ponto de origem ou selecione um destino válido.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to={routes.home}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1E5EFF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1a52e0] transition-colors rounded-sm"
          >
            <Compass className="w-4 h-4" />
            <span>Regresso ao Início</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white border border-white/20 text-xs font-bold uppercase tracking-wider hover:bg-white/15 transition-colors rounded-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Página Anterior</span>
          </button>
        </div>

        {/* Quick Navigation */}
        <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-center">
          {[
            { label: 'Serviços', href: routes.services },
            { label: 'Projectos', href: routes.projects },
            { label: 'Contactos', href: routes.contact },
          ].map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-xs font-bold text-slate-400 hover:text-[#38B6FF] transition-colors inline-flex items-center justify-center gap-1 group"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
