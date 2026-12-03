'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EXPO_OUT = 'expo.out';

// Section entrances. Content is visible without script;
// the from-states are only applied here, and nothing runs under reduced motion.
export function MotionLayer() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const sections = gsap.utils.toArray<HTMLElement>('main section:not([data-scene])');

      sections.forEach((section) => {
        const trigger = { trigger: section, start: 'top 85%', once: true };

        const headings = section.querySelectorAll('h2');
        gsap.from(headings, { yPercent: 40, opacity: 0, duration: 0.9, ease: EXPO_OUT, scrollTrigger: trigger });

        const pictures = section.querySelectorAll<HTMLElement>('[data-picture]');
        pictures.forEach((picture) => {
          gsap.fromTo(
            picture,
            { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.3,
              ease: 'power3.out',
              scrollTrigger: { trigger: picture, start: 'top 90%', once: true }
            }
          );
        });

        const rows = section.querySelectorAll('[data-rows] > *');
        if (rows.length) {
          gsap.from(rows, {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.06,
            scrollTrigger: { trigger: rows[0], start: 'top 90%', once: true }
          });
        }

        const text = section.querySelectorAll('[data-text]');
        if (text.length) {
          gsap.from(text, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            ease: EXPO_OUT,
            stagger: 0.08,
            delay: 0.1,
            scrollTrigger: trigger
          });
        }
      });
    });

    return () => media.revert();
  });

  return null;
}
