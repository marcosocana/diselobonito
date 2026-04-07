'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const registerSchema = z.object({
  email: z.string().email('Introduce un correo válido'),
  fullName: z.string().min(2, 'Incluye tu nombre completo'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

type RegisterValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit } = useForm<RegisterValues>();

  async function onSubmit(values: RegisterValues) {
    setError(null);
    const result = registerSchema.safeParse(values);
    if (!result.success) {
      setError(result.error.errors.map((item) => item.message).join(', '));
      return;
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName },
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.user) {
      router.push('/dashboard');
    }
  }

  return (
    <main className="py-20">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-rose-100 bg-white/90 p-10 shadow-soft">
        <div className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-500">Crear cuenta</p>
          <h1 className="text-3xl font-semibold text-[#362a26]">Empieza a diseñar tu primera experiencia</h1>
          <p className="text-sm leading-7 text-[#5d443c]">Regístrate para acceder al panel privado y crear landings QR románticas para cualquier ocasión.</p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <Input label="Nombre completo" type="text" {...register('fullName')} />
          <Input label="Correo electrónico" type="email" {...register('email')} />
          <Input label="Contraseña" type="password" {...register('password')} />
          {error && <p className="text-sm text-rose-700">{error}</p>}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit">Crear cuenta</Button>
            <a href="/login" className="text-sm font-semibold text-rose-700 hover:text-rose-800">Ya tengo cuenta</a>
          </div>
        </form>
      </div>
    </main>
  );
}
