'use client';

import { Heart, ImageIcon, Sparkles } from 'lucide-react';
import type { ExperienceEditorValues } from '@/lib/experience-form';

export function MobilePreview({ values }: { values: ExperienceEditorValues }) {
  return (
    <div className="sticky top-6">
      <div className="mx-auto max-w-[380px] rounded-[36px] border border-white/70 bg-[#f7eee8] p-3 shadow-panel">
        <div className="overflow-hidden rounded-[30px] border border-white/80 bg-white">
          <div
            className="relative h-60 p-6"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.18), rgba(36,25,24,0.2)), url(${values.coverImageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/15" />
            <div className="relative flex h-full flex-col justify-between text-white">
              <div className="inline-flex w-fit rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.22em] backdrop-blur">
                {values.occasion}
              </div>
              <div>
                <h3 className="max-w-xs font-serif text-4xl leading-none">{values.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-white/82">{values.subtitle}</p>
              </div>
            </div>
          </div>

          <div
            className="space-y-4 p-5"
            style={{
              background: `linear-gradient(180deg, ${values.secondaryColor} 0%, #ffffff 100%)`,
            }}
          >
            <div
              className="rounded-[24px] p-4 text-white shadow-soft"
              style={{ backgroundColor: values.primaryColor }}
            >
              <div className="mb-3 flex items-center gap-2 text-sm text-white/78">
                <Heart className="h-4 w-4" />
                Dedicatoria
              </div>
              <p className="text-sm leading-7">{values.intro}</p>
            </div>

            <div className="grid gap-3">
              {values.blocks.slice(0, 3).map((block) => (
                <div key={block.id} className="rounded-[22px] bg-white p-4 shadow-sm">
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8d706e]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {block.type}
                  </div>
                  <h4 className="font-serif text-2xl text-ink">{block.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-[#5d4946]">{block.content}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[22px] bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8d706e]">
                <ImageIcon className="h-3.5 w-3.5" />
                Galería
              </div>
              <div className="grid grid-cols-3 gap-2">
                {values.gallery.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="aspect-[0.74] rounded-[18px] bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.imageUrl})` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-[22px] p-4 text-sm leading-7 text-[#4d3a38] shadow-sm" style={{ backgroundColor: values.secondaryColor }}>
              {values.closingMessage}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
