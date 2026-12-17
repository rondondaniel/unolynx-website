'use client';

import type { MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { LOCALES, setLocaleCookie, switchLocalePath, type Language } from '@/lib/locales';

interface LanguageToggleProps {
  lang: Language;
  compact?: boolean;
  ariaLabel?: string;
}

const LANGUAGES: ReadonlyArray<{ code: Language; label: string }> = LOCALES.map((code) => ({
  code,
  label: code.toUpperCase(),
}));

export function LanguageToggle({
  lang,
  compact = false,
  ariaLabel = 'Language toggle',
}: LanguageToggleProps) {
  const pathname = usePathname();
  const btnPadding = compact ? 'px-2.5 py-0.5' : 'px-2.5 md:px-3 py-1';

  const handleClick = (
    e: MouseEvent<HTMLAnchorElement>,
    code: Language,
    nextPath: string,
    isActive: boolean
  ) => {
    if (isActive) {
      e.preventDefault();
      return;
    }

    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    setLocaleCookie(code);

    const search = window.location.search;
    const hash = window.location.hash;
    if (search || hash) {
      e.currentTarget.setAttribute('href', `${nextPath}${search}${hash}`);
    }
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-full bg-surface-container-low border border-outline p-1 shrink-0"
    >
      {LANGUAGES.map(({ code, label }) => {
        const isActive = lang === code;
        const nextPath = switchLocalePath(pathname, code);

        return (
          <a
            key={code}
            href={nextPath}
            hrefLang={code}
            data-lang-btn={code}
            aria-current={isActive ? 'true' : undefined}
            onClick={(e) => handleClick(e, code, nextPath, isActive)}
            className={`${btnPadding} inline-flex items-center justify-center rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan cursor-pointer ${
              isActive
                ? 'bg-surface-container text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}
