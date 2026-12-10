import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { LegalPage, type LegalDocument } from '@/components/templates/legal-page';
import document from '@/data/legal/terms-of-trade.json';
import type { Locale } from '@/i18n/locales';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

const path = '/terms-of-trade';

export async function generateMetadata({ params }: PageProps<'/[locale]/terms-of-trade'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.termsOfTrade' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: { canonical: localizedUrl(path, locale as Locale), languages: languageAlternates(path) }
  };
}

export default function TermsOfTradePage({ params }: PageProps<'/[locale]/terms-of-trade'>) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('legal.termsOfTrade');

  return <LegalPage title={t('title')} document={document as LegalDocument} />;
}
