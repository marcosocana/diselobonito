'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { isSupabaseConfigured, getSupabaseBrowserClient } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { LogoMark } from '@/components/ui/logo-mark';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Escribe tu nombre completo'),
  email: z.string().email('Introduce un correo válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

type RegisterValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: RegisterValues) {
    setServerMessage(null);

    if (!isSupabaseConfigured) {
      setServerMessage('La autenticación real se activará cuando configures Supabase. Te llevo al dashboard demo.');
      router.push('/dashboard');
      return;
    }

    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase!.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          full_name: values.fullName,
        },
      },
    });

    if (error) {
      setServerMessage(error.message);
      return;
    }

    setServerMessage('Cuenta creada. Revisa tu correo si tienes confirmación activada.');
    router.push('/dashboard');
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="mx-auto w-full max-w-2xl p-8 sm:p-10">
            <LogoMark />
            <div className="mt-8">
              <p className="text-sm uppercase tracking-[0.2em] text-[#8d6c68]">Crear cuenta</p>
              <h1 className="mt-3 text-5xl text-ink">Empieza a diseñar tu primera experiencia</h1>
              <p className="mt-4 text-sm leading-7 text-[#65514e]">
                Regístrate para entrar al panel, guardar borradores y publicar landings QR cuidadas al detalle.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
              <Input
                label="Nombre completo"
                error={form.formState.errors.fullName?.message}
                {...form.register('fullName')}
              />
              <Input
                label="Correo electrónico"
                type="email"
                error={form.formState.errors.email?.message}
                {...form.register('email')}
              />
              <Input
                label="Contraseña"
                type="password"
                error={form.formState.errors.password?.message}
                {...form.register('password')}
              />
              {serverMessage ? <p className="text-sm text-blush-700">{serverMessage}</p> : null}
              <Button type="submit" className="w-full">
                Crear cuenta
              </Button>
            </form>

            <p className="mt-6 text-sm text-[#6f5a57]">
              ¿Ya tienes cuenta?{' '}
              <Link href="/login" className="font-semibold text-blush-800">
                Iniciar sesión
              </Link>
            </p>
          </Card>

          <div className="hidden rounded-[38px] bg-[#f6ebe5] p-10 shadow-panel lg:block">
            <p className="text-sm uppercase tracking-[0.2em] text-[#8d6c68]">Lo que podrás hacer</p>
            <div className="mt-10 space-y-8">
              {[
                'Crear experiencias por ocasión con diseño premium',
                'Editar fotos, música, dedicatorias y bloques emocionales',
                'Publicar, compartir enlace y descargar QR al instante',
              ].map((item) => (
                <div key={item} className="rounded-[26px] bg-white p-6 shadow-sm">
                  <p className="text-2xl text-ink">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
