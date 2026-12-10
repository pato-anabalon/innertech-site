import { ArrowRight } from 'lucide-react';

import { Link } from '@/i18n/navigation';

type AreaListProps = {
  heading: string;
  intro: string;
  items: { slug: string; name: string; intro: string; suburbs: string[] }[];
};

// The eight zones as cards: each one's name, a line about it and its suburbs, linking to its page.
export function AreaList({ heading, intro, items }: AreaListProps) {
  return (
    <section data-testid="area-list" aria-labelledby="area-list-heading" className="bg-stone py-[var(--section-gap)]">
      <div className="scene-frame">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            id="area-list-heading"
            data-testid="area-list-heading"
            className="font-heading max-w-[16ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {heading}
          </h2>
          <p data-text className="max-w-[40ch] text-[length:var(--text-lead)]">
            {intro}
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.slug} className="flex">
              <Link
                data-testid={`area-list-link-${item.slug}`}
                href={`/areas/${item.slug}`}
                className="group flex w-full flex-col rounded-[24px] bg-white p-6 shadow-[0_24px_50px_-32px_rgb(0_0_0/0.35)] transition-transform duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="font-heading text-[length:var(--text-lead)] leading-tight font-semibold transition-colors duration-200 group-hover:text-royal">
                    {item.name}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-orange transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
                <span className="mt-3 text-[length:var(--text-small)] text-slate">{item.intro}</span>
                <span className="mt-auto pt-6 text-[0.8125rem] font-semibold">{item.suburbs.join(' · ')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
