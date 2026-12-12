import { ArrowRight } from 'lucide-react';

import { servicePath } from '@/data/services';
import { Link } from '@/i18n/navigation';

type AreaServicesProps = {
  heading: string;
  items: { slug: string; name: string; statement: string }[];
};

// Every service, offered in this area: numbered rows, each one a link to the service's own page.
export function AreaServices({ heading, items }: AreaServicesProps) {
  return (
    <section
      data-testid="area-services"
      aria-labelledby="area-services-heading"
      className="bg-paper py-[var(--section-gap)]"
    >
      <div className="scene-frame">
        <h2
          id="area-services-heading"
          data-testid="area-services-heading"
          className="font-heading max-w-[18ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
        >
          {heading}
        </h2>

        <ol className="mt-12 grid gap-x-12 lg:grid-cols-2">
          {items.map((item, index) => (
            <li key={item.slug} className="border-b border-ink/10">
              <Link
                data-testid={`area-services-link-${item.slug}`}
                href={servicePath(item.slug)}
                className="group flex min-h-20 items-center gap-5 py-4"
              >
                <span className="font-display w-8 shrink-0 text-[length:var(--text-lead)] leading-none text-orange">
                  {index + 1}.
                </span>
                <span className="flex-1">
                  <span className="font-heading block text-[length:var(--text-lead)] leading-tight font-semibold transition-colors duration-200 group-hover:text-royal">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-[length:var(--text-small)] text-slate">{item.statement}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
