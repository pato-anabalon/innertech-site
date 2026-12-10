// Google Ads click IDs. Read from the landing URL, kept for 90 days in a first-party cookie, and
// sent with every enquiry so Innertech can tell which leads came from an ad.

export const clickIdKeys = ['gclid', 'gbraid', 'wbraid'] as const;

export type ClickIdKey = (typeof clickIdKeys)[number];
export type ClickIds = Partial<Record<ClickIdKey, string>>;

export const CLICK_ID_COOKIE = 'innertech_click_ids';
const MAX_AGE = 60 * 60 * 24 * 90;

// Click IDs are URL-safe tokens; anything else is ignored.
const VALID = /^[\w.-]{1,256}$/;

export const sanitizeClickIds = (input: unknown): ClickIds => {
  if (!input || typeof input !== 'object') {
    return {};
  }

  return Object.fromEntries(
    clickIdKeys.flatMap((key) => {
      const value = (input as Record<string, unknown>)[key];
      return typeof value === 'string' && VALID.test(value) ? [[key, value]] : [];
    })
  );
};

export const clickIdsFromSearch = (search: string): ClickIds =>
  sanitizeClickIds(Object.fromEntries(new URLSearchParams(search)));

export const clickIdsFromCookie = (cookies: string): ClickIds => {
  const entry = cookies
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CLICK_ID_COOKIE}=`));

  if (!entry) {
    return {};
  }

  try {
    return sanitizeClickIds(JSON.parse(decodeURIComponent(entry.slice(CLICK_ID_COOKIE.length + 1))));
  } catch {
    return {};
  }
};

// On landing: a new ad click replaces whatever an earlier one left.
export const captureClickIds = () => {
  const ids = clickIdsFromSearch(window.location.search);

  if (!Object.keys(ids).length) {
    return;
  }

  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CLICK_ID_COOKIE}=${encodeURIComponent(JSON.stringify(ids))}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
};

export const storedClickIds = (): ClickIds =>
  typeof document === 'undefined' ? {} : clickIdsFromCookie(document.cookie);
