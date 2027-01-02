import SeoGuidePage, { buildGuideMetadata } from '@/components/SeoGuidePage';
import { getGuideBySlug } from '@/lib/seo-guides.mjs';

const guide = getGuideBySlug('whatsapp-voice-note-ai-malaysia');
export const metadata = buildGuideMetadata(guide);

export default function Page() {
  return <SeoGuidePage guide={guide} />;
}
