// The site's side of the Google tag: consent, events and the lead details for enhanced conversions.
// Every call is a no-op when the tag is not on the page (local development, previews).

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

export type Consent = 'granted' | 'denied';

export const CONSENT_KEY = 'innertech:consent';
// Fired to open the cookie banner again (from "Cookie settings" in the footer).
export const CONSENT_OPEN_EVENT = 'innertech:consent-open';

const consentSignals = (value: Consent) => ({
  ad_storage: value,
  ad_user_data: value,
  ad_personalization: value,
  analytics_storage: value
});

const gtag: Gtag = (...args) => window.gtag?.(...args);

export const readConsent = (): Consent | null => {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
};

export const saveConsent = (value: Consent) => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Blocked storage: the choice holds for this page only.
  }

  gtag('consent', 'update', consentSignals(value));
};

export const track = (event: string, params: Record<string, string> = {}) => gtag('event', event, params);

// Phone numbers in E.164 for enhanced conversions; NZ numbers are usually typed with a leading 0.
export const toE164 = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '');

  if (digits.startsWith('+')) {
    return digits;
  }

  if (digits.startsWith('00')) {
    return `+${digits.slice(2)}`;
  }

  if (digits.startsWith('64')) {
    return `+${digits}`;
  }

  return `+64${digits.replace(/^0/, '')}`;
};

// The submitted email and phone, which the Google tag hashes before sending (only with consent).
export const setLeadUserData = ({ email, phone }: { email: string; phone: string }) =>
  gtag('set', 'user_data', { email: email.trim().toLowerCase(), phone_number: toE164(phone) });

// Which event a link fires when it is followed, if any.
export const linkEvent = (href: string) => {
  if (href.startsWith('tel:')) {
    return 'phone_click';
  }

  if (href.startsWith('mailto:')) {
    return 'email_click';
  }

  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
    return 'whatsapp_click';
  }

  return null;
};

// The inline script that sets the tag up before it loads: consent denied by default (Consent Mode
// v2), the visitor's earlier choice applied, and both destinations configured.
export const googleTagBootstrap = ({ ads, analytics, debug }: { ads: string; analytics: string; debug: boolean }) =>
  [
    'window.dataLayer=window.dataLayer||[];',
    'function gtag(){dataLayer.push(arguments);}',
    `gtag('consent','default',${JSON.stringify({ ...consentSignals('denied'), wait_for_update: 500 })});`,
    "gtag('set','ads_data_redaction',true);",
    "gtag('set','url_passthrough',true);",
    `try{if(localStorage.getItem('${CONSENT_KEY}')==='granted'){gtag('consent','update',${JSON.stringify(consentSignals('granted'))});}}catch(e){}`,
    "gtag('js',new Date());",
    `gtag('config','${ads}',{allow_enhanced_conversions:true});`,
    `gtag('config','${analytics}'${debug ? ',{debug_mode:true}' : ''});`
  ].join('');
