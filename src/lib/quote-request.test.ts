import { validateQuoteRequest } from './quote-request';

const valid = {
  name: 'Sam Taylor',
  phone: '021 123 4567',
  email: 'sam@example.co.nz',
  suburb: 'Remuera',
  service: 'gate-repairs',
  message: ''
};

describe('validateQuoteRequest', () => {
  it('should accept a complete enquiry without a message', () => {
    const result = validateQuoteRequest(valid);

    expect(result.ok).toBe(true);
  });

  it('should default the form name and keep only valid click IDs', () => {
    const result = validateQuoteRequest({
      ...valid,
      formName: 'Not a form name!',
      clickIds: { gclid: 'Cj0KCQ-abc_123', gbraid: '<script>', wbraid: 42 }
    });

    expect(result).toMatchObject({
      ok: true,
      data: { formName: 'quote_request', clickIds: { gclid: 'Cj0KCQ-abc_123' } }
    });
    expect(result.ok && result.data.clickIds).not.toHaveProperty('gbraid');
  });

  it.each([
    ['name', '', 'required'],
    ['name', 'Patrick 123', 'invalid'],
    ['name', 'P', 'invalid'],
    ['phone', '12ab', 'invalid'],
    ['phone', '+894578aasdasd', 'invalid'],
    ['phone', '123 45', 'invalid'],
    ['phone', '021 + 123 4567', 'invalid'],
    ['email', 'sam@', 'invalid'],
    ['email', 'asdasd &$^%', 'invalid'],
    ['email', 'sam@example', 'invalid'],
    ['email', 'sam^$*&()!?=%@example.com', 'invalid'],
    ['email', 'sam..taylor@example.com', 'invalid'],
    ['email', '.sam@example.com', 'invalid'],
    ['email', 'sam@@example.com', 'invalid'],
    ['suburb', '2343', 'invalid'],
    ['suburb', '   ', 'required'],
    ['service', 'rocket-repairs', 'invalid'],
    ['message', 'x'.repeat(3001), 'tooLong']
  ])('should report %s as %s when it is "%s"', (field, value, error) => {
    const result = validateQuoteRequest({ ...valid, [field]: value });

    expect(result).toEqual({ ok: false, errors: { [field]: error } });
  });

  it.each([
    ['name', "Mere Te Huia-O'Brien"],
    ['name', '王小明'],
    ['suburb', 'Whangaparāoa'],
    ['suburb', 'St. Heliers'],
    ['phone', '+64 21 123 4567'],
    ['phone', '(09) 218-7975'],
    ['email', 'sam.taylor+gates@mail.example.co.nz'],
    ['email', 'sam_taylor-nz@example.com']
  ])('should accept %s "%s"', (field, value) => {
    const result = validateQuoteRequest({ ...valid, [field]: value });

    expect(result.ok).toBe(true);
  });

  it('should reject input that is not an object', () => {
    const result = validateQuoteRequest(null);

    expect(result.ok).toBe(false);
  });
});
