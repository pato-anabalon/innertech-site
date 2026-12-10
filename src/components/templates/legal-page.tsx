import { useLocale, useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { LightField } from '@/components/organisms/light-field';
import { SiteFooter } from '@/components/organisms/site-footer';
import { SiteRail } from '@/components/organisms/site-rail';
import { siteConfig } from '@/data/site';

export type LegalBlock =
  { type: 'text'; text: string } | { type: 'heading'; text: string } | { type: 'list'; items: string[] };

export type LegalDocument = {
  title: string;
  updated: string;
  sections: { id: string; heading: string; blocks: LegalBlock[] }[];
};

type LegalPageProps = {
  title: string;
  document: LegalDocument;
};

const EMAIL = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

// Email addresses in the text become mail links.
const withLinks = (text: string) =>
  text.split(EMAIL).map((part, index) =>
    index % 2 ? (
      <a key={index} href={`mailto:${part}`} className="font-semibold underline underline-offset-4">
        {part}
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  );

// A legal document, word for word: a short dark header on the hero's light, then the text beside a
// sticky index of its sections. The header shows from the first screen (the page has no gate hero).
// In Spanish and Chinese a note says the document is in English, which prevails.
export function LegalPage({ title, document }: LegalPageProps) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div data-testid="legal-page" className="relative">
      <a
        href="#content"
        className="sr-only z-[60] bg-orange px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t('common.skipToContent')}
      </a>

      {/* At the very top, so the header counts the hero as already passed and shows straight away. */}
      <div data-hero-end aria-hidden="true" className="h-0" />
      <SiteRail action={{ label: t('common.getQuote'), href: '/contact-us' }} />

      <header className="relative overflow-hidden bg-black text-paper">
        <div aria-hidden="true" className="absolute inset-0 opacity-70">
          <LightField shape="horizon" />
        </div>
        <div className="scene-frame relative pt-[calc(var(--rail-height)+clamp(48px,9svh,96px))] pb-[clamp(48px,8svh,88px)]">
          <h1
            data-testid="legal-page-title"
            className="font-heading max-w-[20ch] text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {title}
          </h1>
          <p className="mt-5 text-[length:var(--text-small)] text-paper/75">
            {siteConfig.businessIdentity} · {document.updated}
          </p>
        </div>
      </header>

      <main id="content" data-testid="legal-page-main" className="bg-paper">
        <div className="scene-frame grid gap-12 py-[var(--section-gap)] lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-16">
          <nav
            data-testid="legal-page-index"
            aria-label={t('legal.index')}
            className="lg:self-start lg:sticky lg:top-[calc(var(--rail-height)+24px)]"
          >
            <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-slate uppercase">{t('legal.index')}</p>
            <ol className="mt-4 flex max-h-[calc(100svh-var(--rail-height)-120px)] flex-col gap-1 overflow-y-auto overscroll-contain text-[length:var(--text-small)]">
              {document.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-lg py-1 text-slate transition-colors duration-200 hover:text-royal"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article data-testid="legal-page-document" className="max-w-[72ch]">
            {locale !== 'en' && (
              <p
                data-testid="legal-page-language-note"
                className="mb-10 rounded-2xl bg-stone px-5 py-4 text-[length:var(--text-small)] font-semibold"
              >
                {t('legal.englishOnly')}
              </p>
            )}

            {document.sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mb-12">
                <h2
                  id={`${section.id}-heading`}
                  className="font-heading text-[length:var(--text-lead)] leading-tight font-semibold"
                >
                  {section.heading}
                </h2>
                <div className="mt-4 flex flex-col gap-3 leading-relaxed">
                  {section.blocks.map((block, index) =>
                    block.type === 'heading' ? (
                      <h3 key={index} className="mt-3 font-semibold">
                        {block.text}
                      </h3>
                    ) : block.type === 'list' ? (
                      <ul key={index} className="flex list-disc flex-col gap-1 pl-6 marker:text-orange">
                        {block.items.map((item, itemIndex) => (
                          <li key={itemIndex}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={index} className="whitespace-pre-line">
                        {withLinks(block.text)}
                      </p>
                    )
                  )}
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
