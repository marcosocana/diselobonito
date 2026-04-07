import { LogoMark } from '@/components/ui/logo-mark';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-5 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-8">
        <LogoMark />
        <div className="rounded-[32px] border border-white/70 bg-white/85 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.2em] text-[#8d6c68]">Privacidad</p>
          <h1 className="mt-3 text-5xl text-ink">Política de privacidad provisional</h1>
          <div className="mt-6 space-y-4 text-sm leading-8 text-[#5f4b48]">
            <p>
              diselobonito recopila la información necesaria para gestionar cuentas, experiencias QR,
              visitas y archivos multimedia vinculados a cada sorpresa.
            </p>
            <p>
              Esta página es una base inicial para producción y debe completarse con la política legal
              definitiva antes del lanzamiento público.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
