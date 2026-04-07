'use client';

import { motion } from 'framer-motion';
import { PlayCircle, QrCode, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export function HeroShowcase() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative mx-auto w-full max-w-[420px]"
    >
      <div className="absolute -left-10 top-14 h-28 w-28 rounded-full bg-blush-200/50 blur-3xl" />
      <div className="absolute -right-8 top-5 h-24 w-24 rounded-full bg-cream-300/60 blur-3xl" />

      <Card className="relative overflow-hidden rounded-[34px] border-white/80 p-4">
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/70 to-transparent" />
        <div className="relative rounded-[30px] border border-white/80 bg-gradient-to-b from-[#fffaf7] to-[#f7ebe5] p-4 shadow-inner">
          <div className="mb-5 flex items-center justify-between">
            <Badge>preview</Badge>
            <div className="flex items-center gap-2 text-xs text-[#7a615e]">
              <Sparkles className="h-3.5 w-3.5" />
              íntimo y premium
            </div>
          </div>

          <div className="rounded-[26px] bg-[#6f4a4d] p-5 text-white shadow-soft">
            <p className="text-xs uppercase tracking-[0.25em] text-white/70">Aniversario elegante</p>
            <h3 className="mt-3 font-serif text-3xl leading-none">Hay cosas que merecen decirse bonito</h3>
            <p className="mt-4 text-sm leading-6 text-white/82">
              Fotos, música y una pequeña historia para que cada recuerdo vuelva a latir.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[24px] bg-white/85 p-4 text-sm text-[#624e4c] shadow-sm">
              <div className="mb-3 flex items-center gap-2 font-semibold">
                <PlayCircle className="h-4 w-4" />
                Música
              </div>
              Activa una canción y deja que todo entre con otro ritmo.
            </div>
            <div className="rounded-[24px] bg-white/85 p-4 text-sm text-[#624e4c] shadow-sm">
              <div className="mb-3 flex items-center gap-2 font-semibold">
                <QrCode className="h-4 w-4" />
                QR listo
              </div>
              Descarga y comparte una sorpresa que se escanea al instante.
            </div>
          </div>

          <div className="mt-4 rounded-[24px] bg-white/92 p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8b6b67]">Dedicatoria</p>
            <p className="mt-3 text-sm leading-7 text-[#4c3a38]">
              Todo esto existe porque contigo hasta lo más pequeño se vuelve memorable.
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
