import { useTranslations } from 'next-intl';

import { siteConfig } from '@/data/site';
import { Link } from '@/i18n/navigation';

// A kiwi in profile: round body, small head, the long curved beak and two legs.
function Kiwi({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="38" cy="42" rx="30" ry="23" fill="currentColor" />
      <circle cx="64" cy="27" r="9" fill="currentColor" />
      <path d="M70 28 Q86 36 96 62" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M32 62 L30 76 M30 76 L24 78 M30 76 L35 78 M46 62 L47 76 M47 76 L41 78 M47 76 L52 78"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// The aluminium warning sign hung on the closed gate, in the manner of the ones on every Kiwi fence.
// It scales with its own width (container units), so it reads the same on a phone and on a desktop.
export function GateSign({ quoteHref }: { quoteHref: string }) {
  const t = useTranslations('hero');
  const freephone = siteConfig.phones.freephone;

  return (
    <div
      data-testid="gate-sign"
      data-gate-sign
      className="pointer-events-auto invisible relative w-[min(84vw,440px)] rounded-[3cqw] bg-black p-[2.6cqw] opacity-0 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)] @container"
    >
      {/* The two screws that hold it to the gate. */}
      <span className="absolute top-[5cqw] left-[5cqw] size-[2.4cqw] rounded-full bg-stone" />
      <span className="absolute top-[5cqw] right-[5cqw] size-[2.4cqw] rounded-full bg-stone" />

      <p
        data-testid="gate-sign-warning"
        className="font-heading mx-auto mt-[0.8cqw] mb-[2.6cqw] w-fit rounded-[50%] bg-warning px-[9cqw] py-[1.6cqw] text-[9cqw] leading-none font-extrabold tracking-[0.02em] text-white uppercase ring-[0.8cqw] ring-white"
      >
        {t('signWarning')}
      </p>

      <div className="rounded-[1.5cqw] bg-white px-[4cqw] pt-[3cqw] pb-[2.4cqw] text-black">
        <p
          data-testid="gate-sign-line"
          className="font-heading text-[4.4cqw] leading-[1.15] font-extrabold text-balance uppercase"
        >
          {t('signLine')}
        </p>
        <div className="mt-[1cqw] flex items-end justify-between gap-[2cqw]">
          <Link
            data-testid="gate-sign-action"
            href={quoteHref}
            className="font-heading text-[10.5cqw] leading-none font-black tracking-[-0.02em] whitespace-nowrap text-warning uppercase underline-offset-[1.5cqw] hover:underline"
          >
            {t('signAction')}
          </Link>
          <Kiwi className="-mb-[0.6cqw] w-[19cqw] shrink-0 text-black" />
        </div>
        <p className="mt-[1.6cqw] text-[2.9cqw] font-bold tracking-[0.04em] uppercase">
          {t('signSmall')}{' '}
          <a data-testid="gate-sign-phone" href={freephone.href} className="tabular underline underline-offset-2">
            {freephone.display}
          </a>
        </p>
      </div>
    </div>
  );
}
