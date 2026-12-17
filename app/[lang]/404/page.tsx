import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NotFoundContent } from '@/components/NotFoundContent';
import { PageShell } from '@/components/PageShell';
import { COPY } from '@/lib/i18n';
import { isLanguage } from '@/lib/locales';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/404'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  const t = COPY[lang];

  return {
    title: t.meta_not_found_title,
    description: t.meta_not_found_description,
    robots: {
      index: false,
      follow: false,
    },
    alternates: {
      canonical: `/${lang}/404`,
      languages: {
        en: '/en/404',
        fr: '/fr/404',
      },
    },
  };
}

export default async function CustomNotFoundRoutePage({
  params,
}: PageProps<'/[lang]/404'>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <PageShell lang={lang} variant="ambient-glow">
      <NotFoundContent lang={lang} />
    </PageShell>
  );
}
