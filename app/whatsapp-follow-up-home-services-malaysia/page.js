import SeoGuidePage, { buildGuideMetadata } from '@/components/SeoGuidePage';
import { getGuideBySlug } from '@/lib/seo-guides.mjs';

const guide = getGuideBySlug('whatsapp-follow-up-home-services-malaysia');
export const metadata = buildGuideMetadata(guide);

export default function Page() {
  return <SeoGuidePage guide={guide} />;
}
