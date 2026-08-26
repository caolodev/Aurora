import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';

export interface ContactFormProps {
  onSuccess?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSuccess }) => {
  const [formState, setFormState] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    assunto: 'Cotação de Transporte Offshore',
    mensagem: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.nome.trim()) newErrors.nome = 'Indique o seu nome completo.';
    if (!formState.empresa.trim()) newErrors.empresa = 'Indique a sua empresa.';
    if (!formState.email.trim() || !formState.email.includes('@')) {
      newErrors.email = 'Indique um e-mail corporativo válido.';
    }
    if (!formState.telefone.trim()) newErrors.telefone = 'Indique o telefone.';
    if (!formState.mensagem.trim()) newErrors.mensagem = 'Por favor, escreva a sua mensagem.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 750));
    setIsSubmitting(false);
    setIsSubmitted(true);
    if (onSuccess) onSuccess();
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-10 space-y-4 bg-slate-50 border border-slate-200 rounded-sm p-6">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-[#0A1F44]">Mensagem Enviada com Sucesso</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Agradecemos o seu contacto. Um dos nossos especialistas de operações entrará em contacto com <strong className="text-[#0A1F44]">{formState.email}</strong> nas próximas horas úteis.
          </p>
        </div>
        <div className="pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setIsSubmitted(false);
              setFormState({
                nome: '',
                empresa: '',
                email: '',
                telefone: '',
                assunto: 'Cotação de Transporte Offshore',
                mensagem: '',
              });
            }}
          >
            Enviar Outra Mensagem
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Nome Completo *"
          placeholder="Ex: Manuel Silva"
          value={formState.nome}
          onChange={(e) => setFormState({ ...formState, nome: e.target.value })}
          error={errors.nome}
        />
        <Input
          label="Empresa / Organização *"
          placeholder="Ex: Sonangol / TotalEnergies / Subsea7"
          value={formState.empresa}
          onChange={(e) => setFormState({ ...formState, empresa: e.target.value })}
          error={errors.empresa}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="E-mail Corporativo *"
          type="email"
          placeholder="manuel.silva@empresa.com"
          value={formState.email}
          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
          error={errors.email}
        />
        <Input
          label="Telefone / WhatsApp *"
          type="tel"
          placeholder="+244 923 000 000"
          value={formState.telefone}
          onChange={(e) => setFormState({ ...formState, telefone: e.target.value })}
          error={errors.telefone}
        />
      </div>

      <Select
        label="Assunto da Mensagem"
        value={formState.assunto}
        onChange={(val) => setFormState({ ...formState, assunto: val })}
        options={[
          { value: 'Cotação de Transporte Offshore', label: 'Cotação de Transporte Offshore / Maritime Support' },
          { value: 'Serviço Hot-Shot de Emergência 24h', label: 'Serviço Hot-Shot de Emergência 24h (Anti-Downtime)' },
          { value: 'Operação Heavy Lift & Carga de Projeto', label: 'Operação Heavy Lift & Carga de Projeto (SPMT)' },
          { value: 'Armazenamento & Gestão WMS / OCTG', label: 'Armazenamento & Gestão WMS / Pátio OCTG' },
          { value: 'Procurement & Aquisições Industriais', label: 'Procurement & Fornecimento Industrial' },
          { value: 'Outro Assunto / Parceria Institucional', label: 'Outro Assunto / Parceria Institucional' },
        ]}
      />

      <Textarea
        label="Mensagem / Detalhes da Solicitação *"
        placeholder="Descreva as especificações da carga, rotas ou dúvidas operacionais..."
        value={formState.mensagem}
        onChange={(e) => setFormState({ ...formState, mensagem: e.target.value })}
        error={errors.mensagem}
        rows={4}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          className="w-full justify-center"
          leftIcon={<Send className="w-4 h-4" />}
        >
          Enviar Mensagem
        </Button>
      </div>
    </form>
  );
};
