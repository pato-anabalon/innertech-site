'use client';

import { type ReactNode, useEffect, useSyncExternalStore } from 'react';

import { useRouter } from '@/i18n/navigation';
import { parseLead, readLeadSnapshot } from '@/lib/lead-handoff';

const noop = () => () => {};

// Shows the thank-you page only to someone who has just sent a form in this tab; anyone else (a
// bookmark, a search result, a shared link) is sent on to the contact page.
export function LeadGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const snapshot = useSyncExternalStore(noop, readLeadSnapshot, () => undefined);
  const lead = snapshot === undefined ? undefined : parseLead(snapshot);

  useEffect(() => {
    if (lead === null) {
      router.replace('/contact-us');
    }
  }, [lead, router]);

  return lead ? children : null;
}
