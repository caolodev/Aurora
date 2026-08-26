import React, { useState } from 'react';
import { ShieldAlert, ArrowRight, ArrowLeft, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { QuoteFormData } from '../../types/request';
import { SERVICES_DATA } from '../../data/services';
import { useRequestCart } from '../../context/RequestContext';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Checkbox } from '../ui/Checkbox';
import { Button } from '../ui/Button';

export interface QuoteFormProps {
  defaultService?: string;
  onSuccess?: (protocol: string) => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ defaultService = '', onSuccess }) => {
  const { items, submitRfq } = useRequestCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);

  const [formData, setFormData] = useState<QuoteFormData>({
    company: '',
    name: '',
    email: '',
    phone: '',
    serviceType: defaultService,
    origin: '',
    destination: '',
    weightKg: '',
    dimensions: '',
    isDangerousGoods: false,
    imoClass: '',
    urgency: 'Prioritário (24-48h)',
    comments: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (s: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (s === 1) {
      if (!formData.serviceType) newErrors.serviceType = 'Selecione um serviço.';
    } else if (s === 2) {
      if (!formData.origin.trim()) newErrors.origin = 'Indique a origem.';
      if (!formData.destination.trim()) newErrors.destination = 'Indique o destino.';
      if (!formData.weightKg.trim()) newErrors.weightKg = 'Indique o peso estimado.';
      if (formData.isDangerousGoods && !formData.imoClass?.trim()) {
        newErrors.imoClass = 'Indique a classe IMO (ex: Classe 3 / 8).';
      }
    } else if (s === 3) {
      if (!formData.company.trim()) newErrors.company = 'Indique a empresa.';
      if (!formData.name.trim()) newErrors.name = 'Indique o nome do responsável.';
      if (!formData.email.trim() || !formData.email.includes('@')) {
        newErrors.email = 'Indique um e-mail corporativo válido.';
      }
      if (!formData.phone.trim()) newErrors.phone = 'Indique o telefone.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
    }
  };

  const handlePrev = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    try {
      const receipt = await submitRfq(formData);
      setSubmittedProtocol(receipt.protocol);
      if (onSuccess) onSuccess(receipt.protocol);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedProtocol) {
    return (
      <div className="text-center py-10 space-y-5">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-[#0A1F44]">Solicitação de Cotação Registada</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            A nossa equipa de engenharia e operações já recebeu o pedido e entrará em contacto formal.
          </p>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm max-w-md mx-auto text-left space-y-2 text-xs">
          <div className="flex justify-between border-b border-slate-200 pb-1.5 font-mono">
            <span className="text-slate-500">Protocolo RFQ:</span>
            <span className="font-bold text-[#1E5EFF]">{submittedProtocol}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-1.5">
            <span className="text-slate-500">Empresa:</span>
            <span className="font-semibold text-[#0A1F44]">{formData.company}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-1.5">
            <span className="text-slate-500">Urgência:</span>
            <span className="font-semibold text-amber-700">{formData.urgency}</span>
          </div>
          {items.length > 0 && (
            <div className="flex justify-between">
              <span className="text-slate-500">Itens Anexados da Cesta:</span>
              <span className="font-bold text-[#1E5EFF]">{items.length} produtos</span>
            </div>
          )}
        </div>

        <Button
          variant="primary"
          onClick={() => {
            setSubmittedProtocol(null);
            setStep(1);
          }}
        >
          Nova Solicitação
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left">
      {/* Stepper Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        {[
          { num: 1, title: 'Serviço & Urgência' },
          { num: 2, title: 'Carga & Rota' },
          { num: 3, title: 'Contacto & Envio' },
        ].map((item, idx) => (
          <React.Fragment key={item.num}>
            {idx > 0 && <div className="w-8 h-[2px] bg-slate-200" />}
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                  step >= item.num
                    ? 'bg-[#1E5EFF] text-white'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {item.num}
              </div>
              <span
                className={`text-xs font-bold uppercase tracking-wider hidden sm:inline ${
                  step >= item.num ? 'text-[#0A1F44]' : 'text-slate-400'
                }`}
              >
                {item.title}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="space-y-5 animate-in fade-in">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1F44] mb-3">
              Modalidade de Serviço Requerida:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES_DATA.map((srv) => (
                <div
                  key={srv.id}
                  onClick={() => {
                    setFormData({ ...formData, serviceType: srv.id });
                    if (errors.serviceType) setErrors({ ...errors, serviceType: '' });
                  }}
                  className={`p-3.5 rounded-sm border cursor-pointer transition-all ${
                    formData.serviceType === srv.id
                      ? 'border-[#1E5EFF] bg-blue-50/50 ring-2 ring-[#1E5EFF]/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold text-[#1E5EFF]">{srv.number}</span>
                    {formData.serviceType === srv.id && (
                      <span className="w-2 h-2 rounded-full bg-[#1E5EFF]" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-[#0A1F44]">{srv.title}</div>
                  <div className="text-[11px] text-slate-500 mt-1 line-clamp-1">{srv.shortDesc}</div>
                </div>
              ))}
            </div>
            {errors.serviceType && <p className="text-xs text-red-600 mt-1.5">{errors.serviceType}</p>}
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1F44] mb-2">
              Nível de Urgência:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  'Standard (3-7 dias)',
                  'Prioritário (24-48h)',
                  'Hot-Shot Crítico (< 24h)',
                ] as const
              ).map((urg) => (
                <button
                  key={urg}
                  type="button"
                  onClick={() => setFormData({ ...formData, urgency: urg })}
                  className={`p-2.5 rounded-sm border text-xs font-semibold text-center transition-all cursor-pointer ${
                    formData.urgency === urg
                      ? 'border-[#1E5EFF] bg-[#1E5EFF] text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {urg.includes('Hot-Shot') && (
                    <Sparkles className="w-3 h-3 inline mr-1 text-amber-300" />
                  )}
                  {urg}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button type="button" variant="primary" onClick={handleNext} withArrow>
              Avançar para Carga
            </Button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="space-y-4 animate-in fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Local de Origem / Recolha *"
              placeholder="Ex: Porto de Luanda ou Houston Hub"
              value={formData.origin}
              onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
              error={errors.origin}
            />
            <Input
              label="Local de Destino / Entrega *"
              placeholder="Ex: Sonda Offshore Bloco 17 / Soyo"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              error={errors.destination}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Peso Total Estimado *"
              placeholder="Ex: 12.500 kg ou 85 Toneladas"
              value={formData.weightKg}
              onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
              error={errors.weightKg}
            />
            <Input
              label="Dimensões da Carga (C x L x A)"
              placeholder="Ex: 6.0m x 2.4m x 2.6m"
              value={formData.dimensions}
              onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
            />
          </div>

          {/* Dangerous goods */}
          <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-sm space-y-3">
            <Checkbox
              label="Esta carga contém Matérias Perigosas (Classe IMO / Hazmat)?"
              description="Ex: Químicos de perfuração, baterias de lítio, gases ou inflamáveis"
              checked={formData.isDangerousGoods}
              onChange={(e) => setFormData({ ...formData, isDangerousGoods: e.target.checked })}
            />
            {formData.isDangerousGoods && (
              <Input
                label="Classe IMO e Número UN *"
                placeholder="Ex: Classe 3, UN 1993"
                value={formData.imoClass}
                onChange={(e) => setFormData({ ...formData, imoClass: e.target.value })}
                error={errors.imoClass}
              />
            )}
          </div>

          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handlePrev}
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            >
              Voltar
            </Button>
            <Button type="button" variant="primary" onClick={handleNext} withArrow>
              Avançar para Contacto
            </Button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="space-y-4 animate-in fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Nome da Empresa / Cliente *"
              placeholder="Ex: Sonangol / TotalEnergies / Chevron"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              error={errors.company}
            />
            <Input
              label="Nome do Solicitante *"
              placeholder="Ex: Eng. Manuel Silva"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={errors.name}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="E-mail Corporativo *"
              type="email"
              placeholder="manuel.silva@empresa.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              error={errors.email}
            />
            <Input
              label="Telefone de Contacto *"
              type="tel"
              placeholder="+244 923 000 000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              error={errors.phone}
            />
          </div>

          <Textarea
            label="Observações Técnicas / Requisitos de Rigging"
            placeholder="Especifique se necessita de contentores DNV 2.7-1, escolta técnica armada, ou janelas restritas de cais..."
            value={formData.comments}
            onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
            rows={3}
          />

          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handlePrev}
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            >
              Voltar
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              leftIcon={<Send className="w-3.5 h-3.5" />}
            >
              Submeter Solicitação Formal
            </Button>
          </div>
        </div>
      )}
    </form>
  );
};
