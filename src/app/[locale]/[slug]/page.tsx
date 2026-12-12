import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Fragment, use } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { JsonLd } from '@/components/atoms/json-ld';
import { BrandColumns } from '@/components/organisms/brand-columns';
import { ContactVisit } from '@/components/organisms/contact-visit';
import { FaqSplit } from '@/components/organisms/faq-split';
import { RelatedWork } from '@/components/organisms/related-work';
import { ServiceIntro } from '@/components/organisms/service-intro';
import { SymptomChecker } from '@/components/organisms/symptom-checker';
import { RailPage } from '@/components/templates/rail-page';
import { intercomBrands, motorBrands } from '@/data/brands';
import { faqs } from '@/data/faq';
import { featuredProjects } from '@/data/projects';
import { getService, servicePath, services } from '@/data/services';
import { mainPhone, siteConfig } from '@/data/site';
import { symptoms } from '@/data/symptoms';
import type { Locale } from '@/i18n/locales';
import { Link } from '@/i18n/navigation';
import { pick } from '@/lib/localized';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';
import { faqSchema, serviceSchema } from '@/lib/structured-data';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  const path = servicePath(slug);

  return {
    title: pick(service.seoTitle, locale as Locale),
    description: pick(service.metaDescription, locale as Locale),
    alternates: { canonical: localizedUrl(path, locale as Locale), languages: languageAlternates(path) }
  };
}

export default function ServicePage({ params }: PageProps<'/[locale]/[slug]'>) {
  const { locale: requestedLocale, slug } = use(params);
  setRequestLocale(requestedLocale);

  const t = useTranslations();
  const locale = requestedLocale as Locale;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const { phones } = siteConfig;
  const name = pick(service.name, locale);
  const isRepair = ['gate-repairs', 'gate-motors'].includes(service.slug);
  const action = isRepair
    ? { label: t('common.bookRepair'), href: '/contact-us' }
    : { label: t('common.getQuote'), href: '/contact-us' };

  const related = featuredProjects.filter((project) => project.services.includes(service.slug));
  const relatedItems = (related.length >= 3 ? related : [...related, ...featuredProjects])
    .filter((project, index, list) => list.findIndex((other) => other.slug === project.slug) === index)
    .slice(0, 3)
    .map((project) => ({ ...project, summary: pick(project.summary, locale) }));

  const questions = [
    ...service.faqs,
    ...faqs.filter((faq) => !service.faqs.some((own) => own.question.en === faq.question.en))
  ].slice(0, 6);

  const faqItems = questions.map((faq) => ({ question: pick(faq.question, locale), answer: pick(faq.answer, locale) }));

  const firstSymptom = symptoms.find((symptom) => symptom.service === service.slug)?.id;

  return (
    <RailPage title={pick(service.seoTitle, locale)} sentence={pick(service.lead, locale)} action={action}>
      <ServiceIntro
        heading={name}
        summary={pick(service.summary, locale)}
        body={pick(service.body, locale)}
        includesHeading={t('service.includesHeading')}
        includes={pick(service.includes, locale)}
      />

      <SymptomChecker initialSymptom={firstSymptom} />

      <RelatedWork heading={t('service.relatedHeading')} allLabel={t('home.projectsAll')} items={relatedItems} />

      <BrandColumns
        heading={t('home.brandsHeading')}
        groups={[
          { title: t('home.brandsMotors'), names: motorBrands },
          { title: t('home.brandsIntercoms'), names: intercomBrands }
        ]}
      />

      <FaqSplit
        id="service-faq-heading"
        heading={t('service.faqHeading', { service: name.toLowerCase() })}
        facts={[
          t('home.facts.owned'),
          t('home.facts.hours'),
          t('home.facts.area'),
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
            <Link href={action.href} className={buttonClassName('accent')}>
              {action.label}
            </Link>
            <a href={mainPhone.href} className="tabular font-semibold underline underline-offset-4">
              {t('common.callUs')} {mainPhone.display}
            </a>
          </>
        }
        tallPhoto={service.photos[2]}
        squarePhoto="keypad-remotes"
      />

      <ContactVisit photo="slatted-gate-modern-home" />
      <JsonLd data={serviceSchema(service, locale)} />
      <JsonLd data={faqSchema(faqItems)} />
    </RailPage>
  );
}
