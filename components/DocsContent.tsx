import Link from 'next/link';
import { ArrowLeftIcon } from '@/components/Icons';
import { PromptCopyCard } from '@/components/PromptCopyCard';
import { COPY, type Language } from '@/lib/i18n';

interface DocsContentProps {
  lang: Language;
}

export function DocsContent({ lang }: DocsContentProps) {
  const t = COPY[lang];

  const assistants = [
    { id: 'assistant-claude', name: 'Claude', desc: t.claude_desc },
    { id: 'assistant-chatgpt', name: 'ChatGPT', desc: t.chatgpt_desc },
    { id: 'assistant-copilot', name: 'Copilot', desc: t.copilot_desc },
    { id: 'assistant-gemini', name: 'Gemini', desc: t.gemini_desc },
  ];

  const faqs = [
    { q: t.faq1_q, a: t.faq1_a },
    { q: t.faq2_q, a: t.faq2_a },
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
          {t.docs_eyebrow}
        </p>

        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          {t.docs_title}
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-2xl">
          {t.docs_subtitle}
        </p>
      </section>

      {/* Section 1: Endpoint & Prompt */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-on-surface">{t.sec1_title}</h2>
        <PromptCopyCard lang={lang} variant="docs" />
      </section>

      {/* Section 2: Supported Assistants */}
      <section id="assistants" className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-on-surface">{t.sec2_title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
          {assistants.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="h-full bg-surface-container-low/80 border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: In-Chat Sign-In & FAQ */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-on-surface">{t.sec3_title}</h2>

        <div className="flex flex-col gap-gutter-md">
          {faqs.map((faq) => (
            <article
              key={faq.q}
              className="bg-surface-container-low/80 border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <h3 className="font-title text-title-md text-on-surface">{faq.q}</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">{faq.a}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
