import Image from 'next/image';
import Link from 'next/link';
import { LanguageToggle } from '@/components/LanguageToggle';
import { COPY, type Language } from '@/lib/i18n';

interface HeaderProps {
  lang: Language;
}

export function Header({ lang }: HeaderProps) {
  const t = COPY[lang];

  return (
    <header className="relative z-10 w-full border-b border-outline/60 bg-surface/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <Link
          href={`/${lang}`}
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm pr-1 md:pr-2 whitespace-nowrap shrink-0"
        >
          <Image
            src="/images/Logo_square_bg_black.svg"
            alt=""
            width={36}
            height={36}
            unoptimized
            priority
            className="w-8 h-8 md:w-9 md:h-9 rounded-sm border border-outline/80 shrink-0"
          />
          <span className="font-headline text-title-md text-on-surface tracking-tight whitespace-nowrap shrink-0">
            Unolynx
          </span>
        </Link>

        <nav aria-label={t.nav_primary_aria} className="hidden md:flex items-center gap-gutter-xl">
          <Link
            href={`/${lang}#how-it-works`}
            className="font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap shrink-0"
          >
            {t.nav_how}
          </Link>
          <Link
            href={`/${lang}#supported-assistants`}
            className="font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap shrink-0"
          >
            {t.nav_assistants}
          </Link>
        </nav>

        <LanguageToggle lang={lang} ariaLabel={t.lang_toggle_aria} />
      </div>
    </header>
  );
}
