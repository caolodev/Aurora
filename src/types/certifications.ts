export interface Certification {
  code: string;
  title: string;
  category: string;
  description: string;
  issuer: string;
  scope: string;
  validUntil?: string;
  status: 'Ativo' | 'Auditado 2026' | 'Renovação Contínua';
  documentUrl?: string;
  badge?: string;
  standardsAudit?: string[];
}
