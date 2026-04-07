import { z } from 'zod';
import type { ExperienceRecord } from '@/lib/types';
import { slugify } from '@/lib/utils';

export const experienceBlockSchema = z.object({
  id: z.string(),
  type: z.enum([
    'dedicatoria',
    'carta',
    'galeria',
    'timeline',
    'motivos',
    'reveal',
    'countdown',
    'mapa',
    'mensaje',
  ]),
  title: z.string().min(2, 'Añade un título para este bloque'),
  content: z.string().min(8, 'Añade un poco más de contexto a este bloque'),
  mediaUrl: z.string().url('La URL multimedia debe ser válida').optional().or(z.literal('')),
});

export const experienceGallerySchema = z.object({
  id: z.string(),
  imageUrl: z.string().url('La imagen debe tener una URL válida'),
  caption: z.string().min(2, 'Escribe un pequeño pie de foto'),
});

export const experienceEditorSchema = z.object({
  title: z.string().min(3, 'Escribe un título más completo'),
  subtitle: z.string().min(10, 'El subtítulo debe explicar mejor la sorpresa'),
  occasion: z.enum([
    'aniversario',
    'cumpleanos',
    'cumplemes',
    'san-valentin',
    'porque-si',
    'pedida',
    'reconciliacion',
    'escapada',
  ]),
  slug: z.string().min(3, 'El slug necesita al menos 3 caracteres'),
  specialDate: z.string().optional(),
  coverImageUrl: z.string().url('La portada debe ser una URL válida'),
  musicUrl: z.string().url('La música debe ser una URL válida'),
  intro: z.string().min(12, 'Añade una introducción más emocional'),
  closingMessage: z.string().min(12, 'Añade un cierre memorable'),
  primaryColor: z.string().min(4),
  secondaryColor: z.string().min(4),
  accentColor: z.string().min(4),
  blocks: z.array(experienceBlockSchema).min(1, 'Necesitas al menos un bloque emocional'),
  gallery: z.array(experienceGallerySchema).min(1, 'Añade al menos una imagen'),
});

export type ExperienceEditorValues = z.infer<typeof experienceEditorSchema>;

export function mapExperienceToEditorValues(experience: ExperienceRecord): ExperienceEditorValues {
  return {
    title: experience.title,
    subtitle: experience.subtitle,
    occasion: experience.occasion,
    slug: experience.slug,
    specialDate: experience.specialDate ?? '',
    coverImageUrl: experience.coverImageUrl,
    musicUrl: experience.musicUrl,
    intro: experience.intro,
    closingMessage: experience.closingMessage,
    primaryColor: experience.primaryColor,
    secondaryColor: experience.secondaryColor,
    accentColor: experience.accentColor,
    blocks: experience.blocks.map((block) => ({
      ...block,
      mediaUrl: block.mediaUrl ?? '',
    })),
    gallery: experience.gallery,
  };
}

export function createEmptyExperience(): ExperienceEditorValues {
  return {
    title: 'Una sorpresa solo para ti',
    subtitle: 'Fotos, mensajes y una pequeña historia para decirte todo lo que siento.',
    occasion: 'aniversario',
    slug: slugify('una sorpresa solo para ti'),
    specialDate: '',
    coverImageUrl:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    intro: 'Quería regalarte una experiencia que se sintiera tan nuestra como cada recuerdo compartido.',
    closingMessage: 'Gracias por hacer que todo tenga más sentido, más calma y más belleza.',
    primaryColor: '#6f4a4d',
    secondaryColor: '#f8ebe4',
    accentColor: '#d9b08c',
    blocks: [
      {
        id: 'block_new_1',
        type: 'dedicatoria',
        title: 'Lo primero que quiero decirte',
        content: 'Hay personas que cambian el tono del día. Tú cambias incluso el de la memoria.',
        mediaUrl: '',
      },
      {
        id: 'block_new_2',
        type: 'reveal',
        title: 'La sorpresa',
        content: 'Todo esto es solo el principio de algo que quiero seguir construyendo contigo.',
        mediaUrl: '',
      },
    ],
    gallery: [
      {
        id: 'gallery_new_1',
        imageUrl:
          'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        caption: 'Nuestro lugar favorito para bajar el ritmo',
      },
    ],
  };
}
