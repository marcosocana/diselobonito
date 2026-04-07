'use client';

import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Download, ImageIcon, QrCode } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface QrDownloadCardProps {
  value: string;
  foreground?: string;
}

export function QrDownloadCard({
  value,
  foreground = '#6f4a4d',
}: QrDownloadCardProps) {
  const [dataUrl, setDataUrl] = useState('');

  useEffect(() => {
    QRCode.toDataURL(value, {
      width: 320,
      color: { dark: foreground, light: '#ffffff' },
      margin: 1,
    }).then(setDataUrl);
  }, [foreground, value]);

  const svgMarkup = useMemo(
    () =>
      QRCode.toString(value, {
        type: 'svg',
        color: { dark: foreground, light: '#ffffff' },
        margin: 1,
      }),
    [foreground, value],
  );

  async function downloadSvg() {
    const svg = await svgMarkup;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'diselobonito-qr.svg';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[#8b6a68]">
        <QrCode className="h-4 w-4" />
        QR automático
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[120px_1fr] md:items-center">
        <div className="grid h-[120px] w-[120px] place-items-center rounded-[28px] bg-white p-3 shadow-sm">
          {dataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={dataUrl} alt="QR de la experiencia" className="h-full w-full rounded-xl" />
          ) : (
            <div className="animate-pulse text-sm text-[#8c706d]">Generando...</div>
          )}
        </div>
        <div className="space-y-3 text-sm text-[#624e4b]">
          <p>
            El QR apunta a la landing pública y se actualiza automáticamente con el slug
            configurado.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={dataUrl} download="diselobonito-qr.png" className={cn(buttonVariants({ size: 'sm' }), 'gap-2')}>
              <ImageIcon className="h-4 w-4" />
              PNG
            </a>
            <Button type="button" size="sm" variant="secondary" className="gap-2" onClick={downloadSvg}>
              <Download className="h-4 w-4" />
              SVG
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
