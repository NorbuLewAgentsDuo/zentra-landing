# Zentra MY Website (`zentramy.com`)

Next.js 15 marketing site for **ZENTRA MY ENTERPRISE** (`SSM 202603323035`), hosted on Railway.

## Local development

```bash
npm ci
npm run dev
```

To proxy `/leads` to a local Leak Finder server (for example on port `3300`), set `LEAK_FINDER_ORIGIN=http://localhost:3300` before running `npm run dev`.

## Environment variables (Railway)

- `NEXT_PUBLIC_SITE_URL` — canonical production URL (defaults to `https://zentramy.com`).
- `LEAK_FINDER_ORIGIN` — upstream origin for the `/leads` rewrite (set to the deployed Leak Finder Vercel URL).
- `NEXT_PUBLIC_LEAK_FINDER_URL` — optional override for primary Leak Finder CTA links (defaults to `/leads?utm_source=website&utm_medium=referral&utm_campaign=leakfinder`).
- `NEXT_PUBLIC_APPLY_URL` — optional override for direct apply links (defaults to `/leads/apply?utm_source=website&utm_medium=referral&utm_campaign=leakfinder`).
- `NEXT_PUBLIC_CLARITY_ID` — Microsoft Clarity project ID.
- `N8N_WEBHOOK_URL`, `DASHBOARD_LEADS_URL`, `DASHBOARD_LEADS_KEY` — optional server-side destinations for `/api/lead` (`lib/lead-handler.mjs`).

## Key files

- `components/landingMarkup.js` — active homepage HTML (edit directly; do **not** run `scripts/build-markup.mjs`).
- `app/page.js` — renders homepage markup, structured data, client interactions, and mobile chrome.
- `app/globals.css` — dark `#050406` / electric blue `#0021F3` styling and responsive layouts.
- `lib/config.js` — centralized conversion URLs and canonical site URL.
- `lib/testimonials.js` — client feedback toggle (`showTestimonials = false` by default) and video/quote slots.
- `app/privacy/page.js` & `app/terms/page.js` — Malaysia PDPA 2010 Privacy Notice and Terms of Service.
- `public/assets/og-share.png` — `1200×630` Open Graph / WhatsApp / Twitter share card.
- `next.config.mjs` — `/leads` rewrite and short links (`/li`, `/th`, `/x`, `/ig`, `/bio`, `/web`).

## Validation

Stop `next dev` before running a production build so `.next` is not modified concurrently:

```bash
npm run build
node --test tests/lead-handler.test.mjs
```
