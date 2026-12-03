import type { Locale } from '@/i18n/locales';

// Content written in English first; Spanish and Chinese are filled in as translations arrive.
export type Localized<T = string> = { en: T } & Partial<Record<Exclude<Locale, 'en'>, T>>;

export const pick = <T>(value: Localized<T>, locale: Locale): T =>
  locale === 'en' ? value.en : (value[locale] ?? value.en);
