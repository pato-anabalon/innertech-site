'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';

import { GateSign } from '@/components/molecules/gate-sign';
import { HERO_READY_EVENT } from '@/components/molecules/hero-mark';

gsap.registerPlugin(useGSAP, SplitText);

const SEEN_KEY = 'innertech:gate-intro';
const SLATS = 26;
const MIN_LOAD_SECONDS = 1.4;
const MAX_LOAD_SECONDS = 4;

// Tells the hero mark (and anything else waiting) that the gate has opened.
const announceReady = () => {
  document.documentElement.dataset.heroReady = '1';
  window.dispatchEvent(new Event(HERO_READY_EVENT));
};

const readSeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Private mode or blocked storage: the intro simply plays again next time.
  }
};

// Resolves when the hero picture and the fonts are ready, whichever way the page was loaded.
const whenHeroReady = () => {
  const image = document.querySelector<HTMLImageElement>('[data-hero-photo] img');
  const imageReady =
    image && !image.complete
      ? new Promise<void>((resolve) => {
          image.addEventListener('load', () => resolve(), { once: true });
          image.addEventListener('error', () => resolve(), { once: true });
        })
      : Promise.resolve();

  return Promise.all([imageReady, document.fonts?.ready ?? Promise.resolve()]);
};

// The Nodo seal for Innertech: a sliding gate stands closed over the whole hero while the brand mark
// assembles and the page loads, then runs along its track to open it. Afterwards a gate remote in the
// corner closes and opens it again.
export function HeroGate({ quoteHref }: { quoteHref: string }) {
  const t = useTranslations('hero');
  const scope = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);
  const [ready, setReady] = useState(false);

  useGSAP(
    () => {
      const root = document.documentElement;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const seen = readSeen();
      // The hero's light field, the giant word and the copy panel live outside this component's scope.
      const heroPhoto = document.querySelector('[data-hero-photo]');
      const heroPanel = document.querySelector('[data-hero-panel]');

      const finish = () => {
        root.style.removeProperty('overflow');
        // Pin the cleared state inline so the pre-paint blur rule cannot come back.
        gsap.set(heroPhoto, { filter: 'blur(0px) grayscale(0%)', opacity: 1 });
        gsap.set('[data-gate-loader]', { display: 'none' });
        markSeen();
        setReady(true);
      };

      if (reduced) {
        gsap.set('[data-gate]', { xPercent: 101 });
        gsap.set(['[data-gate-remote]', heroPanel], { autoAlpha: 1, y: 0 });
        gsap.set(heroPhoto, { filter: 'blur(0px) grayscale(0%)', opacity: 1 });
        gsap.set(document.querySelector('[data-gate-word]'), { autoAlpha: 1 });
        announceReady();
        finish();
        return;
      }

      root.style.overflow = 'hidden';

      // Wave colour shift: each letter rises in turn, arriving orange and settling into the navy of the wordmark.
      let split: SplitText | undefined;
      const waveIn = () => {
        const word = document.querySelector<HTMLElement>('[data-gate-word]');

        if (!word) {
          return;
        }

        announceReady();
        split = SplitText.create(word, { type: 'chars' });
        gsap.set(word, { autoAlpha: 1 });
        gsap.from(split.chars, {
          yPercent: 45,
          color: '#F68A21',
          opacity: 0,
          stagger: { each: 0.04, from: 'start' },
          duration: 0.6,
          ease: 'sine.out'
        });
      };

      const opening = gsap.timeline({ paused: true, onComplete: finish });
      opening
        .to('[data-gate-loader-content]', { y: -24, autoAlpha: 0, duration: 0.45, ease: 'power2.in' })
        .to('[data-gate]', { xPercent: 101, duration: seen ? 1.1 : 1.4, ease: 'power3.inOut' }, seen ? 0 : '-=0.1')
        .fromTo(heroPhoto, { scale: 1.14 }, { scale: 1, duration: 2, ease: 'expo.out' }, '<')
        // While the gate is shut the view behind it is blurred and dimmed; it clears as the gate runs.
        .fromTo(
          heroPhoto,
          { filter: 'blur(16px) grayscale(100%)', opacity: 0.5 },
          { filter: 'blur(0px) grayscale(0%)', opacity: 1, duration: 1.3, ease: 'power2.out' },
          '<'
        )
        .to('[data-gate-loader]', { autoAlpha: 0, duration: 0.9, ease: 'power2.out' }, '<')
        .add(waveIn, '<0.6')
        .fromTo(heroPanel, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out' }, '<')
        .fromTo(
          '[data-gate-remote]',
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out' },
          '<0.3'
        );

      if (seen) {
        gsap.set('[data-gate-loader-content]', { autoAlpha: 0 });
        opening.play();
        return () => {
          root.style.removeProperty('overflow');
          split?.revert();
        };
      }

      // The brand mark assembles: the dot drops, the post rises, the triangle slides in, the arm lowers like a barrier.
      const counter = { value: 0 };
      const counterEl = scope.current?.querySelector('[data-gate-count]');
      const assemble = gsap.timeline();
      assemble
        .fromTo('[data-mark-post]', { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'expo.out' })
        .fromTo(
          '[data-mark-dot]',
          { y: -260, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out' },
          0.15
        )
        .fromTo(
          '[data-mark-triangle]',
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.out' },
          0.45
        )
        .fromTo('[data-mark-stem]', { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'expo.out' }, 0.55)
        .fromTo('[data-mark-arm]', { rotate: -90 }, { rotate: 0, duration: 0.9, ease: 'power3.inOut' }, 0.8)
        .from('[data-gate-meta]', { y: 16, autoAlpha: 0, duration: 0.6, ease: 'expo.out', stagger: 0.08 }, 0.3);

      const climb = (to: number, duration: number) =>
        gsap.to(counter, {
          value: to,
          duration,
          ease: 'power2.out',
          onUpdate: () => {
            if (counterEl) counterEl.textContent = String(Math.round(counter.value)).padStart(3, '0');
          }
        });

      climb(82, MIN_LOAD_SECONDS);

      const loaded = whenHeroReady();
      const minimum = new Promise((resolve) => setTimeout(resolve, MIN_LOAD_SECONDS * 1000));
      const maximum = new Promise((resolve) => setTimeout(resolve, MAX_LOAD_SECONDS * 1000));

      Promise.race([Promise.all([loaded, minimum]), maximum]).then(() => {
        climb(100, 0.5).then(() => {
          assemble.progress(1);
          opening.play();
        });
      });

      return () => {
        root.style.removeProperty('overflow');
        split?.revert();
      };
    },
    { scope }
  );

  const toggle = () => {
    const next = !open;
    setOpen(next);
    gsap.to('[data-gate]', {
      xPercent: next ? 101 : 0,
      duration: 1.4,
      delay: next ? 0.2 : 0,
      ease: 'power3.inOut',
      overwrite: true
    });
    // Once the gate is shut the warning sign drops onto it and swings to rest; it comes off before the gate opens.
    gsap.fromTo(
      '[data-gate-sign]',
      next ? { autoAlpha: 1 } : { autoAlpha: 0, y: -48, rotate: -9 },
      next
        ? { autoAlpha: 0, y: -32, rotate: 5, duration: 0.3, ease: 'power2.in', overwrite: true }
        : { autoAlpha: 1, y: 0, rotate: 0, duration: 1.5, delay: 1.2, ease: 'elastic.out(1, 0.4)', overwrite: true }
    );
    // The view behind the gate blurs and dims as it closes, the same state as during the preloader.
    gsap.to('[data-hero-photo]', {
      filter: next ? 'blur(0px) grayscale(0%)' : 'blur(16px) grayscale(100%)',
      opacity: next ? 1 : 0.5,
      duration: 1.4,
      ease: 'power3.inOut',
      overwrite: 'auto'
    });
    // The words behind it soften too, so the closed gate reads as the front layer.
    gsap.to('[data-hero-copy]', {
      filter: next ? 'blur(0px)' : 'blur(6px)',
      opacity: next ? 1 : 0.45,
      duration: 1.4,
      ease: 'power3.inOut',
      overwrite: 'auto'
    });
    gsap.fromTo('[data-gate-led]', { opacity: 1 }, { opacity: 0.25, duration: 0.12, repeat: 5, yoyo: true });
  };

  return (
    <div data-testid="hero-gate" ref={scope} className="pointer-events-none absolute inset-0 overflow-hidden">
      <noscript>
        <style>{'[data-gate],[data-gate-loader]{display:none!important}'}</style>
      </noscript>

      {/* The gate: vertical slats in a frame, sliding along the bottom track. */}
      <div
        data-testid="hero-gate-gate"
        data-gate
        aria-hidden="true"
        className="absolute inset-0 z-30 flex flex-col bg-transparent will-change-transform"
      >
        <div className="h-[3svh] bg-steel" />
        <div data-testid="hero-gate-slats" className="flex flex-1 justify-between bg-transparent">
          {Array.from({ length: SLATS }, (_, index) => (
            <span key={index} className="h-full w-[2.6%] bg-steel" />
          ))}
        </div>
        <div className="h-[4svh] bg-steel" />
      </div>

      <div className="absolute inset-0 z-[32] grid place-items-center [&>*]:origin-top">
        <GateSign quoteHref={quoteHref} />
      </div>

      <div
        data-testid="hero-gate-loader"
        data-gate-loader
        role="status"
        aria-label={t('loading')}
        className="absolute inset-0 z-[35] bg-black/55 text-paper"
      >
        <div data-gate-loader-content className="frame absolute inset-0">
          <div className="absolute inset-0 grid place-items-center">
            <svg
              data-testid="hero-gate-loader-mark"
              viewBox="0 0 120 87"
              className="w-[min(56vw,340px)] overflow-visible"
              aria-hidden="true"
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
                fill="#F4F4F1"
                style={{ transformOrigin: '75px 87px' }}
              />
              <polygon
                data-mark-arm
                points="60,30 90,0 120,0 120,30"
                fill="#F4F4F1"
                style={{ transformOrigin: '75px 30px' }}
              />
            </svg>
          </div>

          <p
            data-testid="hero-gate-loader-counter"
            data-gate-meta
            className="font-display tabular absolute bottom-[calc(var(--gutter)+var(--action-bar-height))] lg:bottom-[var(--gutter)] left-[var(--gutter)] text-[length:var(--text-title)] leading-none"
          >
            <span data-gate-count>000</span>
          </p>
          <p
            data-testid="hero-gate-loader-line"
            data-gate-meta
            className="absolute right-[var(--gutter)] bottom-[calc(var(--gutter)+var(--action-bar-height))] lg:bottom-[var(--gutter)] max-w-[24ch] text-right text-[length:var(--text-small)]"
          >
            {t('loaderLine')}
          </p>
        </div>
      </div>

      <button
        data-testid="hero-gate-remote"
        type="button"
        data-gate-remote
        onClick={toggle}
        disabled={!ready}
        aria-pressed={!open}
        className={`group pointer-events-auto absolute right-[var(--gutter)] bottom-[calc(var(--gutter)+var(--action-bar-height))] lg:bottom-[var(--gutter)] z-40 flex items-center gap-4 text-paper`}
      >
        <span
          data-testid="hero-gate-remote-label"
          className="hidden translate-x-2 rounded-full bg-white/12 px-4 py-2 text-right text-[length:var(--text-small)] font-semibold opacity-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ring-1 ring-white/25 backdrop-blur-md transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
        >
          {open ? t('closeGate') : t('openGate')}
        </span>
        <span className="sr-only sm:hidden">{open ? t('closeGate') : t('openGate')}</span>
        {/* A gate remote: a dark fob with one round button and a status light. */}
        <span
          data-testid="hero-gate-remote-fob"
          className="relative flex h-12 w-8 flex-col items-center justify-between rounded-[11px] bg-ink px-1 pt-1.5 pb-1.5 ring-[1.5px] ring-paper/60 transition-[transform,box-shadow] duration-200 group-hover:ring-paper group-active:scale-95 lg:h-16 lg:w-10 lg:rounded-[14px] lg:pt-2 lg:pb-2"
        >
          <span
            data-testid="hero-gate-remote-led"
            data-gate-led
            className={`size-1.5 rounded-full ${open ? 'bg-periwinkle' : 'bg-orange'}`}
          />
          <span className="grid size-5 place-items-center rounded-full bg-orange transition-transform duration-150 group-hover:scale-105 group-active:scale-90 lg:size-6">
            <span className="size-1.5 rounded-full bg-ink/25 lg:size-2" />
          </span>
        </span>
      </button>
    </div>
  );
}
