'use client';

import { useLocale, useTranslations } from 'next-intl';

import { LocaleFlag } from '@/components/atoms/locale-flag';
import { localeLabels, locales } from '@/i18n/locales';
import { Link, usePathname } from '@/i18n/navigation';

export function LocaleSwitcher({ className = '' }: { className?: string }) {
  const t = useTranslations('common');
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav data-testid="locale-switcher" aria-label={t('language')} className={className}>
      <ul className="flex items-center">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              data-testid={`locale-switcher-${locale}`}
              href={pathname}
              locale={locale}
              lang={locale}
              aria-current={locale === current ? 'true' : undefined}
              title={localeLabels[locale].native}
              className="group inline-flex size-9 items-center justify-center"
            >
              <LocaleFlag
                locale={locale}
                className={`size-6 transition-[opacity,filter] duration-200 ${
                  locale === current
                    ? 'outline-2 outline-offset-2 outline-current'
                    : 'opacity-60 grayscale-[0.4] group-hover:opacity-100 group-hover:grayscale-0'
                }`}
              />
              <span className="sr-only">{localeLabels[locale].native}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
