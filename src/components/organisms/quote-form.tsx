'use client';

import { useLocale, useTranslations } from 'next-intl';
import { type ChangeEvent, type FocusEvent, type FormEvent, useState } from 'react';

import { buttonClassName } from '@/components/atoms/button-link';
import { services } from '@/data/services';
import { siteConfig } from '@/data/site';
import type { Locale } from '@/i18n/locales';
import { useRouter } from '@/i18n/navigation';
import { setLeadUserData, track } from '@/lib/analytics';
import { storedClickIds } from '@/lib/click-ids';
import { saveLead } from '@/lib/lead-handoff';
import { pick } from '@/lib/localized';
import {
  disallowed,
  NOT_SURE,
  quoteLimits,
  validateQuoteRequest,
  type QuoteErrors,
  type QuoteField
} from '@/lib/quote-request';

type QuoteFormProps = {
  // Reported with the lead, so Innertech can tell the forms apart (quote_request, service_booking…).
  formName?: string;
  defaultService?: string;
};

type Status = 'idle' | 'sending' | 'rateLimited' | 'failed';

const input =
  'mt-2 block min-h-12 w-full rounded-2xl bg-paper px-4 text-ink ring-1 ring-ink/15 transition-shadow duration-200 outline-none placeholder:text-slate/70 focus:ring-2 focus:ring-royal aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-[#c4320a]';

// The enquiry form: name, phone, email, suburb, service and message. It checks itself before sending,
// sends to /api/quote with the visitor's ad click IDs, and on success hands the lead to /thank-you.
export function QuoteForm({ formName = 'quote_request', defaultService = '' }: QuoteFormProps) {
  const t = useTranslations('quoteForm');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === 'sending') {
      return;
    }

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const checked = validateQuoteRequest(values);

    if (!checked.ok) {
      setErrors(checked.errors);
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    setErrors({});
    setStatus('sending');

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          formName,
          locale,
          page: window.location.pathname,
          clickIds: storedClickIds()
        })
      });

      if (response.ok) {
        const lead = { email: checked.data.email, phone: checked.data.phone };
        setLeadUserData(lead);
        track('generate_lead', { form_name: formName });
        saveLead({ formName, ...lead });
        router.push('/thank-you');
        return;
      }

      const result = (await response.json().catch(() => ({}))) as { errors?: QuoteErrors };

      if (response.status === 422 && result.errors) {
        setErrors(result.errors);
        setStatus('idle');
        return;
      }

      setStatus(response.status === 429 ? 'rateLimited' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  // Checks a field again as it loses focus: clears its error once fixed, and flags a value that is
  // filled in but wrong. An empty field the visitor is only passing through is left alone until
  // they try to send.
  const revalidate = (name: QuoteField, form: HTMLFormElement | null) => {
    if (!form) {
      return;
    }

    const values = Object.fromEntries(new FormData(form));
    const checked = validateQuoteRequest(values);
    const error = checked.ok ? undefined : checked.errors[name];
    const filled = String(values[name] ?? '').trim() !== '';

    setErrors((current) => {
      if (current[name] === error || (!current[name] && !filled)) {
        return current;
      }

      const next = { ...current };

      if (error) {
        next[name] = error;
      } else {
        delete next[name];
      }

      return next;
    });
  };

  const field = (name: QuoteField) => ({
    id: `quote-${name}`,
    name,
    maxLength: quoteLimits[name],
    onBlur: (event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      revalidate(name, event.currentTarget.form),
    // Drops characters the field never accepts as they are typed or pasted, and clears a shown
    // error as soon as the value is fixed.
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const element = event.currentTarget;
      const pattern = disallowed[name];

      const cleaned = pattern ? element.value.replace(pattern, '') : element.value;

      if (cleaned !== element.value) {
        element.value = cleaned;
      }

      if (errors[name]) {
        revalidate(name, element.form);
      }
    },
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `quote-${name}-error` : undefined
  });

  const label = (name: QuoteField, optional = false) => (
    <label htmlFor={`quote-${name}`} className="text-[length:var(--text-small)] font-semibold">
      {t(`fields.${name}`)}
      {optional && <span className="font-normal text-slate"> {t('optional')}</span>}
    </label>
  );

  const error = (name: QuoteField) =>
    errors[name] && (
      <p id={`quote-${name}-error`} className="mt-1.5 text-[0.8125rem] font-semibold text-[#c4320a]">
        {name === 'service' ? t('errors.service') : t(`errors.${errors[name]}`, { field: t(`fieldNames.${name}`) })}
      </p>
    );

  return (
    <form data-testid="quote-form" noValidate onSubmit={submit} className="relative grid gap-5 sm:grid-cols-2">
      <div>
        {label('name')}
        <input {...field('name')} type="text" autoComplete="name" className={input} />
        {error('name')}
      </div>
      <div>
        {label('phone')}
        <input {...field('phone')} type="tel" autoComplete="tel" inputMode="tel" className={input} />
        {error('phone')}
      </div>
      <div>
        {label('email')}
        <input {...field('email')} type="email" autoComplete="email" className={input} />
        {error('email')}
      </div>
      <div>
        {label('suburb')}
        <input {...field('suburb')} type="text" autoComplete="address-level2" className={input} />
        {error('suburb')}
      </div>
      <div className="sm:col-span-2">
        {label('service')}
        <select {...field('service')} defaultValue={defaultService} className={`${input} cursor-pointer`}>
          <option value="" disabled>
            {t('choose')}
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {pick(service.name, locale)}
            </option>
          ))}
          <option value={NOT_SURE}>{t('notSure')}</option>
        </select>
        {error('service')}
      </div>
      <div className="sm:col-span-2">
        {label('message', true)}
        <textarea
          {...field('message')}
          rows={4}
          placeholder={t('messageHint')}
          className={`${input} min-h-32 resize-y py-3`}
        />
        {error('message')}
      </div>

      {/* Left empty by people; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="quote-company">Company</label>
        <input id="quote-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button
          data-testid="quote-form-submit"
          type="submit"
          disabled={status === 'sending'}
          className={buttonClassName('accent', 'w-full cursor-pointer disabled:cursor-wait disabled:opacity-70')}
        >
          {status === 'sending' ? t('sending') : t('submit')}
        </button>
        <p role="status" aria-live="polite" className="mt-3 text-[length:var(--text-small)]">
          {status === 'rateLimited' || status === 'failed' ? (
            <span className="font-semibold text-[#c4320a]">
              {t(status === 'rateLimited' ? 'rateLimited' : 'failed')}{' '}
              <a href={siteConfig.phones.freephone.href} className="tabular underline underline-offset-4">
                {siteConfig.phones.freephone.display}
              </a>
            </span>
          ) : (
            <span className="text-slate">{t('privacy')}</span>
          )}
        </p>
      </div>
    </form>
  );
}
