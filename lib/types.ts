export type ExperienceStatus = 'draft' | 'published' | 'archived';

export type Occasion =
  | 'aniversario'
  | 'cumpleaños'
  | 'cumplemes'
  | 'san-valentin'
  | 'porque-si'
  | 'pedida'
  | 'escapada';

export interface ExperienceTemplate {
  id: string;
  name: string;
  occasion: Occasion;
  subtitle: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  previewText: string;
  blocks: Array<{ title: string; content: string; type: string }>;
}
