import React, { useState } from 'react';
import { X, CheckCircle, ShieldAlert, ArrowRight, ArrowLeft, Send, Sparkles } from 'lucide-react';
import type { QuoteFormData } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'transporte-offshore',
}) => {
  const { t, language, servicesData } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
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
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  const getStepTitle = (s: number) => {
    if (s === 1) {
      if (language === 'en') return 'Service Type';
      if (language === 'fr') return 'Type de Service';
      return 'Tipo de Operação';
    }
    if (s === 2) {
      if (language === 'en') return 'Cargo & Route';
      if (language === 'fr') return 'Cargaison & Trajet';
      return 'Carga & Rota';
    }
    if (s === 3) {
      if (language === 'en') return 'Contact';
      if (language === 'fr') return 'Contact';
      return 'Contacto';
    }
    return '';
  };

  const getNextLabel = () => {
    if (language === 'en') return 'Next';
    if (language === 'fr') return 'Suivant';
    return 'Avançar';
  };

  const getBackLabel = () => {
    if (language === 'en') return 'Back';
    if (language === 'fr') return 'Retour';
    return 'Voltar';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1F44]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="quote-modal-container" 
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-[#0A1F44] text-white p-6 flex items-center justify-between border-b border-blue-900/50">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-1">
              SOLUÇÕES LOGÍSTICAS B2B
            </div>
            <h3 className="text-xl font-bold tracking-tight text-white">
              {t('quoteModalTitle')}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              {t('quoteModalSub')}
            </p>
          </div>
          <button
            onClick={resetForm}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-[#0A1F44]">
                {t('quoteSuccessTitle')}
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {t('quoteSuccessDesc')}
              </p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left max-w-md mx-auto text-xs space-y-2 text-slate-700">
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-500">Protocolo:</span>
                  <span className="font-mono font-bold text-[#1E5EFF]">ABS-RFQ-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-500">Serviço:</span>
                  <span className="font-medium text-[#0A1F44]">{servicesData.find(s => s.id === formData.serviceType)?.title || formData.serviceType}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-500">Urgência:</span>
                  <span className="font-medium text-amber-700">{formData.urgency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">E-mail:</span>
                  <span className="font-medium text-[#0A1F44]">{formData.email}</span>
                </div>
              </div>
              <div className="pt-4">
                <button
                  onClick={resetForm}
                  className="px-6 py-3 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-sm font-semibold rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  {t('quoteBtnClose')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Stepper Progress */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step >= 1 ? 'bg-[#1E5EFF] text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    1
                  </span>
                  <span className={`text-xs font-semibold ${step >= 1 ? 'text-[#0A1F44]' : 'text-slate-400'}`}>
                    {getStepTitle(1)}
                  </span>
                </div>
                <div className="w-12 h-[2px] bg-slate-200" />
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step >= 2 ? 'bg-[#1E5EFF] text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    2
                  </span>
                  <span className={`text-xs font-semibold ${step >= 2 ? 'text-[#0A1F44]' : 'text-slate-400'}`}>
                    {getStepTitle(2)}
                  </span>
                </div>
                <div className="w-12 h-[2px] bg-slate-200" />
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step >= 3 ? 'bg-[#1E5EFF] text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    3
                  </span>
                  <span className={`text-xs font-semibold ${step >= 3 ? 'text-[#0A1F44]' : 'text-slate-400'}`}>
                    {getStepTitle(3)}
                  </span>
                </div>
              </div>

              {/* Step 1: Service Selection */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-2">
                      Selecione a Modalidade do Serviço:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {servicesData.map((srv) => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, serviceType: srv.id })}
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            formData.serviceType === srv.id
                              ? 'border-[#1E5EFF] bg-blue-50/50 ring-2 ring-[#1E5EFF]/20 shadow-sm'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-[#1E5EFF]">{srv.number}</span>
                            {formData.serviceType === srv.id && (
                              <span className="w-2 h-2 rounded-full bg-[#1E5EFF]" />
                            )}
                          </div>
                          <div className="font-bold text-sm text-[#0A1F44] leading-snug">
                            {srv.title}
                          </div>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                            {srv.shortDesc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-2">
                      Nível de Urgência Operacional:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {([t('quoteOptUrgency1'), t('quoteOptUrgency2'), t('quoteOptUrgency3')] as const).map((urg) => (
                        <button
                          key={urg}
                          type="button"
                          onClick={() => setFormData({ ...formData, urgency: urg })}
                          className={`p-2.5 rounded-lg border text-xs font-semibold text-center transition-all cursor-pointer ${
                            formData.urgency === urg
                              ? 'border-[#1E5EFF] bg-[#1E5EFF] text-white shadow-sm'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {urg.includes('Hot-Shot') && <Sparkles className="w-3.5 h-3.5 inline mr-1 text-amber-300" />}
                          {urg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      {getNextLabel()} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Cargo & Route */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('quoteLabelOrigin')}
                      </label>
                      <input
                        type="text"
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="Ex: Porto de Luanda"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('quoteLabelDest')}
                      </label>
                      <input
                        type="text"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="Ex: FPSO Bloco 17"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('quoteLabelWeight')}
                      </label>
                      <input
                        type="text"
                        name="weightKg"
                        value={formData.weightKg}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="Ex: 4.500 kg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('quoteLabelDims')}
                      </label>
                      <input
                        type="text"
                        name="dimensions"
                        value={formData.dimensions}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="Ex: 6.0m x 2.4m x 2.6m"
                      />
                    </div>
                  </div>

                  {/* Dangerous goods toggle */}
                  <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="isDangerousGoods"
                        checked={formData.isDangerousGoods}
                        onChange={handleChange}
                        className="w-4 h-4 text-[#1E5EFF] rounded border-slate-300 focus:ring-[#1E5EFF]"
                      />
                      <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-amber-600" /> {t('quoteLabelDangerous')}
                      </span>
                    </label>
                    {formData.isDangerousGoods && (
                      <input
                        type="text"
                        name="imoClass"
                        value={formData.imoClass}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-lg border border-amber-300 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                        placeholder={t('quoteLabelImo')}
                      />
                    )}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> {getBackLabel()}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      {getNextLabel()} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Contact & Submit */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('contactLabelCompany')}
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="Ex: XYZ Energy"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('contactLabelName')}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="Ex: Manuel Silva"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('contactLabelEmail')}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="manuel@empresa.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t('contactLabelPhone')}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white"
                        placeholder="+244 923 000 000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                      {t('quoteLabelComments')}
                    </label>
                    <textarea
                      name="comments"
                      rows={2}
                      value={formData.comments}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white resize-none"
                      placeholder="Descreva observações técnicas adicionais..."
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> {getBackLabel()}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-7 py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-sm font-bold rounded-lg flex items-center gap-2 transition-all shadow-md hover:brightness-110 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> {t('contactBtnSubmit')}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
