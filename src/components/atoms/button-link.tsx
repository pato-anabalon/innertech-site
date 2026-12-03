import type { ComponentProps } from 'react';

import { Link } from '@/i18n/navigation';

type Tone = 'accent' | 'paper' | 'ink' | 'glass' | 'outline' | 'glass-ink' | 'outline-ink';

const tones: Record<Tone, string> = {
  accent: 'bg-orange text-ink hover:bg-[#ff9a35]',
  paper: 'bg-paper text-ink hover:bg-white',
  ink: 'bg-ink text-paper hover:bg-navy',
  // For dark grounds: frosted glass with a lit top edge, and its bordered companion.
  glass:
    'bg-white/12 text-paper ring-1 ring-white/25 backdrop-blur-md shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] hover:bg-white/20',
  outline: 'text-paper ring-1 ring-white/45 hover:bg-white/10 hover:ring-white/70',
  // The same pair for light grounds.
  'glass-ink':
    'bg-white/55 text-ink ring-1 ring-ink/15 backdrop-blur-md shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_10px_30px_-14px_rgb(0_0_0/0.35)] hover:bg-white/85',
  'outline-ink': 'text-ink ring-1 ring-ink/30 hover:bg-ink/5 hover:ring-ink/60'
};

export const buttonClassName = (tone: Tone = 'accent', className = '') =>
  `inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[length:var(--text-small)] font-semibold tracking-[0.01em] transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-out-soft)] active:translate-y-px ${tones[tone]} ${className}`;

type ButtonLinkProps = ComponentProps<typeof Link> & { tone?: Tone };

export function ButtonLink({ tone = 'accent', className = '', ...props }: ButtonLinkProps) {
  return <Link className={buttonClassName(tone, className)} {...props} />;
}
