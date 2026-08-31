import React, { useState, useEffect } from 'react';
import { FormFieldSchema, DynamicFormSchema } from '../../types/form';
import { SERVICE_FORM_SCHEMAS } from '../../data/forms/serviceFormSchemas';
import { validateFormFields } from '../../lib/security/validation';
import { verifyHoneypot, sanitizeObject } from '../../lib/security/sanitization';
import { useLanguage } from '../../context/LanguageContext';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Checkbox } from '../ui/Checkbox';
import { Button } from '../ui/Button';
import { ShieldCheck, Send, AlertTriangle, CheckCircle2 } from 'lucide-react';

export interface DynamicServiceFormProps {
  category: string;
  initialValues?: Record<string, any>;
  onSubmit: (values: Record<string, any>) => void;
  isSubmitting?: boolean;
}

export const DynamicServiceForm: React.FC<DynamicServiceFormProps> = ({
  category,
  initialValues = {},
  onSubmit,
  isSubmitting = false,
}) => {
  const { language, t } = useLanguage();

  const schema: DynamicFormSchema =
    SERVICE_FORM_SCHEMAS[category] || SERVICE_FORM_SCHEMAS.airfreight;

  const [formValues, setFormValues] = useState<Record<string, any>>(() => {
    const defaults: Record<string, any> = { ...initialValues, _hp_verification: '' };
    schema.sections.forEach((s) => {
      s.fields.forEach((f) => {
        if (defaults[f.name] === undefined) {
          defaults[f.name] = f.defaultValue !== undefined ? f.defaultValue : '';
        }
      });
    });
    return defaults;
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Reset schema defaults if category changes
    const defaults: Record<string, any> = { ...initialValues, _hp_verification: '' };
    schema.sections.forEach((s) => {
      s.fields.forEach((f) => {
        if (defaults[f.name] === undefined) {
          defaults[f.name] = f.defaultValue !== undefined ? f.defaultValue : '';
        }
      });
    });
    setFormValues(defaults);
    setErrors({});
    setTouched({});
  }, [category]);

  const handleChange = (name: string, value: any) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Honeypot Bot Check
    if (!verifyHoneypot(formValues._hp_verification)) {
      console.warn('Bot submission blocked via honeypot.');
      return;
    }

    // 2. Validate all fields across sections + corporate contact fields
    const allFields = schema.sections.flatMap((s) => s.fields);
    const corporateFields: FormFieldSchema[] = [
      { name: 'company', label: { pt: 'Empresa', en: 'Company', fr: 'Entreprise' }, type: 'text', required: true },
      { name: 'name', label: { pt: 'Nome', en: 'Name', fr: 'Nom' }, type: 'text', required: true },
      { name: 'email', label: { pt: 'E-mail', en: 'Email', fr: 'E-mail' }, type: 'email', required: true },
      { name: 'phone', label: { pt: 'Telefone', en: 'Phone', fr: 'Téléphone' }, type: 'tel', required: true },
    ];
    const fieldsToValidate = [...allFields, ...corporateFields];
    const validation = validateFormFields(fieldsToValidate, formValues, language);

    if (!validation.isValid) {
      setErrors(validation.errors);
      // Mark all fields as touched
      const touchedAll: Record<string, boolean> = {};
      fieldsToValidate.forEach((f) => (touchedAll[f.name] = true));
      setTouched(touchedAll);
      return;
    }

    // 3. Sanitize inputs before passing to submit handler
    const sanitized = sanitizeObject(formValues);
    onSubmit(sanitized);
  };

  const renderField = (field: FormFieldSchema) => {
    // Conditional visibility
    if (field.conditionalOn) {
      const parentVal = formValues[field.conditionalOn.field];
      if (parentVal !== field.conditionalOn.value) return null;
    }

    const fieldError = touched[field.name] ? errors[field.name] : undefined;
    const value = formValues[field.name] ?? '';

    switch (field.type) {
      case 'select':
        return (
          <div key={field.name} className={field.gridSpan === 2 ? 'sm:col-span-2' : 'sm:col-span-1'}>
            <Select
              label={field.label[language] + (field.required ? ' *' : '')}
              value={String(value)}
              onChange={(val) => handleChange(field.name, val)}
              error={fieldError}
              options={
                field.options?.map((opt) => ({
                  value: opt.value,
                  label: opt.label[language],
                })) || []
              }
            />
          </div>
        );

      case 'checkbox':
        return (
          <div key={field.name} className={`pt-2 ${field.gridSpan === 2 ? 'sm:col-span-2' : 'sm:col-span-1'}`}>
            <Checkbox
              label={field.label[language]}
              checked={Boolean(value)}
              onChange={(e) => handleChange(field.name, e.target.checked)}
            />
          </div>
        );

      case 'textarea':
        return (
          <div key={field.name} className={field.gridSpan === 2 ? 'sm:col-span-2' : 'sm:col-span-1'}>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              {field.label[language]} {field.required && '*'}
            </label>
            <textarea
              rows={3}
              value={String(value)}
              placeholder={field.placeholder?.[language]}
              onChange={(e) => handleChange(field.name, e.target.value)}
              className="w-full text-xs p-2.5 rounded-xs border border-slate-300 focus:border-[#1E5EFF] focus:outline-none"
            />
            {fieldError && <p className="text-[11px] text-red-500 mt-1">{fieldError}</p>}
          </div>
        );

      default:
        return (
          <div key={field.name} className={field.gridSpan === 2 ? 'sm:col-span-2' : 'sm:col-span-1'}>
            <Input
              label={field.label[language] + (field.required ? ' *' : '')}
              type={field.type}
              value={value}
              placeholder={field.placeholder?.[language]}
              min={field.min}
              max={field.max}
              step={field.step}
              error={fieldError}
              helperText={field.helperText?.[language]}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          </div>
        );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left font-sans">
      {/* Honeypot Invisible Anti-Spam Field */}
      <input
        type="text"
        name="_hp_verification"
        value={formValues._hp_verification}
        onChange={(e) => handleChange('_hp_verification', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="opacity-0 absolute -z-50 pointer-events-none h-0 w-0"
        aria-hidden="true"
      />

      {/* Schema Sections */}
      {schema.sections.map((section, sIdx) => (
        <div key={sIdx} className="space-y-4 pt-2 first:pt-0">
          <div className="border-b border-slate-200 pb-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#0A1F44]">
              {section.title[language]}
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {section.fields.map(renderField)}
          </div>
        </div>
      ))}

      {/* Corporate Contact Fields */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <div className="border-b border-slate-200 pb-2">
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#0A1F44]">
            {t('rfqCorporateContactTitle')}
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={`${t('rfqCompanyLabel')} *`}
            value={formValues.company || ''}
            onChange={(e) => handleChange('company', e.target.value)}
            error={touched.company ? errors.company : undefined}
          />
          <Input
            label={`${t('rfqContactNameLabel')} *`}
            value={formValues.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            error={touched.name ? errors.name : undefined}
          />
          <Input
            label={`${t('rfqCorporateEmailLabel')} *`}
            type="email"
            value={formValues.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            error={touched.email ? errors.email : undefined}
          />
          <Input
            label={`${t('rfqPhoneLabel')} *`}
            type="tel"
            value={formValues.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            error={touched.phone ? errors.phone : undefined}
          />
        </div>
      </div>

      {/* Urgency Level */}
      <div className="pt-2">
        <Select
          label={`${t('rfqUrgencyLabel')} *`}
          value={formValues.urgency || 'priority'}
          onChange={(val) => handleChange('urgency', val)}
          options={[
            { value: 'standard', label: t('rfqUrgencyStandard') },
            { value: 'priority', label: t('rfqUrgencyPriority') },
            { value: 'hotshot', label: t('rfqUrgencyHotshot') },
          ]}
        />
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center gap-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span>{t('rfqSubmitting')}</span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>{t('rfqSubmitButton')}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
};