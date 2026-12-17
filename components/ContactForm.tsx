'use client';

import { useState } from 'react';
import { COPY, type Language } from '@/lib/i18n';
import {
  isValidEmail,
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
} from '@/lib/validation';

interface ContactFormProps {
  lang: Language;
}

export function ContactForm({ lang }: ContactFormProps) {
  const t = COPY[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (
      !trimmedName ||
      trimmedName.length > MAX_NAME_LENGTH ||
      !isValidEmail(trimmedEmail) ||
      !trimmedMessage ||
      trimmedMessage.length > MAX_MESSAGE_LENGTH
    ) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      if (!res.ok) {
        setStatus('error');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-on-surface-variant">{t.label_name}</span>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={MAX_NAME_LENGTH}
          required
          aria-invalid={status === 'error' && !name.trim()}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder={t.placeholder_name}
          className="w-full rounded-full bg-surface border border-outline px-5 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-luminous-cyan focus:ring-1 focus:ring-luminous-cyan focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-on-surface-variant">{t.label_email}</span>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={MAX_EMAIL_LENGTH}
          required
          aria-invalid={status === 'error' && !isValidEmail(email)}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder={t.placeholder_email}
          className="w-full rounded-full bg-surface border border-outline px-5 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-luminous-cyan focus:ring-1 focus:ring-luminous-cyan focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-on-surface-variant">{t.label_message}</span>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={MAX_MESSAGE_LENGTH}
          required
          aria-invalid={status === 'error' && !message.trim()}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder={t.placeholder_message}
          className="w-full rounded-lg bg-surface border border-outline px-5 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-luminous-cyan focus:ring-1 focus:ring-luminous-cyan focus:outline-none resize-none"
        />
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-full bg-electric-violet bg-gradient-to-r from-luminous-cyan to-electric-violet text-crisp-white font-label text-label-lg whitespace-nowrap transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan active:scale-95 disabled:opacity-60 cursor-pointer"
        >
          <span>{status === 'submitting' ? t.sending_btn : t.send_btn}</span>
        </button>

        {status === 'success' && (
          <p role="status" aria-live="polite" className="font-body text-body-sm text-accent-cyan-soft">
            {t.sent_msg}
          </p>
        )}
        {status === 'error' && (
          <p role="status" aria-live="polite" className="font-body text-body-sm text-error">
            {t.contact_error}
          </p>
        )}
      </div>
    </form>
  );
}
