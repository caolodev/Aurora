export type GalleryCategory =
  | 'todos'
  | 'operacoes'
  | 'logistica'
  | 'offshore'
  | 'onshore'
  | 'equipamentos'
  | 'projetos'
  | 'equipa'
  | 'eventos';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  location: string;
  date: string;
  imageUrl: string;
  thumbnailUrl?: string;
  caption: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square' | 'wide';
  tags: string[];
}
