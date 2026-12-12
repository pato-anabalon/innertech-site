import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { JsonLd } from '@/components/atoms/json-ld';
import { ClickIdCapture } from '@/components/organisms/click-id-capture';
import { ConsentBanner } from '@/components/organisms/consent-banner';
import { GoogleTag } from '@/components/organisms/google-tag';
import { LinkTracker } from '@/components/organisms/link-tracker';
import { MobileActionBar } from '@/components/organisms/mobile-action-bar';
import { siteConfig } from '@/data/site';
import { localeDirection, localeTags, routing } from '@/i18n/routing';
import { businessSchema } from '@/lib/structured-data';
import { trackingDebug, trackingEnabled } from '@/lib/tracking-config';
import '../globals.css';

// Conthrax (Typodermic), the face of the Innertech wordmark. Web licence pending: see AGENTS.md.
const conthrax = localFont({
  src: '../fonts/Conthrax-SemiBold.otf',
  weight: '600',
  display: 'swap',
  variable: '--font-conthrax'
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t('title'),
      template: `%s | ${siteConfig.legalName}`
    },
    description: t('description'),
    applicationName: siteConfig.tradingName,
    openGraph: {
      type: 'website',
      siteName: siteConfig.tradingName,
      locale: localeTags[locale as keyof typeof localeTags]
    }
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={localeTags[locale]}
      dir={localeDirection(locale)}
      className={conthrax.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Marks script support before first paint so the gate intro can hide the rail without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {trackingEnabled && <GoogleTag debug={trackingDebug} />}
      </head>
      <body>
        <JsonLd data={businessSchema(locale)} />
        <NextIntlClientProvider>
          {children}
          <MobileActionBar />
          {trackingEnabled && <ConsentBanner />}
        </NextIntlClientProvider>
        <ClickIdCapture />
        {trackingEnabled && <LinkTracker />}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
