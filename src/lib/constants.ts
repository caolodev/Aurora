export const APP_CONFIG = {
  name: 'ABS — All Brokerage Solutions',
  tagline: 'Logística Offshore, Procurement & Supply Chain Oil & Gas',
  phone: '+244 923 000 000',
  hotshotPhone: '+244 923 000 000',
  email: 'operacoes@abs-brokerage.com',
  procurementEmail: 'procurement@abs-brokerage.com',
  careersEmail: 'recrutamento@abs-brokerage.com',
  address: 'Base Principal: Terminal Polivalente do Porto de Luanda, Angola',
  hours: 'Operações Offshore 24/7/365',
  supportedLanguages: ['pt', 'en', 'fr'] as const,
  storageKeys: {
    language: 'abs_language',
    requestCart: 'abs_request_cart',
    submittedRfqs: 'abs_submitted_rfqs',
    customerProfile: 'abs_customer_profile',
  },
} as const;
