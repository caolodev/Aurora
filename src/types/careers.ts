export type JobDepartment =
  | 'Engenharia & Rigging'
  | 'Logística & Tráfego'
  | 'Procurement & Compras'
  | 'HSE & Segurança'
  | 'Operações Marítimas'
  | 'Comercial & Vendas'
  | 'Aduaneiro & Compliance';

export type JobType = 'Full-time' | 'Rotacional Offshore' | 'Contractor' | 'Híbrido';

export interface JobPosition {
  id: string;
  slug: string;
  title: string;
  department: JobDepartment;
  location: string;
  type: JobType;
  experienceLevel: 'Júnior' | 'Pleno' | 'Sênior' | 'Especialista / Lead';
  shortDesc: string;
  responsibilities: string[];
  requirements: string[];
  desirable: string[];
  benefits: string[];
  publishedDate: string;
  isOpen: boolean;
}

export interface CandidateApplication {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  targetJobId?: string;
  targetJobTitle?: string;
  experienceYears: string;
  linkedinUrl?: string;
  cvFileName?: string;
  cvFileSize?: string;
  coverLetter?: string;
  acceptTerms: boolean;
}
