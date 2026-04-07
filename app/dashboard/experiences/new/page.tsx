import { ExperienceEditor } from '@/components/dashboard/experience-editor';
import { LogoMark } from '@/components/ui/logo-mark';

export default function NewExperiencePage() {
  return (
    <main className="min-h-screen px-5 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="rounded-[32px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
          <LogoMark />
        </header>
        <ExperienceEditor />
      </div>
    </main>
  );
}
