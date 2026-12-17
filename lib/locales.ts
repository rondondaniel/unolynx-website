export const LOCALES = ['en', 'fr'] as const;
export type Language = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Language = 'en';
export const LOCALE_COOKIE = 'unolynx_lang';

export function isLanguage(value: string | undefined | null): value is Language {
  return value === 'en' || value === 'fr';
}

/**
 * Parses an RFC 7231 Accept-Language header and returns the highest-priority supported Language.
 */
export function detectLocaleFromHeader(acceptLanguage: string | null): Language {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const parsed = acceptLanguage
    .split(',')
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(';');
      const tag = rawTag?.trim().toLowerCase();
      if (!tag) return null;

      let q = 1;
      for (const param of params) {
        const [k, v] = param.trim().split('=');
        if (k?.trim().toLowerCase() === 'q' && v !== undefined) {
          const parsedQ = Number.parseFloat(v.trim());
          if (!Number.isNaN(parsedQ)) {
            q = parsedQ;
          }
        }
      }

      if (q <= 0) return null;
      return { tag, q, index };
    })
    .filter((entry): entry is { tag: string; q: number; index: number } => entry !== null)
    .sort((a, b) => (b.q !== a.q ? b.q - a.q : a.index - b.index));

  for (const { tag } of parsed) {
    const primary = tag.split('-')[0];
    if (isLanguage(primary)) {
      return primary;
    }
  }

  return DEFAULT_LOCALE;
}

/**
 * Replaces the leading locale segment in pathname with nextLang, or prefixes it if absent.
 */
export function switchLocalePath(pathname: string, nextLang: Language): string {
  const segments = pathname.split('/');
  if (segments.length > 1 && isLanguage(segments[1])) {
    segments[1] = nextLang;
    return segments.join('/') || `/${nextLang}`;
  }
  if (!pathname || pathname === '/') {
    return `/${nextLang}`;
  }
  return `/${nextLang}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

export function setLocaleCookie(locale: Language): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  try {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  } catch {
    // Ignore cookie restrictions
  }
}
