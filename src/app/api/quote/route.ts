import { Resend } from 'resend';

import { leadEmail } from '@/lib/lead-email';
import { validateQuoteRequest } from '@/lib/quote-request';

// Enquiries from the site's forms, emailed to Innertech with Resend.

const MAX_BODY = 20_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// A per-instance limit on how often one address can send: enough to stop a script hammering the form.
const recent = new Map<string, number[]>();

const limited = (ip: string) => {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);

  if (hits.length >= MAX_PER_WINDOW) {
    recent.set(ip, hits);
    return true;
  }

  recent.set(ip, [...hits, now]);
  return false;
};

const fail = (error: string, status: number, extra: object = {}) =>
  Response.json({ ok: false, error, ...extra }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  if (limited(ip)) {
    return fail('rateLimited', 429);
  }

  const raw = await request.text();

  if (raw.length > MAX_BODY) {
    return fail('invalid', 413);
  }

  let body: unknown;

  try {
    body = JSON.parse(raw);
  } catch {
    return fail('invalid', 400);
  }

  // The hidden "company" field is left empty by people and filled in by bots: thank them and drop it.
  if (body && typeof body === 'object' && (body as Record<string, unknown>).company) {
    return Response.json({ ok: true });
  }

  const result = validateQuoteRequest(body);

  if (!result.ok) {
    return fail('invalid', 422, { errors: result.errors });
  }

  const { RESEND_API_KEY, LEADS_TO_EMAIL, LEADS_FROM_EMAIL } = process.env;
  const email = leadEmail(result.data);

  if (!RESEND_API_KEY || !LEADS_TO_EMAIL || !LEADS_FROM_EMAIL) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[api/quote] Email not configured; the enquiry would have been:\n%s', email.text);
      return Response.json({ ok: true });
    }

    console.error('[api/quote] RESEND_API_KEY, LEADS_TO_EMAIL or LEADS_FROM_EMAIL is missing');
    return fail('unavailable', 503);
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: LEADS_FROM_EMAIL,
    to: LEADS_TO_EMAIL,
    replyTo: result.data.email,
    ...email
  });

  if (error) {
    console.error('[api/quote] Resend refused the email', error);
    return fail('unavailable', 502);
  }

  return Response.json({ ok: true });
}
