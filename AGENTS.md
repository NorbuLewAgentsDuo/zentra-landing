# Zentra MY website — working instructions

Updated 2026-12-27 for website v3 (`zentramy.com`).

## Active architecture

- **Stack:** Next.js 15 App Router, React 19, JavaScript, plain CSS (`app/globals.css`). No Tailwind, no extra runtime dependencies unless explicitly approved.
- **Hosting:** Railway (auto-deploys from `main` to `https://zentramy.com`).
- **Active homepage files:**
  - `app/page.js` — injects conversion URLs (`lib/config.js`) and the optional Client Feedback section (`lib/testimonials.js`) into `components/landingMarkup.js`, alongside `StructuredData`, `DesignInteractions`, and `SiteChrome`.
  - `components/landingMarkup.js` — hand-edited homepage HTML. **Do NOT run `scripts/build-markup.mjs`**; it overwrites `landingMarkup.js` from an outdated design export.
  - `app/globals.css` — dark `#050406` + electric blue `#0021F3` theme, Archivo/Sora/DM Mono typography, WCAG AA contrast tokens, reduced-motion support.
  - `app/privacy/page.js` & `app/terms/page.js` — live legal pages for `ZENTRA MY ENTERPRISE` (`SSM 202603323035 (MA0355511-P)`).
  - `app/layout.js`, `components/StructuredData.jsx`, `app/sitemap.js`, `app/robots.js` — canonical `https://zentramy.com`, 1200×630 share image (`public/assets/og-share.png`), FAQ JSON-LD, sitemap.
- **Inactive files:** `components/LandingPage.jsx`, `lib/siteContent.js`, and everything in `legacy/` are not used by the live homepage. Never reintroduce fake quotes from `legacy/react-app/components/Testimonials.jsx`.
- **Lead magnet rewrite:** `/leads` and `/leads/:path*` rewrite in `next.config.mjs` to the separate Leak Finder deployment (`LEAK_FINDER_ORIGIN`). Keep `/leads`, `/audit`, short links (`/li /th /x /ig /bio /web`), and all `utm_` tags working.

## Offer and copy rules

- **Audience:** Malaysian businesses that get customer enquiries on WhatsApp (not limited to software companies).
- **Core offer:** Follow up everyone who messaged you on WhatsApp and went quiet, and book the ones still interested. 14 days + rest of month 1, done for you, human approves every message before it goes out. **RM997 one time.**
- **Month 2 (optional, no auto-billing):** Starter **RM800/month** or Growth **RM1,500/month**, plus Meta's WhatsApp message fees at cost (~RM0.35 per marketing message).
- **Plain business English:** Use "customers", "enquiries", and "bookings". Avoid jargon ("sprint", "scorecard", "batch", "funnel", "reactivation", "demo") and never write "free" or "guaranteed". Do not claim we pull old >180-day chat history automatically.
- **Truth rules:** Only list live features. Label example chats `"Example conversation"`. No invented stats, logos, ratings, or countdown timers.
- **Client feedback (`lib/testimonials.js`):** Kept behind `showTestimonials = false` until Norbu confirms permission, project context, and captions for the videos in `public/testimonials/`.

## Security and release

- **Public repository:** Never commit API keys, `.env*` files, client data, or phone lists.
- **Forms & API:** `/api/lead` delegates to `lib/lead-handler.mjs` (tested via `node --test tests/lead-handler.test.mjs`). No hardcoded live webhooks.
- **Checks before release:** Stop `next dev` before running `npm run build`. Run `npm run build`, `node --test tests/lead-handler.test.mjs`, and verify desktop (`1440px`) + phone (`390px`) with zero console errors and zero horizontal overflow.
- **Branching:** Work on feature branches. Never merge to `main` or deploy live without Rex's explicit approval after Norbu has reviewed the preview.
