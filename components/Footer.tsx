'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LanguageToggle } from '@/components/LanguageToggle';
import { COPY, type Language } from '@/lib/i18n';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const pathname = usePathname();
  const t = COPY[lang];

  const footerLinks = [
    { href: `/${lang}/docs`, label: t.footer_docs },
    { href: `/${lang}/privacy`, label: t.footer_privacy },
    { href: `/${lang}/contact`, label: t.footer_contact },
  ];

  return (
    <footer className="relative z-10 w-full border-t border-outline/60 mt-gutter-md md:mt-gutter-lg">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-page-margin py-gutter-lg grid grid-cols-2 items-center gap-y-gutter-md sm:flex sm:flex-row sm:justify-between sm:gap-gutter-lg">
        <div className="col-span-2 sm:col-span-1 sm:order-2 flex flex-wrap items-center justify-center gap-gutter-lg pb-gutter-md border-b border-outline/40 sm:pb-0 sm:border-0 sm:ml-auto">
          {footerLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`font-body text-body-sm whitespace-nowrap shrink-0 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan rounded-sm px-0.5 ${
                  isActive
                    ? 'text-on-surface font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <p className="justify-self-start sm:order-1 font-body text-body-sm text-on-surface-variant whitespace-nowrap">
          © 2026 Unolynx
        </p>

        <div className="justify-self-end sm:order-3">
          <LanguageToggle lang={lang} compact ariaLabel={t.footer_lang_toggle_aria} />
        </div>
      </div>
    </footer>
  );
}
