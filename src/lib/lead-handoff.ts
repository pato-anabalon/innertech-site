// What a successful form submission hands to /thank-you, in this tab's session storage (never the URL):
// the proof that someone really sent a form, and the email and phone the Google tag needs for
// enhanced conversions. It lapses after half an hour.

export type LeadHandoff = { formName: string; email: string; phone: string; at: number; reported?: boolean };

const KEY = 'innertech:lead';
const LIFETIME_MS = 30 * 60 * 1000;

export const saveLead = (lead: Omit<LeadHandoff, 'at'>) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...lead, at: Date.now() }));
  } catch {
    // Blocked storage: the thank-you page will send the visitor back to the form's page instead.
  }
};

// After /thank-you has reported the lead, so reloading the page does not count it twice.
export const markLeadReported = (lead: LeadHandoff) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...lead, reported: true }));
  } catch {
    // Blocked storage: nothing to mark.
  }
};

// The raw stored value, stable between reads, for `useSyncExternalStore`.
export const readLeadSnapshot = () => {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const parseLead = (snapshot: string | null): LeadHandoff | null => {
  if (!snapshot) {
    return null;
  }

  try {
    const lead = JSON.parse(snapshot) as LeadHandoff;
    return typeof lead.at === 'number' && Date.now() - lead.at < LIFETIME_MS ? lead : null;
  } catch {
    return null;
  }
};
