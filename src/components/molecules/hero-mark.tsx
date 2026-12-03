'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

export const HERO_READY_EVENT = 'innertech:hero-ready';
const LOOP_EVERY_SECONDS = 20;

// The brand mark above the hero word. It assembles when the gate has opened (the same build as the
// preloader) and every 20 seconds takes itself apart and builds again.
export function HeroMark({ className = 'self-start text-navy' }: { className?: string }) {
  const scope = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = scope.current;

      if (!svg) {
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Resolved against this svg: the callbacks below run later, outside the GSAP context.
      const part = gsap.utils.selector(svg);

      // Inside the loop the build must not render its start state until it actually plays.
      const build = (immediateRender = true) =>
        gsap
          .timeline()
          .fromTo(
            part('[data-mark-post]'),
            { scaleY: 0 },
            { scaleY: 1, duration: 0.7, ease: 'expo.out', immediateRender }
          )
          .fromTo(
            part('[data-mark-dot]'),
            { y: -60, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', immediateRender },
            0.15
          )
          .fromTo(
            part('[data-mark-triangle]'),
            { clipPath: 'inset(0% 100% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.out', immediateRender },
            0.45
          )
          .fromTo(
            part('[data-mark-stem]'),
            { scaleY: 0 },
            { scaleY: 1, duration: 0.6, ease: 'expo.out', immediateRender },
            0.55
          )
          .fromTo(
            part('[data-mark-arm]'),
            { rotate: -90 },
            { rotate: 0, duration: 0.9, ease: 'power3.inOut', immediateRender },
            0.8
          );

      // Taking it apart runs the build backwards and quicker: the barrier lifts first, the dot leaves last.
      const takeApart = () =>
        gsap
          .timeline()
          .to(part('[data-mark-arm]'), { rotate: -90, duration: 0.5, ease: 'power3.inOut' })
          .to(part('[data-mark-stem]'), { scaleY: 0, duration: 0.35, ease: 'power2.in' }, 0.3)
          .to(
            part('[data-mark-triangle]'),
            { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.35, ease: 'power2.in' },
            0.4
          )
          .to(part('[data-mark-post]'), { scaleY: 0, duration: 0.35, ease: 'power2.in' }, 0.5)
          .to(part('[data-mark-dot]'), { y: -60, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, 0.5);

      let loop: gsap.core.Timeline | undefined;

      const start = () => {
        gsap.set(svg, { autoAlpha: 1 });

        if (reduced) {
          return;
        }

        build();
        loop = gsap
          .timeline({ repeat: -1, repeatDelay: LOOP_EVERY_SECONDS, delay: LOOP_EVERY_SECONDS })
          .add(takeApart())
          .add(build(false), '+=0.2');
      };

      if (document.documentElement.dataset.heroReady) {
        start();
      } else {
        window.addEventListener(HERO_READY_EVENT, start, { once: true });
      }

      return () => {
        window.removeEventListener(HERO_READY_EVENT, start);
        loop?.kill();
      };
    },
    { scope }
  );

  return (
    <svg
      ref={scope}
      data-testid="hero-mark"
      data-hero-mark
      viewBox="0 0 120 87"
      className={`h-14 w-auto overflow-visible lg:h-20 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <circle data-mark-dot cx="15" cy="15" r="13.5" fill="#F68A21" />
      <rect
        data-mark-post
        x="0"
        y="30"
        width="30"
        height="57"
        fill="#9DAED8"
        style={{ transformOrigin: '15px 87px' }}
      />
      <polygon data-mark-triangle points="30,30 60,0 60,30" fill="#2D3D97" />
      <rect
        data-mark-stem
        x="60"
        y="30"
        width="30"
        height="57"
        fill="currentColor"
        style={{ transformOrigin: '75px 87px' }}
      />
      <polygon
        data-mark-arm
        points="60,30 90,0 120,0 120,30"
        fill="currentColor"
        style={{ transformOrigin: '75px 30px' }}
      />
    </svg>
  );
}
