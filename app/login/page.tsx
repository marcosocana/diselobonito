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

const loginSchema = z.object({
  email: z.string().email('Introduce un correo válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: LoginValues) {
    setServerMessage(null);

    if (!isSupabaseConfigured) {
      setServerMessage('Supabase no está configurado todavía. Puedes entrar al dashboard en modo demo.');
      router.push('/dashboard');
      return;
    }

    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase!.auth.signInWithPassword(values);

    if (error) {
      setServerMessage(error.message);
      return;
    }

    router.push('/dashboard');
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="hidden rounded-[38px] bg-[#6f4a4d] p-10 text-white shadow-panel lg:block">
            <LogoMark />
            <h1 className="mt-16 text-6xl leading-none">Accede a tu panel creativo</h1>
            <p className="mt-6 max-w-md text-base leading-8 text-white/82">
              Gestiona experiencias, edita dedicatorias, lanza tu QR y prepara cada sorpresa desde un mismo lugar.
            </p>
          </div>

          <Card className="mx-auto w-full max-w-2xl p-8 sm:p-10">
            <LogoMark />
            <div className="mt-8">
              <p className="text-sm uppercase tracking-[0.2em] text-[#8d6c68]">Iniciar sesión</p>
              <h2 className="mt-3 text-5xl text-ink">Vuelve a lo que estás creando</h2>
              <p className="mt-4 text-sm leading-7 text-[#65514e]">
                Entra a tu panel y retoma la experiencia justo donde la dejaste.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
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
                Entrar al dashboard
              </Button>
            </form>

            <p className="mt-6 text-sm text-[#6f5a57]">
              ¿Todavía no tienes cuenta?{' '}
              <Link href="/register" className="font-semibold text-blush-800">
                Crear cuenta
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
}
