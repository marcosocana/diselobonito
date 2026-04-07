import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'diselobonito | Experiencias QR para decirlo bonito',
  description: 'Crea experiencias QR románticas con fotos, música y mensajes para sorprender a quien quieres.',
  metadataBase: new URL('https://diselobonito.site'),
  openGraph: {
    title: 'diselobonito',
    description: 'Experiencias QR románticas para decirlo bonito',
    url: 'https://diselobonito.site',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
