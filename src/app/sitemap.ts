import type { MetadataRoute } from 'next';

import { locales } from '@/i18n/locales';
import { languageAlternates, localizedUrl } from '@/lib/localized-url';

// Extended as each page ships (services, areas, projects, legal…).
const publicPaths = ['/', '/contact-us'];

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
