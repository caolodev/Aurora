import React, { useState } from 'react';
import { Upload, CheckCircle2, Send, FileText } from 'lucide-react';
import { CandidateApplication } from '../../types/careers';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Checkbox } from '../ui/Checkbox';
import { Button } from '../ui/Button';
import { useLanguage } from '../../context/LanguageContext';

export interface JobApplicationFormProps {
  jobId?: string;
  jobTitle?: string;
  onSuccess?: () => void;
}

export const JobApplicationForm: React.FC<JobApplicationFormProps> = ({
  jobId,
  jobTitle,
  onSuccess,
}) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<CandidateApplication>({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    targetJobId: jobId,
    targetJobTitle: jobTitle,
    experienceYears: '3 a 5 anos',
    linkedinUrl: '',
    cvFileName: undefined,
    cvFileSize: undefined,
    coverLetter: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        cvFileName: file.name,
        cvFileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      }));
      if (errors.cv) setErrors((prev) => ({ ...prev, cv: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = t('jobFormErrorFullName');
    if (!formData.email.trim() || !formData.email.includes('@')) {
      newErrors.email = t('jobFormErrorEmail');
    }
    if (!formData.phone.trim()) newErrors.phone = t('jobFormErrorPhone');
    if (!formData.location.trim()) newErrors.location = t('jobFormErrorLocation');
    if (!formData.cvFileName) newErrors.cv = t('jobFormErrorCv');
    if (!formData.acceptTerms) newErrors.acceptTerms = t('jobFormErrorTerms');

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Prepare for future REST API backend: FormData structure
    await new Promise((resolve) => setTimeout(resolve, 800));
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
          <h3 className="text-2xl font-bold text-[#0A1F44]">{t('jobFormSuccessTitle')}</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {t('jobFormSuccessDesc')}
          </p>
        </div>
        <div className="pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                fullName: '',
                email: '',
                phone: '',
                location: '',
                targetJobId: jobId,
                targetJobTitle: jobTitle,
                experienceYears: '3 a 5 anos',
                linkedinUrl: '',
                cvFileName: undefined,
                cvFileSize: undefined,
                coverLetter: '',
                acceptTerms: false,
              });
            }}
          >
            {t('jobFormSuccessAnother')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label={t('jobFormLabelFullName')}
          placeholder={t('jobFormPlaceholderFullName')}
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          error={errors.fullName}
        />
        <Input
          label={t('jobFormLabelEmail')}
          type="email"
          placeholder={t('jobFormPlaceholderEmail')}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label={t('jobFormLabelPhone')}
          type="tel"
          placeholder={t('jobFormPlaceholderPhone')}
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          error={errors.phone}
        />
        <Input
          label={t('jobFormLabelLocation')}
          placeholder={t('jobFormPlaceholderLocation')}
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          error={errors.location}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label={t('jobFormLabelLinkedin')}
          type="url"
          placeholder={t('jobFormPlaceholderLinkedin')}
          value={formData.linkedinUrl}
          onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
        />
        <Input
          label={t('jobFormLabelTargetJob')}
          placeholder={t('jobFormPlaceholderTargetJob')}
          value={formData.targetJobTitle || ''}
          onChange={(e) => setFormData({ ...formData, targetJobTitle: e.target.value })}
          disabled={!!jobTitle}
        />
      </div>

      {/* CV Upload area prepared for backend API */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0A1F44]">
          {t('jobFormLabelCv')}
        </label>
        <div className="border border-dashed border-slate-300 rounded-sm p-5 text-center hover:border-[#1E5EFF] transition-colors bg-slate-50/50">
          <input
            type="file"
            id="cv-upload-input"
            accept=".pdf,.docx,.doc"
            onChange={handleFileUpload}
            className="sr-only"
          />
          <label htmlFor="cv-upload-input" className="cursor-pointer space-y-2 block">
            {formData.cvFileName ? (
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#1E5EFF]">
                <FileText className="w-5 h-5" />
                <span>{formData.cvFileName} ({formData.cvFileSize})</span>
              </div>
            ) : (
              <>
                <Upload className="w-6 h-6 mx-auto text-slate-400" />
                <div className="text-xs font-bold text-[#0A1F44]">
                  {t('jobFormCvUploadPrompt')}
                </div>
                <div className="text-[10px] text-slate-500">{t('jobFormCvUploadHint')}</div>
              </>
            )}
          </label>
        </div>
        {errors.cv && <p className="text-[11px] font-medium text-red-600">{errors.cv}</p>}
      </div>

      <Textarea
        label={t('jobFormLabelCoverLetter')}
        placeholder={t('jobFormPlaceholderCoverLetter')}
        value={formData.coverLetter}
        onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
        rows={3}
      />

      <div className="pt-2">
        <Checkbox
          label={t('jobFormLabelTerms')}
          checked={formData.acceptTerms}
          onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
        />
        {errors.acceptTerms && <p className="text-[11px] font-medium text-red-600 mt-1">{errors.acceptTerms}</p>}
      </div>

      <div className="pt-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          className="w-full justify-center"
          leftIcon={<Send className="w-4 h-4" />}
        >
          {t('jobFormSubmit')}
        </Button>
      </div>
    </form>
  );
};
