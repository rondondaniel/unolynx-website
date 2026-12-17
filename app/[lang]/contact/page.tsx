import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContactContent } from '@/components/ContactContent';
import { PageShell } from '@/components/PageShell';
import { COPY } from '@/lib/i18n';
import { isLanguage } from '@/lib/locales';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  const t = COPY[lang];

  return {
    title: t.meta_contact_title,
    description: t.meta_contact_description,
    alternates: {
      canonical: `/${lang}/contact`,
      languages: {
        en: '/en/contact',
        fr: '/fr/contact',
      },
    },
  };
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <PageShell lang={lang} variant="ambient-glow">
      <ContactContent lang={lang} />
    </PageShell>
  );
}
