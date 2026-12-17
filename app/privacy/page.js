import Link from 'next/link';

export const metadata = {
  title: 'Privacy Notice · Zentra MY',
  description:
    'What Zentra MY Enterprise collects when you use our WhatsApp Pipeline Leak Finder at zentramy.com/leads, why we collect it, and how to see, fix or delete it.',
};

const h2Style = { fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 };
const pStyle = { fontSize: 15, lineHeight: 1.7, color: '#C1BFE3', marginBottom: 12 };
const ulStyle = { color: '#C1BFE3', lineHeight: 1.75, paddingLeft: 20, marginBottom: 12 };

export default function PrivacyPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#050406',
        color: '#e8e7f4',
        padding: '72px clamp(18px, 5vw, 44px) 96px',
      }}
    >
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <p
          className="z-mono"
          style={{
            fontSize: 11,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#9fb0ff',
            marginBottom: 14,
          }}
        >
          Draft · to be checked before launch
        </p>
        <h1
          className="z-disp"
          style={{
            margin: '0 0 8px',
            fontSize: 'clamp(28px, 4.4vw, 44px)',
            fontWeight: 800,
            textTransform: 'uppercase',
            lineHeight: 1.05,
            color: '#fff',
          }}
        >
          Privacy Notice
        </h1>
        <p className="z-mono" style={{ fontSize: 12, color: '#8d8bc4', marginBottom: 24 }}>
          Last updated: [date it goes live]
        </p>

        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: '#C1BFE3', marginBottom: 28 }}>
          This notice explains what <strong>Zentra MY Enterprise (SSM 202603323035)</strong>{' '}
          <strong>[CONFIRM name and number match the SSM certificate]</strong> collects when you use
          our WhatsApp Pipeline Leak Finder at zentramy.com/leads, apply for an AI Sprint, or book a
          call with us. It explains why we collect it, who we share it with, and how to see, fix or
          delete it. We follow Malaysia&rsquo;s Personal Data Protection Act 2010 (PDPA).
        </p>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>1. Who we are</h2>
          <p style={pStyle}>
            Zentra MY Enterprise, [business address from the SSM certificate] <strong>[CONFIRM]</strong>.
            <br />
            Questions, requests or complaints about your data: <strong>hello@zentramy.com</strong>{' '}
            <strong>[CONFIRM]</strong>.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>2. What we collect</h2>
          <ul style={ulStyle}>
            <li>
              <strong>Details you type in:</strong> your first name, company name and WhatsApp number.
              Your work email if you choose to give it.
            </li>
            <li>
              <strong>Your answers:</strong> your answers to the Leak Finder questions and your score,
              and, if you apply, your answers to the AI Sprint application.
            </li>
            <li>
              <strong>How you found us:</strong> traffic source tags (like <code>utm_source</code>) on
              the link you clicked, or your answer to &ldquo;How did you find us?&rdquo;.
            </li>
            <li>
              <strong>Your choices:</strong> whether you ticked the contact consent box and the separate
              WhatsApp follow-up box.
            </li>
            <li>
              <strong>Booking details:</strong> if you book a call, the details you give the booking page.
            </li>
            <li>
              <strong>Browsing data:</strong> our pages use the Meta Pixel and similar tools that record
              page visits and device/browser information (see section 7).
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>3. What you must give and what&rsquo;s optional</h2>
          <p style={pStyle}>
            Your first name, company and WhatsApp number are needed to show your result and follow up.
            If you don&rsquo;t want to give them, you can close the page and nothing is saved from the
            form. Your work email and the WhatsApp follow-up box are optional; leaving them out
            doesn&rsquo;t change your result.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>4. Why we use it</h2>
          <ul style={ulStyle}>
            <li>To work out and show your Leak Finder result.</li>
            <li>To review your AI Sprint application and decide if it&rsquo;s a fit.</li>
            <li>To contact you about your result and arrange a call, if you agreed to that.</li>
            <li>To send you WhatsApp follow-ups, only if you ticked the WhatsApp box.</li>
            <li>To see which posts and ads bring people to us, so we spend on what works.</li>
          </ul>
          <p style={pStyle}>
            We do not sell your data. We do not give it to other businesses for their own marketing.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>5. Who we share it with</h2>
          <p style={pStyle}>
            We use trusted service providers to run the site, and they only handle your data so they
            can do that work for us:
          </p>
          <ul style={ulStyle}>
            <li>Hosting and database: our web host and Supabase.</li>
            <li>Our lead tracker: Google Sheets and our own CRM.</li>
            <li>Booking: Cal.com.</li>
            <li>Email: Resend (only if you gave an email).</li>
            <li>
              Messaging: WhatsApp (Meta), and Telegram for internal alerts to our team when a new lead
              comes in.
            </li>
            <li>
              Ad measurement: Meta (Pixel and Conversions API). Contact details sent to Meta are
              scrambled (hashed) first.
            </li>
          </ul>
          <p style={pStyle}>
            Some of these providers store data on servers outside Malaysia. We pick providers that
            protect data properly. We may also share data if the law requires it.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>6. How long we keep it</h2>
          <p style={pStyle}>
            If you don&rsquo;t become a client, we keep your details for up to{' '}
            <strong>[24 months — CONFIRM]</strong> after we last spoke, then delete them. If you
            become a client, we keep what we need for the contract and for accounting and tax records.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>7. Cookies and the Meta Pixel</h2>
          <p style={pStyle}>
            Our pages use the Meta Pixel to measure our ads. It may set cookies and send Meta
            information about your visit. You can block cookies in your browser settings, and you can
            manage ad settings in your Facebook or Instagram account.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>8. Your rights</h2>
          <p style={pStyle}>You can ask us to:</p>
          <ul style={ulStyle}>
            <li>show you the data we hold about you,</li>
            <li>correct it,</li>
            <li>stop using it for marketing, or withdraw your consent,</li>
            <li>delete it.</li>
          </ul>
          <p style={pStyle}>
            Email <strong>hello@zentramy.com</strong> <strong>[CONFIRM]</strong>. We reply within 21
            days. We may ask you to confirm who you are first.
          </p>
          <p style={pStyle}>
            <strong>To stop WhatsApp messages:</strong> reply <strong>STOP</strong> at any time. This
            stops messages only. It does not delete your data; to delete it, email us.
            <br />
            <strong>To stop emails:</strong> click unsubscribe in any email.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>9. AI Sprint clients</h2>
          <p style={pStyle}>
            If you become a client and give us your customer or lead lists, we only use them to run
            your sprint and service. That is covered by our client agreement. When you stop, we delete
            or return those lists within <strong>[30 days — CONFIRM]</strong> of your request.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>10. Keeping it safe</h2>
          <p style={pStyle}>
            Access is limited to the Zentra team who need it. If a data breach happens that puts you at
            risk, we will tell you and the authorities as the law requires.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={h2Style}>11. Complaints</h2>
          <p style={pStyle}>
            If you&rsquo;re not happy with our answer, you can complain to Malaysia&rsquo;s Personal
            Data Protection Department (Jabatan Perlindungan Data Peribadi).
          </p>
        </section>

        <section style={{ marginBottom: 34 }}>
          <h2 style={h2Style}>12. Changes</h2>
          <p style={pStyle}>
            If we change this notice, we update the date at the top. If the English and Bahasa Malaysia
            versions differ, <strong>[CONFIRM which wins, usually Bahasa Malaysia]</strong>.
          </p>
        </section>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '12px 20px',
              border: '1px solid rgba(193,191,227,0.28)',
              color: '#fff',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            ← Back to homepage
          </Link>
          <a
            href="/leads"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '12px 20px',
              background: '#0021F3',
              color: '#fff',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Find your leak (2 minutes) →
          </a>
        </div>
      </div>
    </main>
  );
}
