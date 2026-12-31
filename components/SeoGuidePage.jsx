import Link from 'next/link';
import { applyUrl, leakFinderUrl, siteUrl } from '@/lib/config';
import { WAVE_1_GUIDES } from '@/lib/seo-guides.mjs';

export function buildGuideMetadata(guide) {
  const pageUrl = `${siteUrl}/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: guide.keywords,
    alternates: {
      canonical: `/${guide.slug}`,
      languages: {
        'en-MY': `/${guide.slug}`,
        'x-default': `/${guide.slug}`,
      },
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      siteName: 'Zentra MY',
      title: `${guide.metaTitle} · Zentra MY`,
      description: guide.metaDescription,
      locale: 'en_MY',
      images: [
        {
          url: '/assets/og-share.png',
          width: 1200,
          height: 630,
          alt: `Zentra MY — ${guide.metaTitle}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${guide.metaTitle} · Zentra MY`,
      description: guide.metaDescription,
      images: ['/assets/og-share.png'],
    },
  };
}

export default function SeoGuidePage({ guide }) {
  const pageUrl = `${siteUrl}/${guide.slug}`;
  const related = WAVE_1_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: guide.breadcrumb, item: pageUrl },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${guide.metaTitle} · Zentra MY`,
        description: guide.metaDescription,
        inLanguage: 'en-MY',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#service` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  return (
    <div className="z-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <div className="z-ambient" aria-hidden="true" />

      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          background: 'rgba(7, 10, 18, 0.88)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid var(--border)',
          padding: '14px clamp(18px, 5vw, 40px)',
        }}
      >
        <div
          className="z-wrap"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
        >
          <Link href="/" className="z-brand">
            <img
              src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png"
              alt="Zentra MY logo"
              width="32"
              height="32"
            />
            <span>Zentra MY</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Link href="/#pricing" className="z-link-inline" style={{ fontSize: 13.5 }}>
              Pricing
            </Link>
            <a href={leakFinderUrl} className="z-nav-cta">
              Find your leak
            </a>
          </div>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 1, padding: 'clamp(44px, 6vw, 76px) clamp(18px, 5vw, 40px) 84px' }}>
        <article style={{ maxWidth: 820, margin: '0 auto' }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: 'var(--text-meta)', marginBottom: 18 }}>
            <Link href="/" className="z-link-inline">Home</Link>
            <span style={{ margin: '0 8px' }}>/</span>
            <span>{guide.breadcrumb}</span>
          </nav>

          <div className="z-eyebrow" style={{ marginBottom: 16 }}>
            <span className="z-eyebrow-dot" aria-hidden="true" />
            <span>{guide.eyebrow}</span>
          </div>

          <h1
            className="z-h1"
            style={{
              fontSize: 'clamp(30px, 4.4vw, 46px)',
              lineHeight: 1.12,
              margin: '0 0 18px',
              textAlign: 'left',
              maxWidth: '24ch',
            }}
          >
            {guide.h1}
          </h1>

          <p className="z-lead" style={{ marginBottom: 28, maxWidth: '64ch' }}>
            {guide.intro}
          </p>

          {/* Quick summary card */}
          <section
            className="z-card"
            style={{ padding: '22px 24px', borderRadius: 16, marginBottom: 34 }}
          >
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
              Quick facts · Malaysia
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-body)', fontSize: 14.5, lineHeight: 1.75 }}>
              {guide.quickFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </section>

          {/* Main unique sections */}
          {guide.sections.map((sec) => (
            <section
              key={sec.heading}
              style={{ marginBottom: 32, paddingBottom: 28, borderBottom: '1px solid var(--border)' }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(21px, 2.5vw, 25px)',
                  fontWeight: 700,
                  color: '#ffffff',
                  margin: '0 0 12px',
                  letterSpacing: '-0.02em',
                }}
              >
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} style={{ fontSize: 15, lineHeight: 1.72, color: 'var(--text-body)', margin: '0 0 12px' }}>
                  {p}
                </p>
              ))}
              {sec.bullets ? (
                <ul style={{ margin: '8px 0 0', paddingLeft: 20, color: 'var(--text-body)', fontSize: 15, lineHeight: 1.75 }}>
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {/* Real Malaysian WhatsApp example */}
          <section
            className="z-card"
            style={{ padding: '22px 24px', borderRadius: 16, marginBottom: 36 }}
          >
            <div
              className="z-mono"
              style={{
                fontSize: 11.5,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--accent-soft)',
                marginBottom: 8,
              }}
            >
              Example WhatsApp conversation ({guide.example.label})
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text-body)', margin: '0 0 10px' }}>
              <strong style={{ color: '#fff' }}>Customer:</strong> &ldquo;{guide.example.customer}&rdquo;
            </p>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--text-body)', margin: '0 0 10px' }}>
              <strong style={{ color: '#fff' }}>Zentra MY follow-up (approved by you):</strong> &ldquo;{guide.example.followUp}&rdquo;
            </p>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#86efac', margin: 0 }}>
              <strong>Outcome:</strong> {guide.example.outcome}
            </p>
          </section>

          {/* FAQ section */}
          <section style={{ marginBottom: 40 }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(22px, 2.6vw, 28px)',
                fontWeight: 700,
                color: '#ffffff',
                margin: '0 0 18px',
              }}
            >
              Frequently asked questions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {guide.faqs.map((f) => (
                <div key={f.q} className="z-card" style={{ padding: '18px 20px', borderRadius: 14 }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: '#ffffff' }}>{f.q}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.68, color: 'var(--text-body)' }}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA box */}
          <section
            className="z-plan-row-hero"
            style={{ padding: '28px 26px', borderRadius: 18, marginBottom: 42, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}
          >
            <div style={{ maxWidth: 460 }}>
              <div className="z-mono" style={{ fontSize: 11.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#bfdbfe', marginBottom: 6 }}>
                Start Month 1 · RM997 one time
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 700, color: '#ffffff' }}>
                See where you lose WhatsApp enquiries.
              </h2>
              <p style={{ margin: 0, fontSize: 14.5, color: '#e2e8f0', lineHeight: 1.6 }}>
                Answer 6 quick questions in 2 minutes (no charge) — or apply directly if you already spoke with Norbu.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <a href={leakFinderUrl} className="z-btn-white">
                Find your leak (2 min) &rarr;
              </a>
              <a href={applyUrl} className="z-link-inline" style={{ fontSize: 14, color: '#ffffff' }}>
                Apply to start
              </a>
            </div>
          </section>

          {/* Internal links to other Malaysian guides */}
          <section style={{ borderTop: '1px solid var(--border)', paddingTop: 26 }}>
            <div className="z-mono" style={{ fontSize: 11.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-meta)', marginBottom: 14 }}>
              More Malaysia WhatsApp guides
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              <Link href="/whatsapp-follow-up-malaysia" className="z-card" style={{ padding: '14px 16px', borderRadius: 12, textDecoration: 'none' }}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: '#fff', marginBottom: 4 }}>WhatsApp Follow-Up Service Malaysia</div>
                <div style={{ fontSize: 13, color: 'var(--text-meta)' }}>Pricing, 14-day timeline &amp; PDPA 2010</div>
              </Link>
              {related.map((r) => (
                <Link key={r.slug} href={`/${r.slug}`} className="z-card" style={{ padding: '14px 16px', borderRadius: 12, textDecoration: 'none' }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{r.breadcrumb}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-meta)' }}>{r.shortTag}</div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
