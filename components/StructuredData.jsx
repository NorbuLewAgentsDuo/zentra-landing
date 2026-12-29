import { siteUrl, whatsappBase } from '@/lib/config';

// Matches the exact 7 visible FAQs in components/landingMarkup.js (#faq).
const FAQS = [
  {
    q: 'Will it annoy my customers?',
    a: 'No. We write polite messages in your tone (English, BM, or 中文), send them a few at a time, and stop immediately if anyone replies STOP. You approve the wording first.',
  },
  {
    q: 'Is it a bot?',
    a: 'No — a basic bot only follows fixed buttons. Zentra MY is an AI assistant trained on your real price list and tone. At the start, it runs in Approval Mode so you check replies while we train it. Once you trust how it talks, you can switch on Autopilot to reply 24/7 — and it still asks before quoting off-list prices.',
  },
  {
    q: 'What if I reply to a customer myself on WhatsApp?',
    a: 'The AI steps back automatically for 24 hours on that chat, so you and the AI never talk over each other.',
  },
  {
    q: 'Do I need new software?',
    a: 'You keep your existing WhatsApp Business number and phone — nothing to switch. We connect it to your private Zentra MY workspace (works on phone or browser) and handle the whole setup for you.',
  },
  {
    q: 'What do I pay in total?',
    a: "Just RM997 once to start — no setup fee and no hidden charges. That single payment includes full WhatsApp setup, contact list cleanup, 3 messages written in your tone (English, BM, or 中文), AI training in your private Zentra MY workspace, the 14-day follow-up, your Day 14 report, plus the rest of Month 1 on new enquiries included at no extra cost (you do not pay the RM800/month Starter plan until Month 2, and only if you choose to continue). The only separate cost is Meta's WhatsApp fee at exact cost — about RM0.35 per marketing message, zero markup, estimate shown first. Nothing bills automatically.",
  },
  {
    q: 'Do you guarantee bookings?',
    a: 'No. Bookings depend on your offer, pricing, and customer list. After 14 days you get a clear report showing how many we messaged, how many replied, and how many booked — then you decide.',
  },
  {
    q: 'What happens to my customer list?',
    a: 'You keep 100% ownership of your customer list. It stays inside your private workspace and is never shared with other clients. Email us anytime and we permanently delete it within 30 days.',
  },
];

// Matches the exact 6 visible steps in components/landingMarkup.js (#how).
const HOW_IT_WORKS_STEPS = [
  {
    name: 'Day 0: 15-minute start call',
    text: 'Send your contact list, price list, and common customer questions.',
  },
  {
    name: 'Day 1: Approve your 3 messages',
    text: 'Review the messages we wrote in your tone. Nothing sends until you say yes.',
  },
  {
    name: 'Days 2 to 6: First follow-ups and bookings',
    text: 'Messages go out a few at a time. Replies are drafted, approved by a person, and interested customers get booked.',
  },
  {
    name: 'Day 7: 20-minute check-in',
    text: 'We review real replies together and fine-tune the rest of the messages.',
  },
  {
    name: 'Days 8 to 13: Final follow-ups and bookings',
    text: 'Remaining contacts receive polite follow-ups, with STOP respected immediately.',
  },
  {
    name: 'Day 14: Results report and your choice',
    text: 'You see the exact numbers and choose to continue or stop. Nothing bills automatically.',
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
          'WhatsApp AI auto-reply with Approval Mode and 24/7 Autopilot',
          'WhatsApp Business QR Coexistence',
          'EN, BM, and Chinese WhatsApp voice-note transcription',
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
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/#app`,
        name: 'Zentra MY WhatsApp AI Workspace',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        offers: {
          '@type': 'Offer',
          price: '997',
          priceCurrency: 'MYR',
          url: `${siteUrl}/#pricing`,
        },
        featureList: [
          'QR Coexistence (keep your existing WhatsApp Business phone and app)',
          'Approval Mode first, then 24/7 AI Autopilot',
          'Automatic 24-hour AI pause when a human team member replies',
          'Automatic English, Bahasa Malaysia, and Chinese voice-note transcription',
          'Self-learning AI Brain trained on your real price list',
          'Live RM pipeline dashboard and Needs You Today priority list',
          'Automated Day 3 and Day 7 follow-up sequences with instant STOP opt-out',
          'Monday 9 AM Telegram weekly report and Meta ad tracking (Growth)',
        ],
        publisher: { '@id': orgId },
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
