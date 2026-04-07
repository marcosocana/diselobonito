import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { LogoMark } from '@/components/ui/logo-mark';

export default function NotFound() {
  return (
    <main className="min-h-screen px-5 py-8 sm:px-6">
      <div className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center text-center">
        <LogoMark />
        <h1 className="mt-10 text-6xl text-ink">No hemos encontrado esa experiencia</h1>
        <p className="mt-4 max-w-xl text-base leading-8 text-[#5f4b48]">
          Puede que el enlace ya no esté publicado o que el slug no exista todavía.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className={buttonVariants()}>
            Volver al inicio
          </Link>
          <Link href="/dashboard" className={buttonVariants({ variant: 'secondary' })}>
            Ir al dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
