<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Innertech project rules

- Copy rules: never write "in-house manufacturing" or "our team of engineers and fabricators". Custom gates are built by a trusted fabrication partner and installed/automated by Innertech.
- Never publish the Henderson Valley Road address. Use "Servicing all of Auckland".
- Every page must identify the business in plain text: "Innertech Ltd, trading as Innertech Gates", NZBN, phone(s) as `tel:` links and `service@innertech.co.nz` (Google Ads "Unidentified Business" policy).
- Locales: `en` (default, no prefix), `es`, `zh`. ES/ZH copy is a draft until Innertech supplies professional translations (`messages/review-status.json`).
- Client source material lives in `docs/` (git-ignored). Ignore `Website Manuals/` and `Devices Photos/`.
- Tests follow `TESTING_RULES.md`.
- **Conthrax font licence pending.** `src/app/fonts/Conthrax-SemiBold.otf` comes from the free Typodermic *desktop* licence, which does not allow web embedding or format conversion. Innertech/Nodo must buy the Typodermic webfont licence before production and replace the file with the licensed web files.
