import { siteUrl, whatsappBase } from '@/lib/config';

// Matches the exact 6 visible FAQs in components/landingMarkup.js (#faq).
const FAQS = [
  {
    q: 'Will it annoy my customers?',
    a: 'No. We message a few people at a time, keep the first message polite, and anyone who replies STOP is never messaged again. You approve the wording first.',
  },
  {
    q: 'Is it a bot?',
    a: 'AI drafts the replies, and a person checks and approves them before anything is sent.',
  },
  {
    q: 'Do I need new software?',
    a: 'No. We work with your existing WhatsApp Business number and your customer list.',
  },
  {
    q: 'What do I pay in total?',
    a: "RM997 once for the 14-day follow-up and the rest of your first month, plus Meta's WhatsApp message fees at cost. From month 2, it is RM800 or RM1,500 a month only if you choose to continue.",
  },
  {
    q: 'Do you guarantee bookings?',
    a: 'No. After 14 days you get a full report showing how many people we messaged, how many replied, and how many booked — then you decide.',
  },
  {
    q: 'What happens to my customer list?',
    a: 'We use it only to follow up for your business. Ask us to delete it at any time and we will.',
  },
];

// Matches the exact 6 visible steps in components/landingMarkup.js (#how).
const HOW_IT_WORKS_STEPS = [
  {
    name: 'Day 0: 15-minute start call',
    text: 'You share your contact list, price list, and the common questions customers ask.',
  },
  {
    name: 'Day 1: You approve the messages',
    text: 'We write three polite follow-up messages in your tone. Nothing sends until you say yes.',
  },
  {
    name: 'Days 2 to 9: Follow-ups go out steadily',
    text: 'Messages go out a few at a time. Replies are drafted quickly, approved by a person, and interested customers get booked.',
  },
  {
    name: 'Day 7: 20-minute mid-point check-in',
    text: 'We review customer replies together and fine-tune the rest of the follow-ups.',
  },
  {
    name: 'Days 10 to 13: Final follow-ups',
    text: 'Remaining contacts receive polite follow-ups, with STOP respected immediately.',
  },
  {
    name: 'Day 14: Results report and your choice',
    text: 'You see the exact numbers and decide what happens next. Nothing bills automatically.',
  },
];

