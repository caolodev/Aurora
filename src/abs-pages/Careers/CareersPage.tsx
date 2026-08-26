import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, Award, Users } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { CAREER_POSITIONS_DATA } from '../../data/careers';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export const CareersPage: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<string>('todos');

  const departments = ['todos', 'Engenharia & Rigging', 'Operações Marítimas', 'Procurement & Compras', 'HSE & Segurança'];

  const filteredJobs =
    selectedDept === 'todos'
      ? CAREER_POSITIONS_DATA
      : CAREER_POSITIONS_DATA.filter((job) => job.department === selectedDept);

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.careers.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">OPORTUNIDADES & CARREIRAS</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Construa o seu futuro na <em className="accent-word accent-word--white">logística</em> de energia.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Faça parte de uma equipa dinâmica que move as maiores operações de óleo e gás da África Ocidental.
          </p>
        </div>
      </div>

      {/* Culture & Benefits */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card variant="slate" hasTicks className="space-y-3">
              <Award className="w-8 h-8 text-[#1E5EFF]" />
              <h3 className="text-lg font-bold text-[#0A1F44]">Desenvolvimento Contínuo</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Formação técnica especializada, certificações LEEA, DNV, OPITO e planos de progressão claros.
              </p>
            </Card>

            <Card variant="slate" hasTicks className="space-y-3">
              <Users className="w-8 h-8 text-[#1E5EFF]" />
              <h3 className="text-lg font-bold text-[#0A1F44]">Ambiente Multicultural</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Integração diária com clientes globais, operadoras multinacionais e fornecedores mundiais.
              </p>
            </Card>

            <Card variant="slate" hasTicks className="space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#1E5EFF]" />
              <h3 className="text-lg font-bold text-[#0A1F44]">Segurança em Primeiro Lugar</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cultura inegociável de respeito à vida com mais de 1.5M horas sem incidentes LTI.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
                VAGAS ABERTAS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
                Posições Disponíveis Atualmente ({filteredJobs.length})
              </h2>
            </div>

            {/* Department Filter */}
            <div className="flex overflow-x-auto gap-2 no-scrollbar">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-1.5 rounded-sm text-xs font-bold font-mono uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors ${
                    selectedDept === dept
                      ? 'bg-[#1E5EFF] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {dept === 'todos' ? 'Todos' : dept}
                </button>
              ))}
            </div>
          </div>

          {/* Jobs List */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="p-6 bg-white border border-slate-200 hover:border-[#1E5EFF] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all duration-200 hover:shadow-md group"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[#1E5EFF] bg-blue-50 px-2 py-0.5 rounded-sm">
                      {job.department}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{job.type}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-xs text-slate-600 max-w-2xl">
                    {job.shortDesc}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {job.experienceLevel}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link to={routes.jobDetail(job.slug)}>
                    <Button variant="primary" size="sm" withArrow>
                      Ver Detalhes & Candidatar
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Spontaneous Application CTA */}
          <div className="mt-12 p-8 bg-[#0A1F44] text-white rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white">Não encontrou a sua vaga ideal?</h4>
              <p className="text-xs text-slate-300">
                Envie-nos a sua candidatura espontânea. O nosso banco de talentos é consultado regularmente para novos projetos.
              </p>
            </div>
            <Link to={routes.apply}>
              <Button variant="light" size="sm" withArrow>
                Candidatura Espontânea
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
