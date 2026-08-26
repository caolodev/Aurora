import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Eye, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

export const AboutPage: React.FC = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Hero Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.about.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <Badge variant="blue" className="mb-4">
            QUEM SOMOS & HISTÓRICO
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Engenharia e logística com compromisso de <em className="accent-word accent-word--white">precisão</em>.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Mais de uma década de excelência no apoio logístico às maiores operadoras de petróleo, gás e infraestrutura marítima do continente.
          </p>
        </div>
      </div>

      {/* Narrative Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] font-mono block">
                ORIGEM & TRAJETÓRIA
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1F44]">
                Construindo a espinha dorsal logística de operações críticas.
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Fundada com o objetivo de elevar os padrões de agenciamento marítimo e corretagem de fretes na África Ocidental, a <strong>All Brokerage Solutions (ABS)</strong> consolidou-se como um parceiro estratégico indispensável para consórcios internacionais de energia.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Investimos continuamente em navios de apoio offshore modernos com posicionamento dinâmico DP-2, linhas de eixos hidráulicos modulares SPMT e armazéns alfandegados com tecnologia WMS e rastreamento por RFID.
              </p>
            </div>

            <div className="lg:col-span-6 relative">
              <img
                src={assets.about.boardroom}
                alt="Reunião de Diretoria e Governança Corporativa ABS"
                className="w-full h-[400px] object-cover rounded-sm border border-slate-200 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores Cards */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">Nossa Missão</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Entregar soluções integradas de transporte marítimo, rodoviário e procurement de alto rendimento, garantindo zero acidentes, conformidade regulatória rigorosa e pontualidade crítica.
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">Nossa Visão</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Ser o operador de logística e agenciamento marítimo preferido e mais confiável na bacia do Atlântico Sul, reconhecido pela inovação tecnológica e excelência operacional.
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">Nossos Valores</h3>
              <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF]" />
                  <span>Segurança inegociável (Stop Work Authority)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF]" />
                  <span>Transparência e compliance TRACE</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF]" />
                  <span>Precisão técnica de engenharia</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Internal Navigation Links to Teams, OrgStructure, etc. */}
      <section className="py-16 bg-[#0A1F44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold">Conheça a nossa estrutura corporativa</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to={routes.teams}>
              <Button variant="light" withArrow>
                Ver Equipas & Liderança
              </Button>
            </Link>
            <Link to={routes.orgStructure}>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Estrutura Organizacional
              </Button>
            </Link>
            <Link to={routes.hse}>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Padrões HSE & Segurança
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
