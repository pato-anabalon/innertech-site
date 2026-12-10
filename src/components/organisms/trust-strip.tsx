'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Star } from 'lucide-react';
import { useRef, type CSSProperties } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type TrustFigure = {
  id: string;
  value: number;
  // Where the count starts, if not from nought.
  from?: number;
  decimals?: number;
  label: string;
  href?: string;
  stars?: number;
};

type TrustStripProps = {
  heading: string;
  figures: TrustFigure[];
  // A line of plain facts under the figures (who owns the business, where it works).
  note?: string;
};

const format = (value: number, decimals = 0) => value.toFixed(decimals);

// The separators take the hero's line colours (orange, blue, sky), each pulsing at its own pace.
const lines: CSSProperties[] = [
  { '--line': '#f68a21', '--pulse': '3.4s', '--pulse-delay': '0s' },
  { '--line': '#2e6bff', '--pulse': '4.2s', '--pulse-delay': '1.1s' },
  { '--line': '#73b8ff', '--pulse': '3.8s', '--pulse-delay': '0.5s' }
] as Record<string, string>[];

// The proof under the hero, in four figures. The page is written with the final numbers, so
// they read correctly without script; with motion allowed, the figures rise in one after another
// and each number counts up to its value, the stars landing as the rating arrives.
export function TrustStrip({ heading, figures, note }: TrustStripProps) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = scope.current;

      if (!section) {
        return;
      }

      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = { trigger: section, start: 'top 85%', once: true };
        const items = gsap.utils.toArray<HTMLElement>('[data-trust-item]', section);

        gsap.from(items, { y: 32, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1, scrollTrigger: trigger });
        gsap.from(gsap.utils.toArray('[data-trust-line]', section), {
          scaleY: 0,
          transformOrigin: 'top',
          duration: 1.2,
          ease: 'power3.inOut',
          stagger: 0.12,
          delay: 0.2,
          scrollTrigger: trigger
        });

        items.forEach((item, index) => {
          const number = item.querySelector<HTMLElement>('[data-count]');
          const figure = figures[index];

          if (number && figure) {
            const count = { value: figure.from ?? 0 };
            number.textContent = format(count.value, figure.decimals);

            gsap.to(count, {
              value: figure.value,
              duration: 1.8,
              delay: 0.15 + index * 0.1,
              ease: 'power3.out',
              onUpdate: () => {
                number.textContent = format(count.value, figure.decimals);
              },
              scrollTrigger: trigger
            });
          }

          const stars = item.querySelectorAll('[data-star]');
          if (stars.length) {
            gsap.from(stars, {
              scale: 0,
              rotate: -45,
              duration: 0.6,
              ease: 'back.out(2.4)',
              stagger: 0.08,
              delay: 0.5 + index * 0.1,
              scrollTrigger: trigger
            });
          }
        });
      });

      return () => media.revert();
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      data-testid="trust-strip"
      data-scene
      aria-labelledby="trust-heading"
      className="bg-white text-ink"
    >
      <div className="scene-frame py-[clamp(64px,8vw,120px)]">
        <h2 id="trust-heading" className="sr-only">
          {heading}
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {figures.map((figure, index) => {
            const label = figure.href ? (
              <a
                href={figure.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-start gap-1.5 underline-offset-4 hover:underline"
              >
                {figure.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-[0.2em] size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ) : (
              figure.label
            );

            return (
              <li data-testid={`trust-strip-figure-${figure.id}`} data-trust-item key={figure.id} className="relative">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    data-trust-line
                    style={lines[(index - 1) % lines.length]}
                    // On phones the figures sit two to a row, so only the second of each pair has a line.
                    className={`light-line absolute -top-2 -bottom-2 -left-3 w-px overflow-hidden lg:-left-5 ${
                      index % 2 === 0 ? 'hidden lg:block' : ''
                    }`}
                  />
                )}
                <p className="flex items-end gap-3">
                  <span className="sr-only">{format(figure.value, figure.decimals)}</span>
                  <span
                    aria-hidden="true"
                    data-count
                    data-testid={`trust-strip-value-${figure.id}`}
                    className="font-display tabular text-[clamp(2.75rem,5.6vw,5.5rem)] leading-none text-navy [text-box:trim-both_cap_alphabetic]"
                  >
                    {format(figure.value, figure.decimals)}
                  </span>
                  {figure.stars ? (
                    <span aria-hidden="true" className="mb-0.5 flex gap-0.5 text-orange">
                      {Array.from({ length: figure.stars }, (_, star) => (
                        <Star key={star} data-star className="size-3.5 fill-current lg:size-4" />
                      ))}
                    </span>
                  ) : null}
                </p>
                <p
                  data-testid={`trust-strip-label-${figure.id}`}
                  className="mt-5 max-w-[24ch] text-[length:var(--text-small)] leading-snug font-semibold lg:mt-6 lg:text-base"
                >
                  {label}
                </p>
              </li>
            );
          })}
        </ul>
        {note && (
          <p
            data-testid="trust-strip-note"
            className="mt-12 flex items-center gap-3 text-[length:var(--text-small)] font-semibold text-slate lg:mt-16"
          >
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-orange" />
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
