import React from 'react';
import { Phone, Mail, MapPin, Globe, Clock } from 'lucide-react';
import { assets } from '../../assets';
import { OPERATIONAL_HUBS } from '../../data/mockData';
import { ContactForm } from '../../components/forms/ContactForm';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { useLanguage } from '../../context/LanguageContext';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const getHubTypeLabel = (type: string): string => {
    const map: Record<string, string> = {
      'Base Principal': t('geoCoverageHubTypeBasePrincipal'),
      'Base de Apoio': t('geoCoverageHubTypeBaseApoio'),
      'Porto Estratégico': t('geoCoverageHubTypePortoEstrategico'),
      'Hub Internacional': t('geoCoverageHubTypeHubInternacional'),
    };
    return map[type] || type;
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.contact.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t('contactSubtitle')}</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('contactPageHeroTitlePrefix')}
            <em className="accent-word accent-word--white">{t('contactPageHeroTitleAccent')}</em>
            {t('contactPageHeroTitleSuffix')}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t('contactPageHeroDesc')}
          </p>
        </div>
      </div>

      {/* Emergency 24/7 Banner */}
      <div className="bg-red-600 text-white py-5 border-y border-red-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-red-200">
                {t('contactEmergencyEyebrow')}
              </div>
              <div className="text-base sm:text-lg font-bold text-white">
                {t('contactEmergencyPhoneLabel')}
              </div>
            </div>
          </div>
          <a
            href="tel:+244923000000"
            className="px-6 py-2.5 bg-white text-red-700 font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
          >
            {t('contactEmergencyCta')}
          </a>
        </div>
      </div>

      {/* Form + Quick Contacts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-sm p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block mb-1">
                  {t('contactFormEyebrow')}
                </span>
                <h2 className="text-2xl font-bold text-[#0A1F44]">
                  {t('contactFormHeading')}
                </h2>
              </div>
              <ContactForm />
            </div>

            {/* Quick Contact Cards */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="p-6 bg-[#0A1F44] text-white rounded-sm space-y-5 border border-blue-900/50">
                <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#38B6FF]">
                  {t('contactQuickInfoEyebrow')}
                </div>

                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3 pb-4 border-b border-white/10">
                    <Phone className="w-4 h-4 text-[#38B6FF] mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-200">{t('contactQuickPhoneLabel')}</div>
                      <div className="text-white font-mono font-bold text-sm mt-0.5">+244 923 000 000</div>
                      <div className="text-slate-400 mt-0.5">{t('contactQuickPhoneDesc')}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-4 border-b border-white/10">
                    <Mail className="w-4 h-4 text-[#38B6FF] mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-200">{t('contactQuickEmailOpsLabel')}</div>
                      <div className="text-white font-mono text-sm mt-0.5">operacoes@abs-brokerage.com</div>
                      <div className="font-bold text-slate-200 mt-3">{t('contactQuickEmailComLabel')}</div>
                      <div className="text-white font-mono text-sm mt-0.5">comercial@abs-brokerage.com</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pb-4 border-b border-white/10">
                    <MapPin className="w-4 h-4 text-[#38B6FF] mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-200">{t('contactQuickAddressLabel')}</div>
                      <div className="text-white mt-0.5">{t('contactQuickAddressLine1')}</div>
                      <div className="text-slate-300">{t('contactQuickAddressLine2')}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-4 h-4 text-[#38B6FF] mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-200">{t('contactQuickIntlLabel')}</div>
                      <div className="text-white mt-0.5">{t('contactQuickIntlValue')}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ISO Badge Card */}
              <Card variant="white" hasTicks className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  {t('contactComplianceEyebrow')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {['ISO 9001', 'ISO 14001', 'ISO 45001', 'DNV 2.7-1', 'TRACE', 'API Spec Q1'].map((c) => (
                    <span key={c} className="text-[10px] font-mono font-bold px-2 py-0.5 bg-blue-50 text-[#1E5EFF] rounded-sm border border-blue-200">
                      {c}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-500">
                  {t('contactComplianceDesc')}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Hubs Map Section */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="mb-10 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block">
              {t('contactHubsEyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
              {t('contactHubsTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OPERATIONAL_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="p-5 bg-white border border-slate-200 rounded-sm space-y-3 hover:border-[#1E5EFF] hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#1E5EFF] uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-sm">
                    {getHubTypeLabel(hub.type)}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{hub.country}</span>
                </div>

                <h4 className="text-sm font-bold text-[#0A1F44]">{hub.name}</h4>

                <div className="text-xs text-slate-500 space-y-1">
                  {hub.facilities.slice(0, 3).map((fac, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF] shrink-0" />
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 text-xs font-mono font-bold text-emerald-600">
                  {hub.activeOperations} {t('hubActiveOps')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
