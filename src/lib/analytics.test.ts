import { googleTagBootstrap, linkEvent, toE164 } from './analytics';

describe('toE164', () => {
  it.each([
    ['021 123 4567', '+64211234567'],
    ['(09) 218-7975', '+6492187975'],
    ['+64 21 123 4567', '+64211234567'],
    ['0061 2 9999 0000', '+61299990000'],
    ['64211234567', '+64211234567']
  ])('should turn %s into %s', (phone, expected) => {
    expect(toE164(phone)).toBe(expected);
  });
});

describe('linkEvent', () => {
  it.each([
    ['tel:+64800860501', 'phone_click'],
    ['mailto:service@innertech.co.nz', 'email_click'],
    ['https://wa.me/6421860547?text=Hi', 'whatsapp_click'],
    ['/contact-us', null],
    ['https://www.facebook.com/innertechltd/', null]
  ])('should map %s to %s', (href, expected) => {
    expect(linkEvent(href)).toBe(expected);
  });
});

describe('googleTagBootstrap', () => {
  it('should deny consent by default and configure both destinations', () => {
    const script = googleTagBootstrap({ ads: 'AW-1', analytics: 'G-1', debug: false });

    expect(script).toContain('"ad_storage":"denied"');
    expect(script).toContain("gtag('config','AW-1',{allow_enhanced_conversions:true})");
    expect(script).toContain("gtag('config','G-1')");
  });

  it('should turn on GA4 debug mode when asked', () => {
    const script = googleTagBootstrap({ ads: 'AW-1', analytics: 'G-1', debug: true });

    expect(script).toContain("gtag('config','G-1',{debug_mode:true})");
  });
});
