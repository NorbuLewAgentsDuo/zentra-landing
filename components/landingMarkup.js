// Hand-edited on 27 Dec 2026 for Zentra MY website v3 (general Malaysian businesses on WhatsApp).
// Do NOT run scripts/build-markup.mjs — it overwrites this file from an older design export.
// Interactivity lives in components/DesignInteractions.jsx and components/SiteChrome.jsx.
// Placeholders (__LEAK_FINDER_URL__, __APPLY_URL__, and client feedback slots) are injected in app/page.js.

const markup = `
<div class="z-page">
<div class="z-ambient" aria-hidden="true"></div>

<!-- ===================== NAV ===================== -->
<nav class="z-nav" aria-label="Primary navigation">
  <a href="#top" data-z-close="" class="z-brand">
    <img src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png" alt="Zentra MY logo" width="34" height="34" loading="eager">
    <span>Zentra MY</span>
  </a>
  <ul class="z-nav-links">
    <li><a href="#what-you-get">What you get</a></li>
    <li><a href="#how">How it works</a></li>
    <li><a href="#features">App features</a></li>
    <li><a href="#pricing">Pricing</a></li>
    __NAV_FEEDBACK_ITEM__
    <li><a href="#faq">FAQ</a></li>
  </ul>
  <a href="__LEAK_FINDER_URL__" class="z-nav-cta">
    Find your leak
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
  </a>
  <button type="button" data-z-toggle="" class="z-hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="z-mobile-menu">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
  </button>
</nav>

<!-- mobile menu -->
<div id="z-mobile-menu" class="z-mobilemenu" data-z-menu="" role="navigation" aria-label="Mobile navigation" aria-hidden="true">
  <a href="#what-you-get" data-z-close="">What you get</a>
  <a href="#how" data-z-close="">How it works</a>
  <a href="#features" data-z-close="">App features</a>
  <a href="#pricing" data-z-close="">Pricing</a>
  __MOBILE_NAV_FEEDBACK_ITEM__
  <a href="#faq" data-z-close="">FAQ</a>
  <a href="__LEAK_FINDER_URL__" data-z-close="" class="z-mobilemenu-cta">Find your leak (2 minutes)</a>
</div>

<main>
<!-- ===================== HERO ===================== -->
<section id="top" class="z-hero">
  <div class="z-hero-aurora" aria-hidden="true"></div>
  <div class="z-hero-grid-mask" aria-hidden="true"></div>
  <svg class="z-hero-arc" viewBox="0 0 1200 760" fill="none" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <defs>
      <linearGradient id="zArcGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3B82F6" stop-opacity="0" />
        <stop offset="50%" stop-color="#93C5FD" stop-opacity="0.58" />
        <stop offset="100%" stop-color="#3B82F6" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="zArcFill" cx="50%" cy="0%" r="72%">
        <stop offset="0%" stop-color="#2563EB" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#050B18" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path d="M -120 440 Q 600 225 1320 440 L 1320 760 L -120 760 Z" fill="url(#zArcFill)" />
    <path d="M -120 440 Q 600 225 1320 440" stroke="url(#zArcGrad)" stroke-width="1.5" />
    <path d="M -80 476 Q 600 272 1280 476" stroke="url(#zArcGrad)" stroke-width="0.75" opacity="0.4" />
  </svg>
  <div class="z-hero-grain" aria-hidden="true"></div>

  <div class="z-hero-center">
    <div class="z-hero-badge">
      <span class="z-hero-dot" aria-hidden="true"></span>
      <span>For Malaysian businesses that get enquiries on WhatsApp</span>
    </div>

    <h1 class="z-h1">Stop losing WhatsApp customers who <span class="z-cobalt-underline">went quiet.</span></h1>

    <p class="z-hero-copy">
      We follow up everyone who messaged you on WhatsApp and went quiet, and book the ones still interested. 14 days, done for you, you approve every message. <span class="z-hero-price">RM997.</span>
    </p>

    <div class="z-hero-actions" data-z-hero-cta="">
      <a href="__LEAK_FINDER_URL__" class="z-btn-primary">
        Find your leak (2 minutes)
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
      </a>
      <a href="#pricing" class="z-btn-secondary">See pricing</a>
    </div>

    <p class="z-hero-note">6 quick questions · see where customers drop off · takes 2 minutes, no charge.</p>
  </div>

  <!-- Original 3-node Live Relay Stage centerpiece -->
  <div class="z-relay-stage" role="region" aria-label="Example conversation flow">
    <div class="z-relay-head">
      <span>How one quiet WhatsApp enquiry turns into a booking</span>
      <div class="z-relay-steps" aria-hidden="true">
        <span class="z-relay-pill">1. Enquiry</span>
        <span>&rarr;</span>
        <span class="z-relay-pill z-relay-pill-blue">2. Follow-Up</span>
        <span>&rarr;</span>
        <span class="z-relay-pill z-relay-pill-green">3. Booked</span>
      </div>
    </div>

    <div class="z-relay-grid">
      <div class="z-relay-node">
        <div class="z-relay-node-top">
          <span>01 &middot; Incoming</span>
          <span class="z-relay-tag-amber">21:14</span>
        </div>
        <div class="z-relay-node-title">Aircon enquiry arrives</div>
        <div class="z-relay-quote">&ldquo;Hi, how much to service 3 aircon units in Subang?&rdquo;</div>
        <div class="z-relay-meta">Team off-duty &middot; easy to miss by morning</div>
      </div>

      <div class="z-wa-phone" aria-label="Example WhatsApp conversation">
        <div class="z-wa-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          <div class="z-wa-avatar" aria-hidden="true">AS</div>
          <div class="z-wa-contact">
            <div class="z-wa-name">Aircon servicing enquiry</div>
            <div class="z-wa-online">online</div>
          </div>
          <div class="z-wa-actions" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
          </div>
        </div>

        <div class="z-wa-body">
          <div class="z-wa-date">3 WEEKS AGO</div>
          <div class="z-wa-msg z-wa-in">
            <span>Hi, how much to service 3 aircon units in Subang?</span>
            <span class="z-wa-meta">21:14</span>
          </div>
          <div class="z-wa-date">FOLLOW-UP 1 &middot; APPROVED BY YOU</div>
          <div class="z-wa-msg z-wa-out">
            <span>Hi &mdash; checking back on your aircon servicing enquiry with us. Still looking to get it done this week? (Reply STOP anytime.)</span>
            <span class="z-wa-meta">10:02 <svg width="15" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true"><path d="M11.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-2.405-2.272a.463.463 0 0 0-.336-.146.47.47 0 0 0-.343.146l-.311.31a.445.445 0 0 0-.14.337c0 .136.047.25.14.343l2.996 2.996a.724.724 0 0 0 .501.203.697.697 0 0 0 .546-.266l6.646-8.417a.497.497 0 0 0 .108-.299.441.441 0 0 0-.19-.374l-.362-.273zm3.625 0a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-1.2-1.134-.635.787 1.389 1.389a.724.724 0 0 0 .501.203.697.697 0 0 0 .546-.266l6.646-8.417a.497.497 0 0 0 .108-.299.441.441 0 0 0-.19-.374l-.362-.273z" fill="#53BDEB"/></svg></span>
          </div>
          <div class="z-wa-msg z-wa-in">
            <span>Hi! Sorry got busy. Yes, 3 units in Subang &mdash; do you have Saturday morning?</span>
            <span class="z-wa-meta">10:09</span>
          </div>
        </div>

        <div class="z-wa-composer" aria-hidden="true">
          <div class="z-wa-input-box">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#667781" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
            <span class="z-wa-placeholder">Message</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667781" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667781" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
          </div>
          <div class="z-wa-mic">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
          </div>
        </div>
      </div>

      <div class="z-relay-node z-relay-node-out">
        <div class="z-relay-node-top">
          <span style="color:#6ee7b7;">03 &middot; Outcome</span>
          <span class="z-relay-tag-green">Booked</span>
        </div>
        <div class="z-relay-node-title">Saturday morning</div>
        <ul class="z-relay-checks">
          <li>&#10003; Customer replied &amp; confirmed</li>
          <li>&#10003; Team alerted right away</li>
          <li>&#10003; Logged in Monday report</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- ===================== THE PROBLEM ===================== -->
<section id="problem" class="z-section">
  <div class="z-wrap">
    <div class="reveal z-prob-head">
      <div>
        <div class="z-eyebrow">
          <span class="z-eyebrow-dot" aria-hidden="true"></span>
          <span>The problem</span>
        </div>
        <h2 class="z-h2" style="margin:0; max-width:18ch;">No reply doesn&rsquo;t mean no sale.</h2>
      </div>
      <p class="z-lead" style="margin:0; max-width:46ch;">
        People ask for your price, get busy, and forget to reply. Their chat sits in your WhatsApp while your team handles new messages &mdash; so nobody follows them up.
      </p>
    </div>

    <div class="reveal z-prob-strip">
      <div class="z-prob-col">
        <span class="z-prob-num">01</span>
        <h3 class="z-prob-title">Unreplied chats get buried fast</h3>
        <p class="z-prob-text">New messages push yesterday&rsquo;s customers down your WhatsApp list.</p>
      </div>
      <div class="z-prob-col">
        <span class="z-prob-num">02</span>
        <h3 class="z-prob-title">Mass blasts feel like spam</h3>
        <p class="z-prob-text">Polite, personal follow-ups get real replies without annoying customers.</p>
      </div>
      <div class="z-prob-col">
        <span class="z-prob-num">03</span>
        <h3 class="z-prob-title">Slow replies lose ready buyers</h3>
        <p class="z-prob-text">When someone replies, we draft the answer quickly for you to approve and book.</p>
      </div>
    </div>

    <div class="reveal z-diag-banner">
      <div class="z-diag-banner-head">
        <div>
          <div class="z-mono" style="font-size:11.5px; letter-spacing:0.14em; text-transform:uppercase; color:var(--accent-soft); margin-bottom:8px;">2-minute check · no charge</div>
          <h3 style="margin:0 0 6px; font-size:clamp(21px,2.2vw,26px); color:#fff; font-weight:700; line-height:1.22; letter-spacing:-0.015em;">
            Find where you lose WhatsApp customers.
          </h3>
          <p style="margin:0; font-size:14.5px; color:var(--text-muted); line-height:1.55;">
            Answer 6 quick questions. We check 5 key areas:
          </p>
        </div>
        <a href="__LEAK_FINDER_URL__" class="z-btn-primary" style="flex-shrink:0;">
          Find your leak (2 minutes)
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
      </div>

      <ol class="z-diag-strip" aria-label="Five key areas checked">
        <li class="z-diag-step">
          <span class="z-diag-step-num">01</span>
          <strong class="z-diag-step-title">After-hours replies</strong>
          <span class="z-diag-step-text">How fast evening messages get answered</span>
        </li>
        <li class="z-diag-step">
          <span class="z-diag-step-num">02</span>
          <strong class="z-diag-step-title">Price follow-up</strong>
          <span class="z-diag-step-text">What happens after someone stops replying</span>
        </li>
        <li class="z-diag-step">
          <span class="z-diag-step-num">03</span>
          <strong class="z-diag-step-title">Customer needs</strong>
          <span class="z-diag-step-text">Knowing budget and timing before quoting</span>
        </li>
        <li class="z-diag-step">
          <span class="z-diag-step-num">04</span>
          <strong class="z-diag-step-title">Team alerts</strong>
          <span class="z-diag-step-text">How fast staff know someone is ready to buy</span>
        </li>
        <li class="z-diag-step">
          <span class="z-diag-step-num">05</span>
          <strong class="z-diag-step-title">Ad tracking</strong>
          <span class="z-diag-step-text">Knowing which ad or post brings real bookings</span>
        </li>
      </ol>
    </div>
  </div>
</section>

<!-- ===================== WHAT YOU GET (PINNED HEADING + STICKY STACKING CARDS) ===================== -->
<section id="what-you-get" class="z-section z-section-stack">
  <div class="z-wrap-narrow">
    <div class="z-stack-head">
      <div class="z-eyebrow" style="margin-bottom:10px;">
        <span class="z-eyebrow-dot" aria-hidden="true"></span>
        <span>What you get · Step by step</span>
      </div>
      <h2 class="z-h2" style="margin:0 0 8px;">Done for you in 14 days.</h2>
      <p class="z-lead" style="max-width:56ch; font-size:clamp(14.5px,1.25vw,16px); line-height:1.5;">
        We use your existing WhatsApp Business number and customer list &mdash; nothing sends without your approval.
      </p>
    </div>

    <ol class="z-stack" aria-label="What you get step by step">
      <li class="z-stack-card" style="--i:0;">
        <div class="z-stack-top">
          <span class="z-stack-num">01</span>
          <span class="z-stack-tag">STEP 1 · SETUP</span>
        </div>
        <h3 class="z-stack-title">Clean your contact list</h3>
        <p class="z-stack-text">Send us your WhatsApp contacts, Excel, or CSV. We remove duplicates and anyone who asked not to be contacted.</p>
      </li>

      <li class="z-stack-card" style="--i:1;">
        <div class="z-stack-top">
          <span class="z-stack-num">02</span>
          <span class="z-stack-tag">STEP 2 · YOUR APPROVAL</span>
        </div>
        <h3 class="z-stack-title">Approve 3 follow-up messages</h3>
        <p class="z-stack-text">We write 3 polite messages in your tone (English, BM, or 中文) from your price list. Nothing sends until you say yes.</p>
      </li>

      <li class="z-stack-card" style="--i:2;">
        <div class="z-stack-top">
          <span class="z-stack-num">03</span>
          <span class="z-stack-tag">STEP 3 · SAFE PACING</span>
        </div>
        <h3 class="z-stack-title">Send a few at a time</h3>
        <p class="z-stack-text">Messages go out steadily in small groups &mdash; never a mass blast. Anyone can reply STOP anytime.</p>
      </li>

      <li class="z-stack-card" style="--i:3;">
        <div class="z-stack-top">
          <span class="z-stack-num">04</span>
          <span class="z-stack-tag">STEP 4 · SMART REPLIES</span>
        </div>
        <h3 class="z-stack-title">Replies drafted in your tone</h3>
        <p class="z-stack-text">When a customer answers, we draft a reply quickly and a person approves it before sending &mdash; so every reply sounds like your team.</p>
      </li>

      <li class="z-stack-card" style="--i:4;">
        <div class="z-stack-top">
          <span class="z-stack-num">05</span>
          <span class="z-stack-tag">STEP 5 · HANDOVER</span>
        </div>
        <h3 class="z-stack-title">Bookings &amp; instant team alerts</h3>
        <p class="z-stack-text">Interested customers get your booking link. Ready buyers trigger an instant alert to your team.</p>
      </li>

      <li class="z-stack-card" style="--i:5;">
        <div class="z-stack-top">
          <span class="z-stack-num">06</span>
          <span class="z-stack-tag">STEP 6 · DAY 14 REPORT</span>
        </div>
        <h3 class="z-stack-title">Clear Day 14 results report</h3>
        <p class="z-stack-text">One simple page: how many we messaged, how many replied, how many booked, and why others didn&rsquo;t buy.</p>
      </li>

      <li class="z-stack-card z-stack-card-final" style="--i:6;">
        <div class="z-stack-top">
          <span class="z-stack-num">07</span>
          <span class="z-stack-tag">STEP 7 · INCLUDED IN YOUR RM997</span>
        </div>
        <div class="z-stack-final-row">
          <div>
            <h3 class="z-stack-title">Rest of Month 1 included</h3>
            <p class="z-stack-text">After Day 14, we keep following up new WhatsApp enquiries until your first month ends. Then you decide whether to continue or stop.</p>
          </div>
          <a href="#pricing" class="z-btn-white" style="flex-shrink:0;">See pricing</a>
        </div>
      </li>
    </ol>
  </div>
</section>

<!-- ===================== HOW THE 14 DAYS RUN (OPTION 1 HORIZONTAL ROADMAP) ===================== -->
<section id="how" class="z-section">
  <div class="z-wrap">
    <div class="reveal z-eyebrow">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>How it works · 14-day schedule</span>
    </div>
    <div class="reveal z-section-head">
      <h2 class="z-h2" style="margin:0;">How the 14 days run.</h2>
      <p style="font-size:15px; line-height:1.62; color:var(--text-body); max-width:46ch; margin:0;">
        Setup starts within 3 working days after payment and receiving your list and prices.
      </p>
    </div>

    <ol class="reveal z-roadmap" aria-label="14-day schedule">
      <li class="z-rm-step">
        <div class="z-rm-rail" aria-hidden="true"><span class="z-rm-dot"></span></div>
        <div class="z-rm-day">DAY 0</div>
        <h3 class="z-rm-title">15-minute start call</h3>
        <p class="z-rm-text">Send your contact list, price list, and common customer questions.</p>
      </li>
      <li class="z-rm-step">
        <div class="z-rm-rail" aria-hidden="true"><span class="z-rm-dot"></span></div>
        <div class="z-rm-day">DAY 1</div>
        <h3 class="z-rm-title">Approve your 3 messages</h3>
        <p class="z-rm-text">Review the messages we wrote in your tone. Nothing sends until you say yes.</p>
      </li>
      <li class="z-rm-step">
        <div class="z-rm-rail" aria-hidden="true"><span class="z-rm-dot"></span></div>
        <div class="z-rm-day">DAYS 2 TO 6</div>
        <h3 class="z-rm-title">First follow-ups &amp; bookings</h3>
        <p class="z-rm-text">Messages go out a few at a time. Replies are drafted, approved by a person, and interested customers get booked.</p>
      </li>
      <li class="z-rm-step">
        <div class="z-rm-rail" aria-hidden="true"><span class="z-rm-dot"></span></div>
        <div class="z-rm-day">DAY 7</div>
        <h3 class="z-rm-title">20-minute check-in</h3>
        <p class="z-rm-text">We review real replies together and fine-tune the rest of the messages.</p>
      </li>
      <li class="z-rm-step">
        <div class="z-rm-rail" aria-hidden="true"><span class="z-rm-dot"></span></div>
        <div class="z-rm-day">DAYS 8 TO 13</div>
        <h3 class="z-rm-title">Final follow-ups &amp; bookings</h3>
        <p class="z-rm-text">Remaining contacts receive polite follow-ups, with STOP respected immediately.</p>
      </li>
      <li class="z-rm-step z-rm-step-final">
        <div class="z-rm-rail" aria-hidden="true"><span class="z-rm-dot"></span></div>
        <div class="z-rm-day">DAY 14 · FINISH</div>
        <h3 class="z-rm-title">Results report &amp; your choice</h3>
        <p class="z-rm-text">You see the exact numbers and choose to continue or stop. Nothing bills automatically.</p>
      </li>
    </ol>
  </div>
</section>

<!-- ===================== INSIDE THE ZENTRA MY APP ===================== -->
<section id="features" class="z-section">
  <div class="z-wrap">
    <div class="reveal z-eyebrow">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>Inside the Zentra MY app · Main features</span>
    </div>
    <div class="reveal z-section-head">
      <h2 class="z-h2" style="margin:0; max-width:24ch;">See every feature inside the app.</h2>
      <p style="font-size:15px; line-height:1.62; color:var(--text-body); max-width:46ch; margin:0;">
        Tap any feature to see where it lives in Zentra MY and how it saves your team time, protects your WhatsApp number, and brings back bookings.
      </p>
    </div>

    <div class="reveal z-showcase" data-feat-showcase>
      <div class="z-showcase-tabs" role="tablist" aria-label="Zentra MY main features">
        <button type="button" class="z-ftab is-active" role="tab" id="ftab-1" aria-selected="true" aria-controls="fpanel-1" data-feat-tab="1">
          <span class="z-ftab-top">
            <span class="z-ftab-num">01</span>
            <span class="z-ftab-pill">Close hot buyers first</span>
          </span>
          <span class="z-ftab-title">Live RM Pipeline &amp; &ldquo;Needs You Today&rdquo;</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">See open sales value and ready buyers in 5 seconds.</strong> Stop scrolling through 200 chats &mdash; hot leads ready to pay stay pinned at the top with instant Telegram alerts.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-2" aria-selected="false" aria-controls="fpanel-2" tabindex="-1" data-feat-tab="2">
          <span class="z-ftab-top">
            <span class="z-ftab-num">02</span>
            <span class="z-ftab-pill">Built for Malaysian chats</span>
          </span>
          <span class="z-ftab-title">Smart Inbox + Voice-Note Transcripts</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Turns BM &amp; English voice notes into text automatically.</strong> Auto-tags Hot/Warm/Cold, lets your team take over in 1 tap, and pauses AI for 24 hours whenever you reply.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-3" aria-selected="false" aria-controls="fpanel-3" tabindex="-1" data-feat-tab="3">
          <span class="z-ftab-top">
            <span class="z-ftab-num">03</span>
            <span class="z-ftab-pill">Never makes up prices</span>
          </span>
          <span class="z-ftab-title">Self-Learning AI Brain (EN / BM / 中文)</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Teach once, never repeat yourself 50 times.</strong> Unanswered customer questions land in &ldquo;Didn&rsquo;t Know&rdquo; for 1-click training, or upload your price list directly.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-4" aria-selected="false" aria-controls="fpanel-4" tabindex="-1" data-feat-tab="4">
          <span class="z-ftab-top">
            <span class="z-ftab-num">04</span>
            <span class="z-ftab-pill">Win back quiet leads</span>
          </span>
          <span class="z-ftab-title">Hands-Free Follow-Up Sequences</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Chases quiet leads automatically on Day 3 &amp; Day 7.</strong> Sends polite approved templates after 9am, stops the second they reply, and respects STOP immediately.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-5" aria-selected="false" aria-controls="fpanel-5" tabindex="-1" data-feat-tab="5">
          <span class="z-ftab-top">
            <span class="z-ftab-num">05</span>
            <span class="z-ftab-pill">You stay in control</span>
          </span>
          <span class="z-ftab-title">3-Speed AI Control (Approve &rarr; Full Auto)</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Never hand over control on Day 1.</strong> Start on Approve First, move to Auto + Review, then turn on 24/7 Full Auto once the AI sounds just like your best staff.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-6" aria-selected="false" aria-controls="fpanel-6" tabindex="-1" data-feat-tab="6">
          <span class="z-ftab-top">
            <span class="z-ftab-num">06</span>
            <span class="z-ftab-pill">Clear weekly proof</span>
          </span>
          <span class="z-ftab-title">Monday 9 AM Report &amp; Ad Tracking</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Know your exact reply speed and bookings every Monday.</strong> Delivered to Telegram automatically, with ad-to-sale conversion tracking on Growth.</span>
        </button>
      </div>

      <div class="z-showcase-stage">
        <!-- PANEL 1: Live RM Pipeline & Needs You Today -->
        <div class="z-app-window is-active" role="tabpanel" id="fpanel-1" aria-labelledby="ftab-1" data-feat-panel="1">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">01 · Close hot buyers first</span>
            <p><strong style="color:#fff; font-weight:600;">See open sales value and ready buyers in 5 seconds.</strong> Hot leads ready to pay stay pinned at the top with instant Telegram alerts.</p>
          </div>
          <div class="z-app-shot-wrap">
            <img src="/assets/app/feature-02-needs-you.png" alt="Zentra MY Dashboard showing MYR 13,800 open pipeline value, 7 Hot leads, and the Needs you today priority list" width="826" height="534" class="z-app-shot" loading="eager">
          </div>
          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Open RM pipeline, Hot leads count, and &ldquo;Needs you today&rdquo; pinned at the top so your team replies to ready buyers first.</span>
          </div>
        </div>

        <!-- PANEL 2: Smart Inbox + Voice-Note Transcripts -->
        <div class="z-app-window" role="tabpanel" id="fpanel-2" aria-labelledby="ftab-2" hidden data-feat-panel="2">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">02 · Built for Malaysian chats</span>
            <p><strong style="color:#fff; font-weight:600;">Turns BM &amp; English voice notes into text automatically.</strong> Auto-tags Hot/Warm/Cold and pauses AI whenever your team replies.</p>
          </div>
          <div class="z-app-shot-wrap">
            <img src="/assets/app/feature-04-inbox.png" alt="Zentra MY WhatsApp Inbox showing automatic BM voice-note transcription, Hot Warm Cold tags, and Auto-reply toggle" width="836" height="515" class="z-app-shot" loading="lazy">
          </div>
          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Customer voice notes are transcribed automatically right inside the chat alongside Hot/Warm/Cold controls and 1-tap Auto-reply toggle.</span>
          </div>
        </div>

        <!-- PANEL 3: Self-Learning AI Brain -->
        <div class="z-app-window" role="tabpanel" id="fpanel-3" aria-labelledby="ftab-3" hidden data-feat-panel="3">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">03 · Never makes up prices</span>
            <p><strong style="color:#fff; font-weight:600;">Teach once, never repeat yourself 50 times.</strong> Unanswered EN/BM/中文 questions land in &ldquo;Didn&rsquo;t Know&rdquo; for 1-click answers.</p>
          </div>
          <div class="z-app-shot-wrap">
            <img src="/assets/app/feature-05-brain.png" alt="Zentra MY Zen AI Brain screen showing Scan chats, Teach from doc, and unanswered BM customer questions with Add answer button" width="826" height="470" class="z-app-shot" loading="lazy">
          </div>
          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>When a customer asks something new, Zen flags it under &ldquo;Didn&rsquo;t know&rdquo; instead of guessing &mdash; click Add answer once or upload your price list.</span>
          </div>
        </div>

        <!-- PANEL 4: Hands-Free Follow-Up Sequences -->
        <div class="z-app-window" role="tabpanel" id="fpanel-4" aria-labelledby="ftab-4" hidden data-feat-panel="4">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">04 · Win back quiet leads</span>
            <p><strong style="color:#fff; font-weight:600;">Chases quiet leads automatically on Day 3 &amp; Day 7.</strong> Uses approved WhatsApp templates and stops the second they reply.</p>
          </div>
          <div class="z-app-shot-wrap">
            <img src="/assets/app/feature-03-followups.png" alt="Zentra MY Auto follow-up sequence showing Day 3 First Nudge, Day 7 Final Nudge, and Day 10 Close as Lost" width="826" height="490" class="z-app-shot" loading="lazy">
          </div>
          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Quiet leads receive a polite Day 3 nudge and Day 7 check-in automatically after 9am &mdash; any reply resets the timer immediately.</span>
          </div>
        </div>

        <!-- PANEL 5: 3-Speed AI Control -->
        <div class="z-app-window" role="tabpanel" id="fpanel-5" aria-labelledby="ftab-5" hidden data-feat-panel="5">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">05 · You stay in control</span>
            <p><strong style="color:#fff; font-weight:600;">Never hand over control on Day 1.</strong> Start on Approve First, then move to Auto + Review or Full Auto whenever you&rsquo;re ready.</p>
          </div>
          <div class="z-app-shot-wrap">
            <img src="/assets/app/feature-01-approvals.png" alt="Zentra MY Zen AI 3-speed mode switch showing Approve first, Auto plus review, and Full auto with Approval Queue" width="826" height="355" class="z-app-shot" loading="lazy">
          </div>
          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Switch between Approve First, Auto + Review, and Full Auto in one click &mdash; every draft stays in your Approval Queue until you trust it.</span>
          </div>
        </div>

        <!-- PANEL 6: Monday 9 AM Report & Ad Tracking -->
        <div class="z-app-window" role="tabpanel" id="fpanel-6" aria-labelledby="ftab-6" hidden data-feat-panel="6">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">06 · Clear weekly proof</span>
            <p><strong style="color:#fff; font-weight:600;">Know your exact reply speed and bookings every Monday.</strong> Delivered to Telegram automatically, plus ad tracking on Growth.</p>
          </div>
          <div class="z-app-shot-wrap">
            <img src="/assets/app/feature-06-report.png" alt="Zentra MY Weekly report showing 46 sec median first reply, replies sent, Send to Telegram, and Conversion and revenue tracking" width="826" height="534" class="z-app-shot" loading="lazy">
          </div>
          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Monday 9 AM weekly report (median first reply speed, bookings, time saved) sent straight to Telegram, plus Conversion &amp; Revenue on Growth.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== PRICING ===================== -->
<section id="pricing" class="z-section">
  <div id="price" class="z-wrap">
    <div class="reveal z-eyebrow">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>Pricing</span>
    </div>
    <h2 class="reveal z-h2" style="margin-bottom:10px; max-width:26ch;">Simple pricing. Start with one month.</h2>
    <p class="reveal z-lead" style="margin-bottom:36px; max-width:56ch;">
      No setup fee and no auto-renewal. After Month 1, continue only if you want.
    </p>

    <div class="reveal z-plan-rows" aria-label="Zentra MY pricing plans">
      <!-- Row 1: Month 1 Start -->
      <article class="z-plan-row z-plan-row-hero">
        <div class="z-plan-who">
          <span class="z-plan-tag z-plan-tag-light">Step 1 · First Month</span>
          <h3 class="z-plan-name">14-Day Follow-Up + Month 1</h3>
          <p class="z-plan-desc">For businesses ready to win back quiet WhatsApp enquiries and test Zentra MY.</p>
        </div>

        <ul class="z-plan-feats">
          <li><strong>1 WhatsApp number</strong> included</li>
          <li>Full setup, list cleanup &amp; 3 approved messages</li>
          <li>14-day follow-up + rest of Month 1 included</li>
          <li>Approval Mode first, then 24/7 Autopilot + Day 14 report</li>
        </ul>

        <div class="z-plan-action">
          <div class="z-plan-price-wrap">
            <span class="z-plan-price">RM997</span>
            <span class="z-plan-unit">one time</span>
          </div>
          <a href="__LEAK_FINDER_URL__" class="z-btn-white z-plan-btn">
            Check if it fits (2 min)
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
          </a>
          <a href="__APPLY_URL__" class="z-plan-sublink">Already spoke with Norbu? Apply &rarr;</a>
        </div>
      </article>

      <!-- Divider -->
      <div class="z-plan-break">
        <span>After Month 1, continue only if you want (no lock-in)</span>
      </div>

      <!-- Scannable comparison table (Starter vs Growth vs Custom) -->
      <div class="z-cmp-wrap" role="region" aria-label="Compare Month 2 plans">
        <table class="z-cmp-table">
          <thead>
            <tr>
              <th scope="col" class="z-cmp-feat-col">Compare plans</th>
              <th scope="col" class="z-cmp-col">
                <div class="z-cmp-name">Starter</div>
                <div class="z-cmp-price">RM800<span>/mo</span></div>
              </th>
              <th scope="col" class="z-cmp-col z-cmp-col-growth">
                <div class="z-cmp-name">Growth</div>
                <div class="z-cmp-price">RM1,500<span>/mo</span></div>
              </th>
              <th scope="col" class="z-cmp-col">
                <div class="z-cmp-name">Custom</div>
                <div class="z-cmp-price z-cmp-price-txt">Let&rsquo;s talk</div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="z-cmp-cat"><td colspan="4">WhatsApp &amp; AI</td></tr>
            <tr>
              <th scope="row">WhatsApp numbers (same company)</th>
              <td>1 <span class="z-cmp-sub">(up to 3)</span></td>
              <td class="z-cmp-cell-growth">1 <span class="z-cmp-sub">(up to 3)</span></td>
              <td><strong>4+</strong> <span class="z-cmp-sub">/ multi-company</span></td>
            </tr>
            <tr>
              <th scope="row">QR Coexistence (keep your existing phone &amp; app)</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">AI replies (Approval first &rarr; 24/7 Autopilot)</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Understands WhatsApp voice notes (EN, BM, 中文)</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Approved price list only (never invents discounts)</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Auto-pauses 24h when staff replies on WhatsApp</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>

            <tr class="z-cmp-cat"><td colspan="4">Follow-ups &amp; Bookings</td></tr>
            <tr>
              <th scope="row">Daily follow-up limit</th>
              <td>Up to 15 / day</td>
              <td class="z-cmp-cell-growth"><strong>Up to 50 / day</strong></td>
              <td>Custom limit</td>
            </tr>
            <tr>
              <th scope="row">Excel / CSV import &amp; quiet-enquiry campaigns</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Hot / Warm / Cold tags &amp; instant team alerts</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Calendar booking requests &amp; Monday report</th>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>

            <tr class="z-cmp-cat"><td colspan="4">Channels, Ads &amp; Reports</td></tr>
            <tr>
              <th scope="row">Instagram comments &amp; DMs &rarr; WhatsApp</th>
              <td><span class="z-cmp-no" aria-label="Not included">&mdash;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Facebook &amp; TikTok enquiries</th>
              <td><span class="z-cmp-no" aria-label="Not included">&mdash;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Ad tracking (which ad brought each booking)</th>
              <td><span class="z-cmp-no" aria-label="Not included">&mdash;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Conversion &amp; sales dashboard</th>
              <td><span class="z-cmp-no" aria-label="Not included">&mdash;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Monthly 45-minute review call</th>
              <td><span class="z-cmp-no" aria-label="Not included">&mdash;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>
            <tr>
              <th scope="row">Weekly ad advice &amp; custom reports</th>
              <td><span class="z-cmp-no" aria-label="Not included">&mdash;</span></td>
              <td class="z-cmp-cell-growth"><span class="z-cmp-no" aria-label="Not included">&mdash;</span></td>
              <td><span class="z-cmp-yes" aria-label="Included">&#10003;</span></td>
            </tr>

            <tr class="z-cmp-cta-row">
              <th scope="row" class="z-cmp-foot-note">Cancel anytime &middot; no lock-in</th>
              <td><span class="z-plan-note">Pick after Month 1</span></td>
              <td class="z-cmp-cell-growth"><span class="z-plan-note">Pick after Month 1</span></td>
              <td><a href="__APPLY_URL__" class="z-btn-secondary z-cmp-btn">Talk to us &rarr;</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="reveal z-meta-note">
      <div><strong style="color:#fff;">Extra WhatsApp number (same company only):</strong> <strong style="color:#fff;">RM139 one-time setup</strong> per number (max 3 numbers on Starter &amp; Growth; 4+ numbers = Custom plan; a different company requires its own plan).</div>
      <div style="margin-top:6px;">Meta charges about <strong style="color:#fff;">RM0.35 per WhatsApp marketing message</strong>. You pay Meta&rsquo;s exact cost (estimate shown before sending). Nothing bills automatically after Month 1.</div>
    </div>
  </div>
</section>

<!-- ===================== WHO'S BEHIND IT ===================== -->
<section id="founders" class="z-section" style="padding-top:clamp(44px,6vw,72px); padding-bottom:clamp(44px,6vw,72px);">
  <div class="z-wrap">
    <div class="reveal z-founders-box">
      <div class="z-eyebrow" style="margin-bottom:14px;">
        <span class="z-eyebrow-dot" aria-hidden="true"></span>
        <span>Who&rsquo;s behind it</span>
      </div>
      <h2 class="z-sr-only">Who is behind Zentra MY</h2>
      <p style="margin:0; font-size:clamp(18px,2.1vw,23px); line-height:1.58; color:#fff; font-weight:500; max-width:58ch;">
        &ldquo;I&rsquo;m Norbu. I run Zentra MY with my partner Rex, who builds the system. We&rsquo;re a new company, so we keep the first step short: 14 days, one price, and you see every message before it goes out.&rdquo;
      </p>
      <div class="z-trust-strip">
        <span>ZENTRA MY ENTERPRISE</span>
        <span>SSM 202603323035</span>
        <span>Malaysia</span>
        <span>You approve every message</span>
      </div>
    </div>
  </div>
</section>
__CLIENT_FEEDBACK_SECTION__

<!-- ===================== IS IT RIGHT FOR YOU? ===================== -->
<section id="fit" class="z-section">
  <div class="z-wrap">
    <div class="reveal z-eyebrow">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>Is it right for you?</span>
    </div>
    <h2 class="reveal z-h2" style="margin-bottom:28px; max-width:26ch;">Is this right for your business?</h2>

    <div class="reveal z-fit-grid">
      <div class="z-card" style="border-color:rgba(0,33,243,0.45);">
        <h3 class="z-mono" style="margin:0 0 16px; font-size:12px; font-weight:500; letter-spacing:0.12em; text-transform:uppercase; color:var(--accent-soft);">Good fit</h3>
        <ul class="z-check-list" style="margin-top:0; padding-top:0; border-top:none;">
          <li>
            <svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
            <span><strong style="color:#fff; font-weight:600;">50 or more WhatsApp customers</strong> who asked and never booked</span>
          </li>
          <li>
            <svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
            <span>Someone on your team can reply to bookings within 48 hours</span>
          </li>
        </ul>
      </div>

      <div class="z-card">
        <h3 class="z-mono" style="margin:0 0 16px; font-size:12px; font-weight:500; letter-spacing:0.12em; text-transform:uppercase; color:var(--text-muted);">Not yet</h3>
        <ul class="z-check-list" style="margin-top:0; padding-top:0; border-top:none;">
          <li style="color:var(--text-muted);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>
            <span>Fewer than 50 unbooked WhatsApp enquiries</span>
          </li>
          <li style="color:var(--text-muted);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>
            <span>Average sale under RM100</span>
          </li>
          <li style="color:var(--text-muted);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>
            <span>You want a blind bot with zero setup or training</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- ===================== FAQ ===================== -->
<section id="faq" class="z-section">
  <div class="z-wrap-narrow">
    <div class="reveal z-eyebrow">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>FAQ</span>
    </div>
    <h2 class="reveal z-h2" style="margin-bottom:28px;">Common questions.</h2>

    <div class="reveal" style="display:flex; flex-direction:column; gap:10px;">
      <div class="z-faq" data-faq="">
        <h3 style="margin:0; font-size:inherit; font-weight:inherit;"><button id="faq-q-1" type="button" data-z-faq-btn="" class="z-faq-btn" aria-expanded="false" aria-controls="faq-a-1">
          <span class="z-faq-q">Will it annoy my customers?</span>
          <span class="z-faq-plus" aria-hidden="true">+</span>
        </button></h3>
        <div id="faq-a-1" class="z-faq-a" role="region" aria-labelledby="faq-q-1"><div class="z-faq-a-inner"><p>No. We write polite messages in your tone (English, BM, or 中文), send them a few at a time, and stop immediately if anyone replies STOP. You approve the wording first.</p></div></div>
      </div>

      <div class="z-faq" data-faq="">
        <h3 style="margin:0; font-size:inherit; font-weight:inherit;"><button id="faq-q-2" type="button" data-z-faq-btn="" class="z-faq-btn" aria-expanded="false" aria-controls="faq-a-2">
          <span class="z-faq-q">Is it a bot?</span>
          <span class="z-faq-plus" aria-hidden="true">+</span>
        </button></h3>
        <div id="faq-a-2" class="z-faq-a" role="region" aria-labelledby="faq-q-2"><div class="z-faq-a-inner"><p>No &mdash; a basic bot only follows fixed buttons. Zentra MY is an AI assistant trained on your real price list and tone. At the start, it runs in Approval Mode so you check replies while we train it. Once you trust how it talks, you can switch on Autopilot to reply 24/7 &mdash; and it still asks before quoting off-list prices.</p></div></div>
      </div>

      <div class="z-faq" data-faq="">
        <h3 style="margin:0; font-size:inherit; font-weight:inherit;"><button id="faq-q-3" type="button" data-z-faq-btn="" class="z-faq-btn" aria-expanded="false" aria-controls="faq-a-3">
          <span class="z-faq-q">What if I reply to a customer myself on WhatsApp?</span>
          <span class="z-faq-plus" aria-hidden="true">+</span>
        </button></h3>
        <div id="faq-a-3" class="z-faq-a" role="region" aria-labelledby="faq-q-3"><div class="z-faq-a-inner"><p>The AI steps back automatically for 24 hours on that chat, so you and the AI never talk over each other.</p></div></div>
      </div>

      <div class="z-faq" data-faq="">
        <h3 style="margin:0; font-size:inherit; font-weight:inherit;"><button id="faq-q-4" type="button" data-z-faq-btn="" class="z-faq-btn" aria-expanded="false" aria-controls="faq-a-4">
          <span class="z-faq-q">Do I need new software?</span>
          <span class="z-faq-plus" aria-hidden="true">+</span>
        </button></h3>
        <div id="faq-a-4" class="z-faq-a" role="region" aria-labelledby="faq-q-4"><div class="z-faq-a-inner"><p>You keep your existing WhatsApp Business number and phone &mdash; nothing to switch. We connect it to your private Zentra MY workspace (works on phone or browser) and handle the whole setup for you.</p></div></div>
      </div>

      <div class="z-faq" data-faq="">
        <h3 style="margin:0; font-size:inherit; font-weight:inherit;"><button id="faq-q-5" type="button" data-z-faq-btn="" class="z-faq-btn" aria-expanded="false" aria-controls="faq-a-5">
          <span class="z-faq-q">What do I pay in total?</span>
          <span class="z-faq-plus" aria-hidden="true">+</span>
        </button></h3>
        <div id="faq-a-5" class="z-faq-a" role="region" aria-labelledby="faq-q-5"><div class="z-faq-a-inner"><p>Just RM997 once to start &mdash; no setup fee and no hidden charges. That single payment includes full WhatsApp setup, contact list cleanup, 3 messages written in your tone (English, BM, or 中文), AI training in your private Zentra MY workspace, the 14-day follow-up, your Day 14 report, plus the rest of Month 1 on new enquiries included at no extra cost (you do not pay the RM800/month Starter plan until Month 2, and only if you choose to continue). The only separate cost is Meta&rsquo;s WhatsApp fee at exact cost &mdash; about RM0.35 per marketing message, zero markup, estimate shown first. Nothing bills automatically.</p></div></div>
      </div>

      <div class="z-faq" data-faq="">
        <h3 style="margin:0; font-size:inherit; font-weight:inherit;"><button id="faq-q-6" type="button" data-z-faq-btn="" class="z-faq-btn" aria-expanded="false" aria-controls="faq-a-6">
          <span class="z-faq-q">Do you guarantee bookings?</span>
          <span class="z-faq-plus" aria-hidden="true">+</span>
        </button></h3>
        <div id="faq-a-6" class="z-faq-a" role="region" aria-labelledby="faq-q-6"><div class="z-faq-a-inner"><p>No. Bookings depend on your offer, pricing, and customer list. After 14 days you get a clear report showing how many we messaged, how many replied, and how many booked &mdash; then you decide.</p></div></div>
      </div>

      <div class="z-faq" data-faq="">
        <h3 style="margin:0; font-size:inherit; font-weight:inherit;"><button id="faq-q-7" type="button" data-z-faq-btn="" class="z-faq-btn" aria-expanded="false" aria-controls="faq-a-7">
          <span class="z-faq-q">What happens to my customer list?</span>
          <span class="z-faq-plus" aria-hidden="true">+</span>
        </button></h3>
        <div id="faq-a-7" class="z-faq-a" role="region" aria-labelledby="faq-q-7"><div class="z-faq-a-inner"><p>You keep 100% ownership of your customer list. It stays inside your private workspace and is never shared with other clients. Email us anytime and we permanently delete it within 30 days. Read our <a href="/privacy" class="z-link-inline">privacy notice</a>.</p></div></div>
      </div>
    </div>

    <div id="z-faq-chat-root" class="reveal"></div>
  </div>
</section>

<!-- ===================== FINAL CTA ===================== -->
<section id="book" class="z-final-cta">
  <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:680px; height:360px; max-width:92vw; background:radial-gradient(ellipse,rgba(0,33,243,0.22),transparent 70%); pointer-events:none;" aria-hidden="true"></div>
  <div class="reveal" style="position:relative; z-index:1; max-width:700px; margin:0 auto;">
    <div class="z-eyebrow" style="margin-bottom:16px;">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>2-minute check · no charge</span>
    </div>
    <h2 class="z-h2" style="margin:0 auto 14px; max-width:22ch; text-align:center;">Find where you lose WhatsApp customers.</h2>
    <p style="font-size:16px; line-height:1.65; color:var(--text-body); margin:0 auto 28px; max-width:46ch;">
      6 quick questions. Takes 2 minutes, no charge.
    </p>
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:16px 24px;">
      <a href="__LEAK_FINDER_URL__" class="z-btn-primary">
        Find your leak (2 minutes)
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
      </a>
      <a href="__APPLY_URL__" class="z-link-inline" style="font-size:14.5px;">
        Got a call from Norbu already? Apply to start &rarr;
      </a>
    </div>
  </div>
</section>
</main>

<!-- ===================== FOOTER ===================== -->
<footer class="z-footer">
  <div class="z-wrap" style="padding:clamp(42px,5vw,60px) clamp(18px,5vw,40px) 32px; display:flex; flex-wrap:wrap; gap:36px; justify-content:space-between; align-items:flex-start;">
    <div style="max-width:380px;">
      <div class="z-brand" style="margin-bottom:12px;">
        <img src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png" alt="Zentra MY logo" width="34" height="34" loading="lazy">
        <span>Zentra MY</span>
      </div>
      <p style="font-size:14px; color:var(--text-muted); line-height:1.6; margin:0 0 10px;">
        Done-for-you WhatsApp follow-up for Malaysian businesses.
      </p>
      <div class="z-mono" style="font-size:12px; color:var(--text-meta);">Malaysia</div>
    </div>

    <div style="display:flex; gap:52px; flex-wrap:wrap;">
      <div style="display:flex; flex-direction:column; gap:11px;">
        <div class="z-mono" style="font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:var(--text-body); margin-bottom:2px;">Sections</div>
        <a href="#what-you-get" class="z-footer-link">What you get</a>
        <a href="#how" class="z-footer-link">How it works</a>
        <a href="#features" class="z-footer-link">App features</a>
        <a href="#pricing" class="z-footer-link">Pricing</a>
        __FOOTER_FEEDBACK_ITEM__
        <a href="#faq" class="z-footer-link">FAQ</a>
        <a href="/whatsapp-follow-up-malaysia" class="z-footer-link">Malaysia service guide</a>
      </div>
      <div style="display:flex; flex-direction:column; gap:11px;">
        <div class="z-mono" style="font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:var(--text-body); margin-bottom:2px;">Malaysia guides</div>
        <a href="/whatsapp-auto-reply-malaysia" class="z-footer-link">WhatsApp AI auto-reply</a>
        <a href="/whatsapp-crm-malaysia" class="z-footer-link">WhatsApp CRM for SMEs</a>
        <a href="/meta-ads-whatsapp-leads-malaysia" class="z-footer-link">Meta ads lead follow-up</a>
        <a href="/whatsapp-follow-up-clinics-malaysia" class="z-footer-link">For clinics</a>
        <a href="/whatsapp-follow-up-home-services-malaysia" class="z-footer-link">For home services</a>
        <a href="/whatsapp-follow-up-automotive-malaysia" class="z-footer-link">For automotive</a>
      </div>
      <div style="display:flex; flex-direction:column; gap:11px;">
        <div class="z-mono" style="font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:var(--text-body); margin-bottom:2px;">Start here</div>
        <a href="__LEAK_FINDER_URL__" style="font-size:14px; color:#fff; text-decoration:none; font-weight:600;">Find your leak (2 minutes)</a>
        <a href="__APPLY_URL__" class="z-footer-link">Apply to start</a>
      </div>
    </div>
  </div>

  <div style="border-top:1px solid var(--border);">
    <div class="z-wrap" style="padding:20px clamp(18px,5vw,40px) calc(24px + env(safe-area-inset-bottom, 0px)); display:flex; flex-wrap:wrap; gap:12px 24px; justify-content:space-between; align-items:center;">
      <div class="z-mono" style="font-size:12px; color:var(--text-meta); display:flex; flex-wrap:wrap; gap:8px 14px; align-items:center;">
        <span>ZENTRA MY ENTERPRISE (SSM 202603323035)</span>
        <span aria-hidden="true">·</span>
        <a href="/privacy" class="z-link-inline" style="font-size:12px;">Privacy</a>
        <span aria-hidden="true">·</span>
        <a href="/terms" class="z-link-inline" style="font-size:12px;">Terms</a>
        <span aria-hidden="true">·</span>
        <a href="mailto:norbulew@gmail.com" class="z-link-inline" style="font-size:12px;">norbulew@gmail.com</a>
      </div>
      <span class="z-mono" style="font-size:12px; color:var(--text-meta);">You approve every message before it goes out.</span>
    </div>
  </div>

  <div class="z-footer-wordmark" aria-hidden="true">
    <div class="z-footer-wordmark-glow"></div>
    <div class="z-footer-wordmark-grid"></div>
    <div class="z-footer-wordmark-meta">
      <span>SYS // ZENTRA MY</span>
      <span>WHATSAPP RELAY ENGINE</span>
      <span>KUALA LUMPUR &middot; MY</span>
    </div>
    <span class="z-footer-wordmark-text" data-text="ZENTRA MY">ZENTRA MY</span>
  </div>
</footer>

</div>
`;

export default markup;
