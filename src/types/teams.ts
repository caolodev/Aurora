export type TeamCategory =
  | 'management'
  | 'procurement'
  | 'engineering'
  | 'supply-chain'
  | 'logistics'
  | 'commercial'
  | 'hse'
  | 'operations';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: TeamCategory;
  bio?: string;
  certifications?: string[];
  image: string;
  linkedin?: string;
}

export interface TeamDivision {
  id: TeamCategory;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  responsibilities: string[];
  kpis: {
    label: string;
    value: string;
  }[];
  headName: string;
  headRole: string;
  headImage: string;
  membersCount: number;
  image: string;
}
