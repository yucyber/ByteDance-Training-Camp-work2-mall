export type CategoryStrategy = 'scene' | 'seasonal' | 'tech-specs' | 'origin-info' | 'default';

export interface SubCategory {
  id: string;
  name: string;
  parentId: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string; // Icon name for dynamic lookup
  strategy: CategoryStrategy; // Strategy for content display
  subCategories: SubCategory[];
  bannerImage?: string;
  description?: string;
}

export interface CategoryTree {
  [key: string]: Category;
}
