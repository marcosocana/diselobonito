import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
});

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'diselobonito | Experiencias QR para decirlo bonito',
  description:
    'Crea sorpresas con fotos, música, dedicatorias y un QR elegante para convertir lo que sientes en una experiencia inolvidable.',
  metadataBase: new URL('https://diselobonito.site'),
  openGraph: {
    title: 'diselobonito | Experiencias QR para decirlo bonito',
    description:
      'Una plataforma premium para diseñar experiencias QR emocionales, visuales y cuidadas para cada ocasión.',
    url: 'https://diselobonito.site',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${serif.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
