import Link from 'next/link';
import { ArrowRight, CheckCircle2, Music4, Palette, Sparkles } from 'lucide-react';
import {
  faqItems,
  featureList,
  heroHighlights,
  howItWorks,
  occasionCards,
  pricingPlans,
  siteConfig,
  testimonials,
  themeTemplates,
} from '@/data/site-content';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LogoMark } from '@/components/ui/logo-mark';
import { HeroShowcase } from '@/components/marketing/hero-showcase';
import { cn } from '@/lib/utils';

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <section className="grain relative bg-hero-mesh pb-24 pt-6">
        <div className="section-shell">
          <header className="flex flex-wrap items-center justify-between gap-4 py-4">
            <LogoMark />
            <nav className="hidden items-center gap-8 text-sm text-[#6e5855] md:flex">
              <a href="#como-funciona">Cómo funciona</a>
              <a href="#ocasiones">Ocasiones</a>
              <a href="#plantillas">Plantillas</a>
              <a href="#precios">Precios</a>
              <Link href="/login">Acceder</Link>
            </nav>
          </header>

          <div className="grid gap-14 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7d5f5d] shadow-soft">
                <Sparkles className="h-4 w-4" />
                {siteConfig.claim}
              </div>
              <h1 className="mt-8 max-w-3xl text-balance text-6xl leading-[0.95] text-ink sm:text-7xl">
                Hay cosas que merecen decirse bonito.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5d4946]">
                Crea una sorpresa única con fotos, música, mensajes y un diseño editorial que se abre al escanear un QR.
                Una forma íntima, moderna y memorable de sorprender a quien quieres.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/dashboard/experiences/new" className={cn(buttonVariants({ size: 'lg' }), 'gap-2')}>
                  Crear mi experiencia
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#plantillas" className={buttonVariants({ size: 'lg', variant: 'secondary' })}>
                  Ver ejemplos
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <Card key={item} className="p-4">
                    <p className="text-sm leading-6 text-[#5d4946]">{item}</p>
                  </Card>
                ))}
              </div>
            </div>

            <HeroShowcase />
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-24">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-[#8d6c68]">Cómo funciona</p>
            <h2 className="mt-4 text-5xl text-ink">Tres pasos para diseñar una sorpresa inolvidable</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {howItWorks.map((item) => (
              <Card key={item.step} className="p-8">
                <div className="inline-flex rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blush-800">
                  Paso {item.step}
                </div>
                <h3 className="mt-6 text-3xl text-ink">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#65514e]">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="ocasiones" className="bg-white/40 py-24">
        <div className="section-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.25em] text-[#8d6c68]">Ocasiones</p>
              <h2 className="mt-4 text-5xl text-ink">Una colección pensada para cada forma de querer</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#65514e]">
              Desde aniversarios hasta escapadas especiales: cada plantilla arranca con una dirección visual distinta para que no todo se sienta igual.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {occasionCards.map((occasion) => (
              <Card key={occasion.slug} className="overflow-hidden p-0">
                <div
                  className="h-72 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(32,22,21,0.08), rgba(32,22,21,0.25)), url(${occasion.imageUrl})`,
                  }}
                />
                <div className="p-6">
                  <h3 className="text-3xl text-ink">{occasion.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#65514e]">{occasion.description}</p>
                  <Link href="/dashboard/experiences/new" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blush-800">
                    Crear experiencia
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Card className="overflow-hidden p-0">
              <div className="grid gap-0 md:grid-cols-2">
                <div className="bg-[#6f4a4d] p-8 text-white">
                  <Music4 className="h-7 w-7" />
                  <h3 className="mt-6 text-4xl">Todo lo que puedes incluir</h3>
                  <p className="mt-4 text-sm leading-7 text-white/82">
                    Una landing emocional con ritmo, estructura y acabados visuales que se sienten cuidados.
                  </p>
                </div>
                <div className="bg-[#f9efea] p-8">
                  <div className="flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-[#8d6c68]">
                    <Palette className="h-4 w-4" />
                    Constructor
                  </div>
                  <div className="mt-5 grid gap-3">
                    {featureList.slice(0, 4).map((feature) => (
                      <div key={feature} className="rounded-[22px] bg-white p-4 text-sm text-[#5f4b48] shadow-sm">
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              {featureList.slice(4).map((feature) => (
                <Card key={feature} className="p-6">
                  <CheckCircle2 className="h-5 w-5 text-blush-700" />
                  <p className="mt-4 text-sm leading-7 text-[#5f4b48]">{feature}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="plantillas" className="bg-white/40 py-24">
        <div className="section-shell">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-[#8d6c68]">Plantillas destacadas</p>
            <h2 className="mt-4 text-5xl text-ink">Layouts románticos con personalidad propia</h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {themeTemplates.map((template) => (
              <Card key={template.id} className="overflow-hidden p-0">
                <div
                  className="h-80 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(26,19,18,0.02), rgba(26,19,18,0.28)), url(${template.previewImageUrl})`,
                  }}
                />
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8d6c68]">{template.occasion}</p>
                  <h3 className="mt-3 text-3xl text-ink">{template.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#65514e]">{template.description}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex gap-2">
                      {template.theme.palette.map((color) => (
                        <span key={color} className="h-5 w-5 rounded-full border border-white shadow-sm" style={{ backgroundColor: color }} />
                      ))}
                    </div>
                    <Link href={`/e/${template.sampleSlug}`} className="text-sm font-semibold text-blush-800">
                      Ver preview
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-[#8d6c68]">Opiniones</p>
            <h2 className="mt-4 text-5xl text-ink">Historias reales que pedían una forma más bonita de contarse</h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className="p-8">
                <p className="text-lg leading-8 text-[#4d3a38]">“{item.quote}”</p>
                <div className="mt-8">
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-sm text-[#7f6662]">{item.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="precios" className="bg-white/40 py-24">
        <div className="section-shell">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-[#8d6c68]">Precios</p>
            <h2 className="mt-4 text-5xl text-ink">Planes preparados para crecer contigo</h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`p-8 ${plan.highlighted ? 'border-blush-200 bg-[#fff8f5]' : ''}`}
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#8d6c68]">{plan.name}</p>
                <p className="mt-5 font-serif text-6xl text-ink">{plan.price}</p>
                <p className="mt-4 text-sm leading-7 text-[#65514e]">{plan.description}</p>
                <ul className="mt-6 space-y-3 text-sm leading-7 text-[#5f4b48]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-blush-700" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard/experiences/new"
                  className={cn(
                    buttonVariants({ variant: plan.highlighted ? 'default' : 'secondary' }),
                    'mt-8 flex w-full',
                  )}
                >
                  Empezar
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-[#8d6c68]">FAQ</p>
              <h2 className="mt-4 text-5xl text-ink">Todo lo importante antes de lanzar tu sorpresa</h2>
            </div>
            <div className="grid gap-4">
              {faqItems.map((item) => (
                <Card key={item.question} className="p-6">
                  <h3 className="text-2xl text-ink">{item.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#65514e]">{item.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/70 bg-[#fffaf7] py-12">
        <div className="section-shell flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <LogoMark />
            <p className="mt-4 max-w-md text-sm leading-7 text-[#65514e]">
              {siteConfig.name} crea experiencias QR emocionales, delicadas y visuales para convertir lo que sientes en algo inolvidable.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-[#6a5652] sm:grid-cols-2 md:grid-cols-4">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/login">Acceder</Link>
            <Link href="/legal/privacy">Privacidad</Link>
            <a href={`mailto:hola@${siteConfig.domain}`}>hola@{siteConfig.domain}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
