export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  content: string[];
  image: string;
  author: string;
  authorRole?: string;
  tags?: string[];
  featured?: boolean;
}
