'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight, ChevronRight, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef, useState, type PointerEvent } from 'react';

import { MenuCard } from '@/components/molecules/menu-card';
import { AreasMap } from '@/components/organisms/areas-map';
import { Link } from '@/i18n/navigation';
import type { MenuKey, MenuPanel } from '@/lib/site-menu';

gsap.registerPlugin(useGSAP);

type MegaMenuProps = {
  panels: MenuPanel[];
  active: MenuKey | null;
  onClose: () => void;
  panelId: string;
};

// Desktop menu. The open section drops down over the right half of the screen (at least 680px) with its
// links and three case studies (Areas sets its links beside a map of Auckland instead); the rest of the page dims, and the close button follows the pointer
// across the dimmed side, going back to its corner when the pointer returns to the menu.
export function MegaMenu({ panels, active, onClose, panelId }: MegaMenuProps) {
  const t = useTranslations();
  const scope = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const shown = useRef<MenuKey | null>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const follow = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null);
  // The last section opened stays on the panel while it closes, so it never slides away empty.
  const [displayed, setDisplayed] = useState(active);
  // The zone lit on the Areas map, from its point or its name in the list.
  const [hotArea, setHotArea] = useState<string | null>(null);

  if (active && active !== displayed) {
    setDisplayed(active);
  }

  useGSAP(
    () => {
      gsap.set('[data-mega-panel]', { yPercent: -100 });
    },
    { scope }
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const time = (seconds: number) => (reduced ? 0 : seconds);
      const previous = shown.current;
      shown.current = active;

      if (active === previous) {
        return;
      }

      const items = (key: MenuKey) => `[data-mega-section="${key}"] [data-mega-item]`;

      if (active && previous) {
        gsap.fromTo(
          items(active),
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: time(0.5), stagger: time(0.025), ease: 'power3.out' }
        );
        return;
      }

      // Opening and closing pick up from wherever the other one left off, so a quick hover in and out
      // reverses smoothly instead of snapping back to the start.
      motion.current?.kill();

      if (active) {
        motion.current = gsap
          .timeline()
          .set('[data-mega-panel]', { autoAlpha: 1 })
          .to('[data-mega-overlay]', { autoAlpha: 1, duration: time(0.8), ease: 'power3.inOut' }, 0)
          .to('[data-mega-panel]', { yPercent: 0, duration: time(0.8), ease: 'power3.inOut' }, 0)
          .fromTo(
            items(active),
            { y: 32, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: time(0.7), stagger: time(0.04), ease: 'power3.out' },
            time(0.35)
          );
      } else if (previous) {
        motion.current = gsap
          .timeline()
          .to(items(previous), {
            y: -12,
            autoAlpha: 0,
            duration: time(0.25),
            stagger: { each: time(0.015), from: 'end' },
            ease: 'power2.in'
          })
          .to('[data-mega-panel]', { yPercent: -100, duration: time(0.65), ease: 'power3.inOut' }, time(0.1))
          .to('[data-mega-overlay]', { autoAlpha: 0, duration: time(0.55), ease: 'power2.inOut' }, time(0.15))
          .set('[data-mega-panel]', { autoAlpha: 0 })
          .set('[data-mega-close]', { x: 0, y: 0 });
      }
    },
    { scope, dependencies: [active] }
  );

  // The close button chases the pointer over the dimmed side of the page.
  const followPointer = (event: PointerEvent<HTMLDivElement>) => {
    const button = closeButton.current;

    if (event.pointerType !== 'mouse' || !button) {
      return;
    }

    follow.current ??= {
      x: gsap.quickTo(button, 'x', { duration: 0.5, ease: 'power3.out' }),
      y: gsap.quickTo(button, 'y', { duration: 0.5, ease: 'power3.out' })
    };

    const area = event.currentTarget.getBoundingClientRect();
    follow.current.x(event.clientX - area.left - (button.offsetLeft + button.offsetWidth / 2));
    follow.current.y(event.clientY - area.top - (button.offsetTop + button.offsetHeight / 2));
  };

  const returnHome = () => {
    follow.current?.x(0);
    follow.current?.y(0);
  };

  return (
    <div
      ref={scope}
      data-testid="mega-menu"
      className="pointer-events-none absolute inset-x-0 top-0 hidden h-svh lg:block"
    >
      <div
        data-testid="mega-menu-overlay"
        data-mega-overlay
        onClick={onClose}
        onPointerMove={followPointer}
        onPointerLeave={returnHome}
        className="pointer-events-auto invisible absolute inset-y-0 left-0 z-20 w-[calc(100%-var(--menu-w))] cursor-pointer bg-ink/55 opacity-0"
      >
        <button
          ref={closeButton}
          data-testid="mega-menu-close"
          data-mega-close
          type="button"
          onClick={onClose}
          aria-label={t('common.close')}
          className="absolute top-[calc((var(--rail-height)-3.5rem)/2)] right-[var(--gutter)] grid size-14 place-items-center rounded-[14px] bg-paper text-ink"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div
        id={panelId}
        data-testid="mega-menu-panel"
        data-mega-panel
        inert={!active}
        className="pointer-events-auto invisible absolute inset-y-0 right-0 w-[var(--menu-w)] overflow-hidden bg-paper px-[var(--gutter)] pt-[calc(var(--rail-height)+5svh)] pb-10 opacity-0"
      >
        {panels.map((panel) => (
          <section
            key={panel.key}
            data-testid={`mega-menu-section-${panel.key}`}
            data-mega-section={panel.key}
            hidden={panel.key !== (active ?? displayed)}
            aria-label={t(`nav.${panel.key}`)}
            className={
              panel.key === 'areas'
                ? 'grid h-full grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10'
                : 'flex h-full flex-col'
            }
          >
            {/* The links take what height is left and scroll on a short screen, so the case studies
                always stand at the same distance from the foot of the panel in every section. */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <ul className={`grid gap-x-10 ${panel.columns === 2 ? 'grid-cols-2' : ''}`}>
                {panel.links.map((link) => (
                  <li key={link.id} data-mega-item>
                    <Link
                      data-testid={`mega-menu-link-${link.id}`}
                      href={link.href}
                      onClick={onClose}
                      {...(panel.key === 'areas' && {
                        onPointerEnter: () => setHotArea(link.id),
                        onPointerLeave: () => setHotArea(null),
                        onFocus: () => setHotArea(link.id),
                        onBlur: () => setHotArea(null)
                      })}
                      className={`group font-heading flex min-h-12 items-center justify-between gap-6 py-1.5 text-[length:var(--text-statement)] leading-tight font-semibold tracking-[-0.01em] transition-colors duration-200 hover:text-royal ${
                        hotArea === link.id ? 'text-royal' : ''
                      }`}
                    >
                      {link.label}
                      <ChevronRight
                        aria-hidden="true"
                        className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div data-mega-item className="mt-6">
                <Link
                  data-testid={`mega-menu-all-${panel.key}`}
                  href={panel.allHref}
                  onClick={onClose}
                  className="group inline-flex min-h-11 items-center gap-2 text-[length:var(--text-small)] font-semibold underline underline-offset-4"
                >
                  {t(`nav.all.${panel.key}`)}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                {panel.key === 'areas' && (
                  <p className="mt-6 text-[length:var(--text-small)] font-semibold text-slate">
                    {t('common.servicingAuckland')}
                  </p>
                )}
              </div>
            </div>

            {panel.key === 'areas' ? (
              <div data-mega-item className="min-h-0">
                <AreasMap hot={hotArea} onHot={setHotArea} onNavigate={onClose} />
              </div>
            ) : (
              <div className="shrink-0 pt-10">
                <p data-mega-item className="mb-4 text-[length:var(--text-small)] font-semibold text-slate">
                  {t('nav.caseStudies')}
                </p>
                <ul className="grid grid-cols-3 gap-3">
                  {panel.cards.map((card, index) => (
                    <li key={card.id} data-mega-item className="flex">
                      <MenuCard
                        card={card}
                        index={index}
                        label={t('nav.caseStudy')}
                        sizes="(min-width: 1360px) 15vw, 210px"
                        onNavigate={onClose}
                        className="w-full"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
