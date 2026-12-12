'use client';

import { ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Fragment, type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { BrandMark } from '@/components/atoms/brand-mark';
import { Photo } from '@/components/atoms/photo';
import type { PhotoId } from '@/data/media';

type FaqChatProps = {
  id: string;
  heading: string;
  intro: string;
  status: string;
  facts: ReactNode[];
  items: { question: string; answer: string }[];
  actions: ReactNode;
  backdrop: PhotoId;
};

// How long Innertech "types" before an answer arrives.
const TYPING_MS = 900;

const noop = () => () => {};

// The common questions as a conversation with Innertech: the reader picks a question, it goes up as
// their message, and after a moment of typing the answer comes back from Innertech. The page is
// written with the whole conversation, every question answered, so it reads in full without
// script (and to search engines); once the page is live the thread starts with a greeting and
// fills as questions are asked.
export function FaqChat({ id, heading, intro, status, facts, items, actions, backdrop }: FaqChatProps) {
  const t = useTranslations('home');
  const live = useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
  const [asked, setAsked] = useState<number[]>([]);
  const [typing, setTyping] = useState<number | null>(null);
  const thread = useRef<HTMLOListElement>(null);
  const row = useRef<HTMLDivElement>(null);
  // On a phone the suggestions scroll sideways; this says whether some are still out of view.
  const [more, setMore] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const shown = live ? asked : items.map((_, index) => index);
  const waiting = items.map((_, index) => index).filter((index) => !shown.includes(index));

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const list = row.current;

    if (!list) {
      return;
    }

    const measure = () => setMore(list.scrollLeft + list.clientWidth < list.scrollWidth - 4);
    measure();
    list.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      list.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [waiting.length]);

  // Keep the newest message in view inside the thread (never scrolls the page).
  useEffect(() => {
    const list = thread.current;
    list?.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [asked, typing]);

  const ask = (index: number) => {
    if (typing !== null) {
      return;
    }

    setAsked((current) => [...current, index]);
    setTyping(index);
    timer.current = window.setTimeout(
      () => setTyping(null),
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : TYPING_MS
    );
  };

  const avatar = (
    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper">
      <BrandMark testId="faq-chat-avatar" className="h-4 w-auto text-navy" />
    </span>
  );

  const reply = (text: string, key: string) => (
    <li key={key} className="flex animate-[bubble-in_0.45s_var(--ease-out-soft)_both] items-end gap-3">
      {avatar}
      <p className="max-w-[85%] rounded-[20px] rounded-bl-md bg-royal px-4 py-3 leading-snug">{text}</p>
    </li>
  );

  return (
    <section data-testid="faq-chat" aria-labelledby={id} className="relative overflow-hidden bg-navy text-paper">
      <Photo id={backdrop} sizes="100vw" />
      <div className="absolute inset-0 bg-ink/75" />

      <div className="scene-frame relative grid gap-12 py-[var(--section-gap)] lg:grid-cols-[1fr_minmax(0,560px)] lg:items-center lg:gap-16">
        <div>
          <h2
            data-testid="faq-chat-heading"
            id={id}
            className="font-heading text-[length:var(--text-title)] leading-[1.02] font-semibold tracking-[-0.02em]"
          >
            {heading}
          </h2>
          <p data-testid="faq-chat-intro" data-text className="mt-5 max-w-[40ch] text-[length:var(--text-lead)]">
            {intro}
          </p>
          <ul data-testid="faq-chat-facts" data-text className="mt-10 flex flex-col gap-3">
            {facts.map((fact, index) => (
              <li key={index} className="flex items-baseline gap-3">
                <span aria-hidden="true" className="size-2 shrink-0 translate-y-[-0.1em] rounded-full bg-orange" />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
          <div
            data-testid="faq-chat-actions"
            className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8"
          >
            {actions}
          </div>
        </div>

        {/* The chat window. */}
        <div
          data-testid="faq-chat-window"
          className="flex flex-col overflow-hidden rounded-[28px] bg-white/8 shadow-[inset_0_1px_0_rgb(255_255_255/0.2)] ring-1 ring-white/15 backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 bg-white/6 px-5 py-4">
            {avatar}
            <div className="leading-tight">
              <p className="font-semibold">Innertech</p>
              <p className="mt-0.5 flex items-center gap-2 text-[0.8125rem] text-paper/70">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
                {status}
              </p>
            </div>
          </div>

          <ol
            ref={thread}
            data-testid="faq-chat-thread"
            aria-live="polite"
            className="flex h-[min(56svh,480px)] flex-col gap-4 overflow-y-auto overscroll-contain px-5 py-6 [scrollbar-width:thin]"
          >
            {reply(t('faqGreeting'), 'greeting')}

            {shown.map((index) => (
              <Fragment key={index}>
                <li
                  data-testid={`faq-chat-question-${index}`}
                  className="flex animate-[bubble-in_0.45s_var(--ease-out-soft)_both] justify-end"
                >
                  <p className="max-w-[85%] rounded-[20px] rounded-br-md bg-white/14 px-4 py-3 leading-snug font-semibold ring-1 ring-white/20">
                    {items[index].question}
                  </p>
                </li>
                {typing === index ? (
                  <li className="flex animate-[bubble-in_0.3s_var(--ease-out-soft)_both] items-end gap-3">
                    {avatar}
                    <p
                      role="status"
                      aria-label={t('faqTyping')}
                      className="flex gap-1.5 rounded-[20px] rounded-bl-md bg-royal px-4 py-4"
                    >
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          style={{ animationDelay: `${dot * 0.15}s` }}
                          className="size-1.5 animate-[typing-dot_1s_ease-in-out_infinite] rounded-full bg-paper"
                        />
                      ))}
                    </p>
                  </li>
                ) : (
                  reply(items[index].answer, `answer-${index}`)
                )}
              </Fragment>
            ))}
          </ol>

          <div data-testid="faq-chat-suggestions" className="bg-white/6 px-5 py-4">
            {waiting.length ? (
              <>
                <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-paper/60 uppercase">
                  {t('faqAsk')} <span className="tabular sm:hidden">· {waiting.length}</span>
                </p>
                <div className="relative mt-3">
                  <div
                    ref={row}
                    className={`flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:[mask-image:none] ${
                      more ? '[mask-image:linear-gradient(to_right,#000_70%,transparent)]' : ''
                    }`}
                  >
                    {waiting.map((index) => (
                      <button
                        data-testid={`faq-chat-suggestion-${index}`}
                        key={index}
                        type="button"
                        onClick={() => ask(index)}
                        disabled={typing !== null}
                        className="min-h-10 shrink-0 cursor-pointer rounded-full bg-white/12 px-4 text-left text-[length:var(--text-small)] font-semibold shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ring-1 ring-white/25 backdrop-blur-md transition-[background-color,opacity] duration-200 hover:bg-white/20 disabled:cursor-wait disabled:opacity-60"
                      >
                        {items[index].question}
                      </button>
                    ))}
                  </div>
                  {more && (
                    <button
                      data-testid="faq-chat-more"
                      type="button"
                      onClick={() => row.current?.scrollBy({ left: row.current.clientWidth * 0.7, behavior: 'smooth' })}
                      aria-label={t('faqMore', { count: waiting.length })}
                      className="absolute top-0 right-0 grid size-10 cursor-pointer place-items-center rounded-full bg-orange text-ink shadow-[0_8px_20px_-8px_rgb(0_0_0/0.6)] sm:hidden"
                    >
                      <ChevronRight aria-hidden="true" className="size-5" />
                    </button>
                  )}
                </div>
              </>
            ) : (
              <p className="text-[length:var(--text-small)] text-paper/80">{t('faqDone')}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
