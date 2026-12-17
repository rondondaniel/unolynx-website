'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon, LinkIcon, TerminalIcon } from '@/components/Icons';
import { useLanguage } from '@/components/LanguageProvider';
import { MCP_ENDPOINT, MCP_PROMPT_TEXT } from '@/lib/i18n';

interface PromptCopyCardProps {
  variant?: 'hero' | 'docs';
}

export function PromptCopyCard({ variant = 'hero' }: PromptCopyCardProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(MCP_PROMPT_TEXT);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = MCP_PROMPT_TEXT;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Fallback still provides UI confirmation when clipboard API is blocked
    }

    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  if (variant === 'docs') {
    return (
      <div className="p-px rounded-xl bg-gradient-to-r from-luminous-cyan via-electric-violet to-luminous-cyan">
        <div className="bg-surface-container-low rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <LinkIcon className="w-[18px] h-[18px] text-luminous-cyan shrink-0" />
              <span className="font-mono text-mono-md text-accent-cyan-soft break-all">
                {MCP_ENDPOINT}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-electric-violet bg-gradient-to-r from-luminous-cyan to-electric-violet text-crisp-white font-label text-label-sm whitespace-nowrap shrink-0 transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan active:scale-95 cursor-pointer"
            >
              {copied ? (
                <CheckIcon className="w-4 h-4 shrink-0" />
              ) : (
                <CopyIcon className="w-4 h-4 shrink-0" />
              )}
              <span>{copied ? t.copied : t.copy_prompt}</span>
            </button>
          </div>
          <p className="font-mono text-mono-md text-on-surface leading-relaxed select-all break-words">
            {MCP_PROMPT_TEXT}
          </p>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? t.hero_copied : ''}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mt-gutter-xs md:mt-gutter-sm p-px rounded-xl bg-gradient-to-r from-luminous-cyan via-electric-violet to-luminous-cyan shadow-lg">
      <div className="bg-surface-container-low rounded-xl p-gutter-md md:p-gutter-xl flex flex-col items-center gap-gutter-md md:gap-gutter-lg">
        <div className="w-full flex items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <TerminalIcon className="w-[18px] h-[18px] text-luminous-cyan shrink-0" />
            <span className="font-label text-label-sm text-on-surface-variant">
              {t.prompt_label}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={t.copy_prompt_aria}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-outline text-on-surface-variant transition-colors duration-150 ease-out hover:text-on-surface hover:border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan cursor-pointer shrink-0"
          >
            {copied ? (
              <CheckIcon className="w-4 h-4 text-luminous-cyan" />
            ) : (
              <CopyIcon className="w-4 h-4" />
            )}
          </button>
        </div>

        <p className="font-mono text-mono-md text-on-surface text-left w-full leading-relaxed select-all break-words">
          {MCP_PROMPT_TEXT}
        </p>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-xl py-3.5 md:py-4 rounded-full bg-electric-violet bg-gradient-to-r from-luminous-cyan to-electric-violet text-crisp-white font-label text-label-lg whitespace-nowrap transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-cyan active:scale-95 cursor-pointer"
        >
          {copied ? (
            <CheckIcon className="w-[18px] h-[18px] md:w-5 md:h-5 shrink-0" />
          ) : (
            <CopyIcon className="w-[18px] h-[18px] md:w-5 md:h-5 shrink-0" />
          )}
          <span className="sm:hidden">{copied ? t.hero_copied_mobile : t.hero_cta_mobile}</span>
          <span className="hidden sm:inline">{copied ? t.hero_copied : t.hero_cta}</span>
        </button>

        <span className="sr-only" role="status" aria-live="polite">
          {copied ? t.hero_copied : ''}
        </span>
      </div>
    </div>
  );
}
