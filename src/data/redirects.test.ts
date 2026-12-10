import { legacyRedirects } from './redirects';

describe('legacyRedirects', () => {
  it.each([
    ['/customer-care', '/contact-us'],
    ['/customer-care/customer-care', '/contact-us'],
    ['/refund-policy', '/privacy-policy'],
    ['/shipping-policy', '/terms-of-trade']
  ])('should redirect %s to %s', (source, destination) => {
    expect(legacyRedirects).toContainEqual({ source, destination });
  });
});
