import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { AreaList } from '@/components/organisms/area-list';
import { ContactMap } from '@/components/organisms/contact-map';
import { RailPage } from '@/components/templates/rail-page';
import { areas } from '@/data/areas';
import type { Locale } from '@/i18n/locales';
import { pick } from '@/lib/localized';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

const path = '/areas';

export async function generateMetadata({ params }: PageProps<'/[locale]/areas'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'areas' });

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: { canonical: localizedUrl(path, locale as Locale), languages: languageAlternates(path) }
  };
}

export default function AreasPage({ params }: PageProps<'/[locale]/areas'>) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations();

  return (
    <RailPage
      title={t('areas.heroTitle')}
      sentence={t('areas.heroSentence')}
      action={{ label: t('common.getQuote'), href: '/contact-us' }}
    >
      <AreaList
        heading={t('areas.listHeading')}
        intro={t('areas.listIntro')}
        items={areas.map((area) => ({
          slug: area.slug,
          name: area.name,
          intro: pick(area.intro, locale as Locale),
          suburbs: area.suburbs
        }))}
      />
      <ContactMap />
    </RailPage>
  );
}
