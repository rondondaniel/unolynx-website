import { notFound } from 'next/navigation';
import { AssistantLogos } from '@/components/AssistantLogos';
import { LandingContent } from '@/components/LandingContent';
import { PageShell } from '@/components/PageShell';
import { isLanguage } from '@/lib/locales';

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <PageShell lang={lang} variant="hero-wave">
      <LandingContent lang={lang} logos={<AssistantLogos lang={lang} />} />
    </PageShell>
  );
}
