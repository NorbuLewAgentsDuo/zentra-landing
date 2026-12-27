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
  <div class="z-wrap z-hero-grid">
    <div>
      <div class="z-hero-badge">
        <span class="z-hero-dot" aria-hidden="true"></span>
        <span>For Malaysian businesses that get enquiries on WhatsApp</span>
      </div>

      <h1 class="z-h1">Stop losing WhatsApp customers who went quiet.</h1>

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

    <!-- Example conversation -->
    <div class="z-phone-wrap">
      <div class="z-phone" role="region" aria-label="Example conversation">
        <div class="z-phone-head">
          <div class="z-phone-avatar" aria-hidden="true">AS</div>
          <div style="flex:1; min-width:0;">
            <div style="font-size:14px; font-weight:600; color:#fff;">Aircon servicing enquiry</div>
            <div class="z-mono" style="font-size:11px; color:var(--text-muted);">Example conversation</div>
          </div>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-1.3-.6-2.1-1.1-3-2.6-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4 0-.1-.5-1.3-.7-1.7-.2-.5-.4-.4-.5-.4h-.5c-.1 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.4 1.4.6 2 .7 2.6.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1z"/></svg>
        </div>

        <div class="z-phone-body">
          <div class="z-phone-pill">3 WEEKS AGO · 21:14</div>
          <div class="z-msg-in">Hi, how much to service 3 aircon units in Subang?</div>
          <div class="z-phone-pill">FOLLOW-UP 1 · APPROVED BY YOU</div>
          <div class="z-msg-out">Hi — checking back on your aircon servicing enquiry with us. Still looking to get it done this week? (Reply STOP anytime.)</div>
          <div class="z-msg-in">Hi! Sorry got busy. Yes, 3 units in Subang — do you have Saturday morning?</div>
          <div class="z-phone-status">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
            <span>Booked Saturday morning · team alerted</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== THE PROBLEM ===================== -->
