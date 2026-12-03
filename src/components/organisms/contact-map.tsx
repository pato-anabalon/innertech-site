'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type CSSProperties, useRef, useSyncExternalStore } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { areas } from '@/data/areas';
import map from '@/data/auckland-map.json';
import { siteConfig } from '@/data/site';
import { Link } from '@/i18n/navigation';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The coastlines that carry a travelling pulse of light (the longest ones), and their colours.
const PULSED = 8;
const COLOURS = ['#73b8ff', '#f68a21', '#2e6bff', '#9daed8'];

// Zones whose name sits to the left of their point, where the right would run into a neighbour.
const labelLeft = new Set(['west-auckland']);

type Status = 'open' | 'today' | 'tomorrow' | 'monday';

// Whether the office is open right now, in Auckland time, or when it next opens.
const currentStatus = (): Status => {
  const parts = new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23'
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  const day = part('weekday');
  const minutes = Number(part('hour')) * 60 + Number(part('minute'));
  const [opens, closes] = [siteConfig.hours.opens, siteConfig.hours.closes].map((time) => {
    const [hours, mins] = time.split(':').map(Number);
    return hours * 60 + mins;
  });
  const weekday = !['Sat', 'Sun'].includes(day);

  if (weekday && minutes >= opens && minutes < closes) {
    return 'open';
  }

  if (weekday && minutes < opens) {
    return 'today';
  }

  return weekday && day !== 'Fri' ? 'tomorrow' : 'monday';
};

// Checked again every minute; on the server (and before the page is live) there is no status.
const subscribe = (change: () => void) => {
  const timer = window.setInterval(change, 60_000);
  return () => window.clearInterval(timer);
};

