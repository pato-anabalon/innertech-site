import { Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { HeroMark } from '@/components/molecules/hero-mark';
import { LocaleSwitcher } from '@/components/molecules/locale-switcher';
import { HeroGate } from '@/components/organisms/hero-gate';
import { LightField } from '@/components/organisms/light-field';
import { MotionLayer } from '@/components/organisms/motion-layer';
import { SiteFooter } from '@/components/organisms/site-footer';
import { SiteRail, type RailAction } from '@/components/organisms/site-rail';
import { siteConfig } from '@/data/site';
import { Link } from '@/i18n/navigation';

type RailPageProps = {
  title: string;
  sentence: string;
  action: RailAction;
  children: ReactNode;
};

// Page shell: a header that drops in after the hero, then a full-screen hero (the words centred over
// the light-field shader, its band of lines running behind them and opening out at either side) with
// the gate standing over the whole of it, then the page.
export function RailPage({ title, sentence, action, children }: RailPageProps) {
  const t = useTranslations('common');
  const office = siteConfig.phones.office;

  return (
    <div data-testid="rail-page" className="relative">
      <a
        data-testid="rail-page-skip-link"
        href="#content"
        className="sr-only z-[60] bg-orange px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t('skipToContent')}
      </a>

      <SiteRail action={action} />

      <section
        data-testid="rail-page-hero"
        aria-labelledby="hero-title"
        className="relative flex min-h-svh flex-col overflow-hidden bg-black text-paper lg:h-svh"
      >
        <div
          data-testid="rail-page-hero-copy"
          data-hero-copy
          className="frame relative z-10 flex flex-1 flex-col items-center justify-center py-24 text-center"
        >
          <LocaleSwitcher className="absolute top-[var(--gutter)] right-[var(--gutter)] text-[length:var(--text-small)]" />
          <HeroMark className="self-center text-paper" />
          <p
            data-testid="hero-gate-word"
            data-gate-word
            aria-hidden="true"
            className="font-display mt-5 text-[length:var(--text-giant)] leading-none lg:mt-6 text-paper"
          >
            Innertech
          </p>
          <div data-testid="rail-page-hero-panel" data-hero-panel className="mt-6 lg:mt-8">
            <h1
              id="hero-title"
              data-testid="rail-page-hero-title"
              className="font-heading max-w-[18ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em] mx-auto"
            >
              {title}
            </h1>
            <p
              data-testid="rail-page-hero-sentence"
              className="mt-6 max-w-[44ch] text-[length:var(--text-lead)] leading-snug mx-auto"
            >
              {sentence}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-3 items-center sm:justify-center">
              <Link data-testid="rail-page-hero-action" href={action.href} className={buttonClassName('glass')}>
                {action.label}
              </Link>
              <a
                data-testid="rail-page-hero-phone"
                href={office.href}
                aria-label={`${t('callUs')} ${office.display}`}
                className={buttonClassName('outline', 'tabular gap-2.5')}
              >
                <Phone aria-hidden="true" className="size-4" strokeWidth={2} />
                {office.display}
              </a>
            </div>
          </div>
        </div>

        <div data-testid="rail-page-hero-photo" data-hero-photo className="absolute inset-0">
          <LightField />
        </div>

        <HeroGate quoteHref={action.href} />
      </section>
      <div data-hero-end aria-hidden="true" className="h-0" />

      <main data-testid="rail-page-main" id="content">
        {children}
      </main>

      <SiteFooter />
      <MotionLayer />
    </div>
  );
}
