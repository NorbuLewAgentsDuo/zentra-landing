import Link from 'next/link';
import { applyUrl, leakFinderUrl, siteUrl } from '@/lib/config';
import { ALL_GUIDES } from '@/lib/seo-guides.mjs';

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
  const related = ALL_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);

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

      {/* 1. Floating Glass Pill Navbar */}
      <nav className="z-nav" aria-label="Guide navigation">
        <Link href="/" className="z-brand">
          <img
            src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png"
            alt="Zentra MY logo"
            width="34"
            height="34"
            loading="eager"
          />
          <span>Zentra MY</span>
        </Link>
        <ul className="z-nav-links">
          <li><Link href="/">Full website</Link></li>
          <li><Link href="/#features">App features</Link></li>
          <li><Link href="/#pricing">Pricing</Link></li>
          <li><Link href="/whatsapp-follow-up-malaysia">All guides</Link></li>
        </ul>
        <a href={leakFinderUrl} className="z-nav-cta">
          Find your leak
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
        </a>
      </nav>

      <main>
        {/* 2. Aurora Horizon Split Hero + Realistic WhatsApp Card */}
        <section className="z-hero z-guide-hero">
          <div className="z-hero-aurora" aria-hidden="true" />
          <div className="z-hero-grid-mask" aria-hidden="true" />
          <div className="z-hero-grain" aria-hidden="true" />

          <div className="z-wrap z-guide-hero-grid">
            <div className="z-guide-hero-copy">
              <nav aria-label="Breadcrumb" className="z-guide-crumb">
                <Link href="/" className="z-link-inline">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/whatsapp-follow-up-malaysia" className="z-link-inline">Malaysia Guides</Link>
                <span aria-hidden="true">/</span>
                <span>{guide.breadcrumb}</span>
              </nav>

              <div className="z-eyebrow" style={{ marginBottom: 18 }}>
                <span className="z-eyebrow-dot" aria-hidden="true" />
                <span>{guide.eyebrow}</span>
              </div>

              <h1 className="z-h1 z-guide-h1">{guide.h1}</h1>

              <p className="z-lead z-guide-intro">{guide.intro}</p>

              <div className="z-guide-actions">
                <a href={leakFinderUrl} className="z-btn-primary">
                  Find your leak (2 minutes)
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
                </a>
                <Link href="/" className="z-btn-secondary">
                  View full Zentra MY site &rarr;
                </Link>
              </div>

              <ul className="z-guide-checks">
                {guide.heroChecks.map((item) => (
                  <li key={item}>&#10003; {item}</li>
                ))}
              </ul>
            </div>

            {/* Realistic WhatsApp conversation preview */}
            <div className="z-guide-hero-visual">
              <div className="z-wa-phone" aria-label={`Example WhatsApp conversation: ${guide.waChat.contactName}`}>
                <div className="z-wa-header">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
                  <div className="z-wa-avatar" aria-hidden="true">{guide.waChat.initials}</div>
                  <div className="z-wa-contact">
                    <div className="z-wa-name">{guide.waChat.contactName}</div>
                    <div className="z-wa-online">online</div>
                  </div>
                </div>

                <div className="z-wa-body">
                  <div className="z-wa-date">{guide.waChat.datePill}</div>
                  <div className="z-wa-msg z-wa-in">
                    <span>{guide.waChat.customerMsg}</span>
                    <span className="z-wa-meta">{guide.waChat.timeIn}</span>
                  </div>
                  <div className="z-wa-date">ZENTRA MY &middot; APPROVED BY YOU</div>
                  <div className="z-wa-msg z-wa-out">
                    <span>{guide.waChat.replyMsg}</span>
                    <span className="z-wa-meta">
                      {guide.waChat.timeOut}{' '}
                      <svg width="15" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true"><path d="M11.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-2.405-2.272a.463.463 0 0 0-.336-.146.47.47 0 0 0-.343.146l-.311.31a.445.445 0 0 0-.14.337c0 .136.047.25.14.343l2.996 2.996a.724.724 0 0 0 .501.203.697.697 0 0 0 .546-.266l6.646-8.417a.497.497 0 0 0 .108-.299.441.441 0 0 0-.19-.374l-.362-.273zm3.625 0a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-1.2-1.134-.635.787 1.389 1.389a.724.724 0 0 0 .501.203.697.697 0 0 0 .546-.266l6.646-8.417a.497.497 0 0 0 .108-.299.441.441 0 0 0-.19-.374l-.362-.273z" fill="#53BDEB" /></svg>
                    </span>
                  </div>
                  <div className="z-wa-msg z-wa-in">
                    <span>{guide.waChat.customerConfirm}</span>
                    <span className="z-wa-meta">{guide.waChat.timeConfirm}</span>
                  </div>
                </div>
              </div>

              <div className="z-guide-outcome-pill">
                <span className="z-relay-tag-green">Result</span>
                <span>{guide.waChat.outcome}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Open 3-Column Hairline Problem Strip */}
        <section className="z-section">
          <div className="z-wrap">
            <div className="z-eyebrow">
              <span className="z-eyebrow-dot" aria-hidden="true" />
              <span>Where leads drop off</span>
            </div>
            <h2 className="z-h2" style={{ maxWidth: '24ch', marginBottom: 34 }}>{guide.problemHeading}</h2>

            <div className="z-prob-strip">
              {guide.painPoints.map((pt, i) => (
                <div key={pt.title} className="z-prob-col">
                  <span className="z-prob-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="z-prob-title">{pt.title}</h3>
                  <p className="z-prob-text">{pt.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Real Zentra MY App Spotlight (Matched Dark Mode Screenshot) */}
        <section className="z-section">
          <div className="z-wrap z-guide-app-grid">
            <div>
              <div className="z-eyebrow">
                <span className="z-eyebrow-dot" aria-hidden="true" />
                <span>Inside Zentra MY</span>
              </div>
              <h2 className="z-h2" style={{ maxWidth: '20ch', marginBottom: 14 }}>{guide.appHeading}</h2>
              <p className="z-lead" style={{ marginBottom: 24 }}>{guide.appLead}</p>

              <ul className="z-guide-callouts">
                {guide.appCallouts.map((c) => (
                  <li key={c.title} className="z-card z-guide-callout-card">
                    <strong>{c.title}</strong>
                    <span>{c.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="z-app-window is-active" style={{ display: 'block' }}>
              <div className="z-app-shot-wrap">
                <img
                  src={guide.appShot.src}
                  alt={guide.appShot.alt}
                  width={guide.appShot.width}
                  height={guide.appShot.height}
                  className="z-app-shot"
                  loading="lazy"
                />
              </div>
              <div className="z-app-caption">
                <span className="z-app-caption-label">REAL WORKSPACE</span>
                <span>{guide.appShot.caption}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Compact 3-Step Visual Schedule */}
        <section className="z-section">
          <div className="z-wrap">
            <div className="z-eyebrow">
              <span className="z-eyebrow-dot" aria-hidden="true" />
              <span>How Month 1 runs</span>
            </div>
            <h2 className="z-h2" style={{ marginBottom: 32 }}>Live in 3 working days. You stay in control.</h2>

            <ol className="z-guide-steps">
              <li className="z-card z-guide-step">
                <span className="z-guide-step-day">DAY 0 &ndash; 1</span>
                <h3>Connect &amp; approve 3 messages</h3>
                <p>Connect your existing WhatsApp Business phone via QR Coexistence. We write 3 polite messages in EN, BM, or 中文 for your approval.</p>
              </li>
              <li className="z-card z-guide-step">
                <span className="z-guide-step-day">DAYS 2 &ndash; 13</span>
                <h3>Approval Mode &rarr; 24/7 Autopilot</h3>
                <p>Check replies during Week 1 while training Zen on your prices, then switch on Full Auto. Replying yourself pauses AI for 24 hours automatically.</p>
              </li>
              <li className="z-card z-guide-step">
                <span className="z-guide-step-day">DAY 14 &amp; BEYOND</span>
                <h3>Clear report &amp; your choice</h3>
                <p>See exact messages sent, replies, and bookings on Day 14, plus the rest of Month 1 included. Continue from Month 2 only if it pays off.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* 6. RM997 Month 1 Card + Starter / Growth Summary */}
        <section className="z-section">
          <div className="z-wrap">
            <article className="z-plan-row z-plan-row-hero">
              <div className="z-plan-who">
                <span className="z-plan-tag z-plan-tag-light">Step 1 &middot; First Month</span>
                <h2 className="z-plan-name">14-Day Follow-Up + Month 1</h2>
                <p className="z-plan-desc">No setup fee and no auto-renewal. Everything done for you in your tone.</p>
              </div>

              <ul className="z-plan-feats">
                <li><strong>1 WhatsApp number</strong> included (keep your existing phone)</li>
                <li>Full setup, list cleanup &amp; 3 approved messages (EN/BM/中文)</li>
                <li>Approval Mode first, then 24/7 Autopilot + Day 14 report</li>
                <li>Rest of Month 1 included on all new WhatsApp enquiries</li>
              </ul>

              <div className="z-plan-action">
                <div className="z-plan-price-wrap">
                  <span className="z-plan-price">RM997</span>
                  <span className="z-plan-unit">one time</span>
                </div>
                <a href={leakFinderUrl} className="z-btn-white z-plan-btn">
                  Check if it fits (2 min)
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
                </a>
                <a href={applyUrl} className="z-plan-sublink">Already spoke with Norbu? Apply &rarr;</a>
              </div>
            </article>

            <div className="z-meta-note" style={{ marginTop: 18 }}>
              <div>
                <strong style={{ color: '#fff' }}>After Month 1 (optional, cancel anytime):</strong> Starter{' '}
                <strong style={{ color: '#fff' }}>RM800/month</strong> (15 follow-ups/day) &middot; Growth{' '}
                <strong style={{ color: '#fff' }}>RM1,500/month</strong> (50/day + IG/FB/TikTok &amp; Meta ad tracking) &middot; Custom (4+ numbers).
              </div>
              <div style={{ marginTop: 6 }}>
                Extra WhatsApp number (same company only): <strong style={{ color: '#fff' }}>RM139 one-time setup</strong>. Meta fee passed on at cost (~RM0.35 per WhatsApp marketing message in Malaysia).
              </div>
            </div>
          </div>
        </section>

        {/* 7. Clean Interactive FAQ Accordion + Related Guides */}
        <section className="z-section">
          <div className="z-wrap-narrow">
            <div className="z-eyebrow">
              <span className="z-eyebrow-dot" aria-hidden="true" />
              <span>FAQ</span>
            </div>
            <h2 className="z-h2" style={{ marginBottom: 24 }}>Common questions.</h2>

            <div className="z-guide-faq-list">
              {guide.faqs.map((f, idx) => (
                <details key={f.q} className="z-faq z-guide-details" open={idx === 0}>
                  <summary className="z-guide-summary">
                    <span>{f.q}</span>
                    <span className="z-faq-plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="z-guide-answer">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>

            <div style={{ marginTop: 52, paddingTop: 28, borderTop: '1px solid var(--border)' }}>
              <div className="z-mono" style={{ fontSize: 11.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-meta)', marginBottom: 14 }}>
                More Malaysia WhatsApp guides
              </div>
              <div className="z-guide-related-grid">
                <Link href="/whatsapp-follow-up-malaysia" className="z-card z-guide-related-card">
                  <strong>All Malaysia Guides &amp; PDPA</strong>
                  <span>Pricing, 14-day timeline &amp; full directory</span>
                </Link>
                {related.map((r) => (
                  <Link key={r.slug} href={`/${r.slug}`} className="z-card z-guide-related-card">
                    <strong>{r.breadcrumb}</strong>
                    <span>{r.shortTag}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="z-footer">
        <div className="z-wrap" style={{ padding: '26px clamp(18px,5vw,40px)', display: 'flex', flexWrap: 'wrap', gap: '12px 24px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="z-mono" style={{ fontSize: 12, color: 'var(--text-meta)', display: 'flex', flexWrap: 'wrap', gap: '8px 14px', alignItems: 'center' }}>
            <span>ZENTRA MY ENTERPRISE (SSM 202603323035)</span>
            <span aria-hidden="true">&middot;</span>
            <Link href="/" className="z-link-inline" style={{ fontSize: 12 }}>Homepage</Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="/privacy" className="z-link-inline" style={{ fontSize: 12 }}>Privacy</Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="/terms" className="z-link-inline" style={{ fontSize: 12 }}>Terms</Link>
          </div>
          <span className="z-mono" style={{ fontSize: 12, color: 'var(--text-meta)' }}>You approve every message before it goes out.</span>
        </div>
      </footer>
    </div>
  );
}
