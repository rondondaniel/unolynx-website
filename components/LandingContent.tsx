import {
  CheckCircleIcon,
  CopyIcon,
  MessageSquareIcon,
  ShieldCheckIcon,
} from '@/components/Icons';
import { NewsletterForm } from '@/components/NewsletterForm';
import { PromptCopyCard } from '@/components/PromptCopyCard';
import { COPY, type Language } from '@/lib/i18n';

interface LandingContentProps {
  lang: Language;
  logos: React.ReactNode;
}

export function LandingContent({ lang, logos }: LandingContentProps) {
  const t = COPY[lang];

  const steps = [
    {
      num: '01',
      title: t.step1_title,
      desc: t.step1_desc,
      Icon: CopyIcon,
    },
    {
      num: '02',
      title: t.step2_title,
      desc: t.step2_desc,
      Icon: MessageSquareIcon,
    },
    {
      num: '03',
      title: t.step3_title,
      desc: t.step3_desc,
      Icon: ShieldCheckIcon,
    },
  ];

  return (
    <main className="relative z-10 flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="animate-surface-enter max-w-4xl mx-auto w-full px-gutter-md md:px-page-margin pt-section-sm pb-gutter-xl md:pt-section-lg md:pb-section-md flex flex-col items-center text-center gap-gutter-md md:gap-gutter-lg">
        <p className="font-eyebrow text-eyebrow uppercase text-accent-cyan-soft">
          {t.hero_eyebrow}
        </p>

        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance max-w-3xl">
          {t.hero_headline}
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-2xl">
          {t.hero_subtitle}
        </p>

        <PromptCopyCard lang={lang} variant="hero" />
      </section>

      {/* Logo Bar ("Tested & verified on") */}
      <section
        id="supported-assistants"
        className="max-w-5xl mx-auto w-full px-gutter-md md:px-page-margin pb-gutter-xl md:pb-section-md"
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-gutter-md md:gap-gutter-xl py-gutter-lg border-y border-outline/60">
          <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
            {t.verified_label}
          </span>
          {logos}
        </div>
      </section>

      {/* Three-Column Card Layout ("How it works") */}
      <section
        id="how-it-works"
        className="max-w-6xl mx-auto w-full px-gutter-md md:px-page-margin py-gutter-lg md:py-section-md flex flex-col gap-gutter-lg md:gap-gutter-xl"
      >
        <div className="text-center flex flex-col items-center gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {t.how_heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {steps.map(({ num, title, desc, Icon }) => (
            <article
              key={num}
              className="h-full bg-surface-container-low/80 border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-electric-violet bg-gradient-to-r from-luminous-cyan to-electric-violet text-crisp-white font-headline text-label-sm tabular-nums">
                  {num}
                </span>
                <Icon className="w-5 h-5 text-on-surface-variant shrink-0" />
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-on-surface">{title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Reassurance Banner */}
      <section className="max-w-4xl mx-auto w-full px-gutter-md md:px-page-margin py-gutter-md md:py-gutter-lg">
        <div className="w-full rounded-xl md:rounded-full bg-surface-container-low/80 border border-outline px-gutter-md md:px-gutter-lg py-gutter-md flex items-center justify-center text-center gap-gutter-sm">
          <CheckCircleIcon className="w-[18px] h-[18px] text-luminous-cyan shrink-0" />
          <p className="font-body text-body-sm md:text-body-md text-on-surface">
            {t.reassurance_text}
          </p>
        </div>
      </section>

      {/* Substack-style Newsletter Subscription Form */}
      <section className="max-w-2xl mx-auto w-full px-gutter-md md:px-page-margin py-gutter-xl md:py-section-md">
        <article className="bg-surface-container-low/90 border border-outline rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col items-center text-center gap-gutter-md md:gap-gutter-lg">
          <header className="flex flex-col gap-gutter-xs max-w-md">
            <h2 className="font-headline text-headline-md text-on-surface text-balance">
              {t.newsletter_heading}
            </h2>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
              {t.newsletter_subtitle}
            </p>
          </header>

          <NewsletterForm lang={lang} />
        </article>
      </section>
    </main>
  );
}
