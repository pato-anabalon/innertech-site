# Innertech Gates Website

Marketing website for **Innertech Ltd, trading as Innertech Gates** — gate automation, repairs, servicing and access control across Auckland.

Tagline: _Intelligent Automation, Seamless Entry_.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 4 · GSAP (`@gsap/react`) · Lucide icons
- `next-intl` for localised routing: `en` (default, no prefix), `/es`, `/zh`
- Vercel Analytics, Speed Insights and Blob · Neon Postgres (projects) · Resend (lead emails)
- Jest + React Testing Library (see `TESTING_RULES.md`) · Husky pre-commit tests

## Structure

```txt
messages/{en,es,zh}.json     UI copy per locale (ES/ZH are drafts until reviewed, see review-status.json)
src/app/[locale]/            Localised pages and root layout
src/app/{sitemap,robots}.ts  SEO routes (sitemap includes hreflang alternates)
src/components/{atoms,molecules,organisms,templates}/
src/data/                    Business data (contact details, NZBN, redirects…)
src/i18n/                    Locales, routing, request config and navigation helpers
src/lib/                     Shared helpers
src/proxy.ts                 Locale negotiation
public/assets/brand/         Logos, brand mark and pattern
docs/                        Client source material (git-ignored)
```

## Fonts

- Sora (variable, OFL) for headings; Red Hat Text (variable, OFL) for body copy.
- Conthrax SemiBold (Typodermic) for the display word and counters, loaded with `next/font/local` from `src/app/fonts/`. **The web licence is pending**: the current file is under the free desktop licence, which does not cover websites. Buy the Typodermic webfont licence before launch and swap in the licensed files.

## Business identification

Google Ads requires the business to be clearly identified. Every page must show "Innertech Ltd, trading as Innertech Gates", the NZBN, `tel:` links and `service@innertech.co.nz`. The physical address is not published — use "Servicing all of Auckland". All values live in `src/data/site.ts`.

## Legacy redirects

Old innertech.co.nz links redirect permanently (`src/data/redirects.ts`): `/customer-care` → `/contact-us`, `/refund-policy` → `/privacy-policy`, `/shipping-policy` → `/terms-of-trade`.

## Environment variables

See `.env.example`.

## Commands

```bash
npm run dev
npm run lint
npm run test
npm run build
npm run start
```
