import Image from 'next/image';

import { photos, type PhotoId } from '@/data/media';

type PhotoProps = {
  id: PhotoId;
  className?: string;
  sizes: string;
  priority?: boolean;
  // CSS object-position, used to keep the subject clear of overlaid text.
  position?: string;
  testId?: string;
};

// Fills its parent; the parent sets the aspect ratio or height.
export function Photo({ id, className = '', sizes, priority = false, position = 'center', testId }: PhotoProps) {
  const photo = photos[id];

  return (
    <Image
      data-testid={testId ?? `photo-${id}`}
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  );
}
