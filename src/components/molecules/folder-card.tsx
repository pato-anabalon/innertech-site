import { ArrowUpRight } from 'lucide-react';

import { Photo } from '@/components/atoms/photo';
import type { PhotoId } from '@/data/media';
import { Link } from '@/i18n/navigation';

// Each tone sets the frame, the folder's colour (`--panel`) and its text.
const tones = [
  'bg-ink text-paper [--panel:var(--color-navy)]',
  'bg-periwinkle text-ink [--panel:var(--color-paper)]',
  'bg-black text-paper [--panel:var(--color-gate)]'
];

// The same folder at two scales: small in the menu, large where it is the section's subject.
const sizes = {
  menu: {
    frame: 'rounded-[22px] p-1.5',
    inner: 'rounded-[16px]',
    tab: 'h-6 rounded-tl-[14px]',
    shoulder: 'h-6 w-8',
    body: 'top-[calc(1.5rem-1px)] rounded-tr-[14px]',
    head: 'inset-x-4 top-3',
    number: 'text-[2.75rem]',
    arrow: 'mt-6 size-5',
    foot: 'inset-x-4 bottom-4',
    title: '',
    drop: 'group-hover:translate-y-8'
  },
  feature: {
    frame: 'rounded-[32px] p-2.5',
    inner: 'rounded-[24px]',
    tab: 'h-10 rounded-tl-[22px]',
    shoulder: 'h-10 w-14',
    body: 'top-[calc(2.5rem-1px)] rounded-tr-[22px]',
    head: 'inset-x-7 top-5',
    number: 'text-[clamp(3.5rem,4.6vw,5rem)]',
    arrow: 'mt-10 size-7',
    foot: 'inset-x-7 bottom-7',
    title: 'text-[length:var(--text-statement)]',
    drop: 'group-hover:translate-y-12'
  }
};

type FolderCardProps = {
  href: string;
  number: number;
  title: string;
  detail: string;
  // Read before the detail by screen readers ("Case study: Bombay").
  detailLabel?: string;
  photo: PhotoId;
  photoSizes: string;
  size?: keyof typeof sizes;
  testId: string;
  photoTestId?: string;
  onNavigate?: () => void;
  className?: string;
};

// A card drawn as a folder: a picture behind, a folder in front whose tab rises over the picture,
// carrying a number, a title and a line of detail. On hover the folder drops with a short cushioned
// bounce, taking the number and arrow with it; the words stay put.
export function FolderCard({
  href,
  number,
  title,
  detail,
  detailLabel,
  photo,
  photoSizes,
  size = 'menu',
  testId,
  photoTestId,
  onNavigate,
  className = ''
}: FolderCardProps) {
  const s = sizes[size];
  const drop = `transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] ${s.drop}`;

  return (
    <Link
      data-testid={testId}
      href={href}
      onClick={onNavigate}
      className={`group block aspect-[3/4] ${s.frame} ${tones[(number - 1) % tones.length]} ${className}`}
    >
      <span className={`relative block h-full overflow-hidden ${s.inner}`}>
        <span className="absolute inset-x-0 top-0 block h-[60%]">
          <Photo
            id={photo}
            sizes={photoSizes}
            testId={photoTestId}
            className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
          />
        </span>

        <span className="absolute inset-x-0 top-[36%] bottom-0 block">
          {/* The folder runs past the card's foot so its drop never opens a gap at the bottom. */}
          <span aria-hidden="true" className={`absolute inset-x-0 top-0 -bottom-16 block ${drop}`}>
            <span className={`absolute top-0 left-0 w-[40%] bg-[var(--panel)] ${s.tab}`} />
            <svg
              viewBox="0 0 32 24"
              preserveAspectRatio="none"
              className={`absolute top-0 left-[calc(40%-1px)] fill-[var(--panel)] ${s.shoulder}`}
            >
              <path d="M0 0C16 0 16 24 32 24H0Z" />
            </svg>
            <span className={`absolute inset-x-0 bottom-0 bg-[var(--panel)] ${s.body}`} />
            <span className={`absolute flex items-start justify-between gap-3 ${s.head}`}>
              <span className={`font-heading tabular leading-none font-semibold ${s.number}`}>
                {String(number).padStart(2, '0')}
              </span>
              <ArrowUpRight className={`shrink-0 ${s.arrow}`} />
            </span>
          </span>
          <span className={`absolute flex flex-col ${s.foot}`}>
            <span className={`font-heading leading-tight font-semibold ${s.title}`}>{title}</span>
            <span className="mt-1 text-[length:var(--text-small)] leading-snug opacity-70">
              {detailLabel && <span className="sr-only">{detailLabel}: </span>}
              {detail}
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
