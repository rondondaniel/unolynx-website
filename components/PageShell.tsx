import Image from 'next/image';
import heroWave from '@/public/images/hero-wave.jpg';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

import type { Language } from '@/lib/i18n';

interface PageShellProps {
  lang: Language;
  variant?: 'hero-wave' | 'ambient-glow';
  children: React.ReactNode;
}

export function PageShell({ lang, variant = 'ambient-glow', children }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-surface text-on-surface">
      {variant === 'hero-wave' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 inset-x-0 h-56 md:h-96 overflow-hidden flex justify-center"
        >
          <div className="relative left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 w-[720px] md:w-full md:max-w-6xl h-full shrink-0">
            <Image
              src={heroWave}
              alt=""
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 768px) 720px, 1152px"
              className="object-cover object-bottom opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-surface via-transparent to-surface" />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-surface" />
          </div>
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 opacity-20 blur-3xl bg-gradient-to-r from-luminous-cyan via-electric-violet to-luminous-cyan rounded-full"
        />
      )}

      <Header lang={lang} />

      {children}

      <Footer lang={lang} />
    </div>
  );
}
