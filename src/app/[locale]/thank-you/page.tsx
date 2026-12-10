import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { LeadGuard } from '@/components/organisms/lead-guard';
import { RailPage } from '@/components/templates/rail-page';
import { siteConfig } from '@/data/site';

// Where every form lands after a successful submission. Not in the menu or the sitemap, kept out of
// search results, and only shown to someone who has just sent a form.
export async function generateMetadata({ params }: PageProps<'/[locale]/thank-you'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'thankYou' });

  return {
    title: t('metaTitle'),
    robots: { index: false, follow: false }
  };
}

export default function ThankYouPage({ params }: PageProps<'/[locale]/thank-you'>) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations('thankYou');
  const phone = siteConfig.phones.freephone.display;

  return (
    <LeadGuard>
      <RailPage title={t('title')} sentence={t('sentence', { phone })} action={{ label: t('action'), href: '/' }}>
        {null}
      </RailPage>
    </LeadGuard>
  );
}
