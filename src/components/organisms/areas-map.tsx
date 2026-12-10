'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { AucklandCoast } from '@/components/atoms/auckland-coast';
import { areas } from '@/data/areas';
import map from '@/data/auckland-map.json';
import { photos } from '@/data/media';
import { featuredProjects } from '@/data/projects';
import { Link } from '@/i18n/navigation';

type AreasMapProps = {
  // The zone lit up, from pointing at it here or at its name in the menu's list.
  hot: string | null;
  onHot: (slug: string | null) => void;
  onNavigate: () => void;
};

const at = (x: number, y: number) => ({ left: `${(x / map.width) * 100}%`, top: `${(y / map.height) * 100}%` });

// The case studies we can place: each on its suburb, in the zone that suburb belongs to.
const placed = featuredProjects.flatMap((project) => {
  const place = map.places.find((item) => item.name === project.suburb);
  const zone = areas.find((area) => area.suburbs.includes(project.suburb))?.slug;
  return place ? [{ project, place, zone }] : [];
});

// The Areas menu's map: Auckland drawn in the hero's light on a dark card, with a point for each zone
// we cover and a smaller one for each case study, on its suburb. Pointing at a zone (here or in the
// menu's list) lights it orange with its name, and brings up its case studies as small cards.
// The list beside it is the way in for keyboards and screen readers, so the zone points here are
// for the pointer only; the case studies, found nowhere else in this panel, can be reached by Tab.
export function AreasMap({ hot, onHot, onNavigate }: AreasMapProps) {
  const t = useTranslations();

  return (
    <div
      data-testid="areas-map"
      role="group"
      aria-label={`${t('nav.areas')}. ${map.credit}`}
      title={map.credit}
      className="relative h-full min-h-0 overflow-hidden rounded-[24px] bg-ink text-paper [container-type:size]"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: `min(calc(100cqw - 48px), calc((100cqh - 48px) * ${map.width / map.height}))`,
          aspectRatio: `${map.width} / ${map.height}`
        }}
      >
        <AucklandCoast />

        <ul aria-hidden="true">
          {map.zones.map((zone) => {
            const area = areas.find((item) => item.slug === zone.slug);
            const lit = hot === zone.slug;

            if (!area) {
              return null;
            }

            return (
              <li key={zone.slug} className="absolute" style={at(zone.x, zone.y)}>
                <Link
                  data-testid={`areas-map-zone-${zone.slug}`}
                  href={`/areas/${zone.slug}`}
                  tabIndex={-1}
                  onClick={onNavigate}
                  onPointerEnter={() => onHot(zone.slug)}
                  onPointerLeave={() => onHot(null)}
                  className="absolute top-0 left-0 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center"
                >
                  <span
                    className={`size-3 rounded-full bg-orange shadow-[0_0_12px_2px_rgb(246_138_33/0.6)] transition-[scale,opacity] duration-300 ${
                      lit ? 'scale-150' : hot ? 'opacity-40' : ''
                    }`}
                  />
                </Link>
                <span
                  className={`pointer-events-none absolute top-0 left-4 -translate-y-1/2 rounded-full bg-orange px-3 py-1 text-[0.8125rem] font-semibold whitespace-nowrap text-ink transition-[opacity,translate] duration-300 ${
                    lit ? 'translate-x-1 opacity-100' : 'opacity-0'
                  }`}
                >
                  {area.name}
                </span>
              </li>
            );
          })}
        </ul>

        <ul aria-label={t('nav.caseStudies')}>
          {placed.map(({ project, place, zone }) => {
            const shown = hot === zone;
            const photo = photos[project.photo];

            return (
              <li key={project.slug} className="group/place absolute" style={at(place.x, place.y)}>
                <Link
                  data-testid={`areas-map-project-${project.slug}`}
                  href={`/projects/${project.slug}`}
                  onClick={onNavigate}
                  onPointerEnter={() => zone && onHot(zone)}
                  onPointerLeave={() => onHot(null)}
                  aria-label={`${t('nav.caseStudy')}: ${project.name}, ${project.suburb}`}
                  className="absolute top-0 left-0 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center"
                >
                  <span className="size-2.5 rounded-full bg-ink ring-2 ring-paper transition-transform duration-300 group-hover/place:scale-125" />
                </Link>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-3 left-0 flex w-max -translate-x-1/2 items-center gap-2.5 rounded-[14px] bg-white/12 p-1.5 pr-3.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ring-1 ring-white/25 backdrop-blur-md transition-[opacity,translate] duration-300 group-focus-within/place:-translate-y-1 group-focus-within/place:opacity-100 group-hover/place:-translate-y-1 group-hover/place:opacity-100 ${
                    shown ? '-translate-y-1 opacity-100' : 'opacity-0'
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    width={44}
                    height={44}
                    sizes="44px"
                    className="size-11 rounded-[10px] object-cover"
                  />
                  <span className="leading-tight">
                    <span className="block text-[0.8125rem] font-semibold">{project.name}</span>
                    <span className="block text-[0.75rem] text-paper/70">{project.suburb}</span>
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
