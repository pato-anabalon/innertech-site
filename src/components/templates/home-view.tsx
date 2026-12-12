import { useLocale, useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { BrandStream } from '@/components/organisms/brand-stream';
import { ContactMap } from '@/components/organisms/contact-map';
import { JsonLd } from '@/components/atoms/json-ld';
import { FaqChat } from '@/components/organisms/faq-chat';
import { JobRoute } from '@/components/organisms/job-route';
import { ProjectBento, type BentoItem } from '@/components/organisms/project-bento';
import { QuoteSheet } from '@/components/organisms/quote-sheet';
import { ServiceScene } from '@/components/organisms/service-scene';
import { SymptomChecker } from '@/components/organisms/symptom-checker';
import { TrustStrip } from '@/components/organisms/trust-strip';
import { RailPage } from '@/components/templates/rail-page';
import brandLogos from '@/data/brand-logos.json';
import { intercomBrands, motorBrands } from '@/data/brands';
import { faqs } from '@/data/faq';
import { featuredProjects } from '@/data/projects';
import { services } from '@/data/services';
import { mainPhone, siteConfig } from '@/data/site';
import type { Locale } from '@/i18n/locales';
import { Link } from '@/i18n/navigation';
import { pick } from '@/lib/localized';
import { faqSchema } from '@/lib/structured-data';

// The home page body.
export function HomeView() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const { phones } = siteConfig;

  const faqItems = faqs.map((faq) => ({ question: pick(faq.question, locale), answer: pick(faq.answer, locale) }));

  const projectItems: BentoItem[] = featuredProjects.map((project) => ({
    slug: project.slug,
    name: project.name,
    suburb: project.suburb,
    summary: pick(project.summary, locale),
    services: project.services,
    photo: project.photo
  }));

  projectItems.splice(1, 0, {
    slug: 'remuera-burwood-crescent',
    name: 'Burwood Crescent',
    suburb: 'Remuera',
    summary: 'A custom panelled gate, from aluminium stock to automated handover.',
    services: ['automatic-gates-fabrication', 'gate-automation'],
    video: 'remuera-aluminium-stock'
  });

  return (
    <RailPage
      title={t('home.heroTitle')}
      sentence={t('home.railSentence')}
      action={{ label: t('common.getQuote'), href: '/contact-us' }}
    >
      <TrustStrip
        heading={t('home.trust.heading')}
        note={`${t('home.facts.owned')} · ${t('common.servicingAuckland')}`}
        figures={[
          { id: 'years', value: new Date().getFullYear() - siteConfig.foundedYear, label: t('home.trust.years') },
          {
            id: 'google',
            value: siteConfig.reviews.google.rating,
            decimals: 1,
            stars: 5,
            label: t('home.trust.google', { count: siteConfig.reviews.google.count })
          },
          {
            id: 'builderscrack',
            value: siteConfig.reviews.builderscrack.count,
            label: t('home.trust.builderscrack'),
            href: siteConfig.reviews.builderscrack.url
          },
          { id: 'brands', value: motorBrands.length + intercomBrands.length, label: t('home.trust.brands') }
        ]}
      />

      <ServiceScene
        heading={t('home.servicesHeading')}
        allLabel={t('nav.all.services')}
        backdrop="horizontal-slat-gate"
        items={services.map((service) => ({
          slug: service.slug,
          name: pick(service.name, locale),
          detail: pick(service.lead, locale),
          photo: service.photos[1]
        }))}
      />

      <SymptomChecker />

      <ProjectBento
        heading={t('home.projectsHeading')}
        remark={t('home.projectsRemark')}
        allLabel={t('home.projectsAll')}
        everyLabel={t('home.projectsFilters.all')}
        filters={[
          { id: 'automation', label: t('home.projectsFilters.automation'), services: ['gate-automation'] },
          { id: 'custom', label: t('home.projectsFilters.custom'), services: ['automatic-gates-fabrication'] },
          { id: 'commercial', label: t('home.projectsFilters.commercial'), services: ['commercial-industrial-gates'] },
          { id: 'access', label: t('home.projectsFilters.access'), services: ['intercom-access-control'] }
        ]}
        items={projectItems}
      />

      <JobRoute
        heading={t('home.stepsHeading')}
        intro={t('home.stepsIntro')}
        action={{ label: t('common.getQuote'), href: '/contact-us' }}
        steps={[
          { ...t.raw('home.steps.contact'), photo: 'video-intercom-keypad' },
          { ...t.raw('home.steps.visit'), photo: 'epsom-gate-letterboxes' },
          { ...t.raw('home.steps.work'), photo: 'kohimarama-gate-closed' },
          { ...t.raw('home.steps.care'), photo: 'townhouse-sliding-gate' }
        ]}
      />

      <QuoteSheet />

      <FaqChat
        id="faq"
        heading={t('home.faqHeading')}
        intro={t('home.faqIntro')}
        status={t('home.faqStatus')}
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
            <Link href="/contact-us" className={buttonClassName('accent')}>
              {t('common.getQuote')}
            </Link>
            <a href={mainPhone.href} className="tabular font-semibold underline underline-offset-4">
              {t('common.callUs')} {mainPhone.display}
            </a>
          </>
        }
        backdrop="kohimarama-sliding-gate"
      />
      <JsonLd data={faqSchema(faqItems)} />

      <BrandStream
        heading={t('home.brandsHeading')}
        intro={t('home.brandsIntro', { count: motorBrands.length + intercomBrands.length })}
        names={[...motorBrands, ...intercomBrands].filter(
          (name) => !brandLogos.some((logo) => logo.name.toLowerCase() === name.toLowerCase())
        )}
      />

      <ContactMap />
    </RailPage>
  );
}
