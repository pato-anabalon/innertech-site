'use client';

import { ArrowUpRight, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { Photo } from '@/components/atoms/photo';
import { getService } from '@/data/services';
import { siteConfig } from '@/data/site';
import { symptoms } from '@/data/symptoms';
import type { Locale } from '@/i18n/locales';
import { Link } from '@/i18n/navigation';
import { pick } from '@/lib/localized';

type SymptomCheckerProps = {
  initialSymptom?: string;
};

// A short pause before a hovered card opens, so a pointer crossing the row does not open each one.
const HOVER_INTENT_MS = 120;

// The page's one live thing: a row of photographs, one per thing a gate does wrong. The chosen one
// opens wide to show the usual causes and what Innertech does; the rest stand as narrow tabs with
// their number and name. On desktop a card opens on hover or click; on phones the cards stack and
// the chosen one opens downwards.
export function SymptomChecker({ initialSymptom }: SymptomCheckerProps) {
  const t = useTranslations('home');
  const tc = useTranslations('common');
  const locale = useLocale() as Locale;
  const [selected, setSelected] = useState(initialSymptom ?? symptoms[0].id);
  const hoverTimer = useRef<number | undefined>(undefined);
  const office = siteConfig.phones.office;

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const openOnHover = (id: string) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setSelected(id), HOVER_INTENT_MS);
  };

  return (
    <section data-testid="symptom-checker" aria-labelledby="checker-heading" className="bg-white text-ink">
      <div className="scene-frame py-[var(--section-gap)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            data-testid="symptom-checker-heading"
            id="checker-heading"
            className="font-heading max-w-[14ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {t('checkerHeading')}
          </h2>
          <p data-testid="symptom-checker-intro" data-text className="max-w-[40ch]">
            {t('checkerIntro')}
          </p>
        </div>

        {/* The open card takes the row's width less the closed tabs; its words are set at that final
            width from the start, so they never reflow while the card grows. */}
        <div className="mt-12 @container lg:mt-16">
          <ul
            data-testid="symptom-checker-options"
            style={{ '--rest': symptoms.length - 1 } as CSSProperties}
            className="flex flex-col gap-3 [interpolate-size:allow-keywords] lg:h-[min(76svh,680px)] lg:flex-row lg:[--gap:12px] lg:[--open:calc(100cqw_-_var(--rest)*(var(--tab)_+_var(--gap)))] lg:[--tab:clamp(64px,6vw,96px)]"
          >
            {symptoms.map((item, index) => {
              const open = item.id === selected;
              const service = getService(item.service);
              const label = pick(item.label, locale);
              const number = String(index + 1).padStart(2, '0');
              const panelId = `symptom-${item.id}`;

              return (
                <li
                  data-testid={`symptom-checker-option-${item.id}`}
                  key={item.id}
                  data-open={open || undefined}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && openOnHover(item.id)}
                  onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                  className={`relative shrink-0 overflow-hidden rounded-[22px] bg-ink text-paper transition-[width,height] duration-700 ease-[var(--ease-out-soft)] lg:h-full ${
                    open ? 'h-auto lg:w-[var(--open)]' : 'h-[4.5rem] lg:w-[var(--tab)]'
                  }`}
                >
                  <Photo
                    id={item.photo}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    testId={`symptom-checker-photo-${item.id}`}
                    className={`transition-[opacity,transform] duration-700 ease-[var(--ease-out-soft)] ${
                      open ? 'scale-100 opacity-100' : 'scale-110 opacity-45'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(19_17_47/0.92)_0%,rgb(19_17_47/0.55)_45%,rgb(19_17_47/0.15)_100%)]"
                  />

                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setSelected(item.id)}
                      className={`flex cursor-pointer text-left ${
                        open
                          ? 'relative z-10 min-h-11 items-center px-6 pt-5 text-[length:var(--text-small)] font-semibold tracking-[0.14em] uppercase lg:absolute lg:top-0 lg:left-0 lg:px-7 lg:pt-6'
                          : 'absolute inset-0 items-center gap-4 px-6 text-[length:var(--text-statement)] font-semibold lg:flex-col lg:items-start lg:justify-between lg:px-0 lg:py-6'
                      }`}
                    >
                      {open ? (
                        <>
                          {number} / {label}
                        </>
                      ) : (
                        <>
                          <span className="tabular text-[length:var(--text-small)] lg:w-full lg:text-center">
                            {number}
                          </span>
                          <span className="leading-tight lg:rotate-180 lg:self-center lg:whitespace-nowrap lg:[text-orientation:sideways] lg:[writing-mode:vertical-rl]">
                            {label}
                          </span>
                        </>
                      )}
                    </button>
                  </h3>

                  {service && (
                    <Link
                      data-testid={open ? 'symptom-checker-service-link' : undefined}
                      href={`/services/${service.slug}`}
                      tabIndex={open ? undefined : -1}
                      aria-hidden={open ? undefined : true}
                      aria-label={t('checkerService', { service: pick(service.name, locale).toLowerCase() })}
                      className={`absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full ring-1 ring-white/50 transition-[opacity,background-color] hover:bg-white/10 lg:top-5 lg:right-6 ${
                        open ? 'opacity-100 delay-300 duration-500' : 'pointer-events-none opacity-0 duration-200'
                      }`}
                    >
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                    </Link>
                  )}

                  <div
                    id={panelId}
                    inert={!open}
                    data-testid={open ? 'symptom-checker-result' : undefined}
                    className={`relative px-6 pt-10 pb-6 transition-opacity lg:absolute lg:bottom-0 lg:left-0 lg:w-[var(--open)] lg:px-7 lg:pb-7 ${
                      open ? 'opacity-100 delay-300 duration-500' : 'pointer-events-none opacity-0 duration-200'
                    }`}
                  >
                    <p
                      data-testid={open ? 'symptom-checker-result-title' : undefined}
                      className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
                    >
                      {label}
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-8">
                      <div>
                        <h4 className="text-[length:var(--text-small)] font-semibold tracking-[0.14em] text-periwinkle uppercase">
                          {t('checkerCauses')}
                        </h4>
                        <ul
                          data-testid={open ? 'symptom-checker-causes' : undefined}
                          className="mt-3 flex flex-col gap-2"
                        >
                          {pick(item.causes, locale).map((cause) => (
                            <li key={cause} className="flex gap-3 leading-snug">
                              <span aria-hidden="true" className="mt-[0.5em] size-2 shrink-0 rounded-full bg-orange" />
                              {cause}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-[length:var(--text-small)] font-semibold tracking-[0.14em] text-periwinkle uppercase">
                          {t('checkerRemedy')}
                        </h4>
                        <p data-testid={open ? 'symptom-checker-remedy' : undefined} className="mt-3 leading-snug">
                          {pick(item.remedy, locale)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Link
                        data-testid={open ? 'symptom-checker-book' : undefined}
                        href={{ pathname: '/contact-us', query: { issue: item.id } }}
                        className={buttonClassName('accent')}
                      >
                        {tc('bookRepair')}
                      </Link>
                      <a
                        data-testid={open ? 'symptom-checker-call' : undefined}
                        href={office.href}
                        aria-label={`${tc('callUs')} ${office.display}`}
                        className={buttonClassName('outline', 'tabular gap-2.5')}
                      >
                        <Phone aria-hidden="true" className="size-4" strokeWidth={2} />
                        {office.display}
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
