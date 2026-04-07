import type { ExperienceRecord, PricingPlan, ThemeTemplate } from '@/lib/types';

export const siteConfig = {
  name: 'diselobonito',
  domain: 'diselobonito.site',
  claim: 'Experiencias QR para decirlo bonito',
};

export const heroHighlights = [
  'Fotos, música y mensajes en una experiencia que emociona',
  'Mockup responsive y QR listo para descargar',
  'Constructor visual con diseño premium y mobile-first',
];

export const howItWorks = [
  {
    step: '01',
    title: 'Elige una ocasión',
    description:
      'Selecciona una propuesta pensada para aniversario, cumpleaños, pedida o una sorpresa porque sí.',
  },
  {
    step: '02',
    title: 'Personaliza tu experiencia',
    description:
      'Sube fotos, añade una dedicatoria, activa una canción y da forma a una landing única.',
  },
  {
    step: '03',
    title: 'Descarga tu QR y sorprende',
    description:
      'Publica la experiencia, comparte el QR y convierte el momento en un recuerdo inolvidable.',
  },
];

export const occasionCards = [
  {
    title: 'Aniversario',
    slug: 'aniversario',
    description: 'Una narrativa delicada para celebrar lo que habéis construido juntos.',
    imageUrl:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Cumpleaños',
    slug: 'cumpleanos',
    description: 'El regalo más personal para acompañar su día con emoción y detalle.',
    imageUrl:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Cumplemes',
    slug: 'cumplemes',
    description: 'Un gesto íntimo y bonito para convertir lo cotidiano en algo especial.',
    imageUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'San Valentín',
    slug: 'san-valentin',
    description: 'Una experiencia intensa y editorial para un día de amor con estilo.',
    imageUrl:
      'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Porque sí',
    slug: 'porque-si',
    description: 'Para cuando no hace falta una fecha concreta, solo algo bonito que decir.',
    imageUrl:
      'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Pedida',
    slug: 'pedida',
    description: 'Diseña una secuencia emocional que lleve a un sí inolvidable.',
    imageUrl:
      'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Escapada',
    slug: 'escapada',
    description: 'Cuenta un plan especial con una landing elegante, visual y muy cuidada.',
    imageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
];

export const featureList = [
  'Fotos y galerías con estilo editorial',
  'Música integrada con control elegante',
  'Mensajes, carta o dedicatoria personalizada',
  'Cuenta atrás para una fecha especial',
  'Paletas, tipografías y degradados a medida',
  'Animaciones suaves y bloques emocionales',
  'QR automático descargable en PNG o SVG',
  'Preview móvil en vivo mientras editas',
];

export const testimonials = [
  {
    name: 'Lucía y Dani',
    role: 'Aniversario',
    quote:
      'La sorpresa se sintió íntima, moderna y muy especial. Parecía una experiencia hecha por un estudio creativo.',
  },
  {
    name: 'Verónica',
    role: 'Cumpleaños',
    quote:
      'Poder unir fotos, música y una carta en un solo enlace fue justo lo que necesitaba. El QR quedó precioso.',
  },
  {
    name: 'Mario',
    role: 'Pedida',
    quote:
      'Muy fácil de montar y con un resultado elegante. Me gustó especialmente el preview y el estilo visual.',
  },
];

export const faqItems = [
  {
    question: '¿Qué recibe la otra persona?',
    answer:
      'Recibe un código QR o enlace privado que abre una landing emocional con fotos, música, dedicatorias y bloques sorpresa.',
  },
  {
    question: '¿Cómo funciona el QR?',
    answer:
      'La plataforma genera un QR automáticamente para cada experiencia. Puedes descargarlo y compartirlo impreso o por mensaje.',
  },
  {
    question: '¿Puedo subir música?',
    answer:
      'Sí. Puedes enlazar una pista o usar una URL de audio para reproducirla desde la experiencia pública.',
  },
  {
    question: '¿Puedo editar la experiencia después?',
    answer:
      'Sí. Puedes guardar borradores, volver a editar, publicar una nueva versión o despublicarla cuando quieras.',
  },
  {
    question: '¿Es privada?',
    answer:
      'La experiencia se comparte mediante un enlace o QR directo. Puedes mantenerla en borrador hasta que decidas publicarla.',
  },
  {
    question: '¿Se puede programar para una fecha?',
    answer:
      'Puedes añadir una fecha especial y mostrarla en cuenta atrás o como parte del relato visual de la experiencia.',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Esencial',
    price: '19€',
    description: 'Para una sorpresa sencilla, bonita y lista en poco tiempo.',
    features: ['1 experiencia', 'QR descargable', 'Galería básica', 'Colores predefinidos'],
  },
  {
    name: 'Signature',
    price: '39€',
    description: 'La opción equilibrada para una experiencia íntima y muy cuidada.',
    features: ['Fotos y música', 'Bloques emocionales', 'Cuenta atrás', 'Diseños premium'],
    highlighted: true,
  },
  {
    name: 'Studio',
    price: '59€',
    description: 'Máxima personalización para pedidas, aniversarios o planes memorables.',
    features: ['Experiencias ilimitadas', 'QR con logo', 'Layouts avanzados', 'Soporte prioritario'],
  },
];

export const themeTemplates: ThemeTemplate[] = [
  {
    id: 'aniversario-elegante',
    title: 'Aniversario elegante',
    occasion: 'aniversario',
    description: 'Tonos champagne, serif editorial y una composición serena.',
    previewImageUrl:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
    sampleSlug: 'aniversario-elegante',
    theme: {
      name: 'Signature Rose',
      palette: ['#6f4a4d', '#f8ebe4', '#d9b08c'],
      typography: 'editorial',
      gradient: 'linear-gradient(135deg, #fffaf6 0%, #f7e5dd 55%, #efe3df 100%)',
    },
  },
  {
    id: 'cumpleanos-romantico',
    title: 'Cumpleaños romántico',
    occasion: 'cumpleanos',
    description: 'Más luz, melocotón suave y un tono festivo elegante.',
    previewImageUrl:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    sampleSlug: 'cumpleanos-romantico',
    theme: {
      name: 'Peach Poem',
      palette: ['#9b5e5c', '#fff2eb', '#e8c4a0'],
      typography: 'intimate',
      gradient: 'linear-gradient(135deg, #fffaf4 0%, #fdece5 52%, #f4e6df 100%)',
    },
  },
  {
    id: 'cumplemes-minimal',
    title: 'Cumplemes minimal',
    occasion: 'cumplemes',
    description: 'Un look limpio, delicado y muy contemporáneo.',
    previewImageUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    sampleSlug: 'cumplemes-minimal',
    theme: {
      name: 'Soft Minimal',
      palette: ['#5a4851', '#faf5f2', '#c7afab'],
      typography: 'minimal',
      gradient: 'linear-gradient(135deg, #fffdfb 0%, #f4ece8 55%, #ede3df 100%)',
    },
  },
  {
    id: 'san-valentin-intenso',
    title: 'San Valentín intenso',
    occasion: 'san-valentin',
    description: 'Burdeos apagado, brillo sutil y contraste emocional.',
    previewImageUrl:
      'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=1200&q=80',
    sampleSlug: 'san-valentin-intenso',
    theme: {
      name: 'Velvet Wine',
      palette: ['#6f3947', '#f9ecea', '#dcb099'],
      typography: 'editorial',
      gradient: 'linear-gradient(135deg, #fff8f6 0%, #f6e2e2 54%, #efe1e6 100%)',
    },
  },
  {
    id: 'porque-si-delicado',
    title: 'Porque sí delicado',
    occasion: 'porque-si',
    description: 'Una composición espontánea, íntima y ligera.',
    previewImageUrl:
      'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=80',
    sampleSlug: 'porque-si-delicado',
    theme: {
      name: 'Warm Nude',
      palette: ['#7d5f5c', '#fcf0eb', '#ddbca8'],
      typography: 'intimate',
      gradient: 'linear-gradient(135deg, #fffaf7 0%, #f6e9e0 58%, #f1e3db 100%)',
    },
  },
  {
    id: 'escapada-inolvidable',
    title: 'Escapada inolvidable',
    occasion: 'escapada',
    description: 'Una estética lifestyle para contar un plan especial.',
    previewImageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    sampleSlug: 'escapada-inolvidable',
    theme: {
      name: 'Travel Memoir',
      palette: ['#5e4f56', '#f7f0e9', '#c8a888'],
      typography: 'editorial',
      gradient: 'linear-gradient(135deg, #fffbf8 0%, #f2ebe1 58%, #ebe6df 100%)',
    },
  },
];

export const demoExperiences: ExperienceRecord[] = [
  {
    id: 'exp_001',
    title: 'Juntos en cada estación',
    subtitle: 'Una carta visual para recordar todo lo bonito que nos ha traído este año.',
    slug: 'aniversario-elegante',
    occasion: 'aniversario',
    status: 'published',
    coverImageUrl:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    specialDate: '2026-09-14',
    primaryColor: '#6f4a4d',
    secondaryColor: '#f8ebe4',
    accentColor: '#d9b08c',
    intro:
      'Hay lugares, canciones y pequeños gestos que solo cobran sentido cuando llevan tu nombre.',
    closingMessage:
      'Gracias por convertir lo cotidiano en algo extraordinario. Esto es solo una forma bonita de decirte que te elijo cada día.',
    createdAt: '2026-03-03T10:00:00.000Z',
    updatedAt: '2026-04-05T18:30:00.000Z',
    publishedAt: '2026-04-05T19:00:00.000Z',
    visits: 184,
    theme: themeTemplates[0].theme,
    gallery: [
      {
        id: 'gal_1',
        imageUrl:
          'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        caption: 'Nuestro primer viaje sin mirar el reloj',
      },
      {
        id: 'gal_2',
        imageUrl:
          'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
        caption: 'La noche en la que todo se sintió fácil',
      },
      {
        id: 'gal_3',
        imageUrl:
          'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=1200&q=80',
        caption: 'Tu sonrisa, esa que siempre vuelve a casa',
      },
    ],
    blocks: [
      {
        id: 'block_1',
        type: 'dedicatoria',
        title: 'Para ti',
        content:
          'He querido reunir aquí nuestros momentos, no para guardarlos, sino para volver a vivirlos contigo.',
      },
      {
        id: 'block_2',
        type: 'timeline',
        title: 'Nuestra línea del tiempo',
        content:
          'Desde aquel café improvisado hasta los planes que hacemos ahora casi sin hablar, como si el corazón ya conociera el camino.',
      },
      {
        id: 'block_3',
        type: 'motivos',
        title: 'Por qué te elegiría otra vez',
        content:
          'Por tu calma, por tu forma de mirarme cuando el mundo aprieta y por todo lo bonito que haces sentir sin hacer ruido.',
      },
    ],
  },
  {
    id: 'exp_002',
    title: 'Tu cumpleaños, pero a nuestra manera',
    subtitle: 'Fotos, una canción y un pequeño recorrido por todo lo que adoro de ti.',
    slug: 'cumpleanos-romantico',
    occasion: 'cumpleanos',
    status: 'draft',
    coverImageUrl:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    primaryColor: '#9b5e5c',
    secondaryColor: '#fff2eb',
    accentColor: '#e8c4a0',
    intro: 'Hoy no quería felicitarte de una forma cualquiera.',
    closingMessage: 'Ojalá esta sorpresa se parezca un poco a la alegría que me das.',
    createdAt: '2026-03-15T11:20:00.000Z',
    updatedAt: '2026-04-06T08:40:00.000Z',
    visits: 0,
    theme: themeTemplates[1].theme,
    gallery: [
      {
        id: 'gal_4',
        imageUrl:
          'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=80',
        caption: 'La tarde que se convirtió en historia',
      },
    ],
    blocks: [
      {
        id: 'block_4',
        type: 'carta',
        title: 'Lo que quiero que recuerdes hoy',
        content:
          'Que tu forma de estar en el mundo lo vuelve más cálido, más bonito y mucho más nuestro.',
      },
    ],
  },
  {
    id: 'exp_003',
    title: 'Escapada inolvidable',
    subtitle: 'Un itinerario íntimo para una sorpresa diseñada al detalle.',
    slug: 'escapada-inolvidable',
    occasion: 'escapada',
    status: 'published',
    coverImageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    primaryColor: '#5e4f56',
    secondaryColor: '#f7f0e9',
    accentColor: '#c8a888',
    intro: 'Una pequeña promesa convertida en plan.',
    closingMessage: 'Nos vemos donde todo parezca nuevo y, al mismo tiempo, completamente nuestro.',
    createdAt: '2026-02-11T13:00:00.000Z',
    updatedAt: '2026-04-03T16:45:00.000Z',
    publishedAt: '2026-04-03T17:00:00.000Z',
    visits: 97,
    theme: themeTemplates[5].theme,
    gallery: [
      {
        id: 'gal_5',
        imageUrl:
          'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
        caption: 'El sitio al que siempre apetece volver',
      },
      {
        id: 'gal_6',
        imageUrl:
          'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
        caption: 'Una mesa para dos y muchas ganas de verte',
      },
    ],
    blocks: [
      {
        id: 'block_5',
        type: 'mapa',
        title: 'El punto de partida',
        content:
          'Te espero en el lugar donde dijimos que algún día nos regalaríamos tiempo sin prisa.',
      },
      {
        id: 'block_6',
        type: 'reveal',
        title: 'La sorpresa final',
        content:
          'Lleva una maleta pequeña. Lo demás ya está preparado para que solo tengamos que disfrutar.',
      },
    ],
  },
];
