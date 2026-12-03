import type { ReactElement } from 'react';

import type { Locale } from '@/i18n/locales';

// Round flags for the language switcher, drawn on a 512 square and cropped to a circle.
// English carries New Zealand's flag: the site speaks to Auckland, in New Zealand English.

const star = (cx: number, cy: number, r: number, rotate = 0) =>
  Array.from({ length: 10 }, (_, i) => {
    const angle = ((rotate - 90 + i * 36) * Math.PI) / 180;
    const radius = i % 2 ? r * 0.382 : r;
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(' ');

// The Southern Cross: red stars edged in white.
const southernCross: [number, number, number][] = [
  [384, 118, 34],
  [306, 246, 34],
  [452, 222, 28],
  [384, 404, 40]
];

function NewZealand() {
  return (
    <>
      <rect width="512" height="512" fill="#00247d" />
      <svg x="0" y="0" width="256" height="256" viewBox="0 0 256 256">
        <path d="M0 0L256 256M256 0L0 256" stroke="#fff" strokeWidth="52" />
        <path d="M0 0L256 256M256 0L0 256" stroke="#cc142b" strokeWidth="17" />
        <path d="M128 0V256M0 128H256" stroke="#fff" strokeWidth="86" />
        <path d="M128 0V256M0 128H256" stroke="#cc142b" strokeWidth="52" />
      </svg>
      {southernCross.map(([cx, cy, r]) => (
        <g key={`${cx}-${cy}`}>
          <polygon points={star(cx, cy, r + 9)} fill="#fff" />
          <polygon points={star(cx, cy, r)} fill="#cc142b" />
        </g>
      ))}
    </>
  );
}

function Spain() {
  return (
    <>
      <rect width="512" height="512" fill="#aa151b" />
      <rect y="128" width="512" height="256" fill="#f1bf00" />
    </>
  );
}

// The four small stars each point one tip at the centre of the large one.
const BIG: [number, number] = [176, 200];
const small: [number, number][] = [
  [326, 110],
  [386, 170],
  [386, 260],
  [326, 320]
];

function China() {
  return (
    <>
      <rect width="512" height="512" fill="#ee1c25" />
      <polygon points={star(BIG[0], BIG[1], 92)} fill="#ffde00" />
      {small.map(([cx, cy]) => (
        <polygon
          key={`${cx}-${cy}`}
          points={star(cx, cy, 31, (Math.atan2(BIG[1] - cy, BIG[0] - cx) * 180) / Math.PI + 90)}
          fill="#ffde00"
        />
      ))}
    </>
  );
}

const flags: Record<Locale, () => ReactElement> = { en: NewZealand, es: Spain, zh: China };

export function LocaleFlag({ locale, className = '' }: { locale: Locale; className?: string }) {
  const Flag = flags[locale];

  return (
    <svg
      viewBox="0 0 512 512"
      className={`overflow-hidden rounded-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <Flag />
    </svg>
  );
}
