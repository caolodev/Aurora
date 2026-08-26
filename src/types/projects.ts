export type ProjectCategory = 'Offshore' | 'Heavy Lift' | 'Hot-Shot' | 'Terrestre' | 'Subsea' | 'Procurement';

export interface ProjectTimelineStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
  image?: string;
}

export interface ProjectCase {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  cargoType: string;
  weight: string;
  timeline: string;
  result: string;
  description: string;
  challenge: string;
  solution: string;
  image: string;
  gallery?: string[];
  badge: string;
  clientCategory?: string;
  timelineSteps?: ProjectTimelineStep[];
  relatedServices?: string[];
  relatedBusiness?: string;
  keyMetrics?: {
    label: string;
    value: string;
  }[];
}
