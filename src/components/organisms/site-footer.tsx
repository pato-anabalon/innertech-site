import { ArrowUp, Mail, Phone } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { CookieSettingsButton } from '@/components/molecules/cookie-settings-button';
import { LightField } from '@/components/organisms/light-field';
import { siteConfig } from '@/data/site';
import { Link } from '@/i18n/navigation';
import { trackingEnabled } from '@/lib/tracking-config';

const menu = [
  { key: 'services', href: '/services' },
  { key: 'projects', href: '/projects' },
  { key: 'about', href: '/about' },
  { key: 'faq', href: '/#faq' },
  { key: 'contact', href: '/contact-us' }
] as const;

const legal = [
  { key: 'privacy', href: '/privacy-policy' },
  { key: 'termsOfTrade', href: '/terms-of-trade' },
  { key: 'websiteTerms', href: '/terms-and-conditions' }
] as const;

// Brand marks for the social profiles (lucide no longer ships them).
const social = [
  {
    name: 'Facebook',
    href: siteConfig.social.facebook,
    icon: (
      <path
        fill="currentColor"
        d="M9.1 23.7v-8H6.6V12h2.5v-1.6c0-4.1 1.8-6 5.9-6 .8 0 2.1.2 2.6.3V8c-.3 0-.8-.1-1.4-.1-2 0-2.7.8-2.7 2.7V12h3.9l-.7 3.7h-3.2v8.2A12 12 0 1 0 9.1 23.7Z"
      />
    )
  },
  {
    name: 'Instagram',
    href: siteConfig.social.instagram,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
      </g>
    )
  },
  {
    name: 'LinkedIn',
    href: siteConfig.social.linkedin,
    icon: (
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
      />
    )
  }
];

const chip =
  'inline-flex min-h-10 items-center rounded-full bg-white/8 px-4 ring-1 ring-white/12 transition-colors duration-200 hover:bg-white/16';

