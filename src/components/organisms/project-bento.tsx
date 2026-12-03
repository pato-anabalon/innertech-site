'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';

import { LoopVideo } from '@/components/atoms/loop-video';
import { Photo } from '@/components/atoms/photo';
import type { PhotoId } from '@/data/media';
import { Link } from '@/i18n/navigation';

gsap.registerPlugin(Flip, useGSAP);

export type BentoItem = {
  slug: string;
  name: string;
  suburb: string;
  summary: string;
  services: string[];
} & ({ photo: PhotoId; video?: never } | { video: 'remuera-aluminium-stock' | 'remuera-gate-frames'; photo?: never });

export type BentoFilter = { id: string; label: string; services: string[] };

type ProjectBentoProps = {
  heading: string;
  remark: string;
  allLabel: string;
  // The first filter, showing every job.
  everyLabel: string;
  filters: BentoFilter[];
  items: BentoItem[];
};

const ALL = 'all';

// Widths, out of 12, for each number of jobs shown. Each run that adds up to 12 is a row, and the
// rows always share the same total height, so a short filter gives taller pictures.
const layouts: Record<number, number[]> = {
  1: [12],
  2: [6, 6],
  3: [6, 6, 12],
  4: [7, 5, 5, 7],
  5: [6, 6, 4, 4, 4],
  6: [4, 4, 4, 12, 8, 4]
};

// Hovering a picture makes its row this many times taller than the others and widens it in its row.
const ROW_GROW = 2.3;
const TILE_GROW = 1.16;

const toRows = (items: BentoItem[]) => {
  const widths = layouts[items.length] ?? layouts[6];
  const rows: { item: BentoItem; width: number }[][] = [];
  let filled = 12;

  items.forEach((item, index) => {
    if (filled >= 12) {
      rows.push([]);
      filled = 0;
    }

    const width = widths[index] ?? 4;
    rows[rows.length - 1].push({ item, width });
    filled += width;
  });

  return rows;
};

