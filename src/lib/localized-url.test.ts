import { languageAlternates, localizedPath, localizedUrl } from './localized-url';

describe('localizedPath', () => {
  it.each([
    ['/', 'en', '/'],
    ['/', 'es', '/es'],
    ['/services/gate-repairs', 'en', '/services/gate-repairs'],
    ['services/gate-repairs/', 'zh', '/zh/services/gate-repairs']
  ] as const)('should map %s in %s to %s', (path, locale, expected) => {
    expect(localizedPath(path, locale)).toBe(expected);
  });
});

describe('localizedUrl', () => {
  it('should return the bare domain for the English home page', () => {
    expect(localizedUrl('/', 'en')).toBe('https://www.innertech.co.nz');
  });

  it('should prefix non-default locales', () => {
    expect(localizedUrl('/faq', 'es')).toBe('https://www.innertech.co.nz/es/faq');
  });
});

describe('languageAlternates', () => {
  it('should include every locale and an x-default pointing to English', () => {
    expect(languageAlternates('/faq')).toEqual({
      'en-NZ': 'https://www.innertech.co.nz/faq',
      es: 'https://www.innertech.co.nz/es/faq',
      'zh-Hans': 'https://www.innertech.co.nz/zh/faq',
      'x-default': 'https://www.innertech.co.nz/faq'
    });
  });
});
