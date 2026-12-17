// Central conversion destinations for the Zentra MY website.
// Override per-environment in Vercel via env vars.

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP || '601113020983';

// Single destination for every homepage CTA (AI Sprint Leak Finder).
const LEAK_FINDER_URL =
  process.env.NEXT_PUBLIC_LEAK_FINDER_URL ||
  '/leads?niche=software&utm_source=website&utm_medium=referral&utm_campaign=leakfinder';

// Scheduling page for the 20-min Sprint Fit Call (not linked directly on homepage).
const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL || 'https://cal.com/norbulew/sprint-fit-call';

// Production URL (canonical, OG, sitemap, JSON-LD).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://zentramy.com';

export const leakFinderUrl = LEAK_FINDER_URL;
export const whatsappBase = `https://wa.me/${WHATSAPP_NUMBER}`;
export const whatsappBookHref = `${whatsappBase}?text=Hi%20Zentra%20MY%2C%20I%20have%20a%20question%20about%20the%2014-day%20AI%20Sprint`;
export const bookingUrl = BOOKING_URL;
export const siteUrl = SITE_URL;
export { WHATSAPP_NUMBER };
