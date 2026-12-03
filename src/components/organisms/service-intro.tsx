type ServiceIntroProps = {
  heading: string;
  summary: string;
  body: string[];
  includesHeading: string;
  includes: string[];
};

// What the service is, in plain paragraphs, beside what it covers set large.
export function ServiceIntro({ heading, summary, body, includesHeading, includes }: ServiceIntroProps) {
  return (
    <section
      data-testid="service-intro"
      aria-labelledby="intro-heading"
      className="frame grid-12 gap-y-14 py-[var(--section-gap)]"
    >
      <div className="col-span-12 lg:col-span-6">
        <h2
          data-testid="service-intro-heading"
          id="intro-heading"
          className="font-heading max-w-[16ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
        >
          {heading}
        </h2>
        <p
          data-testid="service-intro-summary"
          data-text
          className="mt-8 max-w-[34ch] text-[length:var(--text-statement)] leading-snug font-medium"
        >
          {summary}
        </p>
        {body.map((paragraph) => (
          <p data-text key={paragraph} className="mt-6 max-w-[56ch]">
            {paragraph}
          </p>
        ))}
      </div>

      <div
        data-testid="service-intro-includes"
        className="col-span-12 bg-navy p-8 text-paper sm:p-12 lg:col-span-5 lg:col-start-8 lg:self-start"
      >
        <h3 className="font-semibold text-periwinkle">{includesHeading}</h3>
        <ul data-testid="service-intro-includes-list" data-rows className="mt-6 flex flex-col gap-3">
          {includes.map((item) => (
            <li
              key={item}
              className="font-heading flex items-baseline gap-4 text-[length:var(--text-statement)] leading-tight font-semibold"
            >
              <span aria-hidden="true" className="size-2.5 shrink-0 -translate-y-1 rounded-full bg-orange" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
