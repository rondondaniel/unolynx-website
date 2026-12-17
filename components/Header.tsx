'use client';

import Link from 'next/link';
import { UnolynxMark } from '@/components/Icons';
import { useLanguage } from '@/components/LanguageProvider';
import { LanguageToggle } from '@/components/LanguageToggle';

export function Header() {
  const { t } = useLanguage();

  return (
    <header className="relative z-10 w-full border-b border-outline/60 bg-surface/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <Link
          href="/"
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-full pr-1 md:pr-2 whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-electric-violet bg-gradient-to-br from-luminous-cyan to-electric-violet text-crisp-white shrink-0">
            <UnolynxMark className="w-4 h-4 md:w-5 md:h-5" />
          </span>
          <span className="font-headline text-title-md text-on-surface tracking-tight whitespace-nowrap shrink-0">
            Unolynx
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          <Link
            href="/#how-it-works"
            className="font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap shrink-0"
          >
            {t.nav_how}
          </Link>
          <Link
            href="/#supported-assistants"
            className="font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap shrink-0"
          >
            {t.nav_assistants}
          </Link>
        </nav>

        <LanguageToggle />
      </div>
    </header>
  );
}
