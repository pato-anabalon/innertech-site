import { CLICK_ID_COOKIE, clickIdsFromCookie, clickIdsFromSearch } from './click-ids';

describe('clickIdsFromSearch', () => {
  it('should read gclid, gbraid and wbraid from the landing URL', () => {
    const ids = clickIdsFromSearch('?utm_source=google&gclid=TEST123&gbraid=abc-1&wbraid=x.y');

    expect(ids).toEqual({ gclid: 'TEST123', gbraid: 'abc-1', wbraid: 'x.y' });
  });

  it('should ignore values that are not click IDs', () => {
    const ids = clickIdsFromSearch('?gclid=%3Cscript%3E');

    expect(ids).toEqual({});
  });
});

describe('clickIdsFromCookie', () => {
  it('should read the stored click IDs among other cookies', () => {
    const cookie = `theme=dark; ${CLICK_ID_COOKIE}=${encodeURIComponent(JSON.stringify({ gclid: 'TEST123' }))}`;

    expect(clickIdsFromCookie(cookie)).toEqual({ gclid: 'TEST123' });
  });

  it('should return nothing for a damaged cookie', () => {
    expect(clickIdsFromCookie(`${CLICK_ID_COOKIE}=%7Bnot-json`)).toEqual({});
  });
});
