import { FolderCard } from '@/components/molecules/folder-card';
import type { MenuCard as MenuCardData } from '@/lib/site-menu';

type MenuCardProps = {
  card: MenuCardData;
  index: number;
  label: string;
  sizes: string;
  onNavigate?: () => void;
  className?: string;
};

// A case study in the menu: the job as a small folder, numbered in the order the panel shows it.
export function MenuCard({ card, index, label, sizes, onNavigate, className = '' }: MenuCardProps) {
  return (
    <FolderCard
      href={card.href}
      number={index + 1}
      title={card.title}
      detail={card.place}
      detailLabel={label}
      photo={card.photo}
      photoSizes={sizes}
      testId={`menu-card-${card.id}`}
      photoTestId={`menu-card-photo-${card.id}`}
      onNavigate={onNavigate}
      className={className}
    />
  );
}
