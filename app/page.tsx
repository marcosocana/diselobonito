import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const occasions = [
  { name: 'Aniversario', slug: 'aniversario', description: 'Celebra un año juntos con un recorrido íntimo.' },
  { name: 'Cumpleaños', slug: 'cumpleaños', description: 'Una experiencia hecha a medida para su día especial.' },
  { name: 'Cumplemes', slug: 'cumplemes', description: 'Un regalo sencillo y emocional para cada mes.' },
  { name: 'San Valentín', slug: 'san-valentin', description: 'Una experiencia elegante para el día del amor.' },
  { name: 'Porque sí', slug: 'porque-si', description: 'Porque cualquier momento merece una sorpresa bonita.' },
  { name: 'Pedida', slug: 'pedida', description: 'Un momento mágico para decir “¿quieres ser mi persona?”.' },
  { name: 'Escapada', slug: 'escapada', description: 'Un viaje íntimo contado en una experiencia visual.' },
];

const features = [
  { title: 'Fotos y galería', description: 'Carga recuerdos y crea una galería emocional con estilo editorial.' },
  { title: 'Música personalizada', description: 'Activa una banda sonora que acompañe cada momento.' },
  { title: 'Textos y dedicatorias', description: 'Escribe mensajes sinceros con tipografía elegante.' },
  { title: 'QR listo para sorprender', description: 'Descarga y comparte el QR para activar la experiencia al instante.' },
];

const testimonials = [
  { name: 'Lucía y Marcos', quote: 'La experiencia QR fue el regalo más bonito que hemos recibido. Fue íntima, elegante y muy fácil de usar.' },
  { name: 'Verónica', quote: 'Crear la sorpresa fue rápido y el resultado se sintió muy premium. El formato me encantó.' },
  { name: 'David', quote: 'La combinación de música, fotos y texto funcionó perfecto. Un diseño cálido y muy cuidado.' },
];

