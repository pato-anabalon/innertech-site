import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import { routing } from './routing';

type Messages = { [key: string]: string | Messages };

// English is the base: any key not yet translated falls back to it instead of showing the key.
const mergeMessages = (base: Messages, override: Messages): Messages =>
  Object.fromEntries(
    Object.entries(base).map(([key, value]) => {
      const local = override[key];

      if (typeof value === 'object' && typeof local === 'object') {
        return [key, mergeMessages(value, local)];
      }

      return [key, local ?? value];
    })
  );

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const base = (await import('../../messages/en.json')).default as Messages;
  const local = (await import(`../../messages/${locale}.json`)).default as Messages;

  return {
    locale,
    messages: locale === routing.defaultLocale ? base : mergeMessages(base, local)
  };
});
