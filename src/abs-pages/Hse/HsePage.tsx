import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, AlertTriangle, CheckCircle2, HeartHandshake, Eye, Award } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export const HsePage: React.FC = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Hero Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.home.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="emerald">POLÍTICA DE SEGURANÇA, SAÚDE & MEIO AMBIENTE</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Compromisso absoluto com a <em className="accent-word accent-word--white">vida</em> e conformidade ambiental.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Mais de 1.500.000 horas trabalhadas sem incidentes com baixa (LTI). Aplicamos tolerância zero a desvios operacionais e investimos em formação contínua.
          </p>
        </div>
      </div>

      {/* Stop Work Authority Banner */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold">Stop Work Authority (SWA) Incondicional</h3>
                <p className="text-sm text-red-100 max-w-2xl">
                  Qualquer colaborador da ABS, cliente ou subcontratado tem a autoridade, a responsabilidade e o dever de interromper imediatamente qualquer trabalho caso identifique uma condição insegura.
                </p>
              </div>
            </div>
            <div className="text-xs font-mono uppercase tracking-wider font-bold bg-white text-red-700 px-4 py-2 rounded-sm shrink-0">
              Direito Inegociável
            </div>
          </div>
        </div>
      </section>

      {/* 4 HSE Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
              PILARES DE GESTÃO HSE
            </span>
            <h2 className="text-3xl font-bold text-[#0A1F44]">
              Prevenção sistemática integrada em todos os modais de transporte.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-[#1E5EFF]">01</div>
              <h4 className="text-base font-bold text-[#0A1F44]">ISO 45001:2018</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Gestão rigorosa de Saúde e Segurança no Trabalho com identificação contínua de perigos e auditorias semestrais.
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-emerald-600">02</div>
              <h4 className="text-base font-bold text-[#0A1F44]">ISO 14001:2015</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sistema de Gestão Ambiental, planos de resposta a derrames no mar (SOPEP) e descarte correto de efluentes industriais.
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-amber-600">03</div>
              <h4 className="text-base font-bold text-[#0A1F44]">Journey Management (JMP)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Planos de viagem obrigatórios para 100% dos veículos pesados com monitoramento satelital de velocidade e fadiga.
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-blue-600">04</div>
              <h4 className="text-base font-bold text-[#0A1F44]">Auditorias IOGP</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Alinhamento com as diretrizes da Associação Internacional de Produtores de Petróleo e Gás para transporte e rigging.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA to Certifications */}
      <section className="py-16 bg-[#0A1F44] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold">Consulte as nossas certificações e relatórios de auditoria</h3>
          <Link to={routes.certifications}>
            <Button variant="light" size="lg" withArrow>
              Ver Acreditações Oficiais
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
