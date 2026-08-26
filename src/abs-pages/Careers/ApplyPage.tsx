import React from 'react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { JobApplicationForm } from '../../components/forms/JobApplicationForm';
import { Badge } from '../../components/ui/Badge';

export const ApplyPage: React.FC = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      <div className="bg-[#050B18] text-white py-16 border-b border-blue-950/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-2">
          <Badge variant="blue">CANDIDATURA ESPONTÂNEA</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Junte-se ao Banco de Talentos da ABS
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            Mesmo sem uma vaga específica aberta, enviamos o seu perfil às divisões de Engenharia, Operações Marítimas, Procurement, Logística e HSE conforme a disponibilidade.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <JobApplicationForm />
        </div>
      </section>
    </div>
  );
};
