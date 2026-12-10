'use client';

import type { ReactNode } from 'react';
import { useSyncExternalStore } from 'react';

import { storedClickIds } from '@/lib/click-ids';
import { whatsappHref } from '@/lib/whatsapp';

const noop = () => () => {};

// A WhatsApp click-to-chat link. Once the page is live it adds the visitor's ad click ID, if any, to
// the pre-filled message.
export function WhatsAppLink({
  className,
  testId,
  children
}: {
  className?: string;
  testId?: string;
  children: ReactNode;
}) {
  const gclid = useSyncExternalStore(
    noop,
    () => storedClickIds().gclid ?? '',
    () => ''
  );

  return (
    <a
      data-testid={testId}
      href={whatsappHref(gclid || undefined)}
      target="_blank"
      rel="noopener"
      className={className}
    >
      {children}
    </a>
  );
}
