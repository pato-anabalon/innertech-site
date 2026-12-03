'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';

import { BrandMark } from '@/components/atoms/brand-mark';
import { siteConfig } from '@/data/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// What it costs, set as the quote a client receives: a sheet of paper whose lines are the pricing
// policy (nothing to pay for the visit or the quote, half up front on acceptance), stamped FREE.
// Beside it, the two other kinds of job in short. With motion allowed, the sheet comes up as the
// section arrives, its lines are written in one after another and the stamp lands last.
export function QuoteSheet() {
  const t = useTranslations('home');
  const scope = useRef<HTMLElement>(null);
  const { phones, businessIdentity, nzbn } = siteConfig;

  const lines = [
    { id: 'visit', item: t('sheet.siteVisit'), value: '$0.00' },
    { id: 'quote', item: t('sheet.quote'), value: '$0.00' },
    { id: 'diagnosis', item: t('sheet.diagnosis'), value: t('sheet.included') },
    { id: 'deposit', item: t('sheet.deposit'), value: '50%' }
  ];

  const notes = [
    { id: 'repairs', title: t('sheet.repairs'), value: t('sheet.perJob'), detail: t('sheet.repairsDetail') },
    { id: 'servicing', title: t('sheet.servicing'), value: t('sheet.sixMonths'), detail: t('sheet.servicingDetail') }
  ];

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: '[data-quote-paper]', start: 'top 75%', once: true };

        gsap
          .timeline({ scrollTrigger })
          .from('[data-quote-paper]', { y: 80, rotate: 3, opacity: 0, duration: 1, ease: 'expo.out' })
          .from(
            '[data-quote-line]',
            { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.55, ease: 'power2.out', stagger: 0.14 },
            '-=0.45'
          )
          .from('[data-quote-total]', { y: 12, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.1')
          .from(
            '[data-quote-stamp]',
            { scale: 1.9, rotate: -24, opacity: 0, duration: 0.55, ease: 'back.out(2.2)' },
            '+=0.1'
          );

        gsap.from('[data-quote-note]', {
          y: 32,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '[data-quote-notes]', start: 'top 85%', once: true }
        });
      });

      return () => media.revert();
    },
    { scope }
  );

  return (
    <section ref={scope} data-testid="quote-sheet" aria-labelledby="sheet-heading" className="bg-stone text-ink">
      <div className="scene-frame grid gap-14 py-[var(--section-gap)] lg:grid-cols-[1fr_minmax(0,560px)] lg:items-center lg:gap-16">
        <div>
          <h2
            data-testid="quote-sheet-heading"
            id="sheet-heading"
            className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {t('sheetHeading')}
          </h2>
          <p data-testid="quote-sheet-note" data-text className="mt-5 max-w-[40ch] text-[length:var(--text-lead)]">
            {t('sheetNote')}
          </p>

          {/* Frosted glass needs something behind it: three pieces of the mark, lying under the cards. */}
          <div className="relative mt-12 lg:mt-16">
            <span
              aria-hidden="true"
              className="absolute top-[18%] left-[12%] size-24 rounded-full bg-orange lg:size-32"
            />
            <span aria-hidden="true" className="absolute -top-6 left-[46%] h-36 w-16 bg-periwinkle lg:h-44 lg:w-20" />
            <svg
              aria-hidden="true"
              viewBox="0 0 30 30"
              className="absolute right-[6%] bottom-[-10%] size-28 fill-royal lg:size-36"
            >
              <polygon points="0,30 30,0 30,30" />
            </svg>

            <ul data-testid="quote-sheet-notes" data-quote-notes className="relative grid gap-4 sm:grid-cols-2">
              {notes.map((note) => (
                <li
                  data-testid={`quote-sheet-note-${note.id}`}
                  data-quote-note
                  key={note.id}
                  className="rounded-[22px] bg-white/45 p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.9)] ring-1 ring-white/70 backdrop-blur-xl backdrop-saturate-150 lg:p-7"
                >
                  <h3 className="text-[length:var(--text-small)] font-semibold tracking-[0.14em] text-slate uppercase">
                    {note.title}
                  </h3>
                  <p className="font-heading mt-4 text-[length:var(--text-statement)] leading-tight font-semibold">
                    {note.value}
                  </p>
                  <p className="mt-2 leading-snug">{note.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The quote itself: a sheet of paper, turned a little as if just put down on the desk. */}
        <div
          data-testid="quote-sheet-paper"
          data-quote-paper
          className="relative -rotate-1 rounded-[6px] bg-white px-6 pt-7 pb-8 sm:px-10 sm:pt-10 sm:pb-12"
        >
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-3">
              <BrandMark testId="quote-sheet-mark" className="h-9 w-auto text-navy" />
              <p className="text-[0.75rem] leading-snug text-slate">
                {businessIdentity}
                <br />
                NZBN {nzbn}
              </p>
            </div>
            <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-none text-navy">
              {t('sheet.docTitle')}
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[length:var(--text-small)]">
            <dt className="text-slate">{t('sheet.preparedFor')}</dt>
            <dd className="font-semibold">{t('sheet.you')}</dd>
            <dt className="text-slate">{t('sheet.scope')}</dt>
            <dd className="font-semibold">{t('sheet.newGates')}</dd>
          </dl>

          <div className="mt-8 flex justify-between bg-stone px-3 py-2 text-[0.75rem] font-semibold tracking-[0.14em] text-slate uppercase">
            <span>{t('sheet.item')}</span>
            <span>{t('sheet.price')}</span>
          </div>
          <ul data-testid="quote-sheet-lines">
            {lines.map((line) => (
              <li
                data-testid={`quote-sheet-line-${line.id}`}
                data-quote-line
                key={line.id}
                className="flex items-baseline justify-between gap-6 px-3 py-4 odd:bg-paper/60"
              >
                <span>{line.item}</span>
                <span className="tabular font-semibold whitespace-nowrap">{line.value}</span>
              </li>
            ))}
          </ul>

          <div
            data-quote-total
            className="mt-4 flex items-baseline justify-between gap-6 bg-navy px-3 py-4 text-paper sm:px-4"
          >
            <span className="font-semibold">{t('sheet.dueToday')}</span>
            <span className="font-display tabular text-[clamp(1.75rem,3.4vw,2.5rem)] leading-none">$0.00</span>
          </div>

          <p className="mt-8 text-[0.8125rem] leading-snug text-slate">
            {t('sheet.hours')} · {t('sheet.afterHours', { phone: '' })}
            <a href={phones.afterHours.href} className="tabular font-semibold text-ink underline underline-offset-4">
              {phones.afterHours.display}
            </a>
          </p>

          {/* The rubber stamp, inked in the brand's orange. */}
          <div
            data-testid="quote-sheet-stamp"
            data-quote-stamp
            aria-hidden="true"
            className="absolute right-4 bottom-28 rotate-[-8deg] rounded-[10px] px-4 py-2 text-center text-orange ring-[3px] ring-orange mix-blend-multiply sm:right-8 sm:bottom-32"
          >
            <span className="font-display block text-[clamp(2rem,4vw,3rem)] leading-none">{t('sheet.stamp')}</span>
            <span className="mt-1 block text-[0.6875rem] font-semibold tracking-[0.18em] uppercase">
              {t('sheet.stampDetail')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
