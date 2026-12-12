'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight, Phone, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';

import { BrandLockup } from '@/components/atoms/brand-lockup';
import { buttonClassName } from '@/components/atoms/button-link';
import { LocaleSwitcher } from '@/components/molecules/locale-switcher';
import { MenuCard } from '@/components/molecules/menu-card';
import { mainPhone } from '@/data/site';
import { Link } from '@/i18n/navigation';
import type { MenuPanel } from '@/lib/site-menu';

gsap.registerPlugin(useGSAP);

type MobileMenuProps = {
  id: string;
  open: boolean;
  onClose: () => void;
  panels: MenuPanel[];
};

const pages = [{ key: 'contact', href: '/contact-us' }] as const;

// Phones and tablets: a full-screen menu that wipes down from the top, its lines rising in after it,
// and wipes back up on the way out.
export function MobileMenu({ id, open, onClose, panels }: MobileMenuProps) {
  const t = useTranslations();
  const scope = useRef<HTMLDivElement>(null);
  const shown = useRef(false);
  const phone = mainPhone;

  // Every case study once, in the order the panels show them.
  const cards = panels
    .flatMap((panel) => panel.cards)
    .filter((card, index, all) => all.findIndex((other) => other.id === card.id) === index);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const time = (seconds: number) => (reduced ? 0 : seconds);

      if (open === shown.current) {
        return;
      }

      shown.current = open;

      if (open) {
        gsap
          .timeline()
          .set(scope.current, { autoAlpha: 1 })
          .fromTo(
            scope.current,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: time(0.7), ease: 'power4.inOut' }
          )
          .fromTo(
            '[data-mobile-item]',
            { y: 32, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: time(0.6), stagger: time(0.05), ease: 'expo.out' },
            time(0.3)
          );
      } else {
        gsap
          .timeline()
          .to('[data-mobile-item]', {
            y: -12,
            autoAlpha: 0,
            duration: time(0.25),
            stagger: time(0.02),
            ease: 'power2.in'
          })
          .to(
            scope.current,
            { clipPath: 'inset(0% 0% 100% 0%)', duration: time(0.55), ease: 'power4.inOut' },
            time(0.1)
          )
          .set(scope.current, { autoAlpha: 0 });
      }
    },
    { scope, dependencies: [open] }
  );

  return (
    <div
      ref={scope}
      id={id}
      data-testid="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t('common.menu')}
      inert={!open}
      className="invisible absolute inset-x-0 top-0 z-30 flex h-svh flex-col overflow-y-auto overscroll-contain bg-navy text-paper lg:hidden"
    >
      <div className="frame flex h-[var(--rail-height)] shrink-0 items-center justify-between">
        <BrandLockup className="text-paper [--logo:30px] sm:[--logo:34px]" />
        <button
          data-testid="mobile-menu-close"
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 items-center gap-2 text-[length:var(--text-small)] font-semibold"
        >
          <X className="size-5" aria-hidden="true" />
          {t('common.close')}
        </button>
      </div>

      <nav aria-label="Main" className="frame mt-6">
        <ul data-testid="mobile-menu-list" className="flex flex-col">
          {[...panels.map((panel) => ({ key: panel.key, href: panel.allHref })), ...pages].map((item) => (
            <li key={item.key} data-mobile-item>
              <Link
                data-testid={`mobile-menu-item-${item.key}`}
                href={item.href}
                onClick={onClose}
                className="font-heading flex min-h-14 items-center justify-between gap-6 text-[length:var(--text-title)] leading-tight font-semibold"
              >
                {t(`nav.${item.key}`)}
                <ArrowRight aria-hidden="true" className="size-6 shrink-0 text-orange" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div data-mobile-item className="mt-10">
        <p className="frame mb-4 text-[length:var(--text-small)] font-semibold text-periwinkle">
          {t('nav.caseStudies')}
        </p>
        <ul
          data-testid="mobile-menu-cards"
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [scrollbar-width:none]"
        >
          {cards.map((card, index) => (
            <li key={card.id} className="flex w-[64vw] max-w-[280px] shrink-0 snap-start">
              <MenuCard
                card={card}
                index={index}
                label={t('nav.caseStudy')}
                sizes="(min-width: 440px) 280px, 64vw"
                onNavigate={onClose}
                className="w-full"
              />
            </li>
          ))}
        </ul>
      </div>

      <div
        data-mobile-item
        className="frame mt-auto flex flex-col gap-5 pt-10 pb-[calc(var(--action-bar-height)+32px)]"
      >
        <LocaleSwitcher className="text-[length:var(--text-small)]" />
        <a
          data-testid="mobile-menu-call"
          href={phone.href}
          aria-label={`${t('common.callUs')} ${phone.display}`}
          className={buttonClassName('glass', 'tabular w-full gap-2.5')}
        >
          <Phone aria-hidden="true" className="size-4" />
          {phone.display}
        </a>
      </div>
    </div>
  );
}
