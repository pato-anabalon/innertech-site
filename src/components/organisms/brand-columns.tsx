type BrandGroup = { title: string; names: string[] };

type BrandColumnsProps = { heading: string; groups: BrandGroup[] };

// Names set as plain text in columns; each kind opens a new column with its name in the softer ink.
export function BrandColumns({ heading, groups }: BrandColumnsProps) {
  return (
    <section
      data-testid="brand-columns"
      aria-labelledby="brands-heading"
      className="frame grid-12 gap-y-10 py-[var(--section-gap)]"
    >
      <h2
        data-testid="brand-columns-heading"
        id="brands-heading"
        className="font-heading col-span-12 text-[length:var(--text-title)] leading-none font-semibold tracking-[-0.02em] lg:col-span-3"
      >
        {heading}
      </h2>
      <div
        data-testid="brand-columns-list"
        data-rows
        className="col-span-12 columns-2 gap-x-5 text-[length:var(--text-body)] leading-[1.6] sm:columns-3 lg:col-span-8 lg:col-start-5 lg:columns-4 lg:gap-x-8 "
      >
        {groups.map((group, index) => (
          <ul
            data-testid={`brand-columns-group-${index}`}
            key={group.title}
            className="mb-8 lg:break-before-column lg:first:break-before-auto"
            aria-label={group.title}
          >
            <li className="text-slate">{group.title}</li>
            {group.names.map((name) => (
              <li key={name} className="break-inside-avoid">
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