<section id="problem" class="z-section">
  <div class="z-wrap">
    <div class="reveal z-eyebrow">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>The problem</span>
    </div>
    <h2 class="reveal z-h2" style="max-width:26ch;">No reply doesn&rsquo;t mean no sale.</h2>

    <div class="z-problem-grid">
      <div>
        <p class="reveal z-lead" style="margin-bottom:28px; max-width:52ch;">
          People ask for your price, get busy, and forget to reply. Their chat sits in your WhatsApp while your team handles new messages &mdash; so nobody follows them up.
        </p>

        <div class="reveal">
          <div class="z-problem-row">
            <span class="z-mono" style="color:var(--accent-soft); font-size:13px; font-weight:500; width:26px; flex-shrink:0; padding-top:2px;">01</span>
            <div>
              <h3 style="margin:0 0 4px; font-size:15.5px; font-weight:600; color:#fff;">Unreplied chats get buried fast</h3>
              <div style="font-size:14px; color:var(--text-muted); line-height:1.6;">New messages push yesterday&rsquo;s customers down your WhatsApp list.</div>
            </div>
          </div>
          <div class="z-problem-row">
            <span class="z-mono" style="color:var(--accent-soft); font-size:13px; font-weight:500; width:26px; flex-shrink:0; padding-top:2px;">02</span>
            <div>
              <h3 style="margin:0 0 4px; font-size:15.5px; font-weight:600; color:#fff;">Mass blasts feel like spam</h3>
              <div style="font-size:14px; color:var(--text-muted); line-height:1.6;">Polite, personal follow-ups get real replies without annoying customers.</div>
            </div>
          </div>
          <div class="z-problem-row">
            <span class="z-mono" style="color:var(--accent-soft); font-size:13px; font-weight:500; width:26px; flex-shrink:0; padding-top:2px;">03</span>
            <div>
              <h3 style="margin:0 0 4px; font-size:15.5px; font-weight:600; color:#fff;">Slow replies lose ready buyers</h3>
              <div style="font-size:14px; color:var(--text-muted); line-height:1.6;">When someone replies, we draft the answer quickly for you to approve and book.</div>
            </div>
          </div>
        </div>
      </div>

      <div class="reveal z-diag-card">
        <div class="z-mono" style="font-size:11.5px; letter-spacing:0.14em; text-transform:uppercase; color:var(--accent-soft); margin-bottom:10px;">2-minute check · no charge</div>
        <h3 style="margin:0 0 8px; font-size:clamp(20px,2vw,24px); color:#fff; font-weight:700; line-height:1.25; letter-spacing:-0.015em;">
          Find where you lose WhatsApp customers.
        </h3>
        <p style="margin:0 0 18px; font-size:14px; color:var(--text-muted); line-height:1.55;">
          Answer 6 quick questions. We check 5 key areas:
        </p>
        <div>
          <div class="z-diag-item"><span class="z-mono" style="color:var(--accent-soft); font-weight:500;">01</span><span><strong style="color:#fff; font-weight:600;">After-hours replies</strong> &mdash; how fast evening messages get answered</span></div>
          <div class="z-diag-item"><span class="z-mono" style="color:var(--accent-soft); font-weight:500;">02</span><span><strong style="color:#fff; font-weight:600;">Price follow-up</strong> &mdash; what happens after someone stops replying</span></div>
          <div class="z-diag-item"><span class="z-mono" style="color:var(--accent-soft); font-weight:500;">03</span><span><strong style="color:#fff; font-weight:600;">Customer needs</strong> &mdash; knowing budget and timing before quoting</span></div>
          <div class="z-diag-item"><span class="z-mono" style="color:var(--accent-soft); font-weight:500;">04</span><span><strong style="color:#fff; font-weight:600;">Team alerts</strong> &mdash; how fast staff know someone is ready to buy</span></div>
          <div class="z-diag-item"><span class="z-mono" style="color:var(--accent-soft); font-weight:500;">05</span><span><strong style="color:#fff; font-weight:600;">Ad tracking</strong> &mdash; knowing which ad or post brings real bookings</span></div>
        </div>
        <a href="__LEAK_FINDER_URL__" class="z-btn-primary" style="width:100%;">
          Find your leak (2 minutes)
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
      </div>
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
        <div class="z-rm-day">DAYS 2 TO 9</div>
        <h3 class="z-rm-title">Steady follow-ups &amp; bookings</h3>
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
        <div class="z-rm-day">DAYS 10 TO 13</div>
        <h3 class="z-rm-title">Final follow-ups</h3>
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

    <!-- WATI-style interactive tabbed feature showcase.
         To swap any panel with a real scrubbed PNG later, place images in public/assets/app/
         and replace the inner .z-app-screen markup inside the matching [data-feat-panel]. -->
    <div class="reveal z-showcase" data-feat-showcase>
      <div class="z-showcase-tabs" role="tablist" aria-label="Zentra MY main features">
        <button type="button" class="z-ftab is-active" role="tab" id="ftab-1" aria-selected="true" aria-controls="fpanel-1" data-feat-tab="1">
          <span class="z-ftab-top">
            <span class="z-ftab-num">01</span>
            <span class="z-ftab-pill">Save hours every day</span>
          </span>
          <span class="z-ftab-title">24/7 AI Replies (Approval &rarr; Autopilot)</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Stop replying to the same questions at 11 pm.</strong> Approve replies while training the AI on your prices, then switch on 24/7 Autopilot once you trust it.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-2" aria-selected="false" aria-controls="fpanel-2" tabindex="-1" data-feat-tab="2">
          <span class="z-ftab-top">
            <span class="z-ftab-num">02</span>
            <span class="z-ftab-pill">Close hot buyers faster</span>
          </span>
          <span class="z-ftab-title">&ldquo;Needs You Today&rdquo; &amp; Instant Alerts</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Stop scrolling through 200 WhatsApp chats.</strong> See only ready buyers and urgent replies in one short daily list &mdash; plus instant Telegram &amp; WhatsApp alerts.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-3" aria-selected="false" aria-controls="fpanel-3" tabindex="-1" data-feat-tab="3">
          <span class="z-ftab-top">
            <span class="z-ftab-num">03</span>
            <span class="z-ftab-pill">Win back quiet chats</span>
          </span>
          <span class="z-ftab-title">Paced Follow-Ups &amp; Fee Guard</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Turn quiet chats into bookings without spam or surprise bills.</strong> Sends polite follow-ups a few at a time (15/day Starter, 50/day Growth) with upfront fee estimates and instant STOP.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-4" aria-selected="false" aria-controls="fpanel-4" tabindex="-1" data-feat-tab="4">
          <span class="z-ftab-top">
            <span class="z-ftab-num">04</span>
            <span class="z-ftab-pill">Stay in full control</span>
          </span>
          <span class="z-ftab-title">Auto-Pause &amp; Price Protection</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">AI never talks over your team or invents discounts.</strong> Reply on WhatsApp and AI steps back for 24 hours &mdash; and always asks before quoting off-list prices.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-5" aria-selected="false" aria-controls="fpanel-5" tabindex="-1" data-feat-tab="5">
          <span class="z-ftab-top">
            <span class="z-ftab-num">05</span>
            <span class="z-ftab-pill">No repeating yourself</span>
          </span>
          <span class="z-ftab-title">Price-List Brain, EN/BM/中文 &amp; Voice</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Answer new questions once, never 50 times.</strong> New questions land in &ldquo;Didn&rsquo;t Know&rdquo; for one quick answer &mdash; replies in EN, BM, or 中文 and reads voice notes into text.</span>
        </button>

        <button type="button" class="z-ftab" role="tab" id="ftab-6" aria-selected="false" aria-controls="fpanel-6" tabindex="-1" data-feat-tab="6">
          <span class="z-ftab-top">
            <span class="z-ftab-num">06</span>
            <span class="z-ftab-pill">Know what brings sales</span>
          </span>
          <span class="z-ftab-title">Team Inbox, Monday Report &amp; Ads</span>
          <span class="z-ftab-desc"><strong style="color:#fff; font-weight:600;">Your whole team on one number, plus clear weekly proof.</strong> Auto Hot/Warm/Cold sorting, Monday Telegram report, and Growth tracks which ad brought each booking.</span>
        </button>
      </div>

      <div class="z-showcase-stage">
        <!-- PANEL 1: Approval -> Autopilot -->
        <div class="z-app-window is-active" role="tabpanel" id="fpanel-1" aria-labelledby="ftab-1" data-feat-panel="1">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">01 · Save hours every day</span>
            <p><strong style="color:#fff; font-weight:600;">Stop replying to the same questions at 11 pm.</strong> Approve replies while training the AI on your prices, then switch on 24/7 Autopilot once you trust it.</p>
          </div>
          <div class="z-app-chrome">
            <div class="z-app-brand">
              <span class="z-app-dot" aria-hidden="true"></span>
              <span>Zentra MY</span>
              <span class="z-app-sep">/</span>
              <span class="z-app-path">Zen AI &rsaquo; Approvals</span>
            </div>
            <span class="z-app-example-tag">Example view · CoolAir Servicing</span>
          </div>

          <div class="z-app-screen">
            <div class="z-ui-bar">
              <div>
                <div class="z-ui-title">Approval Queue <span class="z-ui-muted">(1 of 3)</span></div>
                <div class="z-ui-sub">Farah A. &middot; WhatsApp &middot; <span class="z-ui-chip z-ui-chip-hot">HOT</span></div>
              </div>
              <div class="z-ui-mode-switch" aria-label="Mode progression">
                <span class="z-ui-mode is-on">Approval</span>
                <span class="z-ui-mode-arrow">&rarr;</span>
                <span class="z-ui-mode">24/7 Autopilot</span>
              </div>
            </div>

            <div class="z-ui-chat-in">
              <div class="z-ui-bubble-meta">Customer &middot; 10:42 PM</div>
              <div>Hi, how much to service 3 aircond units in PJ? Saturday morning ok?</div>
            </div>

            <div class="z-ui-highlight">
              <div class="z-ui-callout-row">
                <span class="z-ui-callout-badge">1. AI writes reply in your tone</span>
                <span class="z-ui-muted">From your price list</span>
              </div>
              <div class="z-ui-reply-box">
                Hi Farah! Chemical wash for 3 units is RM420 (RM140/unit). Saturday 10:00 am is open &mdash; would you like me to lock in that slot for you?
              </div>
              <div class="z-ui-actions">
                <span class="z-ui-btn-primary">Approve &amp; send</span>
                <span class="z-ui-btn-ghost">Edit reply</span>
                <span class="z-ui-btn-ghost">Skip</span>
              </div>
            </div>
          </div>

          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Review &amp; edit AI replies at the start, then turn on 24/7 Autopilot whenever you&rsquo;re ready.</span>
          </div>
        </div>

        <!-- PANEL 2: Needs You Today & Alerts -->
        <div class="z-app-window" role="tabpanel" id="fpanel-2" aria-labelledby="ftab-2" hidden data-feat-panel="2">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">02 · Close hot buyers faster</span>
            <p><strong style="color:#fff; font-weight:600;">Stop scrolling through 200 WhatsApp chats.</strong> See only ready buyers and urgent replies in one short daily list &mdash; plus instant Telegram &amp; WhatsApp alerts.</p>
          </div>
          <div class="z-app-chrome">
            <div class="z-app-brand">
              <span class="z-app-dot" aria-hidden="true"></span>
              <span>Zentra MY</span>
              <span class="z-app-sep">/</span>
              <span class="z-app-path">Dashboard &rsaquo; Needs you today</span>
            </div>
            <span class="z-app-example-tag">Example view · CoolAir Servicing</span>
          </div>

          <div class="z-app-screen">
            <div class="z-ui-bar">
              <div>
                <div class="z-ui-title">Needs you today</div>
                <div class="z-ui-sub">2 waiting on a reply &middot; 1 booking today</div>
              </div>
              <div class="z-ui-big-num">3</div>
            </div>

            <div class="z-ui-list">
              <div class="z-ui-row z-ui-row-urgent">
                <div class="z-ui-row-top">
                  <span class="z-ui-row-name">Farah A.</span>
                  <span class="z-ui-chip z-ui-chip-hot">REPLY NOW</span>
                  <span class="z-ui-muted">2m ago</span>
                </div>
                <div class="z-ui-row-note">Ready to confirm 3 units Saturday 10am &mdash; asked for deposit details.</div>
              </div>

              <div class="z-ui-row z-ui-row-urgent">
                <div class="z-ui-row-top">
                  <span class="z-ui-row-name">Kevin Tan</span>
                  <span class="z-ui-chip z-ui-chip-hot">REPLY NOW</span>
                  <span class="z-ui-muted">9m ago</span>
                </div>
                <div class="z-ui-row-note">Asked for bulk quote on 8 office units (held for your approval).</div>
              </div>

              <div class="z-ui-row">
                <div class="z-ui-row-top">
                  <span class="z-ui-row-name">Nadia R.</span>
                  <span class="z-ui-chip">BOOKING</span>
                  <span class="z-ui-muted">Today 2:00 PM</span>
                </div>
                <div class="z-ui-row-note">2 units chemical wash &middot; booked via your calendar link.</div>
              </div>
            </div>

            <div class="z-ui-alert-toast">
              <span class="z-ui-callout-badge">Telegram &amp; WhatsApp Alert</span>
              <span>Ready buyer: Farah A. wants to book Saturday 10am &rarr; Tap to open chat</span>
            </div>
          </div>

          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Urgent buyers stay pinned at the top and ping your team on Telegram &amp; WhatsApp immediately.</span>
          </div>
        </div>

        <!-- PANEL 3: Paced Follow-Ups & Fee Guard -->
        <div class="z-app-window" role="tabpanel" id="fpanel-3" aria-labelledby="ftab-3" hidden data-feat-panel="3">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">03 · Win back quiet chats</span>
            <p><strong style="color:#fff; font-weight:600;">Turn quiet chats into bookings without spam or surprise bills.</strong> Sends polite follow-ups a few at a time (15/day Starter, 50/day Growth) with upfront fee estimates and instant STOP.</p>
          </div>
          <div class="z-app-chrome">
            <div class="z-app-brand">
              <span class="z-app-dot" aria-hidden="true"></span>
              <span>Zentra MY</span>
              <span class="z-app-sep">/</span>
              <span class="z-app-path">Outreach &rsaquo; Paced Follow-Ups</span>
            </div>
            <span class="z-app-example-tag">Example view · CoolAir Servicing</span>
          </div>

          <div class="z-app-screen">
            <div class="z-ui-bar">
              <div>
                <div class="z-ui-title">Quiet Price Enquiries <span class="z-ui-muted">(7+ days)</span></div>
                <div class="z-ui-sub">WhatsApp Quality: <span class="z-ui-ok">High</span> &middot; Daily cap active</div>
              </div>
              <span class="z-ui-chip z-ui-chip-blue">12 / 15 TODAY</span>
            </div>

            <div class="z-ui-progress-track" aria-hidden="true">
              <div class="z-ui-progress-fill" style="width:80%;"></div>
            </div>

            <div class="z-ui-reply-box" style="margin-top:12px;">
              <div class="z-ui-bubble-meta">Approved Follow-Up Template &middot; English</div>
              &ldquo;Hi {{name}}, checking in on your aircond quote from last week. Still looking for a slot this weekend? Reply STOP anytime if you&rsquo;re all set.&rdquo;
            </div>

            <div class="z-ui-guard-grid">
              <div class="z-ui-guard-box">
                <div class="z-ui-guard-k">META FEE PREVIEW</div>
                <div class="z-ui-guard-v">~RM0.35 / msg</div>
                <div class="z-ui-muted">15 msgs &asymp; RM5.25 est. shown before send</div>
              </div>
              <div class="z-ui-guard-box">
                <div class="z-ui-guard-k">STOP OPT-OUT</div>
                <div class="z-ui-guard-v">Instant &amp; permanent</div>
                <div class="z-ui-muted">Anyone replying STOP is never messaged again</div>
              </div>
            </div>
          </div>

          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Daily cap (15/day Starter, 50/day Growth), upfront Meta fee estimate, and automatic STOP protection.</span>
          </div>
        </div>

        <!-- PANEL 4: Auto-Pause & Price Protection -->
        <div class="z-app-window" role="tabpanel" id="fpanel-4" aria-labelledby="ftab-4" hidden data-feat-panel="4">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">04 · Stay in full control</span>
            <p><strong style="color:#fff; font-weight:600;">AI never talks over your team or invents discounts.</strong> Reply on WhatsApp and AI steps back for 24 hours &mdash; and always asks before quoting off-list prices.</p>
          </div>
          <div class="z-app-chrome">
            <div class="z-app-brand">
              <span class="z-app-dot" aria-hidden="true"></span>
              <span>Zentra MY</span>
              <span class="z-app-sep">/</span>
              <span class="z-app-path">Inbox &rsaquo; Live Guardrails</span>
            </div>
            <span class="z-app-example-tag">Example view · CoolAir Servicing</span>
          </div>

          <div class="z-app-screen">
            <div class="z-ui-bar">
              <div>
                <div class="z-ui-title">Kevin Tan <span class="z-ui-muted">&middot; 8 office units</span></div>
                <div class="z-ui-sub">WhatsApp Business number</div>
              </div>
              <span class="z-ui-chip z-ui-chip-warn">AI PAUSED &middot; 24H</span>
            </div>

            <div class="z-ui-chat-in">
              <div class="z-ui-bubble-meta">Customer &middot; 2:14 PM</div>
              <div>If I do 8 units together can give RM110 per unit?</div>
            </div>

            <div class="z-ui-highlight z-ui-highlight-warn">
              <div class="z-ui-callout-row">
                <span class="z-ui-callout-badge z-ui-badge-warn">Price Protection Triggered</span>
                <span class="z-ui-muted">Off-list discount</span>
              </div>
              <div style="font-size:13px; color:var(--text-body); line-height:1.5;">
                Zen did not promise RM110/unit. Held for your team to quote safely.
              </div>
            </div>

            <div class="z-ui-chat-out">
              <div class="z-ui-bubble-meta">Your staff replied on WhatsApp &middot; 2:18 PM</div>
              <div>Hi Kevin, for 8 units we can do RM120/unit including gas check.</div>
            </div>

            <div class="z-ui-divider-pill">Staff took over &mdash; AI auto-paused for 24 hours</div>
          </div>

          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Reply from your phone anytime: AI steps back for 24 hours and never invents off-list discounts.</span>
          </div>
        </div>

        <!-- PANEL 5: Price-List Brain, EN/BM/中文 & Voice -->
        <div class="z-app-window" role="tabpanel" id="fpanel-5" aria-labelledby="ftab-5" hidden data-feat-panel="5">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">05 · No repeating yourself</span>
            <p><strong style="color:#fff; font-weight:600;">Answer new questions once, never 50 times.</strong> New questions land in &ldquo;Didn&rsquo;t Know&rdquo; for one quick answer &mdash; replies in EN, BM, or 中文 and reads voice notes into text.</p>
          </div>
          <div class="z-app-chrome">
            <div class="z-app-brand">
              <span class="z-app-dot" aria-hidden="true"></span>
              <span>Zentra MY</span>
              <span class="z-app-sep">/</span>
              <span class="z-app-path">Zen AI &rsaquo; Brain &amp; Voice</span>
            </div>
            <span class="z-app-example-tag">Example view · CoolAir Servicing</span>
          </div>

          <div class="z-app-screen">
            <div class="z-ui-highlight">
              <div class="z-ui-callout-row">
                <span class="z-ui-callout-badge">Customers asked, Zen didn&rsquo;t know</span>
                <span class="z-ui-muted">Asked 3x</span>
              </div>
              <div class="z-ui-title" style="font-size:14px; margin-bottom:8px;">&ldquo;Do you charge extra for condo parking in Mont Kiara?&rdquo;</div>
              <div class="z-ui-inline-answer">
                <span>No extra charge if visitor parking is provided.</span>
                <span class="z-ui-btn-primary" style="padding:5px 10px; font-size:11.5px;">Save to Brain</span>
              </div>
            </div>

            <div class="z-ui-voice-card">
              <div class="z-ui-callout-row" style="margin-bottom:8px;">
                <span class="z-ui-chip z-ui-chip-blue">VOICE NOTE &rarr; TEXT</span>
                <span class="z-ui-muted">EN &middot; BM &middot; 中文</span>
              </div>
              <div class="z-ui-voice-bar">
                <span class="z-ui-play" aria-hidden="true">&#9654;</span>
                <span class="z-ui-wave" aria-hidden="true"></span>
                <span class="z-ui-muted">0:14</span>
              </div>
              <div class="z-ui-voice-text">&ldquo;Boleh datang hari Sabtu pagi untuk servis 3 unit?&rdquo;</div>
              <div class="z-ui-ok" style="font-size:12px; margin-top:6px;">&#10003; Zen transcribed the voice note and replied in BM from your price list</div>
            </div>
          </div>

          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Answer a new question once in &ldquo;Didn&rsquo;t Know&rdquo; and Zen handles future chats + voice notes in EN, BM, or 中文.</span>
          </div>
        </div>

        <!-- PANEL 6: Team Inbox, Monday Report & Ad Tracking -->
        <div class="z-app-window" role="tabpanel" id="fpanel-6" aria-labelledby="ftab-6" hidden data-feat-panel="6">
          <div class="z-app-mobile-summary">
            <span class="z-ftab-pill">06 · Know what brings sales</span>
            <p><strong style="color:#fff; font-weight:600;">Your whole team on one number, plus clear weekly proof.</strong> Auto Hot/Warm/Cold sorting, Monday Telegram report, and Growth tracks which ad brought each booking.</p>
          </div>
          <div class="z-app-chrome">
            <div class="z-app-brand">
              <span class="z-app-dot" aria-hidden="true"></span>
              <span>Zentra MY</span>
              <span class="z-app-sep">/</span>
              <span class="z-app-path">Dashboard &rsaquo; Monday Report</span>
            </div>
            <span class="z-app-example-tag">Example view · CoolAir Servicing</span>
          </div>

          <div class="z-app-screen">
            <div class="z-ui-bar">
              <div>
                <div class="z-ui-title">Monday report</div>
                <div class="z-ui-sub">Sent on Telegram every Monday at 9:00 AM</div>
              </div>
              <span class="z-ui-chip z-ui-chip-blue">WEEKLY SUMMARY</span>
            </div>

            <div class="z-ui-metrics-grid">
              <div class="z-ui-metric">
                <div class="z-ui-guard-k">BOOKINGS</div>
                <div class="z-ui-metric-num">14</div>
                <div class="z-ui-muted">Example week</div>
              </div>
              <div class="z-ui-metric">
                <div class="z-ui-guard-k">REPLIES SENT</div>
                <div class="z-ui-metric-num">75</div>
                <div class="z-ui-muted">Zen 64 &middot; Team 11</div>
              </div>
              <div class="z-ui-metric">
                <div class="z-ui-guard-k">TIME SAVED</div>
                <div class="z-ui-metric-num">3h 40m</div>
                <div class="z-ui-muted">Est. 3 min / reply</div>
              </div>
            </div>

            <div class="z-ui-guard-grid" style="margin-top:12px;">
              <div class="z-ui-guard-box">
                <div class="z-ui-guard-k">AUTO LEAD LABELS</div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
                  <span class="z-ui-chip z-ui-chip-hot">9 HOT</span>
                  <span class="z-ui-chip z-ui-chip-warn">12 WARM</span>
                  <span class="z-ui-chip">7 COLD</span>
                </div>
              </div>
              <div class="z-ui-guard-box">
                <div class="z-ui-guard-k">TOP AD SOURCE (GROWTH)</div>
                <div class="z-ui-guard-v" style="font-size:13px;">FB Ad: PJ 3-Unit Service</div>
                <div class="z-ui-ok" style="font-size:11.5px; margin-top:2px;">9 of 14 bookings from this ad</div>
              </div>
            </div>
          </div>

          <div class="z-app-caption">
            <span class="z-app-caption-label">SHOWN HERE</span>
            <span>Monday Telegram summary, automatic Hot/Warm/Cold sorting, and ad-to-booking tracking (Growth).</span>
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
    <h2 class="reveal z-h2" style="margin-bottom:28px; max-width:28ch;">One price to start. Then you choose.</h2>

    <!-- Main flagship card -->
    <div class="reveal z-sprint-card">
      <div>
        <h3 class="z-mono" style="margin:0 0 10px; font-size:12px; font-weight:500; letter-spacing:0.14em; text-transform:uppercase; color:rgba(255,255,255,0.82);">14-Day WhatsApp Follow-Up + Rest of Month 1</h3>
        <div style="display:flex; align-items:baseline; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
          <span class="z-price-big">RM997</span>
          <span style="font-size:16px; font-weight:500; color:rgba(255,255,255,0.88);">one time</span>
        </div>
        <p style="margin:0; font-size:15.5px; line-height:1.65; color:rgba(255,255,255,0.92); max-width:54ch;">
          We set up your system, follow up quiet WhatsApp chats for 14 days, and keep following up new enquiries for the rest of month 1. Paid once before we start.
        </p>
        <div class="z-sprint-facts">
          <span>No setup fee</span>
          <span>·</span>
          <span>Rest of Month 1 included</span>
          <span>·</span>
          <span>Approval first, then Autopilot</span>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        <a href="__LEAK_FINDER_URL__" class="z-btn-white" style="width:100%;">
          Check if it fits (2 minutes)
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
        <a href="__APPLY_URL__" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:12px 14px; border-radius:10px; background:rgba(5,4,14,0.34); border:1px solid rgba(255,255,255,0.28); color:#fff; font-size:13.5px; font-weight:600; text-decoration:none; text-align:center;">
          Already spoke with Norbu? Apply to start &rarr;
        </a>
      </div>
    </div>

    <div class="reveal z-pricing-divider">From month 2, pick a monthly plan or stop</div>

    <div class="reveal z-pricing-tiers">
      <!-- Starter -->
      <div class="z-tier-card">
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px; flex-wrap:wrap;">
          <h3 style="margin:0; font-size:20px; font-weight:700; color:#fff;">Starter</h3>
          <div>
            <span class="z-tier-price">RM800</span><span style="font-size:14px; color:var(--text-muted);">/month</span>
          </div>
        </div>
        <p style="margin:8px 0 0; font-size:14px; color:var(--text-muted); line-height:1.55;">Keep every new WhatsApp enquiry followed up and booked.</p>
        <ul class="z-check-list">
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>WhatsApp follow-up on every new enquiry (up to 15 a day)</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Replies in your tone (Approval Mode first, then 24/7 Autopilot)</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Each customer tagged Hot, Warm, or Cold</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Bookings in your calendar &amp; instant alerts when someone is ready to buy</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Weekly Monday report (Dashboard &amp; Telegram)</span></li>
        </ul>
      </div>

      <!-- Growth -->
      <div class="z-tier-card z-tier-growth">
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px; flex-wrap:wrap;">
          <h3 style="margin:0; font-size:20px; font-weight:700; color:#fff;">Growth</h3>
          <div>
            <span class="z-tier-price">RM1,500</span><span style="font-size:14px; color:var(--text-muted);">/month</span>
          </div>
        </div>
        <p style="margin:8px 0 0; font-size:14px; color:var(--text-muted); line-height:1.55;">For businesses running ads across WhatsApp, Instagram, Facebook, and TikTok.</p>
        <ul class="z-check-list">
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span><strong style="color:#fff; font-weight:600;">Everything in Starter</strong></span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Up to 50 follow-ups a day (vs 15 a day on Starter)</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Instagram, Facebook, and TikTok enquiries</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>See which Facebook or Instagram ad brought each customer</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Sales &amp; booking results dashboard</span></li>
          <li><svg class="z-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Monthly 45-minute review call with our team</span></li>
        </ul>
      </div>
    </div>

    <div class="reveal z-meta-note">
      Meta charges about <strong style="color:#fff;">RM0.35 per WhatsApp marketing message</strong>. You pay Meta&rsquo;s exact cost (we show the estimate first). Nothing bills automatically after month 1.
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
</footer>

</div>
`;

export default markup;
