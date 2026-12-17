// Hand-edited on 17 Dec 2026 for Single Funnel Offer Page v2 (Malaysian software companies on WhatsApp).
// Static markup preserving the command-board design & CSS hooks; interactivity lives in DesignInteractions.jsx.
// Every CTA resolves __LEAK_FINDER_URL__ via lib/config.js (/leads?niche=software&utm_source=website&utm_medium=referral&utm_campaign=leakfinder).

const markup = `
<div style="position:relative; background:#050406; min-height:100vh; overflow:hidden;">

<div style="position:fixed; inset:0; pointer-events:none; z-index:0; background:radial-gradient(900px 560px at 80% -6%, rgba(0,33,243,0.20), transparent 62%), radial-gradient(760px 620px at 2% 34%, rgba(0,33,243,0.10), transparent 60%);"></div>

<!-- ===================== NAV ===================== -->
<nav style="position:fixed; top:0; left:0; right:0; z-index:80; display:flex; align-items:center; justify-content:space-between; padding:14px clamp(18px,5vw,44px); background:rgba(5,4,8,0.7); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); border-bottom:1px solid rgba(193,191,227,0.12);">
  <a href="#top" data-z-close="" style="display:flex; align-items:center; gap:11px; text-decoration:none;">
    <img src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png" alt="Zentra MY" style="height:36px; width:36px; display:block; border-radius:8px;">
    <span class="z-disp" style="font-size:21px; font-weight:800; letter-spacing:-0.5px; color:#fff; text-transform:uppercase;">Zentra MY</span>
  </a>
  <ul class="z-nav-links" style="display:flex; gap:28px; list-style:none; margin:0; padding:0;">
    <li><a href="#problem" class="z-mono" style="font-size:12px; letter-spacing:0.06em; text-transform:uppercase; color:#C1BFE3; text-decoration:none;">Problem</a></li>
    <li><a href="#what-you-get" class="z-mono" style="font-size:12px; letter-spacing:0.06em; text-transform:uppercase; color:#C1BFE3; text-decoration:none;">What you get</a></li>
    <li><a href="#how" class="z-mono" style="font-size:12px; letter-spacing:0.06em; text-transform:uppercase; color:#C1BFE3; text-decoration:none;">How it works</a></li>
    <li><a href="#faq" class="z-mono" style="font-size:12px; letter-spacing:0.06em; text-transform:uppercase; color:#C1BFE3; text-decoration:none;">FAQ</a></li>
  </ul>
  <a href="__LEAK_FINDER_URL__" class="z-nav-cta" style="display:inline-flex; align-items:center; gap:8px; padding:11px 20px; background:#0021F3; color:#fff; font-size:12.5px; font-weight:600; text-decoration:none; box-shadow:0 8px 26px -10px rgba(0,33,243,0.85);">Find your leak
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
  </a>
  <button data-z-toggle="" class="z-hamburger" aria-label="Menu" style="width:42px; height:42px; align-items:center; justify-content:center; background:rgba(255,255,255,0.05); border:1px solid rgba(193,191,227,0.18); color:#fff; cursor:pointer;">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
  </button>
</nav>

<!-- mobile menu -->
<div class="z-mobilemenu" data-z-menu="" style="position:fixed; top:60px; left:10px; right:10px; z-index:79; background:#0a0919; border:1px solid rgba(193,191,227,0.2); padding:14px; box-shadow:0 24px 60px -20px rgba(0,0,0,0.8);">
  <a href="#problem" data-z-close="" style="display:block; padding:14px 16px; color:#fff; font-size:16px; font-weight:500; text-decoration:none;">Problem</a>
  <a href="#what-you-get" data-z-close="" style="display:block; padding:14px 16px; color:#fff; font-size:16px; font-weight:500; text-decoration:none;">What you get</a>
  <a href="#how" data-z-close="" style="display:block; padding:14px 16px; color:#fff; font-size:16px; font-weight:500; text-decoration:none;">How it works</a>
  <a href="#faq" data-z-close="" style="display:block; padding:14px 16px; color:#fff; font-size:16px; font-weight:500; text-decoration:none;">FAQ</a>
  <a href="__LEAK_FINDER_URL__" data-z-close="" style="display:block; margin-top:8px; padding:15px 16px; background:#0021F3; color:#fff; font-size:15px; font-weight:600; text-align:center; text-decoration:none;">Find your leak (2 minutes)</a>
</div>

<!-- ===================== HERO ===================== -->
<section id="top" style="position:relative; z-index:1; padding:clamp(120px,15vw,158px) clamp(18px,5vw,44px) 0;">
  <div style="max-width:1240px; margin:0 auto;">
    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px; margin-bottom:clamp(24px,3.5vw,40px);">
      <div style="display:inline-flex; align-items:center; gap:9px;">
        <span style="width:7px; height:7px; border-radius:50%; background:#22c55e; animation:zblink 2.2s infinite;"></span>
        <span class="z-mono" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#C1BFE3;">AI Sprint · for Malaysian software companies running WhatsApp ads</span>
      </div>
      <span class="z-mono z-sidelbl" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#56557e; text-align:right; line-height:1.5;">14-day dead-lead sprint<br>Human-approved on your WhatsApp</span>
    </div>

    <h1 class="z-disp" style="margin:0; font-weight:900; line-height:0.96; letter-spacing:-0.02em; text-transform:uppercase; font-size:clamp(32px,5.4vw,76px); max-width:19ch;">
      <span style="display:block; color:#fff;">Your old WhatsApp enquiries</span>
      <span style="display:block; color:#fff;">are booked demos you <span class="z-hl">already paid for.</span></span>
    </h1>

    <div class="z-2col" style="display:grid; grid-template-columns:1.1fr 0.9fr; gap:clamp(24px,4vw,60px); align-items:end; margin-top:clamp(28px,4vw,48px);">
      <p style="font-size:clamp(15px,1.5vw,18px); line-height:1.65; color:#C1BFE3; max-width:580px; margin:0;">In 14 days we follow up every demo enquiry that went quiet, in your tone, in small waves, and book the warm ones into your calendar. Done for you. You approve every message before it goes out.</p>
      <div style="display:flex; flex-wrap:wrap; gap:12px; justify-self:start;">
        <a href="__LEAK_FINDER_URL__" style="display:inline-flex; align-items:center; gap:9px; padding:16px 28px; background:#0021F3; color:#fff; font-size:15px; font-weight:600; text-decoration:none; box-shadow:0 14px 40px -12px rgba(0,33,243,0.9);">Find your leak (2 minutes)
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
      </div>
      <p class="z-mono" style="grid-column:1 / -1; margin:0; font-size:11.5px; letter-spacing:0.1em; text-transform:uppercase; color:#56557e;">5 questions. See which of 5 places loses you the most enquiries. Price and terms are shown upfront, right after your result.</p>
    </div>
  </div>

  <!-- wave band + phone mock -->
  <div class="z-herolow" style="position:relative; margin-top:clamp(36px,5vw,64px); display:grid; grid-template-columns:1fr 380px; gap:0; align-items:end; max-width:1400px; margin-left:auto; margin-right:auto;">
    <div style="position:relative; height:clamp(280px,34vw,440px);">
      <canvas id="zwave" style="position:absolute; inset:0; width:100%; height:100%; display:block;"></canvas>
      <div style="position:absolute; left:clamp(4px,3vw,40px); bottom:22px; display:flex; gap:10px; flex-wrap:wrap; z-index:2;">
        <div style="display:inline-flex; align-items:center; gap:8px; padding:9px 14px; background:rgba(5,4,8,0.7); border:1px solid rgba(193,191,227,0.28); backdrop-filter:blur(6px);"><span class="z-mono" style="font-size:12px; color:#C1BFE3;">Old enquiry → small wave → reply → booked demo</span></div>
        <div style="display:inline-flex; align-items:center; gap:8px; padding:9px 14px; background:rgba(5,4,8,0.7); border:1px solid rgba(0,33,243,0.45); backdrop-filter:blur(6px);"><span class="z-mono" style="font-size:12px; color:#9fb0ff;">Nothing sends without your approval</span></div>
      </div>
    </div>
    <!-- phone -->
    <div style="position:relative; justify-self:center; width:100%; max-width:340px; padding:0 12px clamp(8px,2vw,20px); z-index:3;">
      <div style="position:absolute; inset:-8% -4% 6% -4%; background:radial-gradient(circle at 60% 30%, rgba(0,33,243,0.4), transparent 62%); filter:blur(8px); animation:zglow 6s ease-in-out infinite;"></div>
      <div style="position:relative; animation:zfloat 8s ease-in-out infinite; background:#0a0919; border:1px solid rgba(193,191,227,0.2); border-radius:26px; padding:13px; box-shadow:0 40px 90px -30px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.04);">
        <div style="display:flex; align-items:center; gap:11px; padding:8px 6px 12px;">
          <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg,#0021F3,#C1BFE3); display:flex; align-items:center; justify-content:center; font-weight:700; color:#fff; font-size:14px;">EX</div>
          <div style="flex:1; min-width:0;">
            <div style="font-size:14px; font-weight:600; color:#fff;">Quiet demo lead</div>
            <div class="z-mono" style="font-size:10.5px; color:#8d8bc4; display:flex; align-items:center; gap:5px;">Software demo · example conversation</div>
          </div>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="#25D366"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-1.3-.6-2.1-1.1-3-2.6-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4 0-.1-.5-1.3-.7-1.7-.2-.5-.4-.4-.5-.4h-.5c-.1 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.4 1.4.6 2 .7 2.6.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1z"/></svg>
        </div>
        <div style="background:#0d0b1c; border-radius:16px; padding:14px 12px; min-height:262px; display:flex; flex-direction:column; gap:9px;">
          <div class="z-mono" style="align-self:center; font-size:9.5px; color:#8d8bc4; background:rgba(255,255,255,0.04); padding:4px 12px; border-radius:100px;">3 WEEKS AGO · 21:18</div>
          <div style="align-self:flex-start; max-width:84%; background:#1a1763; color:#fff; padding:10px 13px; border-radius:14px 14px 14px 4px; font-size:12.5px; line-height:1.45;">Hi, saw your HR software ad — does it support 35 staff + PCB/EPF?</div>
          <div class="z-mono" style="align-self:center; font-size:9.5px; color:#8d8bc4; background:rgba(255,255,255,0.04); padding:4px 12px; border-radius:100px;">SPRINT WAVE 1 · APPROVED</div>
          <div class="z-replybubble" style="align-self:flex-end; max-width:88%; background:linear-gradient(135deg,#0021F3,#1a3bff); color:#fff; padding:10px 13px; border-radius:14px 14px 4px 14px; font-size:12.5px; line-height:1.45;">Hi — checking back on your 35-staff payroll question. Yes, EPF, SOCSO, EIS and PCB are built in. Still evaluating this month? (Reply STOP anytime.)</div>
          <div style="align-self:flex-start; max-width:84%; background:#1a1763; color:#fff; padding:10px 13px; border-radius:14px 14px 14px 4px; font-size:12.5px; line-height:1.45;">Yes actually — got busy last month. Can we do a quick demo Thursday?</div>
          <div style="align-self:flex-end; display:inline-flex; align-items:center; gap:6px; padding:5px 10px; background:rgba(0,33,243,0.16); border:1px solid rgba(0,33,243,0.4);">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#9fb0ff"><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>
            <span class="z-mono" style="font-size:9.5px; color:#9fb0ff;">Demo booked · handed to salesperson</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== PROBLEM ===================== -->
<section id="problem" style="position:relative; z-index:1; padding:clamp(80px,11vw,140px) clamp(18px,5vw,44px); border-top:1px solid rgba(193,191,227,0.12);">
  <div style="max-width:1240px; margin:0 auto;">
    <div class="reveal" style="display:flex; align-items:center; gap:10px; margin-bottom:26px;">
      <span style="width:8px; height:8px; background:#0021F3;"></span>
      <span class="z-mono" style="font-size:11px; letter-spacing:0.22em; text-transform:uppercase; color:#C1BFE3;">Problem</span>
    </div>
    <h2 class="z-disp reveal" style="margin:0 0 clamp(32px,4.5vw,52px); font-weight:800; text-transform:uppercase; line-height:0.98; letter-spacing:-0.02em; font-size:clamp(30px,5vw,66px); max-width:17ch;">Quiet chats aren't dead leads. They're <span class="z-hl">unworked demos.</span></h2>

    <div class="z-2col" style="display:grid; grid-template-columns:1.05fr 0.95fr; gap:clamp(28px,4vw,56px); align-items:start;">
      <div>
        <p class="reveal" style="font-size:clamp(16px,1.7vw,19px); line-height:1.7; color:#C1BFE3; max-width:540px; margin:0 0 32px;">Every enquiry that asked about a demo and went quiet is still sitting in your WhatsApp. You already paid Meta for those clicks. Most of those people were busy, comparing quotes or waiting on their boss. They weren&rsquo;t saying no. But nobody on your team has time to open 300 old chats one by one and write something that doesn&rsquo;t sound like a blast. New enquiries come first. Old ones just sit there.</p>
        <div class="reveal" style="display:flex; flex-direction:column;">
          <div style="display:flex; gap:20px; padding:20px 0; border-top:1px solid rgba(193,191,227,0.14);">
            <span class="z-mono z-disp" style="color:#0021F3; font-size:14px; font-weight:700; padding-top:2px; width:28px; flex-shrink:0;">01</span>
            <div><div style="font-size:16px; font-weight:600; margin-bottom:5px; color:#fff;">Paid clicks pile up in chat history</div><div style="font-size:14px; color:#8d8bc4; line-height:1.55;">Prospects ask one question between meetings, get pulled away, and slide below newer WhatsApp threads.</div></div>
          </div>
          <div style="display:flex; gap:20px; padding:20px 0; border-top:1px solid rgba(193,191,227,0.14);">
            <span class="z-mono z-disp" style="color:#0021F3; font-size:14px; font-weight:700; padding-top:2px; width:28px; flex-shrink:0;">02</span>
            <div><div style="font-size:16px; font-weight:600; margin-bottom:5px; color:#fff;">Broadcast blasts burn trust (and numbers)</div><div style="font-size:14px; color:#8d8bc4; line-height:1.55;">Generic promos feel like spam. Real reactivation takes small waves, your actual tone, and human approval.</div></div>
          </div>
          <div style="display:flex; gap:20px; padding:20px 0; border-top:1px solid rgba(193,191,227,0.14); border-bottom:1px solid rgba(193,191,227,0.14);">
            <span class="z-mono z-disp" style="color:#0021F3; font-size:14px; font-weight:700; padding-top:2px; width:28px; flex-shrink:0;">03</span>
            <div><div style="font-size:16px; font-weight:600; margin-bottom:5px; color:#fff;">Warm replies cool off if nobody answers fast</div><div style="font-size:14px; color:#8d8bc4; line-height:1.55;">Re-opening 200 chats only works when someone answers replies within minutes and moves warm buyers straight to your calendar.</div></div>
          </div>
        </div>
      </div>

      <div class="reveal" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:clamp(28px,4vw,44px);">
        <div class="z-mono" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#8d8bc4; margin-bottom:18px;">2-minute diagnostic</div>
        <div style="font-size:clamp(20px,2.2vw,26px); color:#fff; font-weight:600; line-height:1.35; letter-spacing:-0.01em; margin-bottom:22px;">See which of 5 places loses you the most WhatsApp demo enquiries.</div>
        <div style="display:flex; flex-direction:column; gap:0; margin-bottom:26px;">
          <div style="display:flex; gap:14px; padding:13px 0; border-top:1px solid rgba(193,191,227,0.14); font-size:14.5px; color:#C1BFE3;"><span style="color:#0021F3; font-weight:700;">01</span>Reply speed after hours</div>
          <div style="display:flex; gap:14px; padding:13px 0; border-top:1px solid rgba(193,191,227,0.14); font-size:14.5px; color:#C1BFE3;"><span style="color:#0021F3; font-weight:700;">02</span>Follow-up when a demo chat goes quiet</div>
          <div style="display:flex; gap:14px; padding:13px 0; border-top:1px solid rgba(193,191,227,0.14); font-size:14.5px; color:#C1BFE3;"><span style="color:#0021F3; font-weight:700;">03</span>Qualifying before booking</div>
          <div style="display:flex; gap:14px; padding:13px 0; border-top:1px solid rgba(193,191,227,0.14); font-size:14.5px; color:#C1BFE3;"><span style="color:#0021F3; font-weight:700;">04</span>Hot-lead handoff to sales</div>
          <div style="display:flex; gap:14px; padding:13px 0; border-top:1px solid rgba(193,191,227,0.14); border-bottom:1px solid rgba(193,191,227,0.14); font-size:14.5px; color:#C1BFE3;"><span style="color:#0021F3; font-weight:700;">05</span>Ad-to-demo visibility</div>
        </div>
        <a href="__LEAK_FINDER_URL__" style="box-sizing:border-box; display:inline-flex; width:100%; align-items:center; justify-content:center; gap:9px; padding:16px 24px; background:#0021F3; color:#fff; font-size:15px; font-weight:600; text-decoration:none;">Find your leak (2 minutes)
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
      </div>
    </div>
  </div>
</section>

<!-- ===================== WHAT YOU GET ===================== -->
<section id="what-you-get" style="position:relative; z-index:1; padding:clamp(80px,11vw,140px) clamp(18px,5vw,44px); border-top:1px solid rgba(193,191,227,0.12);">
  <div style="max-width:1240px; margin:0 auto;">
    <div class="reveal" style="display:flex; align-items:center; gap:10px; margin-bottom:26px;">
      <span style="width:8px; height:8px; background:#0021F3;"></span>
      <span class="z-mono" style="font-size:11px; letter-spacing:0.22em; text-transform:uppercase; color:#C1BFE3;">What you get</span>
    </div>
    <div class="reveal" style="display:flex; justify-content:space-between; align-items:end; flex-wrap:wrap; gap:20px; margin-bottom:clamp(40px,5vw,60px);">
      <h2 class="z-disp" style="margin:0; font-weight:800; text-transform:uppercase; line-height:0.98; letter-spacing:-0.02em; font-size:clamp(30px,5vw,66px); max-width:18ch;">What you get in the <span class="z-hl">AI Sprint.</span></h2>
      <p style="font-size:15px; line-height:1.6; color:#C1BFE3; max-width:400px; margin:0;">All done for you. After month 1 you choose: keep it running on every new enquiry with a Monday report, or stop. Nothing bills automatically.</p>
    </div>
    <div class="reveal" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(290px,1fr)); gap:16px;">
      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:26px 24px;">
        <span class="z-mono z-disp" style="font-size:12px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">01</span>
        <div style="font-size:17px; font-weight:600; color:#fff; margin:8px 0 8px;">Old-lead clean-up</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">Send us your WhatsApp export or lead list (Excel or CSV). We remove duplicates and anyone who already said stop.</div>
      </div>
      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:26px 24px;">
        <span class="z-mono z-disp" style="font-size:12px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">02</span>
        <div style="font-size:17px; font-weight:600; color:#fff; margin:8px 0 8px;">A 3-message follow-up in your tone</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">Written from your product, price list and FAQs. In English, BM or 中文, matching how each lead wrote to you. You approve it before anything goes out.</div>
      </div>
      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:26px 24px;">
        <span class="z-mono z-disp" style="font-size:12px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">03</span>
        <div style="font-size:17px; font-weight:600; color:#fff; margin:8px 0 8px;">Small waves, not a blast</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">We message your old enquiries a few at a time so it reads like a person, with an easy &ldquo;reply STOP&rdquo; on every first message.</div>
      </div>
      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:26px 24px;">
        <span class="z-mono z-disp" style="font-size:12px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">04</span>
        <div style="font-size:17px; font-weight:600; color:#fff; margin:8px 0 8px;">Fast answers to replies</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">When someone replies, a suggested answer is ready within minutes. You (or we) approve it with one tap.</div>
      </div>
      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:26px 24px;">
        <span class="z-mono z-disp" style="font-size:12px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">05</span>
        <div style="font-size:17px; font-weight:600; color:#fff; margin:8px 0 8px;">Warm ones to your calendar, hot ones to sales</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">Interested leads get your demo link. Anyone ready to buy triggers an instant alert to whoever closes.</div>
      </div>
      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:26px 24px;">
        <span class="z-mono z-disp" style="font-size:12px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">06</span>
        <div style="font-size:17px; font-weight:600; color:#fff; margin:8px 0 8px;">A Day-7 review and a Day-14 scorecard</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">20 minutes on Day 7 to see what&rsquo;s working. On Day 14, one page: how many we messaged, how many replied, demos booked, opt-outs, and the top objections we heard.</div>
      </div>
      <div class="z-card" style="background:linear-gradient(160deg,#0c1060,#0021F3); border:1px solid rgba(0,33,243,0.6); padding:26px 24px;">
        <span class="z-mono z-disp" style="font-size:12px; font-weight:700; color:rgba(255,255,255,0.75); letter-spacing:0.08em;">07</span>
        <div style="font-size:17px; font-weight:600; color:#fff; margin:8px 0 8px;">The rest of month 1 included</div>
        <div style="font-size:14px; color:rgba(255,255,255,0.86); line-height:1.6;">After the 14 days, follow-up keeps running on your new enquiries until the end of your first month.</div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== HOW IT WORKS (THE 14 DAYS) ===================== -->
<section id="how" style="position:relative; z-index:1; padding:clamp(80px,11vw,140px) clamp(18px,5vw,44px); border-top:1px solid rgba(193,191,227,0.12);">
  <div style="max-width:1240px; margin:0 auto;">
    <div class="reveal" style="display:flex; align-items:center; gap:10px; margin-bottom:26px;">
      <span style="width:8px; height:8px; background:#0021F3;"></span>
      <span class="z-mono" style="font-size:11px; letter-spacing:0.22em; text-transform:uppercase; color:#C1BFE3;">How it works</span>
    </div>
    <div class="reveal" style="display:flex; justify-content:space-between; align-items:end; flex-wrap:wrap; gap:20px; margin-bottom:clamp(40px,5vw,60px);">
      <h2 class="z-disp" style="margin:0; font-weight:800; text-transform:uppercase; line-height:0.98; letter-spacing:-0.02em; font-size:clamp(30px,5vw,66px); max-width:16ch;">The 14-day <span class="z-hl">AI Sprint.</span></h2>
      <p style="font-size:15px; line-height:1.6; color:#C1BFE3; max-width:380px; margin:0;">One system, installed in 14 days, with human approval on every message before it leaves your WhatsApp.</p>
    </div>

    <div class="reveal" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(290px,1fr)); gap:16px;">
      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:28px 24px; display:flex; flex-direction:column; gap:14px;">
        <span class="z-mono z-disp" style="font-size:13px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">DAY 0</span>
        <div style="font-size:18px; font-weight:600; color:#fff;">15-minute kickoff</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">We load your product, tone, never-say rules, demo calendar link, and your old WhatsApp enquiry list.</div>
      </div>

      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:28px 24px; display:flex; flex-direction:column; gap:14px;">
        <span class="z-mono z-disp" style="font-size:13px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">DAY 1</span>
        <div style="font-size:18px; font-weight:600; color:#fff;">Sequence approval</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">We write a 3-message reactivation sequence in your tone. Nothing starts until you approve it.</div>
      </div>

      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(0,33,243,0.4); padding:28px 24px; display:flex; flex-direction:column; gap:14px;">
        <span class="z-mono z-disp" style="font-size:13px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">DAYS 2 TO 9</span>
        <div style="font-size:18px; font-weight:600; color:#fff;">Small waves &amp; fast replies</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">Messages go out in small waves; replies get answered within minutes; warm ones get your calendar link; hot ones go straight to your salesperson.</div>
      </div>

      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:28px 24px; display:flex; flex-direction:column; gap:14px;">
        <span class="z-mono z-disp" style="font-size:13px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">DAY 7</span>
        <div style="font-size:18px; font-weight:600; color:#fff;">20-minute review</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">We review replies, booked demos, and common objections together and tune the remaining waves.</div>
      </div>

      <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16); padding:28px 24px; display:flex; flex-direction:column; gap:14px;">
        <span class="z-mono z-disp" style="font-size:13px; font-weight:700; color:#9fb0ff; letter-spacing:0.08em;">DAYS 10 TO 13</span>
        <div style="font-size:18px; font-weight:600; color:#fff;">Last wave &amp; follow-ups</div>
        <div style="font-size:14px; color:#8d8bc4; line-height:1.6;">Final batch goes out alongside polite follow-ups to non-repliers, with one-word STOP opt-out respected immediately.</div>
      </div>

      <div class="z-card" style="background:linear-gradient(160deg,#0c1060,#0021F3); border:1px solid rgba(0,33,243,0.6); padding:28px 24px; display:flex; flex-direction:column; gap:14px; box-shadow:0 20px 50px -22px rgba(0,33,243,0.8);">
        <span class="z-mono z-disp" style="font-size:13px; font-weight:700; color:rgba(255,255,255,0.75); letter-spacing:0.08em;">DAY 14</span>
        <div style="font-size:18px; font-weight:600; color:#fff;">Scorecard &amp; your choice</div>
        <div style="font-size:14px; color:rgba(255,255,255,0.86); line-height:1.6;">One-page scorecard (messaged, replies, demos booked, opt-outs) and you choose whether to keep it running on new leads or stop. Nothing bills automatically.</div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== PRICE, FIT & HONESTY ===================== -->
<section id="price" style="position:relative; z-index:1; padding:clamp(80px,11vw,140px) clamp(18px,5vw,44px); border-top:1px solid rgba(193,191,227,0.12);">
  <div style="max-width:1160px; margin:0 auto;">
    <div class="reveal" style="display:flex; align-items:center; gap:10px; margin-bottom:26px;">
      <span style="width:8px; height:8px; background:#0021F3;"></span>
      <span class="z-mono" style="font-size:11px; letter-spacing:0.22em; text-transform:uppercase; color:#C1BFE3;">Price &amp; fit</span>
    </div>

    <div class="reveal z-2col" style="display:grid; grid-template-columns:1.05fr 0.95fr; gap:18px; align-items:stretch;">
      <div style="background:linear-gradient(160deg,#0c1060,#0021F3); border:1px solid rgba(0,33,243,0.6); padding:clamp(28px,3.6vw,46px); box-shadow:0 30px 70px -30px rgba(0,33,243,0.8); display:flex; flex-direction:column; justify-content:space-between; gap:24px;">
        <div>
          <div class="z-mono" style="font-size:12px; letter-spacing:0.14em; text-transform:uppercase; color:rgba(255,255,255,0.75); margin-bottom:16px;">Upfront &amp; transparent</div>
          <h2 class="z-disp" style="margin:0 0 18px; font-weight:800; text-transform:uppercase; line-height:1.02; letter-spacing:-0.02em; font-size:clamp(26px,3.8vw,44px); color:#fff;">Price and terms are shown upfront, before you book anything.</h2>
          <p style="font-size:15.5px; line-height:1.65; color:rgba(255,255,255,0.86); margin:0;">Run the 2-minute Leak Finder first. Right after your result, the application page shows the exact sprint fee, monthly options, and requirements before you ever step on a call.</p>
        </div>

        <div style="background:rgba(5,4,10,0.28); border:1px solid rgba(255,255,255,0.2); padding:20px 22px;">
          <div class="z-mono" style="font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:rgba(255,255,255,0.7); margin-bottom:8px;">Who&rsquo;s behind it</div>
          <p style="font-size:15px; line-height:1.65; color:#fff; margin:0;">&ldquo;I&rsquo;m Norbu. I run Zentra MY with my partner Rex, who builds the system. We&rsquo;re new, so we won&rsquo;t show you fake screenshots or made-up results. That&rsquo;s why the sprint is short: 14 days, done for you, and you see every message.&rdquo;</p>
        </div>

        <a href="__LEAK_FINDER_URL__" style="display:flex; align-items:center; justify-content:center; gap:9px; padding:16px 24px; background:#fff; color:#0021F3; font-size:15px; font-weight:700; text-decoration:none;">Find your leak (2 minutes)
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
        </a>
      </div>

      <div style="display:flex; flex-direction:column; gap:18px;">
        <div class="z-card" style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.18); padding:clamp(24px,3vw,34px); flex:1;">
          <div class="z-mono" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#C1BFE3; margin-bottom:10px;">What we need from you</div>
          <p style="font-size:14px; color:#8d8bc4; line-height:1.6; margin:0 0 22px;">Your old chats or lead list · your price list and top 10 questions customers ask · 15 minutes on Day 0 · someone who can take demos within 48 hours.</p>

          <div class="z-mono" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#C1BFE3; margin-bottom:14px;">Who this is for</div>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; gap:11px; align-items:flex-start;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9fb0ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;"><path d="M20 6L9 17l-5-5"/></svg><span style="font-size:14.5px; color:#C1BFE3; line-height:1.55;">Software and B2B service companies in Malaysia getting WhatsApp enquiries from ads</span></div>
            <div style="display:flex; gap:11px; align-items:flex-start;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9fb0ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;"><path d="M20 6L9 17l-5-5"/></svg><span style="font-size:14.5px; color:#C1BFE3; line-height:1.55;"><span style="color:#fff; font-weight:600;">50+ old enquiries</span> sitting in WhatsApp that never booked a demo</span></div>
            <div style="display:flex; gap:11px; align-items:flex-start;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9fb0ff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;"><path d="M20 6L9 17l-5-5"/></svg><span style="font-size:14.5px; color:#C1BFE3; line-height:1.55;">Someone on the team who can take booked demos within 48 hours</span></div>
          </div>

          <div class="z-mono" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#8d8bc4; margin:28px 0 14px;">Who it isn't for</div>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; gap:11px; align-items:flex-start; opacity:0.75;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8d8bc4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;"><path d="M18 6L6 18M6 6l12 12"/></svg><span style="font-size:14.5px; color:#8d8bc4; line-height:1.55;">Under about 50 old enquiries (you don't need us yet)</span></div>
            <div style="display:flex; gap:11px; align-items:flex-start; opacity:0.75;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8d8bc4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;"><path d="M18 6L6 18M6 6l12 12"/></svg><span style="font-size:14.5px; color:#8d8bc4; line-height:1.55;">Anyone who wants an unmonitored bot that invents discounts</span></div>
            <div style="display:flex; gap:11px; align-items:flex-start; opacity:0.75;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8d8bc4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:3px; flex-shrink:0;"><path d="M18 6L6 18M6 6l12 12"/></svg><span style="font-size:14.5px; color:#8d8bc4; line-height:1.55;">Low-ticket consumer e-commerce</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== FAQ ===================== -->
<section id="faq" style="position:relative; z-index:1; padding:clamp(80px,11vw,140px) clamp(18px,5vw,44px); border-top:1px solid rgba(193,191,227,0.12);">
  <div style="max-width:900px; margin:0 auto;">
    <div class="reveal" style="display:flex; align-items:center; gap:10px; margin-bottom:26px;">
      <span style="width:8px; height:8px; background:#0021F3;"></span>
      <span class="z-mono" style="font-size:11px; letter-spacing:0.22em; text-transform:uppercase; color:#C1BFE3;">FAQ</span>
    </div>
    <h2 class="z-disp reveal" style="margin:0 0 clamp(36px,4vw,48px); font-weight:800; text-transform:uppercase; line-height:0.98; letter-spacing:-0.02em; font-size:clamp(28px,4.6vw,58px);">Straight answers before you <span class="z-hl">check your pipeline.</span></h2>
    <div class="reveal" style="display:flex; flex-direction:column; gap:12px;">
      <div class="z-faq" data-faq style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16);">
        <button data-z-faq-btn="" style="width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:22px 24px; background:none; border:none; cursor:pointer; text-align:left;"><span class="z-faq-q" style="font-size:16px; font-weight:600; color:#C1BFE3;">Will it spam my leads?</span><span class="z-faq-plus" style="flex-shrink:0; color:#9fb0ff; font-size:24px; line-height:1; font-weight:300;">+</span></button>
        <div class="z-faq-a"><p style="margin:0; padding:0 24px 24px; font-size:14.5px; line-height:1.65; color:#8d8bc4;">No. Small waves, a soft first message, STOP respected immediately, and you approve the wording.</p></div>
      </div>
      <div class="z-faq" data-faq style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16);">
        <button data-z-faq-btn="" style="width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:22px 24px; background:none; border:none; cursor:pointer; text-align:left;"><span class="z-faq-q" style="font-size:16px; font-weight:600; color:#C1BFE3;">Do I need new software?</span><span class="z-faq-plus" style="flex-shrink:0; color:#9fb0ff; font-size:24px; line-height:1; font-weight:300;">+</span></button>
        <div class="z-faq-a"><p style="margin:0; padding:0 24px 24px; font-size:14.5px; line-height:1.65; color:#8d8bc4;">No. We work from your existing WhatsApp Business number and your old list.</p></div>
      </div>
      <div class="z-faq" data-faq style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16);">
        <button data-z-faq-btn="" style="width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:22px 24px; background:none; border:none; cursor:pointer; text-align:left;"><span class="z-faq-q" style="font-size:16px; font-weight:600; color:#C1BFE3;">Is it a bot?</span><span class="z-faq-plus" style="flex-shrink:0; color:#9fb0ff; font-size:24px; line-height:1; font-weight:300;">+</span></button>
        <div class="z-faq-a"><p style="margin:0; padding:0 24px 24px; font-size:14.5px; line-height:1.65; color:#8d8bc4;">AI drafts the messages and replies. A person approves them. Nothing goes out unchecked.</p></div>
      </div>
      <div class="z-faq" data-faq style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16);">
        <button data-z-faq-btn="" style="width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:22px 24px; background:none; border:none; cursor:pointer; text-align:left;"><span class="z-faq-q" style="font-size:16px; font-weight:600; color:#C1BFE3;">What does WhatsApp charge?</span><span class="z-faq-plus" style="flex-shrink:0; color:#9fb0ff; font-size:24px; line-height:1; font-weight:300;">+</span></button>
        <div class="z-faq-a"><p style="margin:0; padding:0 24px 24px; font-size:14.5px; line-height:1.65; color:#8d8bc4;">Meta charges a small fee for each marketing message. We pass it on at cost, with no markup. The exact figure is on the price page.</p></div>
      </div>
      <div class="z-faq" data-faq style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16);">
        <button data-z-faq-btn="" style="width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:22px 24px; background:none; border:none; cursor:pointer; text-align:left;"><span class="z-faq-q" style="font-size:16px; font-weight:600; color:#C1BFE3;">What happens after 14 days?</span><span class="z-faq-plus" style="flex-shrink:0; color:#9fb0ff; font-size:24px; line-height:1; font-weight:300;">+</span></button>
        <div class="z-faq-a"><p style="margin:0; padding:0 24px 24px; font-size:14.5px; line-height:1.65; color:#8d8bc4;">You get the scorecard, then choose a monthly plan to keep it running on new enquiries, or stop.</p></div>
      </div>
      <div class="z-faq" data-faq style="background:linear-gradient(160deg,#0a0919,#0d0b1c); border:1px solid rgba(193,191,227,0.16);">
        <button data-z-faq-btn="" style="width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:22px 24px; background:none; border:none; cursor:pointer; text-align:left;"><span class="z-faq-q" style="font-size:16px; font-weight:600; color:#C1BFE3;">What about my customers&rsquo; data?</span><span class="z-faq-plus" style="flex-shrink:0; color:#9fb0ff; font-size:24px; line-height:1; font-weight:300;">+</span></button>
        <div class="z-faq-a"><p style="margin:0; padding:0 24px 24px; font-size:14.5px; line-height:1.65; color:#8d8bc4;">We only use your list to follow up on your behalf, never for anyone else, and we delete it if you stop. <a href="/privacy" style="color:#9fb0ff; text-decoration:underline;">Privacy notice</a>.</p></div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== FINAL CTA ===================== -->
<section id="book" style="position:relative; z-index:1; padding:clamp(90px,12vw,150px) clamp(18px,5vw,44px); border-top:1px solid rgba(193,191,227,0.12); overflow:hidden;">
  <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:760px; height:460px; max-width:90vw; background:radial-gradient(ellipse,rgba(0,33,243,0.28),transparent 70%); pointer-events:none;"></div>
  <div class="reveal" style="position:relative; z-index:1; max-width:820px; margin:0 auto; text-align:center;">
    <div class="z-mono" style="font-size:11px; letter-spacing:0.24em; text-transform:uppercase; color:#C1BFE3; margin-bottom:20px;">WhatsApp Demo Pipeline Check</div>
    <h2 class="z-disp" style="margin:0 0 18px; font-weight:900; text-transform:uppercase; line-height:0.94; letter-spacing:-0.03em; font-size:clamp(36px,7vw,84px); color:#fff;">See where your demos stall</h2>
    <p style="font-size:17px; line-height:1.6; color:#C1BFE3; margin:0 auto 32px; max-width:560px;">5 questions, takes 2 minutes, no charge. See your 5-stage score first — price and requirements are shown upfront right after.</p>
    <a href="__LEAK_FINDER_URL__" style="display:inline-flex; align-items:center; justify-content:center; gap:10px; padding:18px 34px; background:#0021F3; color:#fff; font-size:16px; font-weight:700; text-decoration:none; box-shadow:0 16px 44px -14px rgba(0,33,243,0.95);">Find your leak (2 minutes)
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
    </a>
  </div>
</section>

<!-- ===================== FOOTER ===================== -->
<footer style="position:relative; z-index:1; border-top:1px solid rgba(193,191,227,0.12); overflow:hidden;">
  <div style="max-width:1240px; margin:0 auto; padding:clamp(48px,6vw,72px) clamp(18px,5vw,44px) 0; display:flex; flex-wrap:wrap; gap:40px; justify-content:space-between; align-items:flex-start;">
    <div style="max-width:400px;">
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
        <img src="/assets/design/06660a1d-9154-4c8e-b479-bf8f9428e4aa.png" alt="Zentra MY" style="height:40px; width:40px; display:block; border-radius:9px;">
        <span class="z-disp" style="font-size:22px; font-weight:800; letter-spacing:-0.5px; text-transform:uppercase;">Zentra MY</span>
      </div>
      <p style="font-size:15px; color:#8d8bc4; line-height:1.6; margin:0 0 18px;">14-day AI Sprint Install for Malaysian software companies selling through WhatsApp demo ads.</p>
      <div class="z-mono" style="font-size:12px; color:#56557e;">Kuala Lumpur, Malaysia</div>
    </div>
    <div style="display:flex; gap:64px; flex-wrap:wrap;">
      <div style="display:flex; flex-direction:column; gap:13px;">
        <div class="z-mono" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#C1BFE3; margin-bottom:4px;">Explore</div>
        <a href="#problem" style="font-size:14px; color:#8d8bc4; text-decoration:none;">Problem</a>
        <a href="#how" style="font-size:14px; color:#8d8bc4; text-decoration:none;">How it works</a>
        <a href="#price" style="font-size:14px; color:#8d8bc4; text-decoration:none;">Price</a>
        <a href="#faq" style="font-size:14px; color:#8d8bc4; text-decoration:none;">FAQ</a>
      </div>
      <div style="display:flex; flex-direction:column; gap:13px;">
        <div class="z-mono" style="font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:#C1BFE3; margin-bottom:4px;">Start here</div>
        <a href="__LEAK_FINDER_URL__" style="font-size:14px; color:#fff; text-decoration:none; font-weight:600;">Find your leak (2 minutes)</a>
      </div>
    </div>
  </div>
  <div class="z-disp" style="font-weight:900; text-transform:uppercase; letter-spacing:-0.04em; line-height:0.8; font-size:clamp(80px,20vw,300px); color:#0c0b1c; padding:clamp(30px,5vw,60px) 0 0; text-align:center; user-select:none; margin-bottom:-0.14em;">Zentra</div>
  <div style="border-top:1px solid rgba(193,191,227,0.1);">
    <div style="max-width:1240px; margin:0 auto; padding:22px clamp(18px,5vw,44px); display:flex; flex-wrap:wrap; gap:12px; justify-content:space-between;">
      <span class="z-mono" style="font-size:12px; color:#56557e;">ZENTRA MY ENTERPRISE (SSM 202603323035) · <a href="/privacy" style="color:#8d8bc4; text-decoration:underline;">Privacy notice</a></span>
      <span class="z-mono" style="font-size:12px; color:#56557e;">You approve everything before it goes out.</span>
    </div>
  </div>
</footer>

</div>
`;

export default markup;
