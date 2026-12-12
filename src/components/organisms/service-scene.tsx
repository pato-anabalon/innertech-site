'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';

import { Photo } from '@/components/atoms/photo';
import { FolderCard } from '@/components/molecules/folder-card';
import type { PhotoId } from '@/data/media';
import { servicePath } from '@/data/services';
import { Link } from '@/i18n/navigation';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type SceneItem = { slug: string; name: string; detail: string; photo: PhotoId };

type ServiceSceneProps = {
  heading: string;
  allLabel: string;
  items: SceneItem[];
  backdrop: PhotoId;
};

// The services as a row of large folders over one dimmed photograph. On desktop the stage holds
// still while the reader scrolls and the row travels sideways through a window three folders wide,
// settling on each folder in turn; folders fade out at one side of the window and in at the other.
// On phones (and with reduced motion) the row simply scrolls sideways under the thumb.
const VISIBLE = 3;
const HOVER_REST_MS = 150;
export function ServiceScene({ heading, allLabel, items, backdrop }: ServiceSceneProps) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = scope.current;
      const track = section?.querySelector<HTMLElement>('[data-scene-track]');

      if (!section || !track) {
        return;
      }

      const media = gsap.matchMedia();

      media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = track.children;
        // From the first folder to the one that starts the last full window.
        const distance = () =>
          (cards[Math.max(0, cards.length - VISIBLE)] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
        const steps = Math.max(1, cards.length - VISIBLE);
        // The section is as tall as the sideways journey, plus the screen the stage itself fills.
        const fit = () => {
          section.style.height = `${distance() + window.innerHeight}px`;
        };

        // While the row is moving the folders ignore the pointer, so a resting mouse does not set off
        // each one's hover as it passes underneath; they answer again once the row settles.
        let settle: number | undefined;
        const moving = () => {
          track.style.pointerEvents = 'none';
          window.clearTimeout(settle);
          settle = window.setTimeout(() => {
            track.style.pointerEvents = '';
          }, HOVER_REST_MS);
        };

        gsap.set(track, { overflow: 'visible' });
        fit();

        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          onUpdate: moving,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            snap: { snapTo: 1 / steps, duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: 'power2.inOut' },
            invalidateOnRefresh: true,
            onRefreshInit: fit
          }
        });

        return () => {
          window.clearTimeout(settle);
          track.style.pointerEvents = '';
          section.style.height = '';
        };
      });

      return () => media.revert();
    },
    { scope }
  );

  return (
    <section ref={scope} data-testid="service-scene" data-scene aria-labelledby="services-heading" className="relative">
      <div
        data-testid="service-scene-stage"
        className="relative flex flex-col overflow-hidden bg-navy py-[var(--section-gap)] text-paper lg:sticky lg:top-0 lg:h-svh lg:justify-center lg:py-0 lg:pt-[var(--rail-height)]"
      >
        <Photo id={backdrop} sizes="100vw" />
        <div className="absolute inset-0 bg-ink/70" />

        <div
          data-testid="service-scene-copy"
          className="scene-frame relative flex flex-wrap items-end justify-between gap-x-8 gap-y-4"
        >
          <h2
            data-testid="service-scene-heading"
            id="services-heading"
            className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {heading}
          </h2>
          <Link
            data-testid="service-scene-all"
            href="/services"
            className="group inline-flex min-h-11 items-center gap-2 text-[length:var(--text-small)] font-semibold underline underline-offset-4"
          >
            {allLabel}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* The window: three folders wide on desktop, its edges fading to nothing. */}
        <div className="relative mt-8 lg:mx-auto lg:mt-[5svh] lg:w-[var(--scene-window)] lg:overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent,#000_var(--scene-fade),#000_calc(100%_-_var(--scene-fade)),transparent)]">
          <ol
            data-testid="service-scene-track"
            data-scene-track
            className="flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pb-2 [scrollbar-width:none] lg:scroll-px-[var(--scene-fade)] lg:gap-[var(--scene-gap)] lg:px-[var(--scene-fade)] lg:will-change-transform"
          >
            {items.map((item, index) => (
              <li key={item.slug} className="shrink-0 snap-start last:pr-[var(--gutter)] lg:last:pr-0">
                <FolderCard
                  size="feature"
                  href={servicePath(item.slug)}
                  number={index + 1}
                  title={item.name}
                  detail={item.detail}
                  photo={item.photo}
                  photoSizes="(min-width: 1024px) 28vw, 80vw"
                  testId={`service-scene-card-${item.slug}`}
                  className="w-[min(80vw,360px)] lg:w-[var(--scene-card)]"
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
