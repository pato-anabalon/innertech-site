import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { WhatsAppLink } from '@/components/molecules/whatsapp-link';
import { QuoteForm } from '@/components/organisms/quote-form';
import { siteConfig } from '@/data/site';

// The contact page's working part: on the left what happens after sending and every other way in
// (phones, WhatsApp, email); on the right the enquiry form on a white sheet.
export function QuoteSection() {
  const t = useTranslations('contact');
  const tc = useTranslations();
  const { phones } = siteConfig;

  return (
    <section
      id="quote-form"
      data-testid="quote-section"
      aria-labelledby="quote-heading"
      className="scroll-mt-24 bg-stone"
    >
      <div className="scene-frame grid gap-12 py-[var(--section-gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:gap-16">
        <div>
          <h2
            id="quote-heading"
            data-testid="quote-section-heading"
            className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {t('heading')}
          </h2>
          <p className="mt-5 max-w-[40ch] text-[length:var(--text-lead)]">{t('intro')}</p>

          <ol data-testid="quote-section-steps" className="mt-10 flex flex-col gap-4">
            {(['reply', 'visit', 'quote'] as const).map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="font-display text-[length:var(--text-lead)] leading-none text-orange">
                  {index + 1}.
                </span>
                <span>{t(`steps.${step}`)}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12">
            <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-slate uppercase">{t('other')}</p>
            <ul data-testid="quote-section-contact" className="mt-4 flex flex-wrap gap-2">
              {(['freephone', 'office', 'mobile'] as const).map((id) => (
                <li key={id}>
                  <a
                    href={phones[id].href}
                    className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white/70 px-4 text-[length:var(--text-small)] ring-1 ring-ink/10 transition-colors duration-200 hover:bg-white"
                  >
                    <Phone aria-hidden="true" className="size-3.5 text-orange" strokeWidth={2} />
                    <span className="text-slate">{tc(`phones.${id}`)}</span>
                    <span className="tabular font-semibold">{phones[id].display}</span>
                  </a>
                </li>
              ))}
              <li>
                <WhatsAppLink
                  testId="quote-section-whatsapp"
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#25d366] px-4 text-[length:var(--text-small)] font-semibold text-ink transition-colors duration-200 hover:bg-[#3ee07a]"
                >
                  <MessageCircle aria-hidden="true" className="size-4" strokeWidth={2} />
                  {t('whatsapp')}
                </WhatsAppLink>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white/70 px-4 text-[length:var(--text-small)] font-semibold ring-1 ring-ink/10 transition-colors duration-200 hover:bg-white"
                >
                  <Mail aria-hidden="true" className="size-3.5 text-orange" strokeWidth={2} />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-[length:var(--text-small)] text-slate">
              {tc('home.facts.hours')} · {tc('common.servicingAuckland')}
            </p>
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.3)] sm:p-9">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
