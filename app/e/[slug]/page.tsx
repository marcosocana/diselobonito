import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { experienceTemplates } from '@/data/templates';

interface ExperiencePageProps {
  params: {
    slug: string;
  };
}

export default function ExperiencePage({ params }: ExperiencePageProps) {
  const experience = experienceTemplates.find((item) => item.id === params.slug);
  if (!experience) {
    notFound();
  }

  return (
    <main className="py-16">
      <section className="mx-auto max-w-5xl space-y-10">
        <div className="rounded-[2.5rem] border border-rose-100 bg-white/90 p-10 shadow-soft">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-rose-500">Landing pública</p>
            <h1 className="text-4xl font-serif leading-tight text-[#362a26] sm:text-5xl">{experience.name}</h1>
            <p className="max-w-3xl text-lg leading-8 text-[#5d443c]">{experience.subtitle}</p>
            <div className="flex flex-wrap gap-4">
              <Button>Activar música</Button>
              <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-800 hover:bg-rose-50">Volver al panel</Link>
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
          <section className="space-y-8 rounded-[2rem] border border-rose-100 bg-[#fff6f3] p-8 shadow-soft">
            <div className="rounded-[2rem] bg-gradient-to-br from-rose-100 via-cream-100 to-white p-8 text-[#422a27] shadow-sm">
              <p className="text-sm uppercase tracking-[0.2em] text-rose-600">Dedicatoria</p>
              <p className="mt-4 text-lg leading-8">Te regalo esta experiencia porque cada momento contigo me parece único, único y muy bonito.</p>
            </div>

            <div className="grid gap-6">
              {experience.blocks.map((block) => (
                <article key={block.title} className="rounded-[2rem] border border-white bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-[#432f2a]">{block.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[#5b433d]">{block.content}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-6 rounded-[2rem] border border-rose-100 bg-white p-8 shadow-soft">
            <div className="rounded-[2rem] bg-[#fdece8] p-6 text-[#432f2a]">
              <p className="text-sm uppercase tracking-[0.2em] text-rose-600">Galería</p>
              <p className="mt-4 text-sm leading-7 text-[#5b433d]">Una selección de recuerdos visuales para acompañar tu mensaje.</p>
            </div>
            <div className="space-y-4">
              <div className="h-28 rounded-[1.75rem] bg-gradient-to-br from-rose-100 via-cream-100 to-white" />
              <div className="h-28 rounded-[1.75rem] bg-gradient-to-br from-rose-200 via-rose-100 to-white" />
            </div>
            <div className="rounded-[1.75rem] bg-[#fff2ee] p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-rose-600">Un broche final</p>
              <p className="mt-3 text-sm leading-7 text-[#5b433d]">Un cierre memorable para que quien lo recibe sienta que cada palabra está dedicada.</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
