import Link from 'next/link';
import { ArrowLeftIcon } from '@/components/Icons';
import { COPY, type Language } from '@/lib/i18n';

interface PrivacyContentProps {
  lang: Language;
}

export function PrivacyContent({ lang }: PrivacyContentProps) {
  const t = COPY[lang];

  const sections = [
    { title: t.p1_title, body: t.p1_body },
    { title: t.p2_title, body: t.p2_body },
    { title: t.p3_title, body: t.p3_body },
  ];

  return (
    <main className="relative z-10 flex-1 max-w-4xl mx-auto w-full px-gutter-md md:px-page-margin py-section-sm md:py-section-md flex flex-col gap-section-sm">
      <section className="animate-surface-enter flex flex-col items-start gap-gutter-md">
        <Link
          href={`/${lang}`}
          className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-0.5"
        >
          <ArrowLeftIcon className="w-4 h-4 shrink-0" />
          <span>{t.back_home}</span>
        </Link>

        <p className="font-eyebrow text-eyebrow uppercase text-accent-cyan-soft">
          {t.privacy_eyebrow}
        </p>

        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          {t.privacy_title}
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-2xl">
          {t.privacy_subtitle}
        </p>
      </section>

      <section className="flex flex-col gap-gutter-md">
        {sections.map((section) => (
          <article
            key={section.title}
            className="bg-surface-container-low/80 border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"
          >
            <h2 className="font-title text-title-md text-on-surface">{section.title}</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {section.body}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
