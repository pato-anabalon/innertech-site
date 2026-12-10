import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { LegalPage, type LegalDocument } from '@/components/templates/legal-page';
import document from '@/data/legal/privacy.json';
import type { Locale } from '@/i18n/locales';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

const path = '/privacy-policy';

export async function generateMetadata({ params }: PageProps<'/[locale]/privacy-policy'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal.privacy' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: { canonical: localizedUrl(path, locale as Locale), languages: languageAlternates(path) }
  };
}

export default function PrivacyPolicyPage({ params }: PageProps<'/[locale]/privacy-policy'>) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('legal.privacy');

  return <LegalPage title={t('title')} document={document as LegalDocument} />;
}
