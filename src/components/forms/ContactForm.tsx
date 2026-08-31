import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { useLanguage } from '../../context/LanguageContext';

export interface ContactFormProps {
  onSuccess?: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSuccess }) => {
  const { t } = useLanguage();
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
    if (!formState.nome.trim()) newErrors.nome = t('contactFormErrName');
    if (!formState.empresa.trim()) newErrors.empresa = t('contactFormErrCompany');
    if (!formState.email.trim() || !formState.email.includes('@')) {
      newErrors.email = t('contactFormErrEmail');
    }
    if (!formState.telefone.trim()) newErrors.telefone = t('contactFormErrPhone');
    if (!formState.mensagem.trim()) newErrors.mensagem = t('contactFormErrMsg');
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
          <h3 className="text-2xl font-bold text-[#0A1F44]">{t('contactSuccessAltTitle')}</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {t('contactSuccessAltDescPrefix')} <strong className="text-[#0A1F44]">{formState.email}</strong>{' '}
            {t('contactSuccessAltDescSuffix')}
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
            {t('contactBtnSendAnother')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label={t('contactLabelName')}
          placeholder={t('contactPlaceholderName')}
          value={formState.nome}
          onChange={(e) => setFormState({ ...formState, nome: e.target.value })}
          error={errors.nome}
        />
        <Input
          label={t('contactLabelCompany')}
          placeholder={t('contactPlaceholderCompanyAlt')}
          value={formState.empresa}
          onChange={(e) => setFormState({ ...formState, empresa: e.target.value })}
          error={errors.empresa}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label={t('contactLabelEmail')}
          type="email"
          placeholder={t('contactPlaceholderEmail')}
          value={formState.email}
          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
          error={errors.email}
        />
        <Input
          label={t('contactLabelPhoneAlt')}
          type="tel"
          placeholder={t('contactPlaceholderPhone')}
          value={formState.telefone}
          onChange={(e) => setFormState({ ...formState, telefone: e.target.value })}
          error={errors.telefone}
        />
      </div>

      <Select
        label={t('contactLabelSubjectAlt')}
        value={formState.assunto}
        onChange={(val) => setFormState({ ...formState, assunto: val })}
        options={[
          { value: 'Cotação de Transporte Offshore', label: t('contactSubjectOptionQuote') },
          { value: 'Serviço Hot-Shot de Emergência 24h', label: t('contactSubjectOptionHotshot') },
          { value: 'Operação Heavy Lift & Carga de Projeto', label: t('contactSubjectOptionHeavyLift') },
          { value: 'Armazenamento & Gestão WMS / OCTG', label: t('contactSubjectOptionStorage') },
          { value: 'Procurement & Aquisições Industriais', label: t('contactSubjectOptionProcurement') },
          { value: 'Outro Assunto / Parceria Institucional', label: t('contactSubjectOptionOther') },
        ]}
      />

      <Textarea
        label={t('contactLabelMsgAlt')}
        placeholder={t('contactPlaceholderMsgAlt')}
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
          {isSubmitting ? t('contactBtnSubmitting') : t('contactBtnSend')}
        </Button>
      </div>
    </form>
  );
};
