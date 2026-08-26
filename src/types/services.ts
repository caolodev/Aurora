export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  iconName: string;
  capabilities: string[];
  standards: string[];
  equipmentTypes: string[];
  keyBenefit: string;
  category?: 'marine' | 'land' | 'project' | 'heavy' | 'storage' | 'emergency';
}

export interface TransportStep {
  step: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  deliverables: string[];
  timing: string;
}

export interface OperationalAsset {
  id: string;
  title: string;
  capacity: string;
  description: string;
  icon: string;
  features: string[];
}
