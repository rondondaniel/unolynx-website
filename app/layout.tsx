import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { LanguageProvider } from '@/components/LanguageProvider';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_DESCRIPTION =
  'One-prompt MCP setup for your AI assistant. Connect the Unolynx MCP server and complete sign-in right inside the chat.';

export const metadata: Metadata = {
  title: {
    default: 'Unolynx — One-Prompt MCP Setup',
    template: '%s — Unolynx MCP',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: 'Unolynx — One-Prompt MCP Setup',
    description: SITE_DESCRIPTION,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unolynx — One-Prompt MCP Setup',
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-luminous-cyan selection:text-midnight-navy">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
