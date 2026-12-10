import { whatsappHref } from './whatsapp';

describe('whatsappHref', () => {
  it('should link to the customer service mobile with the pre-filled message', () => {
    expect(whatsappHref()).toBe(
      "https://wa.me/6421860547?text=Hi%20Innertech%2C%20I'd%20like%20help%20with%20my%20gate."
    );
  });

  it('should add the ad click ID as a reference', () => {
    expect(decodeURIComponent(whatsappHref('TEST123'))).toContain('(Ref: TEST123)');
  });
});
