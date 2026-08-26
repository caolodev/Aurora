export interface BusinessStat {
  label: string;
  value: string;
}

export interface BusinessArea {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  keyStats: BusinessStat[];
  capabilities: string[];
  standards: string[];
  relatedServices: string[];
  relatedProjects: string[];
}

export interface BusinessProject {
  id: string;
  slug: string;
  category: string;
  title: string;
  client?: string;
  location: string;
  year?: string;
  description: string;
  servicesProvided?: string[];
  timeline?: string;
  status: 'completed' | 'active' | 'scheduled';
  metrics?: {
    label: string;
    value: string;
  }[];
  media?: string[];
}
