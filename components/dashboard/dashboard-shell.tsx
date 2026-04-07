'use client';

import Link from 'next/link';
import { BarChart3, CopyPlus, Eye, PenSquare, QrCode, Sparkles, Trash2 } from 'lucide-react';
import { demoExperiences } from '@/data/site-content';
import { isSupabaseConfigured } from '@/lib/supabase';
import { cn, formatDate } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LogoMark } from '@/components/ui/logo-mark';

export function DashboardShell() {
  const published = demoExperiences.filter((item) => item.status === 'published');
  const drafts = demoExperiences.filter((item) => item.status === 'draft');
  const totalVisits = demoExperiences.reduce((sum, item) => sum + item.visits, 0);

  return (
    <main className="min-h-screen px-5 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[32px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
          <LogoMark />
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className={buttonVariants({ variant: 'ghost' })}>
              Volver a la landing
            </Link>
            <Link href="/dashboard/experiences/new" className={cn(buttonVariants(), 'gap-2')}>
              <Sparkles className="h-4 w-4" />
              Crear nueva experiencia
            </Link>
          </div>
        </header>

        {!isSupabaseConfigured ? (
          <Card className="p-5 text-sm text-[#5f4b48]">
            Estás viendo el dashboard en modo demo. En cuanto conectes las variables de Supabase,
            puedes usar este panel como base para persistir usuarios, experiencias y visitas.
          </Card>
        ) : null}

        <section className="grid gap-4 md:grid-cols-4">
          {[
            { label: 'Experiencias', value: demoExperiences.length, icon: BarChart3 },
            { label: 'Publicadas', value: published.length, icon: Eye },
            { label: 'Borradores', value: drafts.length, icon: PenSquare },
            { label: 'Visitas', value: totalVisits, icon: QrCode },
          ].map((metric) => (
            <Card key={metric.label} className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">{metric.label}</p>
                <metric.icon className="h-4 w-4 text-[#8b6a68]" />
              </div>
              <p className="mt-5 font-serif text-5xl text-ink">{metric.value}</p>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Listado de experiencias</p>
                <h1 className="mt-2 text-4xl text-ink">Todo tu catálogo creativo en un solo panel</h1>
              </div>
              <Link href="/dashboard/experiences/new" className={buttonVariants({ variant: 'secondary' })}>
                Nueva experiencia
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {demoExperiences.map((experience) => (
                <div
                  key={experience.id}
                  className="rounded-[28px] border border-blush-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#8b6a68]">
                        {experience.occasion} · {experience.status === 'published' ? 'Publicada' : 'Borrador'}
                      </p>
                      <h2 className="mt-2 text-3xl text-ink">{experience.title}</h2>
                      <p className="mt-2 max-w-2xl text-sm leading-7 text-[#65514e]">{experience.subtitle}</p>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-[#7d6663]">
                        <span>Actualizada {formatDate(experience.updatedAt)}</span>
                        <span>{experience.visits} visitas</span>
                        <span>Slug: /e/{experience.slug}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/dashboard/experiences/${experience.id}`} className={cn(buttonVariants({ size: 'sm' }), 'gap-2')}>
                        <PenSquare className="h-4 w-4" />
                        Editar
                      </Link>
                      <Button size="sm" variant="secondary" className="gap-2">
                        <CopyPlus className="h-4 w-4" />
                        Duplicar
                      </Button>
                      <Link
                        href={`/e/${experience.slug}`}
                        target="_blank"
                        className={cn(buttonVariants({ size: 'sm', variant: 'ghost' }), 'gap-2')}
                      >
                        <Eye className="h-4 w-4" />
                        Ver landing
                      </Link>
                      <Button size="sm" variant="ghost" className="gap-2">
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-6">
              <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Qué incluye el generador</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#65514e]">
                <li>Editor visual con preview móvil en vivo</li>
                <li>Bloques emocionales, galería y dedicatoria</li>
                <li>Música integrada y configuración de colores</li>
                <li>QR descargable en PNG y SVG</li>
                <li>Estructura lista para conectar con Supabase</li>
              </ul>
            </Card>
            <Card className="overflow-hidden p-0">
              <div
                className="h-56 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(30,19,18,0.1), rgba(30,19,18,0.25)), url('https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80')",
                }}
              />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.18em] text-[#8b6a68]">Inspiración</p>
                <h2 className="mt-2 text-3xl text-ink">Diseñado para que cada detalle se sienta especial</h2>
                <p className="mt-3 text-sm leading-7 text-[#65514e]">
                  Usa el editor como base y evoluciona la experiencia con publicación real, Storage y analítica por visita.
                </p>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
