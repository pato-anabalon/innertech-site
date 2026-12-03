import { siteConfig } from '@/data/site';
import { defaultLocale, localeTags, locales, type Locale } from '@/i18n/locales';

const normalisePath = (path: string) => (path === '/' ? '' : `/${path.replace(/^\/+|\/+$/g, '')}`);

// Mirrors the `as-needed` prefix strategy: English lives at the root, other locales under /{locale}.
export const localizedPath = (path: string, locale: Locale) => {
  const pathname = normalisePath(path);

  if (locale === defaultLocale) {
    return pathname || '/';
  }

  return `/${locale}${pathname}`;
};

export const localizedUrl = (path: string, locale: Locale) =>
  `${siteConfig.url}${localizedPath(path, locale)}`.replace(/\/$/, '');

// hreflang map for metadata `alternates.languages` and the sitemap.
export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(locales.map((locale) => [localeTags[locale], localizedUrl(path, locale)])),
  'x-default': localizedUrl(path, defaultLocale)
});
