import Link from 'next/link';
import { leakFinderUrl, siteUrl } from '@/lib/config';

export const metadata = {
  title: 'Terms of Service',
  description:
    'Commercial terms for ZENTRA MY ENTERPRISE: RM997 14-day WhatsApp follow-up + month 1, optional monthly plans, Meta fees at cost, refunds, and data ownership.',
  alternates: {
    canonical: '/terms',
    languages: {
      'en-MY': '/terms',
      'x-default': '/terms',
    },
  },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/terms`,
    siteName: 'Zentra MY',
    title: 'Terms of Service · Zentra MY',
    description:
      'Commercial terms for ZENTRA MY ENTERPRISE: RM997 one-time 14-day WhatsApp follow-up, optional monthly plans, Meta fees at cost, and full data ownership.',
    locale: 'en_MY',
    images: [{ url: '/assets/og-share.png', width: 1200, height: 630, alt: 'Zentra MY Terms of Service' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service · Zentra MY',
    description:
      'Commercial terms for ZENTRA MY ENTERPRISE: RM997 one-time 14-day WhatsApp follow-up, optional monthly plans, Meta fees at cost, and full data ownership.',
    images: ['/assets/og-share.png'],
  },
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${siteUrl}/terms` },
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
  marginBottom: 28,
  paddingBottom: 24,
  borderBottom: '1px solid var(--border)',
};
const h2Style = {
  fontFamily: "'Archivo', 'Sora', sans-serif",
  fontSize: 20,
  fontWeight: 700,
  color: '#ffffff',
  margin: '0 0 10px',
  letterSpacing: '-0.015em',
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

export default function TermsPage() {
  return (
    <div className="z-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="z-ambient" aria-hidden="true" />

      <header className="z-nav">
        <Link href="/" className="z-brand">
          <img
            src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png"
            alt="Zentra MY"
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
          <div className="z-eyebrow">
            <span className="z-eyebrow-dot" aria-hidden="true" />
            <span>Legal · Commercial Terms</span>
          </div>

          <h1
            className="z-disp"
            style={{
              margin: '0 0 10px',
              fontSize: 'clamp(30px, 4.8vw, 46px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
            }}
          >
            Terms of Service
          </h1>
          <p className="z-mono" style={{ fontSize: 12.5, color: 'var(--text-muted)', margin: '0 0 28px' }}>
            Last updated: 27 December 2026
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
              Key terms at a glance
            </div>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              These Terms govern services provided by <strong style={{ color: '#fff' }}>ZENTRA MY ENTERPRISE</strong>{' '}
              (SSM Registration No. <strong style={{ color: '#fff' }}>202603323035 (MA0355511-P)</strong>,
              Malaysia). You pay <strong>RM997 once</strong> to start, approve every message before it goes
              out, pay Meta&rsquo;s WhatsApp fees at cost, keep 100% ownership of your customer data, and
              nothing bills automatically after month 1.
            </p>
          </div>

          <section style={secStyle}>
            <h2 style={h2Style}>1. Who these Terms apply to</h2>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              By using <strong>zentramy.com</strong>, submitting an application, or paying for a Zentra MY
              service, you confirm that you are at least 18 years old, authorised to act for your business
              (&ldquo;Client&rdquo;), and agree to these Terms and our{' '}
              <Link href="/privacy" className="z-link-inline">
                Privacy Notice
              </Link>
              . If you have a separate signed quotation or written agreement with ZENTRA MY ENTERPRISE, its
              specific commercial terms take precedence where they differ.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>2. What the RM997 first month includes</h2>
            <p style={pStyle}>
              Our initial <strong>14-Day WhatsApp Follow-Up + Rest of Month 1</strong> package includes:
            </p>
            <ul style={ulStyle}>
              <li>Cleaning your supplied WhatsApp contact list (Excel or CSV) to remove duplicates and prior opt-outs.</li>
              <li>Writing three polite follow-up messages in your business tone (English, BM, or 中文) for your approval.</li>
              <li>Sending follow-ups steadily a few contacts at a time over 14 days, respecting STOP immediately.</li>
              <li>Drafting replies quickly when customers respond, checked and approved by a person before sending.</li>
              <li>Sharing your booking link with interested customers and alerting your team when someone is ready to buy.</li>
              <li>A 20-minute review call on Day 7 and a one-page results report on Day 14.</li>
              <li>Continued follow-up on new WhatsApp enquiries for the remainder of your first 30-day month.</li>
            </ul>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              <strong>Setup timeline:</strong> Setup starts within <strong>3 working days</strong> after
              payment clears and we receive your contact list, price list, and required WhatsApp access.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>3. What the client must provide</h2>
            <ul style={{ ...ulStyle, marginBottom: 0 }}>
              <li>Your existing WhatsApp Business number and necessary account connection access.</li>
              <li>Your contact list (Excel, CSV, or WhatsApp contacts), accurate price list, and common customer questions.</li>
              <li>A 15-minute Day 0 start call and timely review/approval of follow-up message wording.</li>
              <li>Someone on your team able to handle bookings and ready-to-buy handovers within 48 hours.</li>
            </ul>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>4. Pricing, optional monthly plans &amp; Meta fees</h2>
            <ul style={{ ...ulStyle, marginBottom: 0 }}>
              <li>
                <strong>Initial package — RM997 (one time):</strong> Paid before setup begins. Covers the
                14-day follow-up and the rest of month 1.
              </li>
              <li>
                <strong>From month 2 — optional continuation (no auto-billing):</strong> After reviewing your
                results, you may stop with zero obligation or choose one of two monthly plans:
                <ul style={{ ...ulStyle, marginTop: 8, marginBottom: 4 }}>
                  <li>
                    <strong>Starter — RM800/month:</strong> WhatsApp follow-up on new enquiries (up to 15 a
                    day), replies written in your tone and approved by a person, Hot/Warm/Cold customer tags,
                    calendar bookings &amp; team alerts, and a weekly Monday report (Dashboard &amp; Telegram).
                  </li>
                  <li>
                    <strong>Growth — RM1,500/month:</strong> Everything in Starter, plus up to 50 follow-ups a
                    day, Instagram/Facebook/TikTok enquiries, Facebook &amp; Instagram ad tracking, sales &amp;
                    booking results dashboard, and a monthly 45-minute review call.
                  </li>
                </ul>
                Nothing renews or bills automatically unless you explicitly choose to continue.
              </li>
              <li>
                <strong>Meta WhatsApp message fees (at cost):</strong> Meta charges a separate per-message fee
                for WhatsApp business messages (for Malaysia, about <strong>RM0.35 per marketing message</strong>).
                Meta fees are passed on at exact cost with zero markup, and we show you an estimate before
                sending.
              </li>
            </ul>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>5. Refunds &amp; cancellations</h2>
            <ul style={{ ...ulStyle, marginBottom: 0 }}>
              <li>
                <strong>Before Day 0 setup starts:</strong> If you cancel in writing before your Day 0 start
                call and before setup work begins, we refund the full RM997.
              </li>
              <li>
                <strong>Once Day 0 setup starts (Days 0–14 and rest of month 1):</strong> Because list cleanup,
                copywriting, and technical setup begin immediately on Day 0, the one-time RM997 fee is
                non-refundable once setup work starts.
              </li>
              <li>
                <strong>Optional monthly plans (from month 2):</strong> Cancel anytime before your next
                monthly billing date to stop future charges. Paid Meta message fees already sent are
                non-refundable.
              </li>
            </ul>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>6. Message approval &amp; lawful contact lists</h2>
            <p style={pStyle}>
              AI assists in drafting messages, and a human approves wording before sending. Client remains
              responsible for verifying pricing, offers, and commitments made to its customers.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              Client confirms that every phone number supplied to Zentra MY is a lawful business enquiry or
              contact whom Client has permission to message under Malaysia&rsquo;s Personal Data Protection Act
              2010 (PDPA) and Meta&rsquo;s WhatsApp Business Messaging Policy. Client agrees not to supply
              scraped, purchased, or unlawful lists, and agrees that any recipient who replies{' '}
              <strong>STOP</strong> will be opted out immediately.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>7. No promise of fixed bookings or sales</h2>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              Response rates and sales depend on your offer, pricing, list quality, and how quickly your team
              handles bookings. We do <strong>not</strong> promise or guarantee any specific number of replies,
              bookings, or sales. On Day 14 you receive an honest report showing the exact numbers so you can
              decide for yourself whether to continue.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>8. Data ownership &amp; deletion</h2>
            <p style={pStyle}>
              <strong>Your business owns 100% of its customer data.</strong> All contact lists, chat histories,
              price lists, and uploaded files remain Client&rsquo;s property. You grant ZENTRA MY ENTERPRISE
              permission to process them solely to deliver your service.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              If you stop using Zentra MY, you may request an export or permanent deletion of your data at any
              time by emailing{' '}
              <a href="mailto:norbulew@gmail.com" className="z-link-inline">
                norbulew@gmail.com
              </a>
              . We complete deletion within <strong>30 days</strong> in line with our{' '}
              <Link href="/privacy" className="z-link-inline">
                Privacy Notice
              </Link>
              .
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>9. Third-party platforms &amp; liability limit</h2>
            <p style={pStyle}>
              Our service relies on third-party platforms outside our control, including Meta&rsquo;s WhatsApp
              Business Platform, cloud hosts, and AI API providers. We are not liable for upstream platform
              outages or if Meta restricts or pauses Client&rsquo;s WhatsApp number due to recipient complaints
              or policy breaches.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              To the maximum extent permitted by Malaysian law, neither party is liable for indirect or
              consequential losses (such as lost profits). ZENTRA MY ENTERPRISE&rsquo;s total aggregate
              liability for any claim relating to the service will not exceed the service fees actually paid by
              Client to ZENTRA MY ENTERPRISE in the preceding <strong>three (3) months</strong>.
            </p>
          </section>

          <section style={{ marginBottom: 36 }}>
            <h2 style={h2Style}>10. Governing law &amp; contact</h2>
            <p style={pStyle}>
              These Terms are governed by the laws of <strong>Malaysia</strong>, and any dispute is subject to
              the exclusive jurisdiction of the courts of Malaysia.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              Questions about these Terms: email{' '}
              <a href="mailto:norbulew@gmail.com" className="z-link-inline">
                norbulew@gmail.com
              </a>
              .
            </p>
          </section>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/" className="z-btn-secondary">
              &larr; Back to homepage
            </Link>
            <Link href="/privacy" className="z-btn-secondary">
              Read Privacy Notice
            </Link>
            <a href={leakFinderUrl} className="z-btn-primary">
              Find your leak (2 minutes)
            </a>
          </div>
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
