import { siteUrl, leakFinderUrl } from '@/lib/config';

const FAQS = [
  {
    q: 'Will it spam my leads?',
    a: "No. We message in small waves, in your tone, and nothing goes out that you haven't approved. Anyone can reply STOP.",
  },
  {
    q: 'Do I need new software?',
    a: 'No. We work with your existing WhatsApp Business number and your old chats or lead list.',
  },
  {
    q: 'What does it cost?',
    a: 'Shown upfront on the page right after your Leak Finder result, before you book.',
  },
  {
    q: 'What happens after 14 days?',
    a: 'You choose a monthly plan to keep it running on every new enquiry, with a Monday report. Or you stop. Nothing bills automatically.',
  },
];

export default function StructuredData() {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Zentra MY',
    description:
      '14-day AI Sprint Install for Malaysian software companies selling through WhatsApp demo ads. Reactivates quiet demo enquiries in small, human-approved waves and books warm replies onto your calendar.',
    url: siteUrl,
    areaServed: { '@type': 'Country', name: 'Malaysia' },
    address: { '@type': 'PostalAddress', addressLocality: 'Kuala Lumpur', addressCountry: 'MY' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: leakFinderUrl,
      availableLanguage: ['en', 'ms', 'zh'],
    },
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}
