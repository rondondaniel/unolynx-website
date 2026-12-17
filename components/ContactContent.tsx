import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { ArrowLeftIcon, MailIcon, ShieldIcon } from '@/components/Icons';
import { COPY, type Language } from '@/lib/i18n';

interface ContactContentProps {
  lang: Language;
}

export function ContactContent({ lang }: ContactContentProps) {
  const t = COPY[lang];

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
          {t.contact_eyebrow}
        </p>

        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          {t.contact_title}
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-2xl">
          {t.contact_subtitle}
        </p>
      </section>

      {/* Two-column: Contact Form + Direct Channels */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-start">
        <article className="md:col-span-2 bg-surface-container-low/90 border border-outline rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <ContactForm lang={lang} />
        </article>

        <div className="flex flex-col gap-gutter-md">
          <article className="bg-surface-container-low/80 border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
            <MailIcon className="w-5 h-5 text-luminous-cyan mb-1 shrink-0" />
            <h2 className="font-title text-title-md text-on-surface">{t.support_title}</h2>
            <a
              href="mailto:hello@unolynx.com"
              className="font-mono text-mono-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out break-all"
            >
              hello@unolynx.com
            </a>
          </article>

          <article className="bg-surface-container-low/80 border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
            <ShieldIcon className="w-5 h-5 text-luminous-cyan mb-1 shrink-0" />
            <h2 className="font-title text-title-md text-on-surface">{t.security_title}</h2>
            <a
              href="mailto:security@unolynx.com"
              className="font-mono text-mono-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out break-all"
            >
              security@unolynx.com
            </a>
          </article>
        </div>
      </section>
    </main>
  );
}