export default function StructuredData() {
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${siteUrl}/#webpage`;
  const serviceId = `${siteUrl}/#service`;
  const howToId = `${siteUrl}/#how-it-works`;
  const faqId = `${siteUrl}/#faq`;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['ProfessionalService', 'Organization'],
        '@id': orgId,
        name: 'Zentra MY',
        legalName: 'ZENTRA MY ENTERPRISE',
        identifier: {
          '@type': 'PropertyValue',
          propertyID: 'SSM',
          name: 'Malaysia SSM Registration Number',
          value: '202603323035 (MA0355511-P)',
        },
        description:
          'Done-for-you 14-day WhatsApp follow-up for Malaysian businesses. We follow up customers who messaged you on WhatsApp and went quiet, draft replies with human approval on every message, and book interested customers. RM997 one time.',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/assets/zentralogo.png`,
        },
        image: {
          '@type': 'ImageObject',
          url: `${siteUrl}/assets/og-share.png`,
          width: 1200,
          height: 630,
        },
        founders: [
          { '@type': 'Person', name: 'Norbu' },
          { '@type': 'Person', name: 'Rex' },
        ],
        areaServed: {
          '@type': 'Country',
          name: 'Malaysia',
        },
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'MY',
        },
        email: 'norbulew@gmail.com',
        priceRange: 'RM800 - RM1,500',
        knowsLanguage: ['en', 'ms', 'zh'],
        knowsAbout: [
          'Malaysian WhatsApp Business follow-up',
          'Human-approved customer messaging',
          'WhatsApp enquiry follow-up',
          'Appointment booking via WhatsApp',
          'Malaysia PDPA 2010 compliant customer follow-up',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: 'norbulew@gmail.com',
            url: whatsappBase,
            areaServed: 'MY',
            availableLanguage: ['en', 'ms', 'zh'],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: 'Zentra MY',
        description:
          'Done-for-you WhatsApp follow-up for Malaysian businesses that get customer enquiries on WhatsApp.',
        inLanguage: 'en-MY',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: siteUrl,
        name: 'WhatsApp Follow-Up Service Malaysia · Zentra MY (RM997)',
        description:
          'Done-for-you WhatsApp follow-up for Malaysian businesses. We message quiet WhatsApp enquiries, draft replies with your approval, and book customers. RM997.',
        inLanguage: 'en-MY',
        isPartOf: { '@id': websiteId },
        about: { '@id': serviceId },
        mainEntity: { '@id': serviceId },
      },
      {
        '@type': 'Service',
        '@id': serviceId,
        name: '14-Day WhatsApp Follow-Up Service for Malaysian Businesses',
        serviceType: 'Done-for-you WhatsApp customer follow-up',
        description:
          'We clean your WhatsApp contact list, write three polite follow-up messages in English, Bahasa Malaysia, or Chinese for your approval, send follow-ups steadily with STOP respected, draft replies with human approval, book interested customers into your calendar, and deliver a Day 14 results report.',
        provider: { '@id': orgId },
        areaServed: {
          '@type': 'Country',
          name: 'Malaysia',
        },
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Malaysian businesses receiving customer enquiries on WhatsApp',
        },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${siteUrl}/leads`,
          availableLanguage: ['en', 'ms', 'zh'],
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Zentra MY WhatsApp Follow-Up Plans (Malaysia)',
          itemListElement: [
            {
              '@type': 'Offer',
              name: '14-Day WhatsApp Follow-Up + Rest of Month 1',
              description:
                'One-time payment covering list cleanup, three approved follow-up messages in English, BM, or Chinese, 14-day steady follow-up on quiet WhatsApp enquiries, human-approved reply drafting, calendar bookings, Day 7 check-in, Day 14 results report, and follow-up on new enquiries for the rest of month 1. Meta WhatsApp message fees are passed on at cost (~RM0.35 per marketing message in Malaysia). No auto-renewal.',
              price: '997',
              priceCurrency: 'MYR',
              url: `${siteUrl}/#pricing`,
              availability: 'https://schema.org/InStock',
            },
            {
              '@type': 'Offer',
              name: 'Starter Monthly Plan (Optional from Month 2)',
              description:
                'Optional continuation from month 2 with no auto-billing: WhatsApp follow-up on new enquiries (up to 15/day), replies written in client tone with human approval, Hot/Warm/Cold customer tags, calendar bookings and team alerts, and a weekly Monday report (Dashboard and Telegram). Plus Meta WhatsApp message fees at cost.',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: '800',
                priceCurrency: 'MYR',
                unitCode: 'MON',
                billingIncrement: 1,
              },
              url: `${siteUrl}/#pricing`,
              availability: 'https://schema.org/InStock',
            },
            {
              '@type': 'Offer',
              name: 'Growth Monthly Plan (Optional from Month 2)',
              description:
                'Optional continuation from month 2 with no auto-billing: everything in Starter, plus up to 50 follow-ups/day, Instagram, Facebook, and TikTok enquiries, Facebook and Instagram ad tracking, sales and booking results dashboard, and a monthly 45-minute review call. Plus Meta WhatsApp message fees at cost.',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: '1500',
                priceCurrency: 'MYR',
                unitCode: 'MON',
                billingIncrement: 1,
              },
              url: `${siteUrl}/#pricing`,
              availability: 'https://schema.org/InStock',
            },
          ],
        },
      },
      {
        '@type': 'HowTo',
        '@id': howToId,
        name: 'How the 14-day WhatsApp follow-up runs',
        description:
          'Setup starts within 3 working days after payment and receiving your contact list and price list.',
        totalTime: 'P14D',
        step: HOW_IT_WORKS_STEPS.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.name,
          text: s.text,
          url: `${siteUrl}/#how`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': faqId,
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}
