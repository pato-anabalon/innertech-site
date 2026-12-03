'use client';

import { useEffect, useRef } from 'react';

import { videos } from '@/data/media';

type LoopVideoProps = { id: keyof typeof videos; className?: string };

// A muted loop that only plays while on screen and stays on its poster under reduced motion.
export function LoopVideo({ id, className = '' }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const video = videos[id];

  useEffect(() => {
    const element = ref.current;

    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.play().catch(() => undefined);
      } else {
        element.pause();
      }
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <video
      data-testid={`loop-video-${id}`}
      ref={ref}
      muted
      loop
      playsInline
      preload="metadata"
      poster={video.poster}
      aria-label={video.alt}
      className={`absolute inset-0 size-full object-cover ${className}`}
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
