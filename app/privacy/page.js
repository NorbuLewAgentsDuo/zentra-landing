import Link from 'next/link';
import { leakFinderUrl, siteUrl } from '@/lib/config';

export const metadata = {
  title: 'Privacy Notice',
  description:
    'How ZENTRA MY ENTERPRISE collects, uses, stores, and deletes data on zentramy.com and our WhatsApp Leak Finder under Malaysia PDPA 2010.',
  alternates: {
    canonical: '/privacy',
    languages: {
      'en-MY': '/privacy',
      'x-default': '/privacy',
    },
  },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/privacy`,
    siteName: 'Zentra MY',
    title: 'Privacy Notice · Zentra MY',
    description:
      'How ZENTRA MY ENTERPRISE handles website enquiries and client customer lists under Malaysia PDPA 2010.',
    locale: 'en_MY',
    images: [{ url: '/assets/og-share.png', width: 1200, height: 630, alt: 'Zentra MY Privacy Notice' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Notice · Zentra MY',
    description:
      'How ZENTRA MY ENTERPRISE handles website enquiries and client customer lists under Malaysia PDPA 2010.',
    images: ['/assets/og-share.png'],
  },
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Privacy Notice', item: `${siteUrl}/privacy` },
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

export default function PrivacyPage() {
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
            <span>Legal · Malaysia PDPA 2010</span>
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
            Privacy Notice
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
              At a glance
            </div>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              <strong style={{ color: '#fff' }}>ZENTRA MY ENTERPRISE</strong> (SSM Registration No.{' '}
              <strong style={{ color: '#fff' }}>202603323035 (MA0355511-P)</strong>, registered in Malaysia)
              operates <strong>zentramy.com</strong> and our WhatsApp Leak Finder. We follow Malaysia&rsquo;s
              Personal Data Protection Act 2010 (PDPA). We never sell your details or your customer lists, and
              you can ask us to delete your data anytime at{' '}
              <a href="mailto:norbulew@gmail.com" className="z-link-inline">
                norbulew@gmail.com
              </a>
              .
            </p>
          </div>

          <section style={secStyle}>
            <h2 style={h2Style}>1. Who we are</h2>
            <p style={pStyle}>
              <strong>ZENTRA MY ENTERPRISE</strong> (SSM Registration No.{' '}
              <strong>202603323035 (MA0355511-P)</strong>), registered in Malaysia.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              Questions, access requests, deletion requests, or privacy complaints:{' '}
              <a href="mailto:norbulew@gmail.com" className="z-link-inline">
                norbulew@gmail.com
              </a>
              .
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>2. What we collect</h2>
            <ul style={ulStyle}>
              <li>
                <strong>Details you type in:</strong> your first name, business name, and WhatsApp number, plus
                your email address if you choose to provide it.
              </li>
              <li>
                <strong>Check &amp; application answers:</strong> your answers and score from the WhatsApp Leak
                Finder at <code>zentramy.com/leads</code>, and your answers if you submit the application form.
              </li>
              <li>
                <strong>How you found us:</strong> referral link tags (such as <code>utm_source</code> and{' '}
                <code>utm_campaign</code>) or your optional answer to &ldquo;How did you find us?&rdquo;.
              </li>
              <li>
                <strong>Your consent choices:</strong> whether you ticked the contact consent box and the
                optional WhatsApp follow-up box.
              </li>
              <li>
                <strong>Call booking details:</strong> details you enter when booking a 20-minute call through
                our booking calendar (Cal.com).
              </li>
              <li>
                <strong>Website browsing &amp; analytics data:</strong> page visits, clicks, scroll behaviour,
                and device/browser information collected via <strong>Microsoft Clarity</strong> and the{' '}
                <strong>Meta Pixel</strong> (see Section 7).
              </li>
            </ul>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>3. What is required and what is optional</h2>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              Your first name, business name, and WhatsApp number are needed to show your Leak Finder result,
              review an application, and follow up with you. If you prefer not to share them, you can close the
              page and no form details are saved. Your email address and the separate WhatsApp follow-up box
              are optional.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>4. Why we use your information</h2>
            <ul style={ulStyle}>
              <li>To calculate and display your WhatsApp Leak Finder result.</li>
              <li>To review your application and arrange a 20-minute fit call if you book one.</li>
              <li>To follow up about your result or enquiry when you have consented.</li>
              <li>To send WhatsApp follow-ups only if you ticked the separate WhatsApp opt-in box.</li>
              <li>To understand how visitors use the site and which posts or ads bring enquiries.</li>
            </ul>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              We <strong>do not sell</strong> personal data and never share your details with other businesses
              for their own marketing.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>5. Service providers &amp; cross-border transfers</h2>
            <p style={pStyle}>
              We share information only with trusted service providers strictly needed to operate the website,
              booking flow, and client messaging service:
            </p>
            <ul style={ulStyle}>
              <li>
                <strong>Hosting, database &amp; CRM storage:</strong> cloud hosting providers, isolated
                workspace databases, and our internal lead tracker.
              </li>
              <li>
                <strong>Scheduling &amp; communications:</strong> Cal.com for call bookings, email delivery
                services (only if you provide an email), WhatsApp Business Platform (Meta), and internal team
                notifications.
              </li>
              <li>
                <strong>Analytics &amp; ad measurement:</strong> Microsoft Clarity (site usability analytics)
                and Meta (Meta Pixel and Conversions API — contact fields sent to Meta for ad measurement are
                hashed first).
              </li>
            </ul>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              Some of these providers operate servers outside Malaysia (including Singapore and the United
              States). Personal data transferred outside Malaysia is protected with contractual and technical
              safeguards in accordance with Malaysia&rsquo;s PDPA 2010. We may also disclose data where
              required by Malaysian law.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>6. How long we keep your data</h2>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              If you complete the Leak Finder or apply and do not become a client, we keep your enquiry details
              for up to <strong>12 months</strong> after our last contact, then delete them (or delete them
              sooner upon your email request). If you become a client, we retain account and billing records
              for the duration of our agreement and as required for Malaysian accounting and tax compliance.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>7. Cookies, Microsoft Clarity &amp; Meta Pixel</h2>
            <p style={pStyle}>
              <strong>Microsoft Clarity:</strong> Our website loads Microsoft Clarity to understand how
              visitors read and navigate pages (such as scroll depth and button clicks) so we can fix confusing
              layouts. Clarity masks sensitive form inputs and is governed by Microsoft&rsquo;s privacy
              statement.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              <strong>Meta Pixel:</strong> Our Leak Finder and application pages load the Meta Pixel to measure
              ad performance. It may set cookies and send visit and conversion events to Meta. You can block or
              clear cookies anytime in your browser settings, and manage ad preferences in your Facebook or
              Instagram account settings.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>8. Client customer lists (when you hire Zentra MY)</h2>
            <p style={pStyle}>
              When a business becomes a Zentra MY client and provides its WhatsApp contact list, Excel/CSV
              file, price list, or connects its WhatsApp Business Account, that client business remains the{' '}
              <strong>owner and Data Controller</strong> of its customer records. We act solely as a Data
              Processor to run the client&rsquo;s approved WhatsApp follow-up, bookings, and reporting inside
              an isolated workspace.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              We never mix or share customer lists between different clients. When a client stops using our
              service or requests deletion in writing, we permanently delete or return their customer lists,
              messages, and access tokens within <strong>30 days</strong> and confirm in writing.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>9. Your rights &amp; how to opt out</h2>
            <p style={pStyle}>Under Malaysia&rsquo;s PDPA 2010, you have the right to ask us to:</p>
            <ul style={ulStyle}>
              <li>Show you the personal data we hold about you,</li>
              <li>Correct inaccurate or incomplete details,</li>
              <li>Stop using your details for follow-ups or withdraw consent,</li>
              <li>Permanently delete your data.</li>
            </ul>
            <p style={pStyle}>
              Email{' '}
              <a href="mailto:norbulew@gmail.com" className="z-link-inline">
                norbulew@gmail.com
              </a>{' '}
              with the subject <strong>&ldquo;Data Deletion / Privacy Request — Zentra MY&rdquo;</strong>. We
              respond within 21 days (and complete verified deletion requests within 30 days). We may ask you
              to verify your identity first.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              <strong>To stop WhatsApp messages immediately:</strong> reply <strong>STOP</strong> at any time.
              Replying STOP ends WhatsApp follow-ups immediately; to delete stored records completely, email us.
              <br />
              <strong>To stop emails:</strong> click unsubscribe in any email.
            </p>
          </section>

          <section style={secStyle}>
            <h2 style={h2Style}>10. Security, breaches &amp; complaints</h2>
            <p style={pStyle}>
              Access to enquiry records and client workspaces is restricted to authorised Zentra MY team
              members, with encrypted HTTPS transit and per-workspace isolation. If a data breach occurs that
              is likely to cause significant harm, we will notify affected clients and the Malaysian Personal
              Data Protection Commissioner as required by law.
            </p>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              If you are not satisfied with our response to a privacy request, you may contact Malaysia&rsquo;s
              Personal Data Protection Department (Jabatan Perlindungan Data Peribadi).
            </p>
          </section>

          <section style={{ marginBottom: 36 }}>
            <h2 style={h2Style}>11. Changes to this notice</h2>
            <p style={{ ...pStyle, marginBottom: 0 }}>
              We may update this Privacy Notice when our site tools or legal requirements change. The
              &ldquo;Last updated&rdquo; date at the top always shows the latest version.
            </p>
          </section>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/" className="z-btn-secondary">
              &larr; Back to homepage
            </Link>
            <Link href="/terms" className="z-btn-secondary">
              Read Terms of Service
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
