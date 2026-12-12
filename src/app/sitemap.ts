import type { MetadataRoute } from 'next';

import { areas } from '@/data/areas';
import { servicePath, services } from '@/data/services';
import { locales } from '@/i18n/locales';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

// Extended as each page ships (services, areas, projects, legal…).
const publicPaths = [
  '/',
  '/services',
  ...services.map((service) => servicePath(service.slug)),
  '/areas',
  ...areas.map((area) => `/areas/${area.slug}`),
  '/contact-us',
  '/privacy-policy',
  '/terms-and-conditions',
  '/terms-of-trade'
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: localizedUrl(path, locale),
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
      alternates: { languages: languageAlternates(path) }
    }))
  );
}
