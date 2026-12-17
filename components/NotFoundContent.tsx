import Link from 'next/link';
import { ArrowLeftIcon } from '@/components/Icons';
import { COPY, type Language } from '@/lib/i18n';

interface NotFoundContentProps {
  lang: Language;
}

export function NotFoundContent({ lang }: NotFoundContentProps) {
  const t = COPY[lang];

  return (
    <main className="relative z-10 flex-1 max-w-4xl mx-auto w-full px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col items-center justify-center text-center">
      <section className="animate-surface-enter w-full max-w-xl bg-surface-container-low/80 border border-outline rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col items-center gap-gutter-md">
        <p className="font-eyebrow text-eyebrow uppercase text-accent-cyan-soft">
          {t.not_found_eyebrow}
        </p>

        <p
          aria-hidden="true"
          className="font-display text-display-lg-mobile md:text-display-lg text-transparent bg-clip-text bg-gradient-to-r from-luminous-cyan to-electric-violet tabular-nums leading-none"
        >
          404
        </p>

        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          {t.not_found_title}
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
          {t.not_found_subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-sm pt-gutter-xs w-full sm:w-auto">
          <Link
            href={`/${lang}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-3.5 rounded-full bg-electric-violet bg-gradient-to-r from-luminous-cyan to-electric-violet text-crisp-white font-label text-label-lg whitespace-nowrap transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan active:scale-95"
          >
            <ArrowLeftIcon className="w-4 h-4 shrink-0" />
            <span>{t.back_home}</span>
          </Link>

          <Link
            href={`/${lang}/docs`}
            className="w-full sm:w-auto inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-full bg-surface border border-outline text-on-surface font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan"
          >
            <span>{t.footer_docs}</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
