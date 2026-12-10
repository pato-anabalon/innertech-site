import { useTranslations } from 'next-intl';

import { AreaFocusMap } from '@/components/organisms/area-focus-map';
import type { Area } from '@/data/areas';

type AreaFocusProps = {
  area: Area;
  body: string[];
};

// Where the area page's zone sits: a few local lines and the suburbs it covers, beside the map of
// Auckland in light with this zone lit.
export function AreaFocus({ area, body }: AreaFocusProps) {
  const t = useTranslations('area');

  return (
    <section
      data-testid="area-focus"
      aria-labelledby="area-focus-heading"
      className="relative overflow-hidden bg-black text-paper"
    >
      <div className="scene-frame grid gap-12 py-[var(--section-gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div>
          <h2
            id="area-focus-heading"
            data-testid="area-focus-heading"
            className="font-heading max-w-[16ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {t('focusHeading', { area: area.name })}
          </h2>
          <div data-text className="mt-6 flex max-w-[44ch] flex-col gap-4 text-[length:var(--text-lead)]">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-10 text-[0.75rem] font-semibold tracking-[0.14em] text-paper/60 uppercase">{t('suburbs')}</p>
          <ul data-testid="area-focus-suburbs" className="mt-4 flex flex-wrap gap-2">
            {area.suburbs.map((suburb) => (
              <li
                key={suburb}
                className="inline-flex min-h-10 items-center rounded-full bg-white/10 px-4 text-[length:var(--text-small)] font-semibold ring-1 ring-white/20"
              >
                {suburb}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[length:var(--text-small)] text-paper/70">{t('notListed')}</p>
        </div>

        <div className="h-[min(78svh,720px)] min-h-[420px]">
          <AreaFocusMap slug={area.slug} />
        </div>
      </div>
    </section>
  );
}
