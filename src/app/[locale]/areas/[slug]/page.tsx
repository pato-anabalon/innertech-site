import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Fragment, use } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { JsonLd } from '@/components/atoms/json-ld';
import { AreaFocus } from '@/components/organisms/area-focus';
import { AreaServices } from '@/components/organisms/area-services';
import { ContactMap } from '@/components/organisms/contact-map';
import { FaqChat } from '@/components/organisms/faq-chat';
import { RelatedWork } from '@/components/organisms/related-work';
import { RailPage } from '@/components/templates/rail-page';
import { areas, getArea } from '@/data/areas';
import { faqs } from '@/data/faq';
import { featuredProjects } from '@/data/projects';
import { services } from '@/data/services';
import { mainPhone, siteConfig } from '@/data/site';
import type { Locale } from '@/i18n/locales';
import { Link } from '@/i18n/navigation';
import { pick } from '@/lib/localized';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';
import { faqSchema } from '@/lib/structured-data';

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/areas/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const area = getArea(slug);

  if (!area) {
    return {};
  }

  const path = `/areas/${slug}`;

  return {
    title: pick(area.seoTitle, locale as Locale),
    description: pick(area.metaDescription, locale as Locale),
    alternates: { canonical: localizedUrl(path, locale as Locale), languages: languageAlternates(path) }
  };
}

export default function AreaPage({ params }: PageProps<'/[locale]/areas/[slug]'>) {
  const { locale: requestedLocale, slug } = use(params);
  setRequestLocale(requestedLocale);

  const t = useTranslations();
  const locale = requestedLocale as Locale;
  const area = getArea(slug);

  if (!area) {
    notFound();
  }

  const { phones } = siteConfig;

  const local = featuredProjects
    .filter((project) => area.suburbs.includes(project.suburb))
    .map((project) => ({ ...project, summary: pick(project.summary, locale) }));

  // A question about this zone first, answered from its own suburb list, then the common ones.
  const faqItems = [
    {
      question: t('area.coverQuestion', { area: area.name }),
      answer: t('area.coverAnswer', { area: area.name, suburbs: area.suburbs.join(', ') })
    },
    ...faqs
      .filter((faq) => faq.question.en !== 'Which areas do you cover?')
      .map((faq) => ({ question: pick(faq.question, locale), answer: pick(faq.answer, locale) }))
  ];

  return (
    <RailPage
      title={pick(area.seoTitle, locale)}
      sentence={pick(area.intro, locale)}
      action={{ label: t('common.getQuote'), href: '/contact-us' }}
    >
      <AreaFocus area={area} body={pick(area.body, locale)} />

      <AreaServices
        heading={t('area.servicesHeading', { area: area.name })}
        items={services.map((service) => ({
          slug: service.slug,
          name: pick(service.name, locale),
          statement: pick(service.statement, locale)
        }))}
      />

      {local.length > 0 && (
        <RelatedWork
          heading={t('area.workHeading', { area: area.name })}
          allLabel={t('home.projectsAll')}
          items={local}
        />
      )}

      <FaqChat
        id="area-faq-heading"
        heading={t('home.faqHeading')}
        intro={t('home.faqIntro')}
        status={t('home.faqStatus')}
        facts={[
          t('home.facts.owned'),
          t('home.facts.hours'),
          <Fragment key="afterHours">
            {t('home.facts.afterHours', { phone: '' })}
            <a href={phones.afterHours.href} className="tabular font-semibold underline underline-offset-4">
              {phones.afterHours.display}
            </a>
          </Fragment>
        ]}
        items={faqItems}
        actions={
          <>
            <Link href="/contact-us" className={buttonClassName('accent')}>
              {t('common.getQuote')}
            </Link>
            <a href={mainPhone.href} className="tabular font-semibold underline underline-offset-4">
              {t('common.callUs')} {mainPhone.display}
            </a>
          </>
        }
        backdrop={area.photo}
      />
      <JsonLd data={faqSchema(faqItems)} />

      <ContactMap />
    </RailPage>
  );
}
