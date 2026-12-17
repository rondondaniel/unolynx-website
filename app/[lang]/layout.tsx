import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { COPY } from '@/lib/i18n';
import { isLanguage, LOCALES } from '@/lib/locales';
import '../globals.css';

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

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  const t = COPY[lang];

  return {
    metadataBase: new URL('https://unolynx.com'),
    title: {
      default: t.meta_home_title,
      template: t.meta_title_template,
    },
    description: t.meta_home_description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: '/en',
        fr: '/fr',
      },
    },
    icons: {
      icon: [{ url: '/images/Logo_square_bg_black.svg', type: 'image/svg+xml' }],
    },
    openGraph: {
      title: t.meta_home_title,
      description: t.meta_home_description,
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: lang === 'fr' ? ['en_US'] : ['fr_FR'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta_home_title,
      description: t.meta_home_description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-luminous-cyan selection:text-midnight-navy">
        {children}
      </body>
    </html>
  );
}
