import { siteConfig } from '@/data/site';
import { googleTagBootstrap } from '@/lib/analytics';

// The Google tag (gtag.js) for Google Ads and GA4, in the <head> of every page, waiting on consent.
export function GoogleTag({ debug }: { debug: boolean }) {
  const { ads, analytics } = siteConfig.google;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: googleTagBootstrap({ ads, analytics, debug }) }} />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${ads}`} />
    </>
  );
}
