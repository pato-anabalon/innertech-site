import { Photo } from '@/components/atoms/photo';
import type { PhotoId } from '@/data/media';
import { Link } from '@/i18n/navigation';

type RelatedItem = { slug: string; name: string; suburb: string; summary: string; photo: PhotoId };

type RelatedWorkProps = { heading: string; allLabel: string; items: RelatedItem[] };

// Two or three jobs at uneven sizes: one large, the others smaller and lower.
export function RelatedWork({ heading, allLabel, items }: RelatedWorkProps) {
  const [lead, ...rest] = items.slice(0, 2);

  return (
    <section
      data-testid="related-work"
      aria-labelledby="related-heading"
      className="frame bg-stone py-[var(--section-gap)]"
    >
      <div className="flex items-baseline justify-between gap-6">
        <h2
          data-testid="related-work-heading"
          id="related-heading"
          className="font-heading text-[length:var(--text-title)] leading-none font-semibold tracking-[-0.02em]"
        >
          {heading}
        </h2>
        <Link
          data-testid="related-work-all-link"
          href="/projects"
          className="font-semibold underline underline-offset-4"
        >
          {allLabel}
        </Link>
      </div>

      <ul data-testid="related-work-list" className="grid-12 mt-14 gap-y-12">
        <li className="col-span-12 lg:col-span-7">
          <RelatedCard item={lead} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 58vw, 100vw" />
        </li>
        {rest.map((item) => (
          <li
            key={item.slug}
            className="col-span-12 sm:col-span-8 sm:col-start-5 lg:col-span-4 lg:col-start-9 lg:mt-32"
          >
            <RelatedCard item={item} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 33vw, 80vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function RelatedCard({ item, ratio, sizes }: { item: RelatedItem; ratio: string; sizes: string }) {
  return (
    <Link data-testid={`related-work-item-${item.slug}`} href={`/projects/${item.slug}`} className="group block">
      <div data-picture className={`relative overflow-hidden bg-paper ${ratio}`}>
        <Photo
          id={item.photo}
          sizes={sizes}
          className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-3 font-semibold">
        {item.name}, {item.suburb}
      </p>
      <p className="max-w-[44ch]">{item.summary}</p>
    </Link>
  );
}
