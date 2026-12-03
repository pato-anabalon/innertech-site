// The four shapes of the Innertech mark, traced from the logo: dot, post, triangle and arm.
// The arm takes `currentColor` so it reads on both light and dark grounds.
export function BrandMark({ className = '', testId = 'brand-mark' }: { className?: string; testId?: string }) {
  return (
    <svg data-testid={testId} viewBox="0 0 120 87" className={className} aria-hidden="true" focusable="false">
      <circle cx="15" cy="15" r="13.5" fill="#F68A21" />
      <rect x="0" y="30" width="30" height="57" fill="#9DAED8" />
      <polygon points="30,30 60,0 60,30" fill="#2D3D97" />
      <polygon points="60,30 90,0 120,0 120,30 90,30 90,87 60,87" fill="currentColor" />
    </svg>
  );
}
