'use client';

import { useState } from 'react';
import { COPY, type Language } from '@/lib/i18n';
import { isValidEmail, MAX_EMAIL_LENGTH } from '@/lib/validation';

interface NewsletterFormProps {
  lang: Language;
}

export function NewsletterForm({ lang }: NewsletterFormProps) {
  const t = COPY[lang];
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });

      if (!res.ok) {
        setStatus('error');
        return;
      }

      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubscribe} className="w-full max-w-md flex flex-col gap-gutter-sm">
      <div className="flex items-center rounded-full bg-surface border border-outline p-1 md:p-1.5 focus-within:border-luminous-cyan focus-within:ring-1 focus-within:ring-luminous-cyan transition-colors duration-150 ease-out">
        <label htmlFor="newsletter-email" className="sr-only">
          {t.newsletter_placeholder}
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={MAX_EMAIL_LENGTH}
          required
          aria-invalid={status === 'error'}
          aria-describedby="newsletter-status"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder={t.newsletter_placeholder}
          className="flex-1 min-w-0 bg-transparent border-0 px-3 md:px-4 py-2 font-body text-body-sm md:text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="shrink-0 inline-flex items-center justify-center px-gutter-md md:px-gutter-lg py-2 md:py-2.5 rounded-full bg-electric-violet bg-gradient-to-r from-luminous-cyan to-electric-violet text-crisp-white font-label text-label-lg whitespace-nowrap transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan active:scale-95 disabled:opacity-60 cursor-pointer"
        >
          <span>{status === 'submitting' ? t.newsletter_subscribing : t.newsletter_cta}</span>
        </button>
      </div>

      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className={`font-body text-body-sm ${
          status === 'success'
            ? 'text-accent-cyan-soft'
            : status === 'error'
              ? 'text-error'
              : 'text-on-surface-variant'
        }`}
      >
        {status === 'success'
          ? t.newsletter_success
          : status === 'error'
            ? t.newsletter_error
            : t.newsletter_microcopy}
      </p>
    </form>
  );
}
