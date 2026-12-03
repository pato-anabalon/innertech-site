'use client';

import { Menu, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useMemo, useRef, useState } from 'react';

import { BrandLockup } from '@/components/atoms/brand-lockup';
import { buttonClassName } from '@/components/atoms/button-link';
import { LocaleSwitcher } from '@/components/molecules/locale-switcher';
import { MegaMenu } from '@/components/organisms/mega-menu';
import { MobileMenu } from '@/components/organisms/mobile-menu';
import { siteConfig } from '@/data/site';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/locales';
import { aboutLinks, buildMenuPanels, menuKeys, type AboutLinkId, type MenuKey } from '@/lib/site-menu';

export type RailAction = { label: string; href: string };

type SiteRailProps = {
  action: RailAction;
};

const PANEL_ID = 'site-menu-panel';
const MOBILE_MENU_ID = 'site-menu-mobile';
// A short pause before a hovered item opens, so a pointer crossing the bar on its way elsewhere does not.
const HOVER_INTENT_MS = 110;

// The site header: hidden while the hero fills the screen, it drops in from the top once the reader
// scrolls into the page below. Services, projects and areas open the menu panel on hover (or click).
export function SiteRail({ action }: SiteRailProps) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const panels = useMemo(
    () =>
      buildMenuPanels(
        locale,
        Object.fromEntries(aboutLinks.map((link) => [link.id, t(`nav.aboutLinks.${link.id}`)])) as Record<
          AboutLinkId,
          string
        >
      ),
    [locale, t]
  );
  const [active, setActive] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const hoverTimer = useRef<number | undefined>(undefined);
  // Opened from the keyboard: move focus into the panel once it is shown.
  const focusPanel = useRef(false);

  useEffect(() => {
    const heroEnd = document.querySelector('[data-hero-end]');

    if (!heroEnd) {
      return;
    }

    // Shown once the end of the hero has passed under where the header would sit; the menu closes with it.
    const observer = new IntersectionObserver(
      ([entry]) => {
        const shown = !entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight / 2;
        setVisible(shown);

        if (!shown) {
          setActive(null);
        }
      },
      { rootMargin: '-76px 0px 0px 0px' }
    );

    observer.observe(heroEnd);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = active || mobileOpen ? 'hidden' : '';

    if (active && focusPanel.current) {
      focusPanel.current = false;
      document.querySelector<HTMLElement>(`[data-mega-section="${active}"] a`)?.focus();
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      if (active) {
        document.querySelector<HTMLElement>(`[data-testid="site-rail-nav-${active}"]`)?.focus();
      }

      setActive(null);
      setMobileOpen(false);
    };

    window.addEventListener('keydown', onKey);

    return () => window.removeEventListener('keydown', onKey);
  }, [active, mobileOpen]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const openOnHover = (key: MenuKey) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActive(key), HOVER_INTENT_MS);
  };

  const cancelHover = () => window.clearTimeout(hoverTimer.current);

  // A mouse click only ever opens (hover has usually opened it already); the keyboard toggles.
  const onTrigger = (key: MenuKey, fromKeyboard: boolean) => {
    cancelHover();

    if (fromKeyboard) {
      focusPanel.current = active !== key;
      setActive(active === key ? null : key);
    } else {
      setActive(key);
    }
  };

  const office = siteConfig.phones.office;

  return (
    <header
      data-testid="site-rail"
      data-rail-shell
      className={`fixed inset-x-0 top-0 z-50 bg-paper/25 text-ink backdrop-blur-md backdrop-saturate-150 transition-transform duration-500 ease-[var(--ease-out-soft)] [--menu-w:max(50vw,680px)] focus-within:translate-y-0 ${
        visible || active || mobileOpen ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div
        data-testid="site-rail-bar"
        data-rail
        className="frame relative z-10 flex h-[var(--rail-height)] items-center gap-6 xl:gap-8"
      >
        <Link
          data-testid="site-rail-home-link"
          href="/"
          className="min-w-0 shrink-0 [--logo:30px] sm:[--logo:34px] lg:[--logo:40px]"
        >
          <BrandLockup testId="site-rail-title" />
        </Link>

        <div className="ml-auto flex shrink-0 items-center gap-5 whitespace-nowrap">
          <nav data-testid="site-rail-nav" aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-5 text-[length:var(--text-small)]">
              {menuKeys.map((key) => (
                <li key={key}>
                  <button
                    data-testid={`site-rail-nav-${key}`}
                    type="button"
                    aria-expanded={active === key}
                    aria-controls={PANEL_ID}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && openOnHover(key)}
                    onPointerLeave={cancelHover}
                    onClick={(event) => onTrigger(key, event.detail === 0)}
                    className={`inline-flex min-h-11 cursor-pointer items-center underline-offset-[6px] ${
                      active === key ? 'underline' : 'hover:underline'
                    }`}
                  >
                    {t(`nav.${key}`)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <LocaleSwitcher className="hidden text-[length:var(--text-small)] sm:block lg:hidden xl:block" />
          <span className="hidden lg:block">
            <Link data-testid="site-rail-action" href={action.href} className={buttonClassName('accent')}>
              {action.label}
            </Link>
          </span>
          <a
            data-testid="site-rail-call-button"
            href={office.href}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-orange text-ink lg:hidden"
            aria-label={`${t('common.callUs')} ${office.display}`}
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <button
            data-testid="site-rail-menu-button"
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex min-h-11 items-center gap-2 text-[length:var(--text-small)] font-semibold lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            <Menu className="size-5" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{t('common.menu')}</span>
          </button>
        </div>
      </div>

      <MegaMenu panels={panels} active={active} onClose={() => setActive(null)} panelId={PANEL_ID} />
      <MobileMenu id={MOBILE_MENU_ID} open={mobileOpen} onClose={() => setMobileOpen(false)} panels={panels} />
    </header>
  );
}
