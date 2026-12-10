import { services } from '@/data/services';
import { sanitizeClickIds, type ClickIds } from '@/lib/click-ids';

// The enquiry form's contract, shared by the form (to check before sending) and /api/quote (to check
// again on arrival).

export const quoteFields = ['name', 'phone', 'email', 'suburb', 'service', 'message'] as const;

export type QuoteField = (typeof quoteFields)[number];
export type QuoteError = 'required' | 'invalid' | 'tooLong';
export type QuoteErrors = Partial<Record<QuoteField, QuoteError>>;

export type QuoteRequest = Record<QuoteField, string> & {
  formName: string;
  page: string;
  locale: string;
  clickIds: ClickIds;
};

export const quoteLimits: Record<QuoteField, number> = {
  name: 120,
  phone: 40,
  email: 200,
  suburb: 120,
  service: 60,
  message: 3000
};

// Services the visitor can pick, plus a way out when they are not sure.
export const NOT_SURE = 'not-sure';
export const serviceOptions = [...services.map((service) => service.slug), NOT_SURE];

const optional: QuoteField[] = ['message'];
const FORM_NAME = /^[a-z_]{1,40}$/;

// What each field must look like. Names and suburbs: letters in any script (Māori macrons, Chinese,
// Arabic…) with spaces, apostrophes, hyphens and full stops, never digits. Phones: an optional
// leading +, then digits with spaces, brackets or hyphens, 7 to 15 digits in all (NZ and
// international). Emails: letters, digits, dots, underscores, hyphens and plus signs before a single
// @ (no dot at either end or two in a row), then a dotted domain ending in letters.
const patterns: Partial<Record<QuoteField, RegExp>> = {
  name: /^[\p{L}\p{M}](?:[\p{L}\p{M}' .-]*[\p{L}\p{M}.])?$/u,
  suburb: /^[\p{L}\p{M}](?:[\p{L}\p{M}' .-]*[\p{L}\p{M}.])?$/u,
  phone: /^\+?[\d\s()-]+$/,
  email: /^[a-z\d_+-]+(?:\.[a-z\d_+-]+)*@[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)*\.[a-z]{2,}$/i
};

// The characters each field accepts as it is typed; anything else is dropped from the input.
export const disallowed: Partial<Record<QuoteField, RegExp>> = {
  name: /[^\p{L}\p{M}' .-]/gu,
  suburb: /[^\p{L}\p{M}' .-]/gu,
  phone: /[^\d\s()+-]/g,
  email: /[^a-z\d._+@-]/gi
};

const digitCount = (phone: string) => phone.replace(/\D/g, '').length;

const fieldError = (field: QuoteField, value: string): QuoteError | undefined => {
  if (!value) {
    return optional.includes(field) ? undefined : 'required';
  }

  if (value.length > quoteLimits[field]) {
    return 'tooLong';
  }

  if (patterns[field] && !patterns[field].test(value)) {
    return 'invalid';
  }

  if (field === 'name' && value.length < 2) {
    return 'invalid';
  }

  if (field === 'phone' && (digitCount(value) < 7 || digitCount(value) > 15)) {
    return 'invalid';
  }

  if (field === 'service' && !serviceOptions.includes(value)) {
    return 'invalid';
  }

  return undefined;
};

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export const validateQuoteRequest = (
  input: unknown
): { ok: true; data: QuoteRequest } | { ok: false; errors: QuoteErrors } => {
  const source = input && typeof input === 'object' ? (input as Record<string, unknown>) : {};
  const values = Object.fromEntries(quoteFields.map((field) => [field, text(source[field])])) as Record<
    QuoteField,
    string
  >;

  const errors: QuoteErrors = {};

  for (const field of quoteFields) {
    const error = fieldError(field, values[field]);

    if (error) {
      errors[field] = error;
    }
  }

  if (Object.keys(errors).length) {
    return { ok: false, errors };
  }

  const formName = text(source.formName);

  return {
    ok: true,
    data: {
      ...values,
      formName: FORM_NAME.test(formName) ? formName : 'quote_request',
      page: text(source.page).slice(0, 300),
      locale: text(source.locale).slice(0, 10),
      clickIds: sanitizeClickIds(source.clickIds)
    }
  };
};
