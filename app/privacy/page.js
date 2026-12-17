import Link from 'next/link';
import { leakFinderUrl } from '@/lib/config';

export const metadata = {
  title: 'Privacy Notice (Draft) · Zentra MY',
  description: 'What Zentra MY collects in the WhatsApp Pipeline Leak Finder, why we collect it, and how to ask for deletion.',
};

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
          Draft — Rex and Norbu to check · PDPA Notice
        </p>
        <h1
          className="z-disp"
          style={{
            margin: '0 0 18px',
            fontSize: 'clamp(28px, 4.4vw, 44px)',
            fontWeight: 800,
            textTransform: 'uppercase',
            lineHeight: 1.05,
            color: '#fff',
          }}
        >
          Privacy Notice
        </h1>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: '#C1BFE3', marginBottom: 28 }}>
          This notice explains what <strong>Zentra MY Enterprise (SSM 202603323035)</strong> collects
          when you use our WhatsApp Pipeline Leak Finder or apply for an AI Sprint, why we collect it,
          and how to ask for your data to be deleted.
        </p>

        <section style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
            1. What we collect
          </h2>
          <ul style={{ color: '#C1BFE3', lineHeight: 1.75, paddingLeft: 20 }}>
            <li>Your first name, company name, WhatsApp number, and optional work email.</li>
            <li>Your answers to the 5-stage Leak Finder questions and the 7-question sprint application.</li>
            <li>Traffic source tags (such as <code>utm_source</code> and <code>utm_medium</code>) or how you found us.</li>
            <li>Whether you ticked the separate WhatsApp follow-up opt-in box.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
            2. Why we collect it
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: '#C1BFE3' }}>
            We use this information solely to show your Leak Finder score, review your AI Sprint fit
            application, and follow up about your result. We only message you on WhatsApp if you
            explicitly tick the WhatsApp opt-in box, and you can reply <strong>STOP</strong> anytime.
            We never sell or share your details or your customer lists with third parties for their own marketing.
          </p>
        </section>

        <section style={{ marginBottom: 34 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
            3. How to ask for deletion
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: '#C1BFE3' }}>
            You can ask to view, correct, or delete your information at any time by replying{' '}
            <strong>STOP</strong> on WhatsApp or emailing <strong>norbulew@gmail.com</strong>. If you run
            an AI Sprint with us and stop after 14 days or later, we delete your imported lead list on request.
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
            href={leakFinderUrl}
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
