import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { QuoteSection } from '@/components/organisms/quote-section';
import { RailPage } from '@/components/templates/rail-page';
import type { Locale } from '@/i18n/locales';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

const path = '/contact-us';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact-us'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: { canonical: localizedUrl(path, locale as Locale), languages: languageAlternates(path) }
  };
}

export default function ContactPage({ params }: PageProps<'/[locale]/contact-us'>) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('contact');

  return (
    <RailPage
      title={t('heroTitle')}
      sentence={t('heroSentence')}
      action={{ label: t('heroAction'), href: '/contact-us#quote-form' }}
    >
      <QuoteSection />
    </RailPage>
  );
}
