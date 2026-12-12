import { ArrowRight } from 'lucide-react';

import { Photo } from '@/components/atoms/photo';
import type { PhotoId } from '@/data/media';
import { servicePath } from '@/data/services';
import { Link } from '@/i18n/navigation';

type ServiceIndexProps = {
  heading: string;
  intro: string;
  linkLabel: string;
  items: { slug: string; name: string; summary: string; includes: string[]; photo: PhotoId }[];
};

// Every service as a numbered row, like a catalogue: its number and name, what it covers and
// includes, and a real job photo. The whole row links to the service's page.
export function ServiceIndex({ heading, intro, linkLabel, items }: ServiceIndexProps) {
  return (
    <section
      data-testid="service-index"
      aria-labelledby="service-index-heading"
      className="bg-paper py-[var(--section-gap)]"
    >
      <div className="scene-frame">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            id="service-index-heading"
            data-testid="service-index-heading"
            className="font-heading max-w-[16ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {heading}
          </h2>
          <p data-text className="max-w-[40ch] text-[length:var(--text-lead)]">
            {intro}
          </p>
        </div>

        <ol className="mt-14 border-t border-ink/15">
          {items.map((item, index) => (
            <li key={item.slug} className="border-b border-ink/15">
              <Link
                data-testid={`service-index-link-${item.slug}`}
                href={servicePath(item.slug)}
                className="group grid gap-6 py-8 sm:grid-cols-[minmax(0,1fr)_200px] sm:items-center lg:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.1fr)_260px] lg:gap-10 lg:py-10"
              >
                <span className="font-display tabular hidden text-[length:var(--text-lead)] text-slate lg:block">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex flex-col gap-3">
                  <span className="font-display tabular text-[0.8125rem] text-slate lg:hidden">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading text-[length:var(--text-statement)] leading-[1.05] font-semibold tracking-[-0.01em] transition-colors duration-200 group-hover:text-royal">
                    {item.name}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-semibold">
                    {linkLabel}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-orange transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </span>
                <span className="flex flex-col gap-4 sm:col-start-1 lg:col-start-auto">
                  <span>{item.summary}</span>
                  <span className="flex flex-wrap gap-2">
                    {item.includes.map((include) => (
                      <span key={include} className="rounded-full bg-stone px-3 py-1 text-[0.8125rem]">
                        {include}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-stone sm:col-start-2 sm:row-span-2 sm:row-start-1 lg:col-start-auto lg:row-span-1 lg:row-start-auto">
                  <Photo
                    id={item.photo}
                    sizes="(min-width: 1024px) 260px, (min-width: 640px) 200px, 100vw"
                    className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
