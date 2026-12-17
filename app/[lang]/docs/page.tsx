import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocsContent } from '@/components/DocsContent';
import { PageShell } from '@/components/PageShell';
import { COPY } from '@/lib/i18n';
import { isLanguage } from '@/lib/locales';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/docs'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  const t = COPY[lang];

  return {
    title: t.meta_docs_title,
    description: t.meta_docs_description,
    alternates: {
      canonical: `/${lang}/docs`,
      languages: {
        en: '/en/docs',
        fr: '/fr/docs',
      },
    },
  };
}

export default async function DocsPage({ params }: PageProps<'/[lang]/docs'>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <PageShell lang={lang} variant="ambient-glow">
      <DocsContent lang={lang} />
    </PageShell>
  );
}
