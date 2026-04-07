'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { Copy, Eye, Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import {
  createEmptyExperience,
  experienceEditorSchema,
  mapExperienceToEditorValues,
  type ExperienceEditorValues,
} from '@/lib/experience-form';
import type { ExperienceRecord } from '@/lib/types';
import { cn, slugify } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Tabs } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { MobilePreview } from '@/components/experience/mobile-preview';
import { QrDownloadCard } from '@/components/dashboard/qr-download-card';

interface ExperienceEditorProps {
  initialExperience?: ExperienceRecord;
}

const occasionOptions = [
  { value: 'aniversario', label: 'Aniversario' },
  { value: 'cumpleanos', label: 'Cumpleaños' },
  { value: 'cumplemes', label: 'Cumplemes' },
  { value: 'san-valentin', label: 'San Valentín' },
  { value: 'porque-si', label: 'Porque sí' },
  { value: 'pedida', label: 'Pedida' },
  { value: 'reconciliacion', label: 'Reconciliación' },
  { value: 'escapada', label: 'Escapada' },
] as const;

const blockTypeOptions = [
  { value: 'dedicatoria', label: 'Dedicatoria' },
  { value: 'carta', label: 'Carta' },
  { value: 'timeline', label: 'Línea temporal' },
  { value: 'motivos', label: 'Motivos' },
  { value: 'reveal', label: 'Reveal final' },
  { value: 'countdown', label: 'Cuenta atrás' },
  { value: 'mapa', label: 'Mapa' },
  { value: 'mensaje', label: 'Mensaje' },
] as const;

