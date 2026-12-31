import { siteUrl } from '@/lib/config';
import { WAVE_1_GUIDES } from '@/lib/seo-guides.mjs';

const LAST_MODIFIED = '2026-12-31';

// Only include real, indexable public pages.
// Exclude redirect-only short links (/li, /th, /x, /ig, /bio, /web, /audit),
// external rewrites (/leads), and API routes (/api/*).
export default function sitemap() {
  return [
    {
      url: siteUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/whatsapp-follow-up-malaysia`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...WAVE_1_GUIDES.map((g) => ({
      url: `${siteUrl}/${g.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.85,
    })),
    {
      url: `${siteUrl}/privacy`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];
}
