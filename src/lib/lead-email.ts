import { getService } from '@/data/services';
import { siteConfig } from '@/data/site';
import { clickIdKeys } from '@/lib/click-ids';
import { NOT_SURE, type QuoteRequest } from '@/lib/quote-request';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const serviceName = (slug: string) => (slug === NOT_SURE ? 'Not sure' : (getService(slug)?.name.en ?? slug));

// The enquiry as Innertech receives it: every field, then where it came from (the page, the language
// and any Google Ads click IDs), in plain text and as a simple HTML table.
export const leadEmail = (lead: QuoteRequest) => {
  const rows: [string, string][] = [
    ['Name', lead.name],
    ['Phone', lead.phone],
    ['Email', lead.email],
    ['Suburb', lead.suburb],
    ['Service', serviceName(lead.service)],
    ['Message', lead.message || '—'],
    ['Form', lead.formName],
    ['Page', lead.page || '—'],
    ['Language', lead.locale || '—'],
    ...clickIdKeys.map((key): [string, string] => [key, lead.clickIds[key] ?? '—'])
  ];

  const subject = `New enquiry: ${serviceName(lead.service)}, ${lead.suburb} (${lead.name})`;
  const text = `${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nSent from ${siteConfig.url}`;
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="color:#555">${escape(label)}</th><td style="white-space:pre-wrap">${escape(value)}</td></tr>`
    )
    .join(
      ''
    )}</table><p style="font-family:Arial,sans-serif;font-size:12px;color:#777">Sent from ${siteConfig.url}</p>`;

  return { subject, text, html };
};
