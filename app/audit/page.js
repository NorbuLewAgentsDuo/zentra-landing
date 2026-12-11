import { redirect } from 'next/navigation';
import { leakFinderUrl } from '@/lib/config';

// Redirects /audit directly to the AI Sprint Leak Finder (?niche=software&utm_source=website).
// Kept in place rather than deleted per the 11 Dec 2026 AI Sprint build brief.
export default function AuditPage() {
  redirect(leakFinderUrl);
}
