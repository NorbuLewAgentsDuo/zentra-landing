import { redirect } from 'next/navigation';
import { leakFinderUrl } from '@/lib/config';

// Redirects /audit directly to the Leak Finder (general businesses, keeping website utm_ tags).
export default function AuditPage() {
  redirect(leakFinderUrl);
}
