import { notFound } from 'next/navigation';
import { ExperienceEditor } from '@/components/dashboard/experience-editor';
import { demoExperiences } from '@/data/site-content';
import { LogoMark } from '@/components/ui/logo-mark';

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const experience = demoExperiences.find((item) => item.id === id);

  if (!experience) {
    notFound();
  }

  return (
    <main className="min-h-screen px-5 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="rounded-[32px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
          <LogoMark />
        </header>
        <ExperienceEditor initialExperience={experience} />
      </div>
    </main>
  );
}
