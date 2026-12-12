import { areas } from '@/data/areas';
import { type Service, servicePath } from '@/data/services';
import { mainPhone, siteConfig } from '@/data/site';
import type { Locale } from '@/i18n/locales';
import { pick } from '@/lib/localized';
import { localizedUrl } from '@/lib/localized-url';

// schema.org data for search engines (JSON-LD), built from the same data the pages show.

type Thing = Record<string, unknown>;

export const BUSINESS_ID = `${siteConfig.url}/#business`;

// The business, on every page. A service-area business: the locality, never the street address.
export const businessSchema = (locale: Locale): Thing => {
  const { phones, hours } = siteConfig;

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: siteConfig.tradingName,
    legalName: siteConfig.legalName,
    url: localizedUrl('/', locale),
    logo: `${siteConfig.url}/assets/brand/innertech-gate-automation-logo.png`,
    image: `${siteConfig.url}/assets/brand/innertech-gate-automation-logo.png`,
    email: siteConfig.email,
    telephone: mainPhone.href.replace('tel:', ''),
    identifier: { '@type': 'PropertyValue', propertyID: 'NZBN', value: siteConfig.nzbn },
    foundingDate: siteConfig.foundingDate,
    founder: { '@type': 'Person', name: siteConfig.founder },
    address: { '@type': 'PostalAddress', addressLocality: 'Auckland', addressRegion: 'Auckland', addressCountry: 'NZ' },
    areaServed: [
      { '@type': 'City', name: 'Auckland' },
      ...areas.map((area) => ({ '@type': 'Place', name: `${area.name}, Auckland` }))
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.days,
      opens: hours.opens,
      closes: hours.closes
    },
    contactPoint: (['mobile', 'freephone', 'office', 'afterHours'] as const).map((id) => ({
      '@type': 'ContactPoint',
      telephone: phones[id].href.replace('tel:', ''),
      contactType: {
        mobile: 'customer service',
        freephone: 'customer service',
        office: 'technical support',
        afterHours: 'emergency'
      }[id],
      areaServed: 'NZ',
      availableLanguage: 'en'
    })),
    sameAs: [...Object.values(siteConfig.social), siteConfig.reviews.builderscrack.url]
  };
};

// One service, offered by the business across Auckland.
export const serviceSchema = (service: Service, locale: Locale): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: pick(service.seoTitle, locale),
  serviceType: pick(service.name, locale),
  description: pick(service.summary, locale),
  url: localizedUrl(servicePath(service.slug), locale),
  provider: { '@id': BUSINESS_ID },
  areaServed: { '@type': 'City', name: 'Auckland' }
});

// The questions a page shows, with their answers, exactly as written on it.
export const faqSchema = (items: { question: string; answer: string }[]): Thing => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer }
  }))
});
