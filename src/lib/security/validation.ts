import { FormFieldSchema } from '../../types/form';
import { isValidEmail, isValidPhone } from './sanitization';

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateFormFields(
  fields: FormFieldSchema[],
  values: Record<string, any>,
  language: 'pt' | 'en' | 'fr' = 'pt'
): ValidationResult {
  const errors: Record<string, string> = {};

  const errorMessages = {
    required: {
      pt: 'Este campo é de preenchimento obrigatório.',
      en: 'This field is required.',
      fr: 'Ce champ est obligatoire.',
    },
    invalidEmail: {
      pt: 'Indique um e-mail corporativo válido.',
      en: 'Please enter a valid corporate email.',
      fr: 'Veuillez saisir un e-mail professionnel valide.',
    },
    invalidPhone: {
      pt: 'Indique um contacto telefónico válido.',
      en: 'Please enter a valid phone number.',
      fr: 'Veuillez saisir un numéro de téléphone valide.',
    },
    invalidNumber: {
      pt: 'Valor numérico inválido.',
      en: 'Invalid numeric value.',
      fr: 'Valeur numérique invalide.',
    },
    minVal: {
      pt: 'O valor mínimo admitido é',
      en: 'Minimum allowed value is',
      fr: 'La valeur minimale autorisée est',
    },
    maxVal: {
      pt: 'O valor máximo admitido é',
      en: 'Maximum allowed value is',
      fr: 'La valeur maximale autorisée est',
    },
  };

  for (const field of fields) {
    // Check conditional visibility
    if (field.conditionalOn) {
      const parentVal = values[field.conditionalOn.field];
      if (parentVal !== field.conditionalOn.value) {
        continue; // Skip validation if condition not met
      }
    }

    const val = values[field.name];

    // Required check
    if (field.required) {
      if (val === undefined || val === null || val === '' || (typeof val === 'string' && val.trim() === '')) {
        errors[field.name] = errorMessages.required[language];
        continue;
      }
    }

    // Type specific checks
    if (val !== undefined && val !== null && val !== '') {
      if (field.type === 'email' && typeof val === 'string') {
        if (!isValidEmail(val)) {
          errors[field.name] = errorMessages.invalidEmail[language];
        }
      } else if (field.type === 'tel' && typeof val === 'string') {
        if (!isValidPhone(val)) {
          errors[field.name] = errorMessages.invalidPhone[language];
        }
      } else if (field.type === 'number') {
        const num = Number(val);
        if (isNaN(num)) {
          errors[field.name] = errorMessages.invalidNumber[language];
        } else {
          if (field.min !== undefined && num < field.min) {
            errors[field.name] = `${errorMessages.minVal[language]} ${field.min}.`;
          }
          if (field.max !== undefined && num > field.max) {
            errors[field.name] = `${errorMessages.maxVal[language]} ${field.max}.`;
          }
        }
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
