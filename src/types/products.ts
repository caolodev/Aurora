export type ProductCategory =
  | 'octg-pipes'
  | 'subsea-valves'
  | 'rigging-lifting'
  | 'dnv-containers'
  | 'pumps-flow'
  | 'safety-ppe'
  | 'chemicals-fluids'
  | 'marine-equipment';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryName: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  gallery?: string[];
  standards: string[];
  specifications: ProductSpecification[];
  availability: 'Pronta Entrega' | 'Sob Encomenda' | 'Hot-Shot 24h';
  origin: string;
  complianceDoc?: string;
  isFeatured?: boolean;
}
