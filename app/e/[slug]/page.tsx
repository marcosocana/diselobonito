import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, QrCode, Sparkles } from 'lucide-react';
import { demoExperiences } from '@/data/site-content';
import { formatDate } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LogoMark } from '@/components/ui/logo-mark';
import { MusicPlayer } from '@/components/experience/music-player';

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = demoExperiences.find((item) => item.slug === slug);

  if (!experience) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-hidden" style={{ background: experience.theme.gradient }}>
      <section className="section-shell py-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <LogoMark />
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard" className={buttonVariants({ variant: 'secondary' })}>
              Panel
            </Link>
            <Link href="/" className={buttonVariants({ variant: 'ghost' })}>
              Inicio
            </Link>
          </div>
        </header>
      </section>

      <section className="section-shell pb-12 pt-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#7b5d59]">
              {experience.occasion}
            </div>
            <h1 className="max-w-4xl text-6xl leading-[0.95] text-ink sm:text-7xl">{experience.title}</h1>
            <p className="max-w-2xl text-lg leading-8 text-[#5d4946]">{experience.subtitle}</p>
            <MusicPlayer src={experience.musicUrl} />
          </div>

          <Card className="overflow-hidden p-0">
            <div
              className="h-[420px] bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(38,29,28,0.08), rgba(38,29,28,0.3)), url(${experience.coverImageUrl})`,
              }}
            />
          </Card>
        </div>
      </section>

      <section className="section-shell py-12">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="p-8">
            <div
              className="rounded-[30px] p-8 text-white"
              style={{ backgroundColor: experience.primaryColor }}
            >
              <p className="text-sm uppercase tracking-[0.2em] text-white/72">Dedicatoria</p>
              <p className="mt-5 text-lg leading-8">{experience.intro}</p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] bg-white p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.18em] text-[#8d6c68]">Publicada</p>
                <p className="mt-3 text-sm text-[#5d4946]">
                  {experience.publishedAt ? formatDate(experience.publishedAt) : 'En borrador'}
                </p>
              </div>
              <div className="rounded-[24px] bg-white p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.18em] text-[#8d6c68]">Visitas</p>
                <p className="mt-3 text-sm text-[#5d4946]">{experience.visits} aperturas acumuladas</p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[#8d6c68]">
              <Sparkles className="h-4 w-4" />
              Storytelling
            </div>
            <div className="mt-6 grid gap-4">
              {experience.blocks.map((block) => (
                <article key={block.id} className="rounded-[26px] bg-white p-6 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8d6c68]">{block.type}</p>
                  <h2 className="mt-2 text-3xl text-ink">{block.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[#5f4b48]">{block.content}</p>
                </article>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="section-shell py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {experience.gallery.map((item) => (
            <Card key={item.id} className="overflow-hidden p-0">
              <div
                className="h-80 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.imageUrl})` }}
              />
              <div className="p-5">
                <p className="text-sm leading-7 text-[#5f4b48]">{item.caption}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-shell py-12">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Card className="p-8">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[#8d6c68]">
              <MapPin className="h-4 w-4" />
              Un detalle final
            </div>
            <p className="mt-4 text-lg leading-8 text-[#4d3a38]">
              {experience.specialDate
                ? `Todo estaba preparado para ${formatDate(experience.specialDate)}.`
                : 'Una experiencia pensada para ser descubierta con calma, emoción y una sonrisa.'}
            </p>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[#8d6c68]">
              <QrCode className="h-4 w-4" />
              Cierre memorable
            </div>
            <h2 className="mt-4 text-4xl text-ink">Lo importante nunca fue el formato, sino lo que te hace sentir.</h2>
            <p className="mt-4 text-base leading-8 text-[#5f4b48]">{experience.closingMessage}</p>
          </Card>
        </div>
      </section>
    </main>
  );
}
