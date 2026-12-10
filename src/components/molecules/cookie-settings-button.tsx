'use client';

import { useTranslations } from 'next-intl';

import { CONSENT_OPEN_EVENT } from '@/lib/analytics';

// Opens the cookie banner again, so a visitor can change their choice.
export function CookieSettingsButton({ className }: { className?: string }) {
  const t = useTranslations('consent');

  return (
    <button
      data-testid="cookie-settings-button"
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className={className}
    >
      {t('settings')}
    </button>
  );
}
