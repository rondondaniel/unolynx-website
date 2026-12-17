'use client';

import { useLanguage } from '@/components/LanguageProvider';
import type { Language } from '@/lib/i18n';

interface LanguageToggleProps {
  compact?: boolean;
  ariaLabel?: string;
}

const LANGUAGES: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

export function LanguageToggle({
  compact = false,
  ariaLabel = 'Language toggle',
}: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();
  const btnPadding = compact ? 'px-2.5 py-0.5' : 'px-2.5 md:px-3 py-1';

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-full bg-surface-container-low border border-outline p-1 shrink-0"
    >
      {LANGUAGES.map(({ code, label }) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            data-lang-btn={code}
            aria-pressed={isActive}
            onClick={() => setLang(code)}
            className={`${btnPadding} rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan cursor-pointer ${
              isActive
                ? 'bg-surface-container text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
