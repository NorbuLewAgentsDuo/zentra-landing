import SeoGuidePage, { buildGuideMetadata } from '@/components/SeoGuidePage';
import { getGuideBySlug } from '@/lib/seo-guides.mjs';

const guide = getGuideBySlug('meta-ads-whatsapp-leads-malaysia');
export const metadata = buildGuideMetadata(guide);

export default function Page() {
  return <SeoGuidePage guide={guide} />;
}
