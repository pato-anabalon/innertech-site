import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { legacyRedirects } from './src/data/redirects';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const isProduction = process.env.NODE_ENV === 'production';

const googleTagScriptSources = 'https://www.googletagmanager.com https://*.googletagmanager.com';
const googleTagConnectSources =
  'https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://www.google.co.nz https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.g.doubleclick.net';
const googleTagImageSources =
  'https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google.com https://www.google.co.nz https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.g.doubleclick.net';
const blobSources = 'https://*.public.blob.vercel-storage.com';

const contentSecurityPolicy = [
  "default-src 'self'",
  isProduction
    ? `script-src 'self' 'unsafe-inline' ${googleTagScriptSources}`
    : `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${googleTagScriptSources}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${blobSources} ${googleTagImageSources}`,
  "font-src 'self'",
  `media-src 'self' blob: ${blobSources}`,
  "frame-src 'self' https://www.googletagmanager.com",
  isProduction
    ? `connect-src 'self' https://vitals.vercel-insights.com https://vercel.com https://*.blob.vercel-storage.com ${googleTagConnectSources}`
    : `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://vitals.vercel-insights.com https://vercel.com https://*.blob.vercel-storage.com ${googleTagConnectSources}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  isProduction ? 'upgrade-insecure-requests' : ''
]
  .filter(Boolean)
  .join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  ...(isProduction ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : [])
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ['192.168.68.111'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }]
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // 301 rather than Next's default 308 for permanent redirects: the Google Ads brief asks for 301s.
  async redirects() {
    return legacyRedirects.map((redirect) => ({ ...redirect, statusCode: 301 as const }));
  }
};

export default withNextIntl(nextConfig);
