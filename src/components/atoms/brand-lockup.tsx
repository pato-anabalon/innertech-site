import { BrandMark } from '@/components/atoms/brand-mark';

// The mark beside the two-line name. Everything is sized from `--logo` (the mark's height): the
// capitals of INNERTECH and of GATE AUTOMATION are trimmed to their cap height, so the two lines
// stand exactly as tall as the mark.
export function BrandLockup({ className = '', testId = 'brand-lockup' }: { className?: string; testId?: string }) {
  return (
    <span data-testid={testId} className={`flex items-center gap-[calc(var(--logo)*0.3)] ${className}`}>
      <BrandMark className="h-[var(--logo)] w-auto shrink-0" />
      <span className="flex h-[var(--logo)] w-max flex-col justify-between uppercase">
        <span className="font-display text-[calc(var(--logo)*0.8)] leading-none [text-box:trim-both_cap_alphabetic]">
          Innertech
        </span>
        <span className="font-heading text-[calc(var(--logo)*0.3)] leading-none font-semibold tracking-[0.3em] [text-box:trim-both_cap_alphabetic]">
          Gate Automation
        </span>
      </span>
    </span>
  );
}
