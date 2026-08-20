import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { PageId } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { t } = useLanguage();

  const [formState, setFormState] = useState({
    nome: "",
    empresa: "",
    email: "",
    telefone: "",
    assunto: "Cotação de Transporte Offshore",
    mensagem: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.nome.trim()) newErrors.nome = t("contactFormErrName");
    if (!formState.empresa.trim())
      newErrors.empresa = t("contactFormErrCompany");
    if (!formState.email.trim() || !formState.email.includes("@")) {
      newErrors.email = t("contactFormErrEmail");
    }
    if (!formState.telefone.trim())
      newErrors.telefone = t("contactFormErrPhone");
    if (!formState.mensagem.trim()) newErrors.mensagem = t("contactFormErrMsg");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  return (
    <div className="bg-white text-[#0A1F44]">
      {/* Reduced Minimalist Hero */}
      <section className="bg-[#0A1F44] text-white py-14 lg:py-16 relative overflow-hidden border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-2">
              {t("contactSubtitle")}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
              {t("contactTitle")}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              {t("contactHeroDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* 2-Column Contact Section */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Interactive Form with All States */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-[#0A1F44]">
                  {t("contactFormTitle")}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t("contactFormSub")}
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12 space-y-4 bg-slate-50 rounded-xl border border-slate-200 p-6">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A1F44]">
                    {t("contactSuccessTitle")}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    {t("contactSuccessDesc")}{" "}
                    <span className="font-semibold text-[#0A1F44]">
                      {formState.email}
                    </span>
                    .
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({
                        nome: "",
                        empresa: "",
                        email: "",
                        telefone: "",
                        assunto: "Cotação de Transporte Offshore",
                        mensagem: "",
                      });
                    }}
                    className="px-6 py-2.5 bg-[#1E5EFF] text-white text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
                  >
                    {t("contactBtnNewMsg")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t("contactLabelName")}
                      </label>
                      <input
                        type="text"
                        value={formState.nome}
                        onChange={(e) => {
                          setFormState({ ...formState, nome: e.target.value });
                          if (errors.nome) setErrors({ ...errors, nome: "" });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm transition-colors outline-none bg-white ${
                          errors.nome
                            ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20"
                        }`}
                        placeholder={t("contactPlaceholderName")}
                      />
                      {errors.nome && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.nome}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t("contactLabelCompany")}
                      </label>
                      <input
                        type="text"
                        value={formState.empresa}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            empresa: e.target.value,
                          });
                          if (errors.empresa)
                            setErrors({ ...errors, empresa: "" });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm transition-colors outline-none bg-white ${
                          errors.empresa
                            ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20"
                        }`}
                        placeholder={t("contactPlaceholderCompany")}
                      />
                      {errors.empresa && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />{" "}
                          {errors.empresa}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t("contactLabelEmail")}
                      </label>
                      <input
                        type="email"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState({ ...formState, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm transition-colors outline-none bg-white ${
                          errors.email
                            ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20"
                        }`}
                        placeholder={t("contactPlaceholderEmail")}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                        {t("contactLabelPhone")}
                      </label>
                      <input
                        type="tel"
                        value={formState.telefone}
                        onChange={(e) => {
                          setFormState({
                            ...formState,
                            telefone: e.target.value,
                          });
                          if (errors.telefone)
                            setErrors({ ...errors, telefone: "" });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm transition-colors outline-none bg-white ${
                          errors.telefone
                            ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                            : "border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20"
                        }`}
                        placeholder={t("contactPlaceholderPhone")}
                      />
                      {errors.telefone && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />{" "}
                          {errors.telefone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                      {t("contactLabelSubject")}
                    </label>
                    <select
                      value={formState.assunto}
                      onChange={(e) =>
                        setFormState({ ...formState, assunto: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20 text-sm outline-none bg-white cursor-pointer"
                    >
                      <option value="Cotação de Transporte Offshore">
                        Cotação de Transporte Offshore / Offshore Transport
                        Quote
                      </option>
                      <option value="Serviço Hot-Shot de Emergência (24h)">
                        Serviço Hot-Shot de Emergência / Emergency Hot-Shot
                        (24h)
                      </option>
                      <option value="Operação Heavy Lift / Carga Especial">
                        Operação Heavy Lift / Heavy Lift Operation
                      </option>
                      <option value="Armazenamento & Gestão Aduaneira">
                        Armazenamento & Gestão Aduaneira / Storage & Customs
                      </option>
                      <option value="Parceria Corporativa / Outro">
                        Parceria Corporativa / Corporate Partnership
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0A1F44] mb-1.5">
                      {t("contactLabelMsg")}
                    </label>
                    <textarea
                      rows={4}
                      value={formState.mensagem}
                      onChange={(e) => {
                        setFormState({
                          ...formState,
                          mensagem: e.target.value,
                        });
                        if (errors.mensagem)
                          setErrors({ ...errors, mensagem: "" });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm transition-colors outline-none bg-white resize-none ${
                        errors.mensagem
                          ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                          : "border-slate-300 focus:border-[#1E5EFF] focus:ring-2 focus:ring-[#1E5EFF]/20"
                      }`}
                      placeholder={t("contactPlaceholderMsg")}
                    />
                    {errors.mensagem && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />{" "}
                        {errors.mensagem}
                      </p>
                    )}
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:brightness-110 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> {t("contactBtnSubmit")}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Contact Info & Operational Bases */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Emergency Hot-Shot Card */}
            <div className="bg-[#0A1F44] text-white rounded-2xl p-6 sm:p-7 border border-blue-900/50 shadow-md">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>{t("contactHoursHotline").toUpperCase()} 24/7</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Hot-Shot & Downtime Prevention
              </h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Linha direta com o oficial de plantão para mobilizações
                imediatas em sondas e plataformas.
              </p>
              <a
                href="tel:+244923000000"
                className="flex items-center justify-center gap-2 py-3 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>+244 923 000 000</span>
              </a>
            </div>

            {/* Availability Deadlines Card */}
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-[#0A1F44] flex items-center gap-2 pb-2 border-b border-slate-200">
                <Clock className="w-4 h-4 text-[#1E5EFF]" />
                <span>{t("contactHoursTitle")}</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li>• {t("contactHoursOps")}</li>
                <li>• {t("contactHoursAdmin")}</li>
                <li>• {t("contactHoursResponse")}</li>
              </ul>
            </div>

            {/* Bases List */}
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 space-y-5">
              <h3 className="text-base font-bold text-[#0A1F44] pb-2 border-b border-slate-200">
                {t("contactBasesTitle")}
              </h3>

              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <div className="font-bold text-[#0A1F44] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1E5EFF]" />
                    <span>Base Central de Luanda (Sede)</span>
                  </div>
                  <p className="text-slate-600 pl-5">
                    Estrada do Porto de Luanda, Terminal Polivalente, Angola
                  </p>
                  <p className="text-slate-500 pl-5">
                    Email: luanda.ops@abs-brokerage.com
                  </p>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-200">
                  <div className="font-bold text-[#0A1F44] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1E5EFF]" />
                    <span>Base de Apoio do Kwanda (Soyo)</span>
                  </div>
                  <p className="text-slate-600 pl-5">
                    Base Logística do Kwanda, Soyo, Província do Zaire
                  </p>
                  <p className="text-slate-500 pl-5">
                    Email: soyo.base@abs-brokerage.com
                  </p>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-200">
                  <div className="font-bold text-[#0A1F44] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1E5EFF]" />
                    <span>Centro de Coordenação Europa (Lisboa)</span>
                  </div>
                  <p className="text-slate-600 pl-5">
                    Avenida da Liberdade, Lisboa, Portugal
                  </p>
                  <p className="text-slate-500 pl-5">
                    Email: europe.desk@abs-brokerage.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
