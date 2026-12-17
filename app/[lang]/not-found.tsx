import type { Metadata } from 'next';
import { lang as getLang } from 'next/root-params';
import { NotFoundContent } from '@/components/NotFoundContent';
import { PageShell } from '@/components/PageShell';
import { COPY } from '@/lib/i18n';
import { DEFAULT_LOCALE, isLanguage, type Language } from '@/lib/locales';

async function resolveLocale(): Promise<Language> {
  const raw = await getLang();
  return isLanguage(raw) ? raw : DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  const t = COPY[locale];

  return {
    title: t.meta_not_found_title,
    description: t.meta_not_found_description,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function NotFoundPage() {
  const locale = await resolveLocale();

  return (
    <PageShell lang={locale} variant="ambient-glow">
      <NotFoundContent lang={locale} />
    </PageShell>
  );
}
