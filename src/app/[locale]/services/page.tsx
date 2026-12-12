import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { BrandColumns } from '@/components/organisms/brand-columns';
import { ContactMap } from '@/components/organisms/contact-map';
import { ServiceIndex } from '@/components/organisms/service-index';
import { RailPage } from '@/components/templates/rail-page';
import { intercomBrands, motorBrands } from '@/data/brands';
import { services } from '@/data/services';
import type { Locale } from '@/i18n/locales';
import { pick } from '@/lib/localized';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

const path = '/services';

export async function generateMetadata({ params }: PageProps<'/[locale]/services'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'servicesIndex' });

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: { canonical: localizedUrl(path, locale as Locale), languages: languageAlternates(path) }
  };
}

export default function ServicesPage({ params }: PageProps<'/[locale]/services'>) {
  const { locale: requestedLocale } = use(params);
  setRequestLocale(requestedLocale);

  const t = useTranslations();
  const locale = requestedLocale as Locale;

  return (
    <RailPage
      title={t('servicesIndex.heroTitle')}
      sentence={t('servicesIndex.heroSentence')}
      action={{ label: t('common.getQuote'), href: '/contact-us' }}
    >
      <ServiceIndex
        heading={t('servicesIndex.listHeading')}
        intro={t('servicesIndex.listIntro')}
        linkLabel={t('servicesIndex.link')}
        items={services.map((service) => ({
          slug: service.slug,
          name: pick(service.name, locale),
          summary: pick(service.summary, locale),
          includes: pick(service.includes, locale),
          photo: service.photos[0]
        }))}
      />
      <BrandColumns
        heading={t('home.brandsHeading')}
        groups={[
          { title: t('home.brandsMotors'), names: motorBrands },
          { title: t('home.brandsIntercoms'), names: intercomBrands }
        ]}
      />
      <ContactMap />
    </RailPage>
  );
}
