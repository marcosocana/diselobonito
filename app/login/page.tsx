'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const loginSchema = z.object({
  email: z.string().email('Introduce un correo válido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit } = useForm<LoginValues>();

  async function onSubmit(values: LoginValues) {
    setError(null);
    const result = loginSchema.safeParse(values);
    if (!result.success) {
      setError(result.error.errors.map((item) => item.message).join(', '));
      return;
    }

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (signInError) {
      setError(signInError.message);
      return;
    }

    if (data.session) {
      router.push('/dashboard');
    }
  }

  return (
    <main className="py-20">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-rose-100 bg-white/90 p-10 shadow-soft">
        <div className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Acceso</p>
          <h1 className="text-3xl font-semibold text-[#362a26]">Entra a tu panel de experiencias</h1>
          <p className="text-sm leading-7 text-[#5d443c]">Gestiona tus landings QR y crea sorpresas únicas con un editor visual fácil de usar.</p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Correo electrónico" type="email" {...register('email')} />
          <Input label="Contraseña" type="password" {...register('password')} />
          {error && <p className="text-sm text-rose-700">{error}</p>}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit">Iniciar sesión</Button>
            <a href="/register" className="text-sm font-semibold text-rose-700 hover:text-rose-800">Crear cuenta</a>
          </div>
        </form>
      </div>
    </main>
  );
}
