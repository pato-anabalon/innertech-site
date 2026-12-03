import { useTranslations } from 'next-intl';

import { buttonClassName } from '@/components/atoms/button-link';
import { Photo } from '@/components/atoms/photo';
import { areas } from '@/data/areas';
import type { PhotoId } from '@/data/media';
import { siteConfig } from '@/data/site';
import { Link } from '@/i18n/navigation';

type ContactVisitProps = { photo: PhotoId; photoPosition?: string };

// The signature marquee of the areas we cover, then a contact card held over a photograph.
export function ContactVisit({ photo, photoPosition }: ContactVisitProps) {
  const t = useTranslations();
  const { phones } = siteConfig;
  const line = areas.map((area) => area.name).join('  ·  ');

  return (
    <section data-testid="contact-visit" aria-labelledby="contact-heading">
      <div
        data-testid="contact-visit-marquee"
        className="overflow-hidden bg-orange py-6 text-ink lg:py-8"
        aria-hidden="true"
      >
        <div className="marquee font-heading flex w-max text-[length:var(--text-display)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap">
          <span className="pr-[0.6em]">{line} · </span>
          <span className="pr-[0.6em]">{line} · </span>
        </div>
      </div>

      <div className="relative lg:min-h-[120svh]">
        <div
          data-testid="contact-visit-photo"
          className="relative h-[70svh] overflow-hidden lg:absolute lg:inset-0 lg:h-auto"
        >
          <Photo id={photo} sizes="100vw" position={photoPosition} />
        </div>

        <div className="relative z-10 mx-[var(--gutter)] -mt-20 lg:sticky lg:top-[calc(var(--rail-height)+40px)] lg:mx-0 lg:mt-0 lg:ml-auto lg:w-[400px] lg:py-[60px] lg:pr-[60px]">
          <div data-testid="contact-visit-card" className="flex flex-col bg-paper p-8 text-ink">
            <h2
              data-testid="contact-visit-heading"
              id="contact-heading"
              className="font-heading text-[length:var(--text-title)] leading-none font-semibold tracking-[-0.02em]"
            >
              {t('home.contactHeading')}
            </h2>
            <p className="mt-4 text-[length:var(--text-small)]">
              {siteConfig.businessIdentity}
              <br />
              {t('common.servicingAuckland')}
            </p>

            <dl
              data-testid="contact-visit-hours"
              className="tabular mt-6 flex flex-col gap-1 text-[length:var(--text-small)]"
            >
              <div className="flex justify-between gap-4">
                <dt>{t('home.contactWeekdays')}</dt>
                <dd>8:00 – 4:30</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>{t('home.contactWeekend')}</dt>
                <dd>{t('home.contactClosed')}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>{t('home.contactAfterHours')}</dt>
                <dd>
                  <a href={phones.afterHours.href} className="underline underline-offset-4">
                    {phones.afterHours.display}
                  </a>
                </dd>
              </div>
            </dl>

            <ul data-testid="contact-visit-phones" className="tabular mt-6 flex flex-col gap-1 font-semibold">
              {(['freephone', 'office', 'mobile'] as const).map((id) => (
                <li key={id} className="flex justify-between gap-4">
                  <span className="font-normal">{t(`phones.${id}`)}</span>
                  <a href={phones[id].href} className="underline-offset-4 hover:underline">
                    {phones[id].display}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  data-testid="contact-visit-email"
                  href={`mailto:${siteConfig.email}`}
                  className="underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>

            <Link
              data-testid="contact-visit-action"
              href="/contact-us"
              className={buttonClassName('accent', 'mt-8 min-h-[52px] w-full')}
            >
              {t('common.getQuote')}
            </Link>
          </div>

          <nav
            data-testid="contact-visit-areas"
            aria-label={t('home.areasHeading')}
            className="mt-6 hidden bg-paper p-8 text-ink lg:block"
          >
            <h3 className="font-semibold">{t('home.areasHeading')}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[length:var(--text-small)]">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link href={`/areas/${area.slug}`} className="hover:underline">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
