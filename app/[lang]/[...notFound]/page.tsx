import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { lang as getLang } from 'next/root-params';
import { COPY } from '@/lib/i18n';
import { DEFAULT_LOCALE, isLanguage } from '@/lib/locales';

export async function generateMetadata(): Promise<Metadata> {
  const raw = await getLang();
  const locale = isLanguage(raw) ? raw : DEFAULT_LOCALE;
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

export default function CatchAllNotFoundPage() {
  notFound();
}
