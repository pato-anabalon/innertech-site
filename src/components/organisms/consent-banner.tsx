'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { Link } from '@/i18n/navigation';
import { CONSENT_OPEN_EVENT, readConsent, saveConsent, type Consent } from '@/lib/analytics';

// The cookie choice for Google Consent Mode v2: a small bar at the foot of the screen (on a phone,
// just above the Call / WhatsApp bar) that never covers the page's content. Shown until the visitor accepts or rejects, and again from
// "Cookie settings" in the footer. Until they choose, the Google tag runs without cookies.
export function ConsentBanner() {
  const t = useTranslations('consent');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);

    if (!readConsent()) {
      show();
    }

    window.addEventListener(CONSENT_OPEN_EVENT, show);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, show);
  }, []);

  const choose = (value: Consent) => {
    saveConsent(value);
    setOpen(false);
  };

  if (!open) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={t('label')}
      data-testid="consent-banner"
      className="fixed inset-x-3 bottom-[calc(var(--action-bar-height)+8px)] z-[70] flex flex-col gap-3 rounded-[20px] bg-ink/90 p-4 text-[0.8125rem] text-paper shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/15 backdrop-blur-md sm:right-auto sm:left-[var(--gutter)] sm:max-w-[420px] sm:p-5 lg:bottom-3"
    >
      <p className="leading-snug">
        {t('text')}{' '}
        <Link href="/privacy-policy" className="underline underline-offset-4">
          {t('more')}
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          data-testid="consent-banner-accept"
          type="button"
          onClick={() => choose('granted')}
          className="min-h-10 flex-1 cursor-pointer rounded-full bg-orange px-4 font-semibold text-ink transition-colors duration-200 hover:bg-[#ff9a35]"
        >
          {t('accept')}
        </button>
        <button
          data-testid="consent-banner-reject"
          type="button"
          onClick={() => choose('denied')}
          className="min-h-10 flex-1 cursor-pointer rounded-full px-4 font-semibold ring-1 ring-white/35 transition-colors duration-200 hover:bg-white/10"
        >
          {t('reject')}
        </button>
      </div>
    </div>
  );
}
