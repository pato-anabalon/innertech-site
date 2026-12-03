import type { ReactNode } from 'react';

import { Photo } from '@/components/atoms/photo';
import type { PhotoId } from '@/data/media';

type FaqSplitProps = {
  id: string;
  heading: string;
  facts: ReactNode[];
  items: { question: string; answer: string }[];
  actions: ReactNode;
  tallPhoto: PhotoId;
  squarePhoto: PhotoId;
};

export function FaqSplit({ id, heading, facts, items, actions, tallPhoto, squarePhoto }: FaqSplitProps) {
  return (
    <section
      data-testid="faq-split"
      aria-labelledby={id}
      className="frame grid-12 gap-y-14 pb-[var(--section-gap)] lg:pt-0"
    >
      <div className="relative col-span-12 lg:order-2 lg:col-span-6 lg:col-start-7">
        <div
          data-testid="faq-split-tall-photo"
          data-picture
          className="relative aspect-[4/5] overflow-hidden lg:aspect-[3/4]"
        >
          <Photo id={tallPhoto} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div
          data-testid="faq-split-square-photo"
          className="absolute right-4 -bottom-10 aspect-square w-[38%] overflow-hidden border-[6px] border-paper lg:right-auto lg:-left-10 lg:w-[34%]"
        >
          <Photo id={squarePhoto} sizes="(min-width: 1024px) 18vw, 38vw" />
        </div>
      </div>

      <div
        data-testid="faq-split-copy"
        className="col-span-12 pt-16 lg:order-1 lg:col-span-5 lg:pt-[var(--section-gap)]"
      >
        <h2
          data-testid="faq-split-heading"
          id={id}
          className="font-heading text-[length:var(--text-title)] leading-none font-semibold tracking-[-0.02em]"
        >
          {heading}
        </h2>
        <ul data-testid="faq-split-facts" data-text className="mt-8 flex flex-col gap-1 text-[length:var(--text-body)]">
          {facts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>

        <div data-testid="faq-split-questions" data-rows className="mt-12 flex flex-col gap-2">
          {items.map((item, index) => (
            <details data-testid={`faq-split-question-${index}`} key={item.question} className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-2 text-[length:var(--text-statement)] leading-snug font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="mr-1 mb-1 size-2.5 shrink-0 rotate-45 border-r-2 border-b-2 border-current transition-transform duration-300 group-open:mt-1 group-open:mb-0 group-open:-rotate-135"
                />
              </summary>
              <p className="max-w-[52ch] pt-1 pb-4 text-slate">{item.answer}</p>
            </details>
          ))}
        </div>

        <div data-testid="faq-split-actions" className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          {actions}
        </div>
      </div>
    </section>
  );
}
