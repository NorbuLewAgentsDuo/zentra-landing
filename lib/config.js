// Central conversion destinations for the Zentra MY website.
// Override per-environment on Railway via env vars.

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP || '601113020983';

// Single destination for Leak Finder CTAs (general businesses, no niche lock).
const LEAK_FINDER_URL =
  process.env.NEXT_PUBLIC_LEAK_FINDER_URL ||
  '/leads?utm_source=website&utm_medium=referral&utm_campaign=leakfinder';

// Direct application path for visitors who already spoke with Norbu.
const APPLY_URL =
  process.env.NEXT_PUBLIC_APPLY_URL ||
  '/leads/apply?utm_source=website&utm_medium=referral&utm_campaign=leakfinder';

// Scheduling page for the 20-min fit call (not linked directly on homepage).
const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL || 'https://cal.com/norbulew/sprint-fit-call';

// Production URL (canonical, OG, sitemap, JSON-LD).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://zentramy.com';

export const leakFinderUrl = LEAK_FINDER_URL;
export const applyUrl = APPLY_URL;
export const whatsappBase = `https://wa.me/${WHATSAPP_NUMBER}`;
export const whatsappBookHref = `${whatsappBase}?text=Hi%20Zentra%20MY%2C%20I%20have%20a%20question%20about%20the%2014-day%20WhatsApp%20follow-up`;
export const bookingUrl = BOOKING_URL;
export const siteUrl = SITE_URL;
export { WHATSAPP_NUMBER };
