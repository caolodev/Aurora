export type FormFieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'tel'
  | 'date'
  | 'select'
  | 'textarea'
  | 'checkbox'
  | 'radio';

export interface FormSelectOption {
  value: string;
  label: {
    pt: string;
    en: string;
    fr: string;
  };
}

export interface FormFieldSchema {
  name: string;
  label: {
    pt: string;
    en: string;
    fr: string;
  };
  placeholder?: {
    pt: string;
    en: string;
    fr: string;
  };
  type: FormFieldType;
  required?: boolean;
  options?: FormSelectOption[];
  min?: number;
  max?: number;
  step?: number;
  pattern?: string;
  helperText?: {
    pt: string;
    en: string;
    fr: string;
  };
  defaultValue?: string | number | boolean;
  conditionalOn?: {
    field: string;
    value: string | boolean;
  };
  gridSpan?: 1 | 2;
}

export interface DynamicFormSchema {
  category: string;
  title: {
    pt: string;
    en: string;
    fr: string;
  };
  description: {
    pt: string;
    en: string;
    fr: string;
  };
  sections: {
    title: {
      pt: string;
      en: string;
      fr: string;
    };
    fields: FormFieldSchema[];
  }[];
}
