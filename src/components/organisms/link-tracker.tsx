'use client';

import { useEffect } from 'react';

import { linkEvent, track } from '@/lib/analytics';

// One listener for the whole page: every phone, email and WhatsApp link fires its event when it is
// followed, wherever it sits and however it was rendered.
export function LinkTracker() {
  useEffect(() => {
    const follow = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]');
      const href = link?.getAttribute('href') ?? '';
      const name = linkEvent(href);

      if (link && name) {
        track(name, {
          link_url: href,
          link_text: (link.textContent ?? '').trim().slice(0, 100)
        });
      }
    };

    document.addEventListener('click', follow, { capture: true });
    return () => document.removeEventListener('click', follow, { capture: true });
  }, []);

  return null;
}