// How we can be reached, over a map of Auckland drawn in the hero's light: the coastline from Orewa
// to Pukekohe, a pulse of light running along it, and a point for each zone we cover, each one a
// link to its page. Beside it, a glass card says whether the office is open right now (in Auckland
// time) and gives every way in. The map shows zones only, never the business's address.
export function ContactMap() {
  const t = useTranslations();
  const scope = useRef<HTMLElement>(null);
  const status = useSyncExternalStore(subscribe, currentStatus, () => null);
  const { phones } = siteConfig;

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: '[data-contact-map]', start: 'top 75%', once: true };

        gsap
          .timeline({ scrollTrigger })
          .from('[data-coast]', { strokeDashoffset: 1, duration: 2.2, ease: 'power2.inOut', stagger: 0.04 })
          .from('[data-zone]', { scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(2.4)', stagger: 0.12 }, '-=1.2');

        gsap.from('[data-contact-card]', {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-contact-card]', start: 'top 85%', once: true }
        });
      });

      return () => media.revert();
    },
    { scope }
  );

  const statusLine = {
    open: t('home.contactOpen'),
    today: t('home.contactOpensToday'),
    tomorrow: t('home.contactOpensTomorrow'),
    monday: t('home.contactOpensMonday')
  };

  return (
    <section
      ref={scope}
      data-testid="contact-map"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-black text-paper"
    >
      <div className="scene-frame grid gap-12 py-[var(--section-gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-16">
        {/* The map. */}
        <div className="order-2 lg:order-1">
          <div
            data-testid="contact-map-map"
            data-contact-map
            className="relative mx-auto w-full max-w-[min(100%,calc(78svh*1000/1435))]"
            style={{ aspectRatio: `${map.width} / ${map.height}` }}
          >
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${map.width} ${map.height}`}
              className="absolute inset-0 size-full overflow-visible"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g stroke="#73b8ff" strokeWidth={7} opacity={0.1}>
                {map.coast.map((d, index) => (
                  <path key={index} d={d} />
                ))}
              </g>
              <g stroke="#73b8ff" strokeWidth={1.6} opacity={0.6}>
                {map.coast.map((d, index) => (
                  <path key={index} data-coast d={d} pathLength={1} strokeDasharray={1} />
                ))}
              </g>
              {map.coast.slice(0, PULSED).map((d, index) => (
                <g
                  key={index}
                  stroke={COLOURS[index % COLOURS.length]}
                  style={
                    {
                      '--pulse-time': `${9 + ((index * 2.3) % 6)}s`,
                      '--pulse-delay': `${-((index * 3.1) % 9)}s`
                    } as CSSProperties
                  }
                >
                  <path d={d} className="route-pulse-halo" strokeWidth={8} opacity={0.35} pathLength={1} />
                  <path d={d} className="route-pulse-core" strokeWidth={2.4} pathLength={1} />
                </g>
              ))}
            </svg>

            <ul data-testid="contact-map-zones" aria-label={t('home.areasHeading')}>
              {map.zones.map((zone) => {
                const area = areas.find((item) => item.slug === zone.slug);
                const left = labelLeft.has(zone.slug);

                if (!area) {
                  return null;
                }

                return (
                  <li
                    key={zone.slug}
                    data-zone
                    className="absolute"
                    style={{ left: `${(zone.x / map.width) * 100}%`, top: `${(zone.y / map.height) * 100}%` }}
                  >
                    <Link
                      data-testid={`contact-map-zone-${zone.slug}`}
                      href={`/areas/${zone.slug}`}
                      className={`group absolute top-0 flex -translate-y-1/2 items-center gap-2.5 whitespace-nowrap ${
                        left ? 'right-0 flex-row-reverse translate-x-[7px]' : 'left-0 -translate-x-[7px]'
                      }`}
                    >
                      <span className="relative grid size-3.5 shrink-0 place-items-center">
                        <span className="absolute inset-0 animate-ping rounded-full bg-orange/50 [animation-duration:2.6s]" />
                        <span className="size-3.5 rounded-full bg-orange shadow-[0_0_14px_3px_rgb(246_138_33/0.7)] transition-transform duration-300 group-hover:scale-125" />
                      </span>
                      <span className="hidden rounded-full bg-white/10 px-3 py-1 text-[0.8125rem] font-semibold ring-1 ring-white/20 backdrop-blur-md transition-colors duration-300 group-hover:bg-orange group-hover:text-ink sm:inline">
                        {area.name}
                      </span>
                      <span className="sr-only sm:hidden">{area.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Phones: the zones as links under the map, where labels would crowd it. */}
          <ul className="mt-8 flex flex-wrap gap-2 sm:hidden">
            {areas.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/areas/${area.slug}`}
                  className="inline-flex min-h-10 items-center rounded-full bg-white/10 px-4 text-[length:var(--text-small)] font-semibold ring-1 ring-white/20"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-[0.75rem] text-paper/50">{map.credit}</p>
        </div>

        {/* The card. */}
        <div
          data-testid="contact-map-card"
          data-contact-card
          className="order-1 rounded-[28px] bg-white/8 p-7 shadow-[inset_0_1px_0_rgb(255_255_255/0.2)] ring-1 ring-white/15 backdrop-blur-xl sm:p-9 lg:order-2"
        >
          <h2
            data-testid="contact-map-heading"
            id="contact-heading"
            className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {t('home.contactHeading')}
          </h2>

          <p data-testid="contact-map-status" className="mt-5 flex min-h-6 items-center gap-2.5 font-semibold">
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${
                status === 'open' ? 'bg-[#3ddc84] shadow-[0_0_10px_2px_rgb(61_220_132/0.6)]' : 'bg-orange'
              }`}
            />
            {status ? statusLine[status] : t('home.facts.hours')}
          </p>
          {status && status !== 'open' && (
            <p className="mt-1 text-[length:var(--text-small)] text-paper/75">
              {t('home.contactEmergency')}{' '}
              <a
                href={phones.afterHours.href}
                className="tabular font-semibold text-paper underline underline-offset-4"
              >
                {phones.afterHours.display}
              </a>
            </p>
          )}

          <ul data-testid="contact-map-phones" className="mt-8 flex flex-col gap-2">
            {(['freephone', 'office', 'mobile'] as const).map((id) => (
              <li key={id}>
                <a
                  data-testid={`contact-map-phone-${id}`}
                  href={phones[id].href}
                  className="flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-white/8 px-5 ring-1 ring-white/12 transition-colors duration-200 hover:bg-white/16"
                >
                  <span className="text-[length:var(--text-small)] text-paper/75">{t(`phones.${id}`)}</span>
                  <span className="tabular flex items-center gap-2.5 font-semibold">
                    <Phone aria-hidden="true" className="size-4 text-orange" strokeWidth={2} />
                    {phones[id].display}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            data-testid="contact-map-email"
            href={`mailto:${siteConfig.email}`}
            className="mt-4 inline-flex min-h-11 items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
          >
            <Mail aria-hidden="true" className="size-4 text-orange" strokeWidth={2} />
            {siteConfig.email}
          </a>

          <Link
            data-testid="contact-map-action"
            href="/contact-us"
            className={buttonClassName('accent', 'mt-6 w-full')}
          >
            {t('common.getQuote')}
          </Link>
        </div>
      </div>
    </section>
  );
}
