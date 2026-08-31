import React, { useState, useCallback } from 'react';
import { ShieldCheck, ArrowRight, Briefcase, User, CheckCircle2, Sparkles, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRequestCart } from '../../context/RequestContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export type EngagementContext = 'tariff' | 'product' | 'request' | 'general';

export interface EngagementGateProps {
  /** Whether the gate should be visible */
  isOpen: boolean;
  /** Called when the gate is closed without identification */
  onClose: () => void;
  /** Called after successful identification */
  onUnlock: () => void;
  /** Context for messaging */
  context?: EngagementContext;
  /** Custom override: if true, always show gate regardless of identification */
  forceShow?: boolean;
}

const CONTEXT_MESSAGES: Record<EngagementContext, { eyebrow: string; title: string; description: string }> = {
  tariff: {
    eyebrow: 'TARIFF ACCESS',
    title: 'Before viewing our commercial rates',
    description: 'Please tell us who we\'re assisting to unlock official pricing.',
  },
  product: {
    eyebrow: 'PRODUCT REQUEST',
    title: 'Interested in this equipment?',
    description: 'Tell us who we\'re assisting to proceed with your procurement request.',
  },
  request: {
    eyebrow: 'REQUEST ACCESS',
    title: 'Continue to your request',
    description: 'Please confirm your details to continue managing your quote request.',
  },
  general: {
    eyebrow: 'REQUEST ACCESS',
    title: 'Tell us who we\'re assisting',
    description: 'To continue, please share your name and company.',
  },
};

export const EngagementGate: React.FC<EngagementGateProps> = ({
  isOpen,
  onClose,
  onUnlock,
  context = 'general',
  forceShow = false,
}) => {
  const { customerProfile, isIdentified, setCustomerProfile } = useRequestCart();
  const { t } = useLanguage();

  const [name, setName] = useState(customerProfile?.name || '');
  const [company, setCompany] = useState(customerProfile?.company || '');
  const [email, setEmail] = useState(customerProfile?.email || '');
  const [errors, setErrors] = useState<{ name?: string; company?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const messages = CONTEXT_MESSAGES[context];

  const validate = useCallback(() => {
    const newErrors: { name?: string; company?: string; email?: string } = {};
    if (!name.trim()) newErrors.name = t('engagementGateNameRequired') || 'Required';
    if (!company.trim()) newErrors.company = t('engagementGateCompanyRequired') || 'Required';
    if (!email.trim()) {
      newErrors.email = t('engagementGateEmailRequired') || 'Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = t('engagementGateEmailInvalid') || 'Invalid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, company, email, t]);

  const handleSubmit = useCallback(() => {
    if (!validate()) return;
    setIsSubmitting(true);
    setCustomerProfile({ name: name.trim(), company: company.trim(), email: email.trim() });
    
    // Show success animation before unlocking
    setTimeout(() => {
      setShowSuccess(true);
      setTimeout(() => {
        onUnlock();
        setIsSubmitting(false);
        setShowSuccess(false);
      }, 800);
    }, 400);
  }, [name, company, email, validate, setCustomerProfile, onUnlock]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  // If already identified and not forced, skip gate
  if (isIdentified && !forceShow) {
    return null;
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="md"
      showCloseButton={!isSubmitting}
    >
      <AnimatePresence mode="wait">
        {showSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center py-8 space-y-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
              className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"
            >
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center space-y-1"
            >
              <p className="text-sm font-bold text-[#0A1F44]">{t('engagementGateWelcome') || 'Welcome'}</p>
              <p className="text-xs text-slate-500">{name}</p>
              <p className="text-[10px] text-slate-400 font-mono">{company}</p>
              <p className="text-[10px] text-[#1E5EFF] font-mono">{email}</p>
            </motion.div>
            <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6 text-left"
            onKeyDown={handleKeyDown}
          >
        {/* Eyebrow & Title */}
        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF] block">
            {messages.eyebrow}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#0A1F44] tracking-tight leading-snug">
            {messages.title}
          </h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            {messages.description}
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="relative">
            <Input
              label={t('engagementGateNameLabel') || 'Full Name'}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder={t('engagementGateNamePlaceholder') || 'e.g. John Smith'
              }
              leftElement={<User className="w-4 h-4" />}
            />
            {errors.name && (
              <span className="text-[11px] text-red-500 font-mono mt-1 block">{errors.name}</span>
            )}
          </div>

          <div className="relative">
            <Input
              label={t('engagementGateCompanyLabel') || 'Company'}
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                if (errors.company) setErrors((prev) => ({ ...prev, company: undefined }));
              }}
              placeholder={t('engagementGateCompanyPlaceholder') || 'e.g. Sonangol, BP, TotalEnergies...'
              }
              leftElement={<Briefcase className="w-4 h-4" />}
            />
            {errors.company && (
              <span className="text-[11px] text-red-500 font-mono mt-1 block">{errors.company}</span>
            )}
          </div>

          <div className="relative">
            <Input
              label={t('engagementGateEmailLabel') || 'Corporate Email'}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder={t('engagementGateEmailPlaceholder') || 'e.g. john.smith@sonangol.co.ao'
              }
              leftElement={<Mail className="w-4 h-4" />}
            />
            {errors.email && (
              <span className="text-[11px] text-red-500 font-mono mt-1 block">{errors.email}</span>
            )}
          </div>
        </div>

        {/* Privacy note */}
        <div className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1E5EFF]" />
          <span>{t('engagementGatePrivacy') || 'Your information is used solely to assist with your request. We do not share it with third parties.'}</span>
        </div>

        {/* Submit */}
        <Button
          variant="primary"
          size="lg"
          className="w-full justify-center gap-2"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : (
            <>
              <span>{t('engagementGateSubmit') || 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
};
