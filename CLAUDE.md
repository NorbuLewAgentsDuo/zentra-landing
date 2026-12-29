# CLAUDE.md

Guidance for AI coding agents working in `NorbuLewAgentsDuo/zentra-landing` (updated 2026-12-27).

## Project Overview

Zentra MY (`https://zentramy.com`) is a Next.js 15 App Router website for **ZENTRA MY ENTERPRISE** (`SSM 202603323035`), hosted on **Railway** (auto-deploys `main`). It sells Zentra's done-for-you 14-day WhatsApp follow-up (`RM997` one time, optional month 2 at `RM800/month` or `RM1,500/month`, plus Meta fees at cost) to Malaysian businesses that receive enquiries on WhatsApp.

## Tech Stack

- Next.js 15 (App Router, JS) + React 19
- Plain CSS in `app/globals.css` (self-hosted Sora + DM Mono in `public/assets/design/`, Archivo via Google Fonts)
- Railway for production hosting (`zentramy.com`)
- `/leads` and `/leads/:path*` rewritten via `next.config.mjs` to `LEAK_FINDER_ORIGIN` (separate Vercel Leak Finder project)

## Commands

```bash
npm run dev                             # local dev server
npm run build                           # production build (stop next dev first!)
npm run start                           # serve production build locally
npm run lint                            # next lint
node --test tests/lead-handler.test.mjs # lead API unit tests
```

## Architecture & Editing Rules

- **`components/landingMarkup.js`** — hand-edited homepage HTML string. **Do NOT run `scripts/build-markup.mjs`** (it overwrites this file from an outdated design export).
- **`app/page.js`** — injects conversion URLs (`lib/config.js`) and optional client feedback (`lib/testimonials.js`) into `landingMarkup.js`, and renders `StructuredData`, `DesignInteractions`, and `SiteChrome`.
- **`components/DesignInteractions.jsx` & `components/SiteChrome.jsx`** — client interactivity (scroll reveals, mobile menu with `aria-expanded`, FAQ accordion, scroll progress bar, smart mobile sticky CTA).
- **`lib/testimonials.js`** — single `showTestimonials = false` flag controlling the `"People we've worked with"` video/quote section and its nav/footer links. Keep `false` until Norbu confirms client permission, project labels, and captions. Never use fake quotes from `legacy/react-app/components/Testimonials.jsx`.
- **`app/privacy/page.js` & `app/terms/page.js`** — Malaysia PDPA 2010 Privacy Notice (including Microsoft Clarity, Meta Pixel, Cal.com) and commercial Terms of Service.
- **`app/layout.js`, `components/StructuredData.jsx`, `app/sitemap.js`, `app/robots.js`** — SEO metadata, `1200×630` share image (`public/assets/og-share.png`), JSON-LD, and sitemap for `/`, `/privacy`, `/terms`.
- **`next.config.mjs`** — keeps `/leads` rewrite and short links (`/li /th /x /ig /bio /web`) working with all `utm_` tags intact.
- **`components/LandingPage.jsx`, `lib/siteContent.js`, `legacy/`** — inactive historical files; do not serve them on the live homepage.

## Guardrails

- Public repository: never commit secrets, `.env*`, client data, or phone lists.
- Never claim features that are not live, never use "free" / "guaranteed" / "software companies" / "demo" / "sprint", and keep prices synced across `/`, `/terms`, and `/leads/apply`.
- Work on feature branches (`feat/*`); never merge to `main` or deploy live without Rex's explicit go-ahead after Norbu previews the site.
