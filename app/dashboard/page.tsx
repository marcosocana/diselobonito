'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ExperienceItem {
  id: string;
  title: string;
  occasion: string;
  status: string;
  slug: string;
  updated_at: string;
  visits: number;
}

const demoExperiences: ExperienceItem[] = [
  { id: '1', title: 'Juntos en cada momento', occasion: 'Aniversario', status: 'Publicada', slug: 'aniversario-elegante', updated_at: '2026-03-28', visits: 128 },
  { id: '2', title: 'Un cumpleaños para recordar', occasion: 'Cumpleaños', status: 'Borrador', slug: 'cumpleaños-romantico', updated_at: '2026-04-02', visits: 0 },
  { id: '3', title: 'Escapada inolvidable', occasion: 'Escapada', status: 'Publicada', slug: 'escapada-inolvidable', updated_at: '2026-03-21', visits: 74 },
];

export default function DashboardPage() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>(demoExperiences);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      const { data: sessionData } = await supabase.auth.getSession();
      setUserEmail(sessionData.data.session?.user.email ?? null);
      const { data, error } = await supabase.from('experiences').select('id,title,occasion,status,slug,updated_at,visits');
      if (!error && data) {
        setExperiences(data as ExperienceItem[]);
      }
      setLoading(false);
    }

    loadData();
  }, []);

  return (
    <main className="py-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="rounded-[2rem] border border-rose-100 bg-white/90 p-10 shadow-soft">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Panel privado</p>
              <h1 className="mt-3 text-3xl font-semibold text-[#362a26]">Tus experiencias QR</h1>
              <p className="mt-3 text-sm leading-7 text-[#5d443c]">Gestiona créations, publica landings y descarga los QR listos para enviar.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button type="button">Crear nueva experiencia</Button>
              <Link href="/e/aniversario-elegante" className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-800 transition hover:bg-rose-50">
                Ver landing demo
              </Link>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {['Publicadas', 'Borradores', 'Visitas'].map((label, index) => (
              <div key={label} className="rounded-[1.75rem] bg-rose-50 p-5 text-sm text-[#45332f] shadow-sm">
                <p className="font-semibold text-[#422f2a]">{label}</p>
                <p className="mt-4 text-3xl font-serif text-[#4e3430]">{index === 0 ? experiences.filter((item) => item.status.toLowerCase() === 'publicada').length : index === 1 ? experiences.filter((item) => item.status.toLowerCase() === 'borrador').length : experiences.reduce((sum, item) => sum + item.visits, 0)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Listado</p>
              <h2 className="text-2xl font-semibold text-[#362a26]">Tus experiencias</h2>
              {userEmail && <p className="text-sm text-[#5d443c]">Usuario: {userEmail}</p>}
            </div>
            <Button type="button">Filtrar</Button>
          </div>
          <div className="grid gap-5">
            {loading ? (
              <Card className="p-10 text-center text-sm text-[#5d443c]">Cargando experiencias...</Card>
            ) : experiences.length === 0 ? (
              <Card className="p-10 text-center text-sm text-[#5d443c]">No tienes experiencias todavía. Crea la primera desde el botón superior.</Card>
            ) : (
              experiences.map((experience) => (
                <Card key={experience.id} className="grid gap-4 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="text-base font-semibold text-[#432f2a]">{experience.title}</p>
                    <p className="mt-2 text-sm text-[#5d443c]">Ocasión: {experience.occasion}</p>
                    <p className="mt-1 text-sm text-[#5d443c]">Actualizado: {experience.updated_at} • Visitas: {experience.visits}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link href={`/e/${experience.slug}`} className="rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-50">Ver landing</Link>
                    <button className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700">QR</button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
