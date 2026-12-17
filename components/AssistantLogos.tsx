import Link from 'next/link';
import type { Language } from '@/lib/i18n';

interface AssistantLogosProps {
  lang: Language;
}

export function AssistantLogos({ lang }: AssistantLogosProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 items-center justify-items-center gap-gutter-md sm:gap-gutter-lg md:gap-gutter-xl w-full max-w-xs sm:max-w-none">
      <Link
        href={`/${lang}/docs#assistant-claude`}
        className="inline-flex items-center gap-gutter-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap"
      >
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
        <span className="font-title text-title-md">Claude</span>
      </Link>

      <Link
        href={`/${lang}/docs#assistant-chatgpt`}
        className="inline-flex items-center gap-gutter-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap"
      >
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4v16M4 12h16M6.34 6.34l11.32 11.32M17.66 6.34L6.34 17.66" />
        </svg>
        <span className="font-title text-title-md">ChatGPT</span>
      </Link>

      <Link
        href={`/${lang}/docs#assistant-copilot`}
        className="inline-flex items-center gap-gutter-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap"
      >
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="4" y="6" width="16" height="12" rx="6" />
          <circle cx="9.5" cy="12" r="1.5" fill="currentColor" />
          <circle cx="14.5" cy="12" r="1.5" fill="currentColor" />
        </svg>
        <span className="font-title text-title-md">Copilot</span>
      </Link>

      <Link
        href={`/${lang}/docs#assistant-gemini`}
        className="inline-flex items-center gap-gutter-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-1 whitespace-nowrap"
      >
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C12 7.523 16.477 12 22 12C16.477 12 12 16.477 12 22C12 16.477 7.523 12 2 12C7.523 12 12 7.523 12 2Z" />
        </svg>
        <span className="font-title text-title-md">Gemini</span>
      </Link>
    </div>
  );
}
