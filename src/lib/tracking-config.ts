// Whether this deployment loads the Google tag: always on production, and on a preview or locally
// only when NEXT_PUBLIC_TRACKING is "on" (then in GA4 debug mode, so test visits show in DebugView).
const production = process.env.VERCEL_ENV === 'production';

export const trackingEnabled = production || process.env.NEXT_PUBLIC_TRACKING === 'on';
export const trackingDebug = trackingEnabled && !production;