// The jobs as a bento of pictures, filtered by the kind of work. On desktop, hovering a picture
// opens its row and widens it while the rest turn grey; changing the filter moves the pictures
// that stay into their new places and fades the others in or out.
export function ProjectBento({ heading, remark, allLabel, everyLabel, filters, items }: ProjectBentoProps) {
  const [filter, setFilter] = useState(ALL);
  const [hovered, setHovered] = useState<string | null>(null);
  const scope = useRef<HTMLElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const matches = (item: BentoItem, id: string) =>
    id === ALL || item.services.some((service) => filters.find((f) => f.id === id)?.services.includes(service));

  const shown = items.filter((item) => matches(item, filter));
  const hidden = items.filter((item) => !matches(item, filter));
  const rows = toRows(shown);

  useGSAP(
    () => {
      const state = flipState.current;
      flipState.current = null;

      if (!state || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      Flip.from(state, {
        targets: '[data-bento-tile]',
        duration: 0.5,
        ease: 'power3.out',
        absolute: true,
        onEnter: (elements) =>
          gsap.fromTo(elements, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.4, delay: 0.1 }),
        onLeave: (elements) => gsap.to(elements, { opacity: 0, scale: 0.96, duration: 0.25 })
      });
    },
    { scope, dependencies: [filter] }
  );

  const choose = (id: string) => {
    if (id === filter) {
      return;
    }

    flipState.current = Flip.getState(scope.current?.querySelectorAll('[data-bento-tile]') ?? []);
    setHovered(null);
    setFilter(id);
  };

  const options: BentoFilter[] = [{ id: ALL, label: everyLabel, services: [] }, ...filters];

  const tile = (item: BentoItem, width: number, crowded: boolean, position: number) => {
    const active = hovered === item.slug;
    const dimmed = hovered !== null && !active;
    const visible = position !== -1;
    // Phones: two small pictures, then one across the full width.
    const wide = position % 3 === 2;

    return (
      <li
        data-testid={`project-bento-item-${item.slug}`}
        data-bento-tile
        data-flip-id={item.slug}
        key={item.slug}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(item.slug)}
        style={{ flexGrow: active && crowded ? width * TILE_GROW : width }}
        className={`relative min-w-0 basis-0 overflow-hidden rounded-[18px] bg-stone transition-[flex-grow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          visible ? '' : 'hidden'
        } ${wide ? 'col-span-2 h-[52vw]' : 'col-span-1 h-[44vw]'} lg:h-auto`}
      >
        <Link
          href={`/projects/${item.slug}`}
          className="group absolute inset-0 block focus-visible:outline-offset-[-3px]"
        >
          <span
            className={`absolute inset-0 block transition-[scale,filter] duration-[700ms,400ms] ease-[cubic-bezier(0.23,1,0.32,1),ease] ${
              dimmed ? 'scale-[1.03] brightness-75 grayscale' : active ? 'scale-[1.02]' : 'scale-100'
            }`}
          >
            {item.photo ? (
              <Photo
                id={item.photo}
                sizes="(min-width: 1024px) 60vw, 100vw"
                testId={`project-bento-item-media-${item.slug}`}
              />
            ) : (
              <LoopVideo id={item.video} />
            )}
          </span>

          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(19_17_47/0.8)_0%,rgb(19_17_47/0)_55%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute inset-x-4 bottom-4 flex flex-col text-paper lg:inset-x-5 lg:bottom-5">
            <span
              data-testid={`project-bento-item-name-${item.slug}`}
              className="font-heading leading-tight font-semibold lg:text-[length:var(--text-statement)]"
            >
              {item.name}
              <span className="font-normal opacity-75">, {item.suburb}</span>
            </span>
            <span
              data-testid={`project-bento-item-summary-${item.slug}`}
              className={`hidden max-w-[44ch] text-[length:var(--text-small)] leading-snug lg:grid lg:transition-[grid-template-rows,opacity,margin] lg:duration-500 lg:ease-[cubic-bezier(0.23,1,0.32,1)] ${
                active ? 'lg:mt-1.5 lg:grid-rows-[1fr] lg:opacity-100' : 'lg:grid-rows-[0fr] lg:opacity-0'
              }`}
            >
              <span className="overflow-hidden">{item.summary}</span>
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`absolute top-3 right-3 hidden size-7 place-items-center rounded-full bg-black/40 text-white transition-opacity duration-200 lg:grid ${
              active ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ArrowUpRight className="size-4" />
          </span>
        </Link>
      </li>
    );
  };

  return (
    <section
      ref={scope}
      data-testid="project-bento"
      aria-labelledby="projects-heading"
      className="scene-frame py-[var(--section-gap)]"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            data-testid="project-bento-heading"
            id="projects-heading"
            className="font-heading text-[length:var(--text-title)] leading-none font-semibold tracking-[-0.02em]"
          >
            {heading}
          </h2>
          <p data-testid="project-bento-remark" data-text className="mt-5 max-w-[44ch]">
            {remark}
          </p>
        </div>
        <Link
          data-testid="project-bento-all-link"
          href="/projects"
          className="group inline-flex min-h-11 items-center gap-2 self-start font-semibold underline underline-offset-4 lg:self-auto"
        >
          {allLabel}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      <div
        data-testid="project-bento-filters"
        role="group"
        aria-label={heading}
        className="-mx-[var(--gutter)] mt-10 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] lg:mx-0 lg:px-0"
      >
        <div className="inline-flex gap-1 rounded-full bg-stone p-1">
          {options.map((option) => {
            const active = option.id === filter;
            const count = items.filter((item) => matches(item, option.id)).length;

            return (
              <button
                data-testid={`project-bento-filter-${option.id}`}
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => choose(option.id)}
                className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[length:var(--text-small)] whitespace-nowrap transition-colors duration-200 ${
                  active ? 'bg-white font-semibold text-ink' : 'text-slate hover:text-ink'
                }`}
              >
                {option.label}
                <span className="tabular grid min-w-6 place-items-center rounded-full bg-ink/8 px-1.5 text-[0.75rem] leading-5">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Phones: one two-column grid (the rows step aside). Desktop: a fixed-height column of rows. */}
      <div
        data-testid="project-bento-list"
        // Cleared only when the pointer leaves the whole bento, so crossing a gap does not flash colour back.
        onPointerLeave={() => setHovered(null)}
        className="mt-4 grid grid-cols-2 gap-3 lg:flex lg:h-[calc(3*clamp(220px,18vw,300px)_+_24px)] lg:flex-col"
      >
        {rows.map((row, rowIndex) => {
          const rowHovered = row.some(({ item }) => item.slug === hovered);

          return (
            <ul
              key={rowIndex}
              style={{ flexGrow: rowHovered && rows.length > 1 ? ROW_GROW : 1 }}
              className="contents lg:flex lg:min-h-0 lg:basis-0 lg:gap-3 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              {row.map(({ item, width }) => tile(item, width, row.length > 1, shown.indexOf(item)))}
              {/* Filtered-out jobs wait, hidden, in the last row so they can fade out from where they stood. */}
              {rowIndex === rows.length - 1 && hidden.map((item) => tile(item, 4, false, -1))}
            </ul>
          );
        })}
      </div>
    </section>
  );
}
