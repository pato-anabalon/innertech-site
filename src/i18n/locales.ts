export const locales = ['en', 'es', 'zh'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

// Locales written right-to-left. Empty today; add 'ar' here when Arabic ships.
const rtlLocales: readonly string[] = [];

export const localeDirection = (locale: string): 'ltr' | 'rtl' => (rtlLocales.includes(locale) ? 'rtl' : 'ltr');

// BCP 47 tags used for <html lang>, hreflang and Open Graph.
export const localeTags: Record<Locale, string> = {
  en: 'en-NZ',
  es: 'es',
  zh: 'zh-Hans'
};

export const localeLabels: Record<Locale, { native: string; short: string }> = {
  en: { native: 'English', short: 'EN' },
  es: { native: 'Español', short: 'ES' },
  zh: { native: '简体中文', short: '中文' }
};
