import Link from 'next/link';
import { applyUrl, leakFinderUrl, siteUrl } from '@/lib/config';
import { ALL_GUIDES } from '@/lib/seo-guides.mjs';

const PAGE_PATH = '/whatsapp-follow-up-malaysia';
const PAGE_URL = `${siteUrl}${PAGE_PATH}`;

export const metadata = {
  title: 'WhatsApp Follow-Up Service Malaysia (Pricing & PDPA)',
  description:
    'Done-for-you WhatsApp follow-up for Malaysian businesses. Follow up quiet WhatsApp enquiries in English, BM, or 中文 with human approval on every message. RM997.',
  alternates: {
    canonical: PAGE_PATH,
    languages: {
      'en-MY': PAGE_PATH,
      'x-default': PAGE_PATH,
    },
  },
  openGraph: {
    type: 'article',
    url: PAGE_URL,
    siteName: 'Zentra MY',
    title: 'WhatsApp Follow-Up Service in Malaysia · Zentra MY (RM997)',
    description:
      'How Zentra MY follows up quiet WhatsApp enquiries for Malaysian businesses in English, BM, or 中文 — human-approved replies, RM997 one time, PDPA 2010 compliant.',
    locale: 'en_MY',
    images: [
      {
        url: '/assets/og-share.png',
        width: 1200,
        height: 630,
        alt: 'Zentra MY — WhatsApp Follow-Up Service in Malaysia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WhatsApp Follow-Up Service in Malaysia · Zentra MY (RM997)',
    description:
      'Done-for-you WhatsApp follow-up for Malaysian businesses. Human-approved messages in English, BM, or 中文. RM997 to start, no auto-renewal.',
    images: ['/assets/og-share.png'],
  },
};

const GUIDE_FAQS = [
  {
    q: 'How much does Meta charge for WhatsApp business messages in Malaysia?',
    a: 'Meta charges a per-message fee on the WhatsApp Business Platform, roughly RM0.35 per marketing message in Malaysia. Zentra MY passes Meta fees on at exact cost with zero markup and shows you an estimate before anything is sent.',
  },
  {
    q: 'Can follow-up messages be written in Bahasa Malaysia or Chinese?',
    a: 'Yes. Follow-up messages and reply drafts are written in your business tone in English, Bahasa Malaysia (BM), or Chinese (中文), based on your price list and common customer questions. You approve the wording before sending.',
  },
  {
    q: 'Do you automatically pull old WhatsApp chats from months ago?',
    a: 'No. We work from the WhatsApp contact list, Excel sheet, or CSV file you share with us. We clean out duplicates and anyone who asked not to be contacted, then follow up steadily a few contacts at a time.',
  },
  {
    q: 'Is WhatsApp customer follow-up compliant with Malaysia PDPA 2010?',
    a: 'Yes, when you only supply lawful business enquiries or contacts who have permission to hear from your business. Your company stays 100% owner and Data Controller of its customer list, every message respects STOP immediately, and we delete your data within 30 days whenever you request it.',
  },
  {
    q: 'What is the difference between Starter (RM800/month) and Growth (RM1,500/month)?',
    a: 'Both plans are optional from month 2 with no auto-billing. Starter covers up to 15 new WhatsApp enquiry follow-ups a day, human-approved replies, Hot/Warm/Cold tags, calendar bookings, team alerts, and a weekly Monday report. Growth raises the limit to 50 follow-ups a day and adds Instagram, Facebook, and TikTok enquiries, Facebook and Instagram ad tracking, a sales and booking dashboard, and a monthly 45-minute review call.',
  },
  {
    q: 'What happens if I want to stop after the first month?',
    a: 'You simply stop with zero obligation. Nothing renews or bills automatically after your RM997 first month, and you can request an export or permanent deletion of your customer list at any time.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'WhatsApp Follow-Up Service in Malaysia',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'WhatsApp Follow-Up Service Malaysia (Pricing & PDPA) · Zentra MY',
      description:
        'Done-for-you WhatsApp follow-up for Malaysian businesses. Follow up quiet WhatsApp enquiries in English, BM, or 中文 with human approval on every message. RM997.',
      inLanguage: 'en-MY',
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#service` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: GUIDE_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

const wrapStyle = { maxWidth: 820, margin: '0 auto' };
const cardStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border-strong)',
  borderRadius: 16,
  padding: '24px 24px',
  marginBottom: 32,
};
const secStyle = {
  marginBottom: 32,
  paddingBottom: 28,
  borderBottom: '1px solid var(--border)',
};
const h2Style = {
  fontFamily: "'Archivo', 'Sora', sans-serif",
  fontSize: 22,
  fontWeight: 700,
  color: '#ffffff',
  margin: '0 0 12px',
  letterSpacing: '-0.015em',
};
const h3Style = {
  fontFamily: "'Archivo', 'Sora', sans-serif",
  fontSize: 16.5,
  fontWeight: 700,
  color: '#ffffff',
  margin: '18px 0 6px',
};
const pStyle = {
  fontSize: 15,
  lineHeight: 1.72,
  color: 'var(--text-body)',
  margin: '0 0 12px',
};
const ulStyle = {
  color: 'var(--text-body)',
  fontSize: 15,
  lineHeight: 1.75,
  paddingLeft: 20,
  margin: '0 0 12px',
};

export default function WhatsAppFollowUpMalaysiaPage() {
  return (
    <div className="z-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <div className="z-ambient" aria-hidden="true" />

      <header className="z-nav">
        <Link href="/" className="z-brand">
          <img
            src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png"
            alt="Zentra MY logo"
            width={34}
            height={34}
          />
          <span>Zentra MY</span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link href="/" className="z-footer-link" style={{ fontSize: 13.5, fontWeight: 500 }}>
            Homepage
          </Link>
          <a href={leakFinderUrl} className="z-nav-cta">
            Find your leak
          </a>
        </div>
      </header>

      <main
        style={{
          position: 'relative',
          zIndex: 1,
          padding: 'clamp(108px, 12vw, 132px) clamp(18px, 5vw, 40px) 72px',
        }}
      >
        <div style={wrapStyle}>
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <span className="z-mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              <Link href="/" className="z-link-inline" style={{ fontSize: 12 }}>
                Home
              </Link>{' '}
              / WhatsApp Follow-Up Service in Malaysia
            </span>
          </nav>

          <div className="z-eyebrow">
            <span className="z-eyebrow-dot" aria-hidden="true" />
            <span>Malaysia Service Guide · Zentra MY</span>
          </div>

          <h1
            className="z-disp"
            style={{
              margin: '0 0 14px',
              fontSize: 'clamp(30px, 4.6vw, 46px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
            }}
          >
            WhatsApp Follow-Up Service for Malaysian Businesses
          </h1>
          <p style={{ ...pStyle, fontSize: 16.5, marginBottom: 28 }}>
            A plain-English breakdown of how Zentra MY helps Malaysian businesses follow up quiet
            WhatsApp enquiries, book interested customers, stay compliant with Malaysia PDPA 2010,
            and keep a person in control of every message.
          </p>

          <div style={cardStyle}>
            <div
              className="z-mono"
              style={{
                fontSize: 11.5,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--accent-soft)',
                marginBottom: 10,
              }}
            >
              Quick facts at a glance
            </div>
            <ul style={{ ...ulStyle, marginBottom: 0 }}>
              <li>
                <strong style={{ color: '#fff' }}>Provider:</strong> Zentra MY, operated by{' '}
                <strong style={{ color: '#fff' }}>ZENTRA MY ENTERPRISE</strong> (SSM{' '}
                <strong style={{ color: '#fff' }}>202603323035 / MA0355511-P</strong>, Malaysia).
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Starting price:</strong>{' '}
                <strong style={{ color: '#fff' }}>RM997 one time</strong> for a 14-day WhatsApp
                follow-up on quiet enquiries plus follow-up on new enquiries for the rest of month
                1. Setup starts within 3 working days. No auto-renewal.
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Optional Month 2+ plans:</strong> Starter at{' '}
                <strong style={{ color: '#fff' }}>RM800/month</strong> (up to 15 follow-ups/day) or
                Growth at <strong style={{ color: '#fff' }}>RM1,500/month</strong> (up to 50
                follow-ups/day plus Instagram, Facebook, and TikTok enquiries).
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Meta fees:</strong> Passed on at exact cost
                (~RM0.35 per marketing message in Malaysia), with an estimate shown before sending.
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Languages &amp; control:</strong> English, Bahasa
                Malaysia (BM), and Chinese (中文). AI drafts replies, and a person approves every
                message before it goes out.
              </li>
            </ul>
          </div>

          <section style={secStyle}>
            <h2 style={h2Style}>1. Why Malaysian businesses lose WhatsApp enquiries</h2>
            <p style={pStyle}>
              Across Malaysia — whether a business handles aircon servicing, home repairs, clinics,
              workshops, renovation quotes, beauty appointments, or B2B services — most customer
              enquiries land on WhatsApp. A customer asks for a price during lunch or at night, gets
              distracted, compares two other shops, or waits for a partner to confirm.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              By the next afternoon, that chat is buried under twenty newer messages. Your staff
              focus on replying to today&rsquo;s incoming enquiries, so quiet customers rarely hear
              from you again — even when many of them still intend to buy.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>2. How Zentra MY&rsquo;s 14-day WhatsApp follow-up works</h2>
            <p style={pStyle}>
              We work with your existing WhatsApp Business number and the contact list you provide
              (WhatsApp contacts, Excel, or CSV). You do not need to buy or learn new software.
            </p>
            <ol style={{ ...ulStyle, paddingLeft: 22 }}>
              <li>
                <strong style={{ color: '#fff' }}>Day 0 (15-minute start call):</strong> You share
                your contact list, price list, and the common questions customers ask. We clean out
                duplicates and anyone who already opted out.
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Day 1 (Message approval):</strong> We write
                three polite follow-up messages in your business tone — in English, BM, or 中文.
                Nothing sends until you review and approve the wording.
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Days 2 to 6 (First follow-ups):</strong>{' '}
                Messages go out a few contacts at a time so customers never feel spammed. Anyone who
                replies <strong>STOP</strong> is opted out immediately. When customers reply, AI
                drafts a response quickly and a person approves it before sending. Interested
                customers get your booking link and your team is alerted when someone is ready to
                buy.
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Day 7 (20-minute check-in):</strong> We review
                real customer replies with you and refine the wording for the remaining contacts.
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Days 8 to 13 (Final follow-ups):</strong>{' '}
                Remaining contacts receive polite follow-ups with STOP respected immediately.
              </li>
              <li>
                <strong style={{ color: '#fff' }}>Day 14 (Honest results report):</strong> You
                receive a one-page report showing how many contacts were messaged, how many replied,
                how many booked, how many said STOP, and the reasons people did not buy. We then
                keep following up new enquiries for the rest of month 1, and you decide whether to
                continue or stop.
              </li>
            </ol>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              Setup starts within <strong>3 working days</strong> after payment clears and we
              receive your contact list, price list, and WhatsApp Business access.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>3. Comparing ways to follow up WhatsApp leads in Malaysia</h2>
            <p style={pStyle}>
              Business owners usually weigh four options when trying to follow up quiet WhatsApp
              enquiries:
            </p>
            <div className="z-table-wrap">
              <table className="z-table">
                <thead>
                  <tr>
                    <th>Approach</th>
                    <th>Human tone &amp; accuracy</th>
                    <th>Spam / opt-out risk</th>
                    <th>Owner time required</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Manual staff follow-up</td>
                    <td>High when done well, but inconsistent on busy days</td>
                    <td>Low</td>
                    <td>High — usually gets skipped when new chats arrive</td>
                  </tr>
                  <tr>
                    <td>Mass WhatsApp broadcast</td>
                    <td>Low — generic promo feel</td>
                    <td>High — triggers blocks and hurts brand trust</td>
                    <td>Low, but poor reply quality</td>
                  </tr>
                  <tr>
                    <td>Unchecked auto-chatbot</td>
                    <td>Risky — can give wrong quotes or sound robotic</td>
                    <td>Medium to high if replies misfire</td>
                    <td>Low, but hard to trust with real customers</td>
                  </tr>
                  <tr>
                    <td>Zentra MY (human-approved)</td>
                    <td>High — AI drafts in your tone, human approves every message</td>
                    <td>Low — sent a few at a time with instant STOP opt-out</td>
                    <td>Low — 15-min start call, message approval, 20-min Day 7 check-in</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>4. Full pricing in Malaysian Ringgit (MYR)</h2>
            <p style={pStyle}>
              We keep the first step short and transparent so you can see real numbers before
              committing to a monthly plan:
            </p>
            <div className="z-table-wrap">
              <table className="z-table">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Price (MYR)</th>
                    <th>What is included</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>14-Day WhatsApp Follow-Up + Rest of Month 1</td>
                    <td>RM997 one time</td>
                    <td>
                      List cleanup, 3 approved follow-up messages (EN/BM/中文), 14-day steady
                      follow-up, human-approved replies, bookings &amp; team alerts, Day 7 check-in,
                      Day 14 report, and new enquiry follow-up for the rest of month 1. No
                      auto-renewal.
                    </td>
                  </tr>
                  <tr>
                    <td>Starter (Optional from Month 2)</td>
                    <td>RM800 / month</td>
                    <td>
                      WhatsApp follow-up on new enquiries (up to 15/day), human-approved replies in
                      your tone, Hot/Warm/Cold customer tags, calendar bookings &amp; team alerts,
                      weekly Monday report (Dashboard &amp; Telegram).
                    </td>
                  </tr>
                  <tr>
                    <td>Growth (Optional from Month 2)</td>
                    <td>RM1,500 / month</td>
                    <td>
                      Everything in Starter, plus up to 50 follow-ups/day, Instagram/Facebook/TikTok
                      enquiries, Facebook &amp; Instagram ad tracking, sales &amp; booking results
                      dashboard, and a monthly 45-minute review call.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              <strong style={{ color: '#fff' }}>Meta WhatsApp fees:</strong> Meta charges about{' '}
              <strong>RM0.35 per marketing message</strong> in Malaysia. We pass this fee on at
              exact cost with zero markup and show you the estimate before sending. We do not make
              fixed promises of booking counts — you judge by the Day 14 report. See full details in
              our{' '}
              <Link href="/terms" className="z-link-inline">
                Terms of Service
              </Link>
              .
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>5. Malaysia PDPA 2010 &amp; customer list ownership</h2>
            <p style={pStyle}>
              Your business remains the <strong>100% owner and Data Controller</strong> of its
              contact lists, chat records, and price lists. ZENTRA MY ENTERPRISE acts strictly as a
              Data Processor inside an isolated per-client workspace.
            </p>
            <ul style={{ ...ulStyle, marginBottom: 0 }}>
              <li>We never sell, mix, or share customer lists across clients.</li>
              <li>
                We only follow up lawful business enquiries that your company has permission to
                contact under Malaysia&rsquo;s Personal Data Protection Act 2010 (PDPA) and
                Meta&rsquo;s WhatsApp Business Messaging Policy.
              </li>
              <li>
                Any customer who replies <strong>STOP</strong> is opted out immediately.
              </li>
              <li>
                Email{' '}
                <a href="mailto:norbulew@gmail.com" className="z-link-inline">
                  norbulew@gmail.com
                </a>{' '}
                at any time to export or permanently delete your data within 30 days. Read our full{' '}
                <Link href="/privacy" className="z-link-inline">
                  Privacy Notice
                </Link>
                .
              </li>
            </ul>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>6. Who this service fits vs who should wait</h2>
            <h3 style={h3Style}>Good fit for Zentra MY</h3>
            <ul style={ulStyle}>
              <li>
                Malaysian businesses with <strong>50 or more quiet WhatsApp enquiries</strong> that
                never booked.
              </li>
              <li>
                Average sale value above <strong>RM100</strong>.
              </li>
              <li>
                Someone on your team able to take bookings and handle ready-to-buy customers within{' '}
                <strong>48 hours</strong>.
              </li>
              <li>
                Business owners who want done-for-you follow-up where a person still checks every
                message.
              </li>
            </ul>

            <h3 style={h3Style}>Not a fit yet</h3>
            <ul style={{ ...ulStyle, marginBottom: 0 }}>
              <li>Fewer than 50 quiet WhatsApp enquiries.</li>
              <li>Average sales under RM100.</li>
              <li>
                Businesses looking for a hands-off bot that sends replies with nobody checking them.
              </li>
              <li>
                Scraped or purchased cold phone lists (only lawful customer enquiries are accepted).
              </li>
            </ul>
          </section>

          <section style={{ marginBottom: 36 }}>
            <h2 style={h2Style}>7. Common questions from Malaysian business owners</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
              {GUIDE_FAQS.map((item) => (
                <div
                  key={item.q}
                  className="z-card"
                  style={{ padding: '20px 22px' }}
                >
                  <h3 style={{ ...h3Style, margin: '0 0 8px' }}>{item.q}</h3>
                  <p style={{ ...pStyle, marginBottom: 0 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <div style={cardStyle}>
            <div
              className="z-mono"
              style={{
                fontSize: 11.5,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--accent-soft)',
                marginBottom: 10,
              }}
            >
              Next step · 2-minute check, no charge
            </div>
            <h2 style={{ ...h2Style, marginBottom: 8 }}>
              See where your WhatsApp enquiries drop off
            </h2>
            <p style={{ ...pStyle, marginBottom: 20 }}>
              Answer 6 quick questions to see which stage loses you the most enquiries, or apply
              directly if you have already spoken with Norbu.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href={leakFinderUrl} className="z-btn-primary">
                Find your leak (2 minutes)
              </a>
              <a href={applyUrl} className="z-btn-secondary">
                Apply to start
              </a>
              <Link href="/" className="z-btn-secondary">
                &larr; Back to homepage
              </Link>
            </div>
          </div>

          <section style={{ marginTop: 42, paddingTop: 28, borderTop: '1px solid var(--border)' }}>
            <h2 style={h2Style}>All 12 Malaysia WhatsApp Guides</h2>
            <p style={pStyle}>
              Explore tailored WhatsApp follow-up, AI auto-reply, and industry playbooks for Malaysian businesses:
            </p>
            <div className="z-guide-related-grid">
              {ALL_GUIDES.map((g) => (
                <Link key={g.slug} href={`/${g.slug}`} className="z-card z-guide-related-card">
                  <strong>{g.breadcrumb}</strong>
                  <span>{g.shortTag}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="z-footer">
        <div
          className="z-wrap"
          style={{
            padding: '20px clamp(18px,5vw,40px) calc(24px + env(safe-area-inset-bottom, 0px))',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px 24px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            className="z-mono"
            style={{
              fontSize: 12,
              color: 'var(--text-meta)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px 14px',
              alignItems: 'center',
            }}
          >
            <span>ZENTRA MY ENTERPRISE (SSM 202603323035)</span>
            <span aria-hidden="true">·</span>
            <Link href="/privacy" className="z-link-inline" style={{ fontSize: 12 }}>
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="z-link-inline" style={{ fontSize: 12 }}>
              Terms
            </Link>
            <span aria-hidden="true">·</span>
            <a href="mailto:norbulew@gmail.com" className="z-link-inline" style={{ fontSize: 12 }}>
              norbulew@gmail.com
            </a>
          </div>
          <span className="z-mono" style={{ fontSize: 12, color: 'var(--text-meta)' }}>
            You approve every message before it goes out.
          </span>
        </div>
      </footer>
    </div>
  );
}