const faqs = [
  { question: '¿Qué recibe la otra persona?', answer: 'Un QR que abre una landing privada con fotos, música, mensajes y bloques emocionales diseñados para la ocasión.' },
  { question: '¿Cómo funciona el QR?', answer: 'Escanea el código y accede a la landing personalizada desde cualquier móvil sin necesidad de app.' },
  { question: '¿Puedo subir música?', answer: 'Sí, puedes enlazar una pista o subir audio para que la landing tenga banda sonora propia.' },
  { question: '¿Puedo editar la experiencia después?', answer: 'Sí, desde el panel privado puedes guardar borradores, editar y volver a publicar cuando quieras.' },
  { question: '¿La landing es privada?', answer: 'Sí, solo las personas con el enlace o el QR podrán ver la experiencia publicada.' },
  { question: '¿Se puede programar para una fecha?', answer: 'En esta versión puedes añadir una fecha especial y preparar la sorpresa con antelación.' },
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <section className="hero-bg pb-24 pt-12 md:pb-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-8 py-6">
            <span className="inline-flex rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700">
              Experiencias QR emocionales y románticas
            </span>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-4xl font-serif leading-tight text-[#372925] sm:text-5xl md:text-6xl">
                Hay cosas que merecen decirse bonito.
              </h1>
              <p className="max-w-xl text-base leading-8 text-[#4f3d39] sm:text-lg">
                Convierte tus recuerdos en una sorpresa inolvidable con una landing QR personalizada: fotos, música, mensajes y dedicatorias en una experiencia cálida y muy elegante.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/register">
                <Button>Crear mi experiencia</Button>
              </Link>
              <a href="#plantillas" className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-800 transition hover:bg-rose-50">
                Ver ejemplos
              </a>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-md">
            <div className="rounded-[3rem] border border-white/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between rounded-3xl bg-rose-50 p-4 text-sm text-rose-900">
                <span>diselobonito.site</span>
                <span className="rounded-full bg-rose-100 px-3 py-1">VIP</span>
              </div>
              <div className="space-y-5">
                <div className="rounded-[2rem] bg-gradient-to-b from-rose-100 via-rose-50 to-white p-6 text-[#422a27] shadow-sm">
                  <p className="font-serif text-2xl leading-tight">Para ti, mi mejor regalo.</p>
                  <p className="mt-4 text-sm leading-6 text-[#5b423c]">Una galería romántica con tu canción favorita y una dedicatoria que emociona.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-[#fff2ed] p-4 text-sm text-[#4f3d39]">Fotos emotivas</div>
                  <div className="rounded-3xl bg-[#f7e7e3] p-4 text-sm text-[#4f3d39]">Mensajes sinceros</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl space-y-10 text-center">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Cómo funciona</p>
            <h2 className="text-3xl font-semibold text-[#362a26] sm:text-4xl">Tres pasos para crear tu experiencia romántica</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Elige una ocasión', description: 'Selecciona un estilo pensado para aniversario, cumpleaños, San Valentín y más.' },
              { title: 'Personaliza tu experiencia', description: 'Añade fotos, mensajes, música y bloques emocionales con estilo premium.' },
              { title: 'Descarga tu QR', description: 'Comparte tu código y sorprende con una landing íntima y muy cuidada.' },
            ].map((item) => (
              <Card key={item.title} className="space-y-4 bg-[#fff4f1]">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-xl font-semibold text-rose-700">✓</div>
                <div>
                  <h3 className="text-xl font-semibold text-[#442f2a]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#5b433d]">{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="ocasiones" className="py-20 bg-rose-50/80">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-600">Ocasiones</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#3c2d29] sm:text-4xl">Encuentra el tono perfecto para tu sorpresa</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map((occasion) => (
              <Card key={occasion.slug} className="space-y-4 border-rose-100 bg-white">
                <div className="h-48 overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-200 via-rose-100 to-[#fdf5f2]" />
                <div>
                  <h3 className="text-xl font-semibold text-[#422e2a]">{occasion.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#5e423c]">{occasion.description}</p>
                </div>
                <div>
                  <a href="#register" className="text-sm font-semibold text-rose-700 hover:text-rose-800">Crear ahora →</a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Qué puedes incluir</p>
              <h2 className="text-3xl font-semibold text-[#362a26] sm:text-4xl">Todo lo que necesitas para diseñar una landing memorable</h2>
              <p className="max-w-2xl text-sm leading-7 text-[#5d443c]">Diselobonito pone a tu alcance una construcción visual con bloques, tipografías elegantes, colores suaves y contenido emocional pensado para sorprender.</p>
            </div>
            <div className="grid gap-5">
              {features.map((feature) => (
                <Card key={feature.title} className="flex items-start gap-4 bg-[#fff5f1]">
                  <div className="mt-1 h-10 w-10 rounded-3xl bg-rose-100 text-center font-semibold text-rose-700">•</div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#442f2a]">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#5b433d]">{feature.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="plantillas" className="py-20 bg-rose-50/90">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-600">Plantillas destacadas</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#3c2d29] sm:text-4xl">Inspiración romántica con estilo propio</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {['Aniversario elegante', 'San Valentín intenso', 'Escapada inolvidable'].map((title) => (
              <Card key={title} className="overflow-hidden bg-[#fff4f1]">
                <div className="h-52 bg-[radial-gradient(circle_at_top,_rgba(176,132,132,0.18),_transparent_45%)]" />
                <div className="space-y-4 p-6">
                  <h3 className="text-xl font-semibold text-[#432f2a]">{title}</h3>
                  <p className="text-sm leading-6 text-[#5b433d]">Un diseño pensado para emocionar con una narrativa visual suave y elegante.</p>
                  <Button variant="secondary">Ver plantilla</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Opiniones</p>
            <h2 className="text-3xl font-semibold text-[#362a26] sm:text-4xl">Historias reales que hablan de emoción</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className="bg-[#fff2ee]">
                <p className="text-sm leading-7 text-[#5b433d]">“{item.quote}”</p>
                <p className="mt-6 font-semibold text-[#422e2a]">{item.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-rose-50/80">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.25em] text-rose-600">Precios</p>
              <h2 className="text-3xl font-semibold text-[#3c2d29] sm:text-4xl">Planes claros para crear experiencias con estilo</h2>
              <p className="max-w-2xl text-sm leading-7 text-[#5d443c]">Tres opciones pensadas para que formes tu sorpresa con el nivel de personalización que necesitas.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { title: 'Básico', price: '19€', features: ['1 landing', 'QR descargable', 'Temas básicos'] },
                { title: 'Premium', price: '39€', features: ['Landing completa', 'Audio y galería', 'Diseños premium'] },
                { title: 'Pro', price: '59€', features: ['Experiencias ilimitadas', 'Edición avanzada', 'Soporte prioritario'] },
              ].map((tier) => (
                <Card key={tier.title} className="space-y-5 bg-white">
                  <div className="text-sm uppercase tracking-[0.25em] text-rose-500">{tier.title}</div>
                  <div>
                    <p className="text-4xl font-serif text-[#432f2a]">{tier.price}</p>
                    <p className="mt-2 text-sm text-[#6c4f4a]">Pago único por experiencia</p>
                  </div>
                  <ul className="space-y-2 text-sm leading-6 text-[#5b433d]">
                    {tier.features.map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-500">FAQ</p>
            <h2 className="text-3xl font-semibold text-[#362a26] sm:text-4xl">Preguntas frecuentes</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {faqs.map((item) => (
              <Card key={item.question} className="bg-[#fff4f2]">
                <h3 className="text-lg font-semibold text-[#422f2a]">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5e433c]">{item.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/80 bg-[#fff6f3] py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-serif text-[#3f2d29]">diselobonito</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-[#5f463f]">Experiencias QR para crear momentos íntimos, modernos y muy elegantes.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <a href="#ocasiones" className="text-sm text-[#6e4f49] hover:text-rose-700">Ocasiones</a>
            <a href="#plantillas" className="text-sm text-[#6e4f49] hover:text-rose-700">Plantillas</a>
            <Link href="/login" className="text-sm text-[#6e4f49] hover:text-rose-700">Panel</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
