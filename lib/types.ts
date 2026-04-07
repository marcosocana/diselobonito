export const occasions = [
  'aniversario',
  'cumpleanos',
  'cumplemes',
  'san-valentin',
  'porque-si',
  'pedida',
  'reconciliacion',
  'escapada',
] as const;

export const experienceStatuses = ['draft', 'published', 'archived'] as const;

export type Occasion = (typeof occasions)[number];
export type ExperienceStatus = (typeof experienceStatuses)[number];

export interface ExperienceBlock {
  id: string;
  type:
    | 'dedicatoria'
    | 'carta'
    | 'galeria'
    | 'timeline'
    | 'motivos'
    | 'reveal'
    | 'countdown'
    | 'mapa'
    | 'mensaje';
  title: string;
  content: string;
  mediaUrl?: string;
}

export interface ExperienceGalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface ExperienceTheme {
  name: string;
  palette: [string, string, string];
  typography: 'editorial' | 'minimal' | 'intimate';
  gradient: string;
}

export interface ExperienceRecord {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  occasion: Occasion;
  status: ExperienceStatus;
  coverImageUrl: string;
  musicUrl: string;
  specialDate?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  intro: string;
  closingMessage: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  visits: number;
  theme: ExperienceTheme;
  gallery: ExperienceGalleryItem[];
  blocks: ExperienceBlock[];
}

export interface ThemeTemplate {
  id: string;
  title: string;
  occasion: Occasion;
  description: string;
  previewImageUrl: string;
  theme: ExperienceTheme;
  sampleSlug: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}