// The end of every page, on the hero's horizon: a low band of light whose lines open out at both
// ends like the walls of a gate, with the remote's glass chip sitting on it to send the reader back
// up to the gate. Under it, who the business is and every way to reach it, and the name INNERTECH
// set large, cut off by the foot of the page, with a beam of light sweeping through its letters.
export function SiteFooter() {
  const t = useTranslations();
  const { phones } = siteConfig;

  return (
    <footer data-testid="site-footer" className="relative overflow-hidden bg-black text-paper">
      {/* The horizon, and the remote's chip on it. */}
      <div className="relative h-[clamp(150px,24svh,250px)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_35%,#000_65%,transparent)]"
        >
          <LightField shape="horizon" />
        </div>
        <a
          data-testid="site-footer-top"
          href="#top"
          className="absolute top-1/2 left-1/2 inline-flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full bg-white/12 px-5 text-[length:var(--text-small)] font-semibold whitespace-nowrap shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ring-1 ring-white/25 backdrop-blur-md transition-colors duration-300 hover:bg-white/20"
        >
          {t('footer.backToTop')}
          <ArrowUp aria-hidden="true" className="size-4 text-orange" strokeWidth={2.2} />
        </a>
      </div>

      <div className="scene-frame relative grid gap-12 pt-4 pb-12 lg:grid-cols-[1.1fr_0.8fr_1.3fr] lg:gap-16">
        <div>
          <Image
            data-testid="site-footer-logo"
            src="/assets/brand/innertech-logo-horizontal-white.png"
            alt={siteConfig.tradingName}
            width={2386}
            height={376}
            className="h-auto w-44"
          />
          <p
            data-testid="site-footer-identity"
            className="mt-6 max-w-[34ch] text-[length:var(--text-small)] text-paper/75"
          >
            {siteConfig.businessIdentity}
            <br />
            {t('common.servicingAuckland')}
          </p>

          <h2 className="mt-8 text-[0.75rem] font-semibold tracking-[0.14em] text-paper/60 uppercase">
            {t('footer.follow')}
          </h2>
          <ul data-testid="site-footer-social" className="mt-4 flex flex-wrap gap-2 text-[length:var(--text-small)]">
            {social.map((item) => (
              <li key={item.name}>
                <a
                  data-testid={`site-footer-social-${item.name.toLowerCase()}`}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="grid size-11 place-items-center rounded-full bg-white/8 ring-1 ring-white/12 transition-colors duration-200 hover:bg-orange hover:text-ink"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]">
                    {item.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav data-testid="site-footer-menu" aria-label="Footer">
          <ul className="group/menu flex flex-col gap-2">
            {menu.map((item) => (
              <li key={item.key}>
                <Link
                  data-testid={`site-footer-menu-item-${item.key}`}
                  href={item.href}
                  className="font-heading inline-block text-[length:var(--text-lead)] leading-snug font-semibold transition-[translate,color] duration-300 ease-[var(--ease-out-soft)] group-hover/menu:text-paper/50 hover:translate-x-2 hover:!text-orange"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div data-testid="site-footer-contact" className="flex flex-col">
          <h2 className="text-[0.75rem] font-semibold tracking-[0.14em] text-paper/60 uppercase lg:self-end">
            {t('footer.contact')}
          </h2>
          <ul className="tabular mt-4 grid gap-2 text-[length:var(--text-small)] sm:grid-cols-[repeat(2,max-content)] lg:self-end">
            {(['mobile', 'freephone', 'office', 'afterHours'] as const).map((id) => (
              <li key={id}>
                <a href={phones[id].href} className={`${chip} w-full justify-between gap-5`}>
                  <span className="text-paper/70">{t(`phones.${id}`)}</span>
                  <span className="flex items-center gap-2 font-semibold whitespace-nowrap">
                    <Phone aria-hidden="true" className="size-3.5 text-orange" strokeWidth={2} />
                    {phones[id].display}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-4 inline-flex min-h-10 items-center gap-2.5 self-start text-[length:var(--text-small)] font-semibold underline-offset-4 hover:underline lg:self-end"
          >
            <Mail aria-hidden="true" className="size-4 text-orange" strokeWidth={2} />
            {siteConfig.email}
          </a>
        </div>
      </div>

      <div
        data-testid="site-footer-legal"
        className="scene-frame relative grid gap-3 pb-6 text-[0.8125rem] text-paper/60 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8"
      >
        <p>
          {t('footer.rights', {
            year: new Date().getFullYear(),
            identity: siteConfig.businessIdentity,
            nzbn: siteConfig.nzbn
          })}
        </p>
        <p data-testid="site-footer-credit" className="lg:text-center">
          {t('footer.builtWith')} <span aria-label="love">💛</span> {t('footer.builtBy')}{' '}
          <a href="https://nodo.co.nz" rel="noopener" className="font-semibold text-paper hover:underline">
            Nodo.co.nz
          </a>
        </p>
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:justify-end">
          {legal.map((item, index) => (
            <li key={item.key} className="flex items-center gap-3">
              {index > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-orange" />}
              <Link
                data-testid={`site-footer-legal-link-${item.key}`}
                href={item.href}
                className="underline underline-offset-4 hover:text-paper"
              >
                {t(`footer.${item.key}`)}
              </Link>
            </li>
          ))}
          {trackingEnabled && (
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="size-1 rounded-full bg-orange" />
              <CookieSettingsButton className="cursor-pointer underline underline-offset-4 hover:text-paper" />
            </li>
          )}
        </ul>
      </div>

      {/* The name, cut off by the foot of the page, a beam of light sweeping through it. */}
      <div aria-hidden="true" className="relative -mb-[0.22em] text-center text-[13.5vw] leading-none select-none">
        <span className="font-display block whitespace-nowrap text-white/6">INNERTECH</span>
        <span className="font-display absolute inset-0 block animate-[wordmark-sweep_9s_linear_infinite] bg-[linear-gradient(90deg,transparent_35%,#73b8ff_45%,#f68a21_50%,#2e6bff_55%,transparent_65%)] bg-[length:300%_100%] bg-clip-text whitespace-nowrap text-transparent opacity-70 motion-reduce:hidden">
          INNERTECH
        </span>
      </div>
    </footer>
  );
}
