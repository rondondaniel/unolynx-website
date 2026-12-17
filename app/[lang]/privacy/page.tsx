import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { PrivacyContent } from '@/components/PrivacyContent';
import { COPY } from '@/lib/i18n';
import { isLanguage } from '@/lib/locales';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/privacy'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  const t = COPY[lang];

  return {
    title: t.meta_privacy_title,
    description: t.meta_privacy_description,
    alternates: {
      canonical: `/${lang}/privacy`,
      languages: {
        en: '/en/privacy',
        fr: '/fr/privacy',
      },
    },
  };
}

export default async function PrivacyPage({ params }: PageProps<'/[lang]/privacy'>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <PageShell lang={lang} variant="ambient-glow">
      <PrivacyContent lang={lang} />
    </PageShell>
  );
}
