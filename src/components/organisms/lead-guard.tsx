'use client';

import { type ReactNode, useEffect, useSyncExternalStore } from 'react';

import { siteConfig } from '@/data/site';
import { useRouter } from '@/i18n/navigation';
import { setLeadUserData } from '@/lib/analytics';
import { markLeadReported, parseLead, readLeadSnapshot } from '@/lib/lead-handoff';

const noop = () => () => {};
const leadLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;

// Shows the thank-you page only to someone who has just sent a form in this tab; anyone else (a
// bookmark, a search result, a shared link) is sent on to the contact page. On arrival it hands the
// lead's email and phone to the Google tag for enhanced conversions and, when a conversion label is
// set, reports the Google Ads conversion, once per lead.
export function LeadGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const snapshot = useSyncExternalStore(noop, readLeadSnapshot, () => undefined);
  const lead = snapshot === undefined ? undefined : parseLead(snapshot);

  useEffect(() => {
    if (lead === null) {
      router.replace('/contact-us');
      return;
    }

    if (lead && !lead.reported) {
      setLeadUserData(lead);

      if (leadLabel) {
        window.gtag?.('event', 'conversion', { send_to: `${siteConfig.google.ads}/${leadLabel}` });
      }

      markLeadReported(lead);
    }
  }, [lead, router]);

  return lead ? children : null;
}