export function ExperienceEditor({ initialExperience }: ExperienceEditorProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'contenido' | 'estilo' | 'publicacion'>(
    'general',
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const form = useForm<ExperienceEditorValues>({
    resolver: zodResolver(experienceEditorSchema),
    defaultValues: initialExperience
      ? mapExperienceToEditorValues(initialExperience)
      : createEmptyExperience(),
    mode: 'onSubmit',
  });

  const {
    register,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = form;

  const blocks = useFieldArray({ control, name: 'blocks' });
  const gallery = useFieldArray({ control, name: 'gallery' });
  const values = watch();

  const publicUrl = useMemo(
    () => `https://diselobonito.site/e/${values.slug || slugify(values.title || 'experiencia')}`,
    [values.slug, values.title],
  );

  async function onSubmit(payload: ExperienceEditorValues) {
    setStatusMessage(null);
    const parsed = experienceEditorSchema.safeParse(payload);

    if (!parsed.success) {
      setStatusMessage('Hay algunos campos pendientes. Revisa el formulario y vuelve a guardar.');
      return;
    }

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(
        `diselobonito-editor-${parsed.data.slug}`,
        JSON.stringify(parsed.data),
      );
    }

    setStatusMessage('Cambios guardados en local. La estructura ya está preparada para conectarla a Supabase.');
  }

  async function copyPublicUrl() {
    await navigator.clipboard.writeText(publicUrl);
    setStatusMessage('Enlace copiado al portapapeles.');
  }

  const tabs = [
    { value: 'general', label: 'General' },
    { value: 'contenido', label: 'Contenido' },
    { value: 'estilo', label: 'Estilo' },
    { value: 'publicacion', label: 'Publicación' },
  ];

  return (
    <div className="grid gap-6 lg:editor-grid">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-[#927370]">Editor visual</p>
            <h1 className="mt-2 text-4xl text-ink">
              {initialExperience ? 'Editar experiencia' : 'Crear nueva experiencia'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#695552]">
              Ajusta contenido, estética, música y QR desde una sola vista con preview móvil en vivo.
            </p>
          </div>
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)} items={tabs} />
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {(activeTab === 'general' || activeTab === 'contenido') && (
            <Card className="space-y-5 p-6">
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[#8b6a68]">
                <Sparkles className="h-4 w-4" />
                Configuración base
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Título" error={errors.title?.message} {...register('title')} />
                <Input
                  label="Slug"
                  error={errors.slug?.message}
                  {...register('slug')}
                  onChange={(event) => setValue('slug', slugify(event.target.value))}
                />
                <Select label="Ocasión" error={errors.occasion?.message} {...register('occasion')}>
                  {occasionOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
                <Input
                  label="Fecha especial"
                  type="date"
                  error={errors.specialDate?.message}
                  {...register('specialDate')}
                />
              </div>
              <Textarea
                label="Subtítulo"
                error={errors.subtitle?.message}
                {...register('subtitle')}
              />
              <Textarea
                label="Introducción emocional"
                error={errors.intro?.message}
                {...register('intro')}
              />
              <Textarea
                label="Cierre memorable"
                error={errors.closingMessage?.message}
                {...register('closingMessage')}
              />
            </Card>
          )}

          {(activeTab === 'contenido' || activeTab === 'general') && (
            <Card className="space-y-5 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Portada y música</p>
                  <p className="mt-1 text-sm text-[#6d5855]">Crea la primera impresión y define el tono.</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Imagen de portada"
                  error={errors.coverImageUrl?.message}
                  {...register('coverImageUrl')}
                />
                <Input
                  label="URL de audio"
                  error={errors.musicUrl?.message}
                  {...register('musicUrl')}
                />
              </div>
            </Card>
          )}

          {(activeTab === 'contenido' || activeTab === 'estilo') && (
            <Card className="space-y-5 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Bloques emocionales</p>
                  <p className="mt-1 text-sm text-[#6d5855]">Reordena o amplía el relato con secciones personalizadas.</p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="gap-2"
                  onClick={() =>
                    blocks.append({
                      id: `block_${Date.now()}`,
                      type: 'mensaje',
                      title: 'Nuevo bloque',
                      content: 'Escribe aquí el momento, recuerdo o sorpresa que quieres contar.',
                      mediaUrl: '',
                    })
                  }
                >
                  <Plus className="h-4 w-4" />
                  Añadir bloque
                </Button>
              </div>
              <div className="space-y-4">
                {blocks.fields.map((field, index) => (
                  <div key={field.id} className="rounded-[24px] border border-blush-100 bg-white p-4">
                    <div className="grid gap-4 md:grid-cols-[180px_1fr]">
                      <Select
                        label="Tipo"
                        error={errors.blocks?.[index]?.type?.message}
                        {...register(`blocks.${index}.type`)}
                      >
                        {blockTypeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </Select>
                      <Input
                        label="Título del bloque"
                        error={errors.blocks?.[index]?.title?.message}
                        {...register(`blocks.${index}.title`)}
                      />
                    </div>
                    <div className="mt-4">
                      <Textarea
                        label="Contenido"
                        error={errors.blocks?.[index]?.content?.message}
                        {...register(`blocks.${index}.content`)}
                      />
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button type="button" size="sm" variant="ghost" className="gap-2" onClick={() => blocks.remove(index)}>
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {(activeTab === 'contenido' || activeTab === 'estilo') && (
            <Card className="space-y-5 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Galería</p>
                  <p className="mt-1 text-sm text-[#6d5855]">Añade imágenes que ayuden a contar la historia.</p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="gap-2"
                  onClick={() =>
                    gallery.append({
                      id: `gallery_${Date.now()}`,
                      imageUrl:
                        'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=80',
                      caption: 'Un recuerdo que merece quedarse aquí',
                    })
                  }
                >
                  <Plus className="h-4 w-4" />
                  Añadir imagen
                </Button>
              </div>
              <div className="space-y-4">
                {gallery.fields.map((field, index) => (
                  <div key={field.id} className="rounded-[24px] border border-blush-100 bg-white p-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <Input
                        label="URL de imagen"
                        error={errors.gallery?.[index]?.imageUrl?.message}
                        {...register(`gallery.${index}.imageUrl`)}
                      />
                      <Input
                        label="Pie de foto"
                        error={errors.gallery?.[index]?.caption?.message}
                        {...register(`gallery.${index}.caption`)}
                      />
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button type="button" size="sm" variant="ghost" className="gap-2" onClick={() => gallery.remove(index)}>
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {(activeTab === 'estilo' || activeTab === 'publicacion') && (
            <Card className="space-y-5 p-6">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Paleta y atmósfera</p>
                <p className="mt-1 text-sm text-[#6d5855]">Refina el color principal, el tono secundario y el acento del QR.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <Input label="Color principal" type="color" {...register('primaryColor')} />
                <Input label="Color secundario" type="color" {...register('secondaryColor')} />
                <Input label="Color de acento" type="color" {...register('accentColor')} />
              </div>
            </Card>
          )}

          {activeTab === 'publicacion' && (
            <>
              <QrDownloadCard value={publicUrl} foreground={values.primaryColor} />
              <Card className="space-y-4 p-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Publicación</p>
                  <p className="mt-1 text-sm text-[#6d5855]">Prepara la salida final y comparte el enlace.</p>
                </div>
                <div className="rounded-[24px] border border-blush-100 bg-white p-4 text-sm text-[#5f4b48]">
                  <p className="font-semibold text-ink">URL pública</p>
                  <p className="mt-2 break-all">{publicUrl}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button type="button" variant="secondary" className="gap-2" onClick={copyPublicUrl}>
                    <Copy className="h-4 w-4" />
                    Copiar enlace
                  </Button>
                  <Link
                    href={`/e/${values.slug}`}
                    target="_blank"
                    className={cn(buttonVariants({ variant: 'ghost' }), 'gap-2')}
                  >
                    <Eye className="h-4 w-4" />
                    Ver landing
                  </Link>
                </div>
              </Card>
            </>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-[#6d5855]">
              {statusMessage ?? 'Guarda en local mientras conectas Supabase y Storage.'}
            </div>
            <div className="flex gap-3">
              <Button type="submit" className="gap-2" disabled={isSubmitting}>
                <Save className="h-4 w-4" />
                Guardar borrador
              </Button>
            </div>
          </div>
        </form>
      </div>

      <MobilePreview values={values} />
    </div>
  );
}
