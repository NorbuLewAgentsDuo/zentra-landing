const SHOTS = {
  approvals: {
    src: '/assets/app/feature-01-approvals.png',
    width: 826,
    height: 368,
    alt: 'Zentra MY 3-speed AI control showing Approve first, Auto plus review, and Full auto modes',
  },
  dashboard: {
    src: '/assets/app/feature-02-needs-you.png',
    width: 826,
    height: 534,
    alt: 'Zentra MY 1-Page Owner Dashboard showing Needs You Today, Hot leads, and open RM pipeline',
  },
  sequences: {
    src: '/assets/app/feature-03-followups.png',
    width: 826,
    height: 534,
    alt: 'Zentra MY Auto follow-up sequence showing Day 3 First Nudge, Day 7 Final Nudge, and Day 10 Close',
  },
  inbox: {
    src: '/assets/app/feature-04-inbox.png',
    width: 836,
    height: 515,
    alt: 'Zentra MY WhatsApp Inbox showing automatic BM voice-note transcription and Hot/Warm/Cold controls',
  },
  brain: {
    src: '/assets/app/feature-05-brain.png',
    width: 826,
    height: 470,
    alt: 'Zentra MY self-learning AI Brain showing unanswered customer questions with 1-click Add answer',
  },
  report: {
    src: '/assets/app/feature-06-report.png',
    width: 826,
    height: 534,
    alt: 'Zentra MY Monday weekly report showing median first reply speed and Telegram delivery',
  },
};

export const WAVE_1_GUIDES = [
  {
    slug: 'whatsapp-auto-reply-malaysia',
    breadcrumb: 'WhatsApp AI Auto-Reply Malaysia',
    shortTag: 'After-hours replies & Approval Mode',
    eyebrow: 'Malaysia Guide · After-Hours WhatsApp AI',
    metaTitle: 'WhatsApp AI Auto-Reply Malaysia (Approval First, Then 24/7)',
    metaDescription:
      'Stop losing 10pm WhatsApp enquiries in Malaysia. Zentra MY trains an AI assistant on your real prices in EN, BM & 中文 — Approval Mode first, then 24/7 Autopilot. RM997.',
    keywords: [
      'WhatsApp AI auto reply Malaysia',
      'WhatsApp auto reply Malaysia',
      'after hours WhatsApp reply Malaysia',
      'WhatsApp Business AI assistant Malaysia',
      'Zentra MY',
    ],
    h1: 'WhatsApp AI auto-reply that sounds like your best staff.',
    intro:
      'Most Malaysian buyers message between 8pm and 11pm when your team is off duty. Zentra MY replies naturally in English, BM, or 中文 using your exact price list — starting in Approval Mode until you trust it.',
    heroChecks: ['Keep your WhatsApp Business app', 'Approval Mode first, then 24/7', '24h auto-pause when you reply'],
    waChat: {
      initials: 'PJ',
      contactName: 'Aircon Enquiry · PJ',
      datePill: 'TONIGHT · 22:18',
      customerMsg: 'Hi boss, boleh buat chemical wash untuk 3 unit aircon kat PJ Sabtu pagi?',
      timeIn: '22:18',
      replyMsg:
        'Hi! Boleh — chemical wash 3 unit di PJ ialah RM420 (RM140/unit termasuk gas check). Slot Sabtu 10 pagi masih kosong, nak saya lock untuk anda?',
      timeOut: '22:19',
      customerConfirm: 'Boleh, lock Sabtu 10 pagi ya!',
      timeConfirm: '22:21',
      outcome: 'Booked Saturday 10am at 10:21pm · team alerted on Telegram',
    },
    problemHeading: 'Why standard WhatsApp away messages lose ready buyers.',
    painPoints: [
      {
        title: 'Generic "we are closed" replies',
        text: 'A basic away message cannot quote your prices or check open slots — so night-time buyers message three competitors instead.',
      },
      {
        title: 'Rigid "Press 1 / Press 2" menus',
        text: 'Malaysian customers type naturally in Manglish, BM, or Chinese, or send voice notes. Button bots frustrate them into leaving.',
      },
      {
        title: 'Fear of AI saying the wrong price',
        text: 'Turning on a blind bot on Day 1 risks wrong discounts. You need human approval first until the AI proves itself.',
      },
    ],
    appHeading: 'You pick the speed: Approve First, Auto + Review, or Full Auto.',
    appLead:
      'Zentra MY never forces blind automation on Day 1. Train Zen on your real price list while approving drafts, then flip to 24/7 Autopilot when ready.',
    appCallouts: [
      { title: 'Approve First in Week 1', text: 'Tap Approve or Edit on drafted replies so Zen learns your exact wording and boundaries.' },
      { title: '24-hour human auto-pause', text: 'Jump into any chat from your phone anytime — Zen steps back automatically for 24 hours.' },
      { title: 'Zero off-list guessing', text: 'Custom discounts or unknown questions hold for your team instead of making up answers.' },
    ],
    appShot: {
      ...SHOTS.approvals,
      caption: 'Real Zentra MY workspace — customized to your business’s prices, tone, and approval level.',
    },
    faqs: [
      {
        q: 'Will the AI ever talk over me if I reply myself on WhatsApp?',
        a: 'No. The moment you or your staff reply on WhatsApp, Zentra MY pauses AI auto-reply on that chat for 24 hours automatically.',
      },
      {
        q: 'Can it reply in Bahasa Malaysia, English, and Chinese?',
        a: 'Yes. It matches the language your customer uses — English, BM, or 中文 — and reads incoming voice notes into text.',
      },
      {
        q: 'Do I have to give up my WhatsApp Business mobile app?',
        a: 'No. With official Meta QR Coexistence, you keep using your existing WhatsApp Business app on your phone as usual.',
      },
      {
        q: 'How much does it cost to start?',
        a: 'RM997 one time for Month 1 (setup, AI training, 14-day follow-up, and the rest of Month 1 included). From Month 2, Starter is RM800/month or Growth is RM1,500/month, cancel anytime.',
      },
    ],
  },
  {
    slug: 'whatsapp-crm-malaysia',
    breadcrumb: 'WhatsApp CRM Malaysia',
    shortTag: 'Done-for-you SME workspace vs DIY tools',
    eyebrow: 'Malaysia Guide · WhatsApp Business CRM',
    metaTitle: 'WhatsApp CRM Malaysia for SMEs (Done-For-You vs DIY Tools)',
    metaDescription:
      'Comparing WhatsApp CRM options in Malaysia? Zentra MY gives Malaysian SMEs a clean 1-page owner dashboard, Hot/Warm/Cold sorting, voice-note AI, and done-for-you setup at RM997.',
    keywords: [
      'WhatsApp CRM Malaysia',
      'WhatsApp Business CRM Malaysia',
      'WATI alternative Malaysia',
      'Respond.io alternative Malaysia',
      'WhatsApp lead management Malaysia',
    ],
    h1: 'A simple WhatsApp CRM built for Malaysian SMEs — done for you.',
    intro:
      'Global WhatsApp CRMs charge in USD and leave you building complex flowcharts alone. Zentra MY is priced in Ringgit, set up for you in 3 working days, and puts every ready buyer on one clean owner screen.',
    heroChecks: ['1-Page Owner Dashboard', 'RM pricing · zero USD surprises', 'Extra WA number RM139 once'],
    waChat: {
      initials: 'RK',
      contactName: 'Hot Buyer · Commercial Quote',
      datePill: 'TODAY · 09:05',
      customerMsg: 'Hi, we need monthly servicing for 8 office units in Damansara. Can send quotation?',
      timeIn: '09:02',
      replyMsg:
        'Hi Raj! Noted 8 office units in Damansara — I have tagged your enquiry as priority and our manager will send your corporate quote shortly.',
      timeOut: '09:03',
      customerConfirm: 'Great, thanks! Looking to start next week.',
      timeConfirm: '09:05',
      outcome: 'Pinned to "Needs You Today" as Hot Lead · RM 13,800 open pipeline updated',
    },
    problemHeading: 'Why Malaysian SMEs abandon complex DIY WhatsApp CRMs.',
    painPoints: [
      {
        title: 'Weeks of DIY flowchart setup',
        text: 'Busy owners do not have 20 hours to learn drag-and-drop builders, Meta webhooks, and template approvals.',
      },
      {
        title: '200 chats mixed together',
        text: 'Ready-to-pay buyers get buried under price shoppers and supplier messages inside one chaotic WhatsApp list.',
      },
      {
        title: 'Hidden USD fees & seat add-ons',
        text: 'Foreign tools bill per user in USD plus onboarding fees. Zentra MY keeps pricing flat in RM with zero setup fee.',
      },
    ],
    appHeading: 'See your open RM pipeline and ready buyers in 5 seconds.',
    appLead:
      'Open one calm dashboard every morning: urgent buyers stay pinned under "Needs You Today" alongside your open Ringgit pipeline and Zen AI status.',
    appCallouts: [
      { title: 'Automatic Hot / Warm / Cold tags', text: 'Buyers mentioning timing or budget float straight to the top of your list.' },
      { title: 'Multiple WhatsApp numbers', text: '1 number included; extra numbers for the same company are RM139 one-time setup (up to 3 on Starter/Growth).' },
      { title: 'Full team visibility', text: 'Monday 9 AM Telegram report shows reply speed, new leads, and bookings without chasing staff.' },
    ],
    appShot: {
      ...SHOTS.dashboard,
      caption: 'Real Zentra MY 1-Page Owner Dashboard — customized to your team’s leads and RM pipeline.',
    },
    faqs: [
      {
        q: 'Can I connect more than one WhatsApp number?',
        a: 'Yes. 1 WhatsApp number is included on Starter and Growth. Extra numbers for the same company are RM139 one-time setup each (max 3 on Starter/Growth; 4+ numbers use a Custom plan). A different company requires its own plan.',
      },
      {
        q: 'Does it track which Facebook or Instagram ad brought each customer?',
        a: 'Yes, ad-to-booking tracking and the full conversion & sales dashboard are included on the Growth plan (RM1,500/month from Month 2).',
      },
      {
        q: 'Do I own my customer database?',
        a: '100%. Your customer list stays inside your private workspace, is never shared, and is deleted within 30 days whenever you request it.',
      },
      {
        q: 'Are there any hidden Meta markups?',
        a: 'No. Meta WhatsApp marketing messages (~RM0.35 in Malaysia) are billed at Meta’s exact cost with an upfront estimate shown before sending.',
      },
    ],
  },
  {
    slug: 'meta-ads-whatsapp-leads-malaysia',
    breadcrumb: 'Meta Ads WhatsApp Lead Follow-Up Malaysia',
    shortTag: 'Stop wasting FB & IG ad spend on quiet chats',
    eyebrow: 'Malaysia Guide · Meta Ads to WhatsApp',
    metaTitle: 'Meta Ads WhatsApp Lead Follow-Up Malaysia (Stop Losing Ad Leads)',
    metaDescription:
      'Running Facebook or Instagram Click-to-WhatsApp ads in Malaysia? Stop losing paid leads after 1 reply. Automated Day 3 & Day 7 follow-ups + ad-to-booking tracking. RM997.',
    keywords: [
      'Meta ads WhatsApp follow up Malaysia',
      'Facebook ads WhatsApp leads not replying Malaysia',
      'Click to WhatsApp ads follow up Malaysia',
      'Instagram ads WhatsApp automation Malaysia',
      'WhatsApp ad tracking Malaysia',
    ],
    h1: 'Stop paying Meta for ads only to lose leads in WhatsApp.',
    intro:
      'You pay RM15 to RM60 per Click-to-WhatsApp enquiry. Your staff sends the price once, the buyer gets busy, and nobody follows up 3 days later. Zentra MY recovers those paid leads and shows which ad actually booked.',
    heroChecks: ['Day 3 & Day 7 polite nudges', 'Ad-to-booking tracking (Growth)', 'No extra ad budget needed'],
    waChat: {
      initials: 'SA',
      contactName: 'FB Ad Lead · Shah Alam',
      datePill: 'DAY 3 FOLLOW-UP · 09:30',
      customerMsg: 'Saw your FB ad — how much for full house grille installation?',
      timeIn: 'Tue 14:12',
      replyMsg:
        'Hi — checking back on your grille quote from Tuesday. Would you like us to arrange a quick measurement visit in Shah Alam this weekend? (Reply STOP anytime.)',
      timeOut: 'Fri 09:30',
      customerConfirm: 'Yes sorry got busy! Saturday 2pm works for me.',
      timeConfirm: 'Fri 09:42',
      outcome: 'Recovered paid FB Ad lead · attribution logged to Monday report',
    },
    problemHeading: 'Where Malaysian Click-to-WhatsApp ad budgets quietly leak.',
    painPoints: [
      {
        title: 'One reply, then total silence',
        text: '40% to 70% of paid WhatsApp enquiries go quiet after receiving your price list — and never get a second polite check-in.',
      },
      {
        title: 'Slow weekend & evening response',
        text: 'Meta ads keep spending at 9pm and on Sunday. Waiting until Monday morning hands warm buyers to faster competitors.',
      },
      {
        title: 'No idea which ad brought real sales',
        text: 'Meta Ads Manager only counts chat starts, not who actually booked and paid.',
      },
    ],
    appHeading: 'Track reply speed, bookings, and ad performance every Monday.',
    appLead:
      'Get a clean Monday 9 AM summary straight in Telegram — and upgrade to Growth from Month 2 to see exact bookings and revenue by Facebook or Instagram ad.',
    appCallouts: [
      { title: '46-second median first reply', text: 'Answer ad clicks immediately while the buyer is still holding their phone.' },
      { title: 'Upfront Meta fee clarity', text: 'See exact Meta costs (~RM0.35/message at cost) before any follow-up goes out.' },
      { title: 'Multi-channel Growth option', text: 'Bring WhatsApp, Instagram comments & DMs, Facebook, and TikTok into one inbox.' },
    ],
    appShot: {
      ...SHOTS.report,
      caption: 'Real Zentra MY Weekly Report — delivered every Monday at 9:00 AM via Telegram.',
    },
    faqs: [
      {
        q: 'Does Zentra MY work with Click-to-WhatsApp ads and Instagram DMs?',
        a: 'Yes. Starter handles WhatsApp enquiries (up to 15 follow-ups/day). Growth (RM1,500/month) covers up to 50 follow-ups/day plus Instagram comments & DMs, Facebook, TikTok, and Meta ad tracking.',
      },
      {
        q: 'Will automated follow-ups get my WhatsApp number banned?',
        a: 'We use official Meta-approved templates, pace sends steadily instead of blasting thousands at once, and honour STOP opt-outs immediately.',
      },
      {
        q: 'What if a lead replies after the Day 3 nudge?',
        a: 'The sequence stops automatically on that contact so they never receive an awkward Day 7 follow-up after already replying.',
      },
      {
        q: 'How soon can we see results?',
        a: 'Setup starts within 3 working days after payment and receiving your list and prices. On Day 14 you get a full results report showing messages sent, replies, and bookings.',
      },
    ],
  },
  {
    slug: 'whatsapp-follow-up-clinics-malaysia',
    breadcrumb: 'WhatsApp Follow-Up for Clinics Malaysia',
    shortTag: 'Dental, aesthetic & medical appointment recovery',
    eyebrow: 'Malaysia Industry Guide · Clinics & Healthcare',
    metaTitle: 'WhatsApp Follow-Up for Clinics Malaysia (Dental & Aesthetic)',
    metaDescription:
      'Turn quiet patient WhatsApp enquiries into booked clinic appointments in Malaysia. Polite EN/BM/中文 follow-ups, Approval Mode first, PDPA 2010 compliant. RM997 Month 1.',
    keywords: [
      'WhatsApp follow up clinic Malaysia',
      'dental clinic WhatsApp booking Malaysia',
      'aesthetic clinic WhatsApp automation Malaysia',
      'clinic appointment follow up Malaysia',
      'PDPA WhatsApp clinic Malaysia',
    ],
    h1: 'Turn quiet patient WhatsApp enquiries into booked clinic slots.',
    intro:
      'Your front desk is busy checking in walk-in patients and answering calls. Zentra MY answers routine treatment, hours, and pricing questions politely in EN, BM, or 中文 — and escalates clinical questions straight to your team.',
    heroChecks: ['Never gives medical advice', 'Malaysia PDPA 2010 compliant', 'Multi-branch RM139/extra line'],
    waChat: {
      initials: 'ML',
      contactName: 'Patient Enquiry · Bangsar',
      datePill: 'DAY 3 CHECK-IN · 10:15',
      customerMsg: 'Hi, how much is invisible aligner consultation at your Bangsar branch?',
      timeIn: 'Mon 19:40',
      replyMsg:
        'Hi! Checking back on your aligner consultation enquiry. We have slots open this Thursday afternoon or Saturday 11:30am if you would like to reserve one. (Reply STOP anytime.)',
      timeOut: 'Thu 10:15',
      customerConfirm: 'Saturday 11:30am sounds good, please book me in!',
      timeConfirm: 'Thu 10:28',
      outcome: 'Consultation booked · front desk alerted immediately',
    },
    problemHeading: 'Why busy Malaysian clinics lose high-value patients on WhatsApp.',
    painPoints: [
      {
        title: 'Counter staff pulled in 3 directions',
        text: 'Receptionists juggle walk-ins, billing, and phone calls — leaving braces, whitening, or aesthetic enquiries unanswered until closing.',
      },
      {
        title: 'Patients compare 3 clinics and forget',
        text: 'A patient asks about pricing at night, gets busy at work, and books whichever clinic follows up politely 3 days later.',
      },
      {
        title: 'Strict clinical & privacy boundaries',
        text: 'Clinics cannot risk a generic chatbot giving medical advice or leaking patient lists.',
      },
    ],
    appHeading: 'A self-learning clinic Brain that never guesses medical or price answers.',
    appLead:
      'Upload your approved treatment list once. Whenever a patient asks something clinical or new, Zen flags it under "Didn’t Know" for your clinic manager instead of guessing.',
    appCallouts: [
      { title: 'Strict clinical guardrails', text: 'Only answers approved clinic FAQs (hours, location, standard fee ranges, parking); escalates symptoms to staff.' },
      { title: '1-click training in EN, BM & 中文', text: 'Add a new answer once and Zen remembers it accurately for every future patient.' },
      { title: 'Isolated PDPA 2010 workspace', text: 'Your clinic owns 100% of patient data with 30-day permanent deletion on request.' },
    ],
    appShot: {
      ...SHOTS.brain,
      caption: 'Real Zentra MY AI Brain — customized to your clinic’s approved treatment menu and FAQs.',
    },
    faqs: [
      {
        q: 'Will the AI ever give medical advice to patients?',
        a: 'No. We configure strict rules so the AI only answers approved clinic FAQs (hours, location, standard fee ranges, booking slots) and escalates clinical symptoms to your team.',
      },
      {
        q: 'Can we connect multiple clinic branches?',
        a: 'Yes. 1 WhatsApp number is included; extra branch numbers under the same company are RM139 one-time setup each (max 3 on Starter/Growth; 4+ branches use a Custom plan).',
      },
      {
        q: 'Is patient data protected under Malaysia PDPA 2010?',
        a: 'Yes. Your clinic remains Data Controller with 100% ownership in a private isolated workspace, with permanent deletion within 30 days on request.',
      },
      {
        q: 'What does Month 1 include?',
        a: 'RM997 one time covers full setup, 3 approved messages, AI training on your treatment menu, 14-day follow-up, Day 14 report, and the rest of Month 1 included.',
      },
    ],
  },
  {
    slug: 'whatsapp-follow-up-home-services-malaysia',
    breadcrumb: 'WhatsApp Follow-Up for Home Services Malaysia',
    shortTag: 'Aircon, renovation, solar & contractor quotes',
    eyebrow: 'Malaysia Industry Guide · Home Services & Contractors',
    metaTitle: 'WhatsApp Follow-Up for Aircon & Renovation Businesses Malaysia',
    metaDescription:
      'Stop losing WhatsApp quote enquiries while you are on-site. Zentra MY follows up aircon, renovation, solar & home service leads in EN/BM/中文 and books site visits. RM997.',
    keywords: [
      'WhatsApp follow up aircon servicing Malaysia',
      'renovation WhatsApp lead follow up Malaysia',
      'home service WhatsApp automation Malaysia',
      'contractor WhatsApp CRM Malaysia',
      'solar quote WhatsApp follow up Malaysia',
    ],
    h1: 'Follow up every WhatsApp quote — even while you are on-site.',
    intro:
      'Aircon technicians, renovation contractors, solar installers, and hardware suppliers cannot stare at WhatsApp all day. Zentra MY transcribes homeowner voice notes, gathers area & job scope, and follows up sent quotes automatically.',
    heroChecks: ['Reads BM & EN voice notes', 'Qualifies area & job scope', 'Keep your phone on-site'],
    waChat: {
      initials: 'AS',
      contactName: 'Homeowner · Subang Jaya',
      datePill: 'DAY 3 FOLLOW-UP · 10:02',
      customerMsg: 'Hi, how much to service 3 aircon units in Subang?',
      timeIn: '21:14',
      replyMsg:
        'Hi — checking back on your 3-unit aircon servicing enquiry in Subang. Still looking to get it done this week? (Reply STOP anytime.)',
      timeOut: '10:02',
      customerConfirm: 'Hi! Sorry got busy. Yes, 3 units in Subang — do you have Saturday morning?',
      timeConfirm: '10:09',
      outcome: 'Booked Saturday morning slot · technician team alerted',
    },
    problemHeading: 'Why Malaysian contractors lose jobs to slower-quality competitors.',
    painPoints: [
      {
        title: 'Hands busy on-site all day',
        text: 'Replying at 8pm means the homeowner already booked whoever answered at 2pm.',
      },
      {
        title: 'Long BM & Chinese voice notes',
        text: 'Homeowners explain renovation or repair issues in 60-second audio clips you cannot listen to on a noisy site.',
      },
      {
        title: 'RM5,000+ quotes never followed up',
        text: 'Homeowners compare 4 quotes and pick the contractor who checks back politely 3 days later.',
      },
    ],
    appHeading: 'Reads homeowner voice notes into text right inside your inbox.',
    appLead:
      'Stop replaying noisy audio clips. Zentra MY automatically transcribes BM and English voice notes into clean text, tags Hot jobs, and lets your estimator take over in 1 tap.',
    appCallouts: [
      { title: 'Automatic voice-note transcripts', text: 'See exact product names, sizes, and delivery areas in text immediately.' },
      { title: 'Custom quotes held for your boss', text: 'Standard packages quote automatically; big custom jobs flag under "Needs You Today".' },
      { title: '24-hour auto-pause on reply', text: 'Reply from your WhatsApp phone anytime and Zen steps back cleanly.' },
    ],
    appShot: {
      ...SHOTS.inbox,
      caption: 'Real Zentra MY Inbox showing automatic BM voice-note transcription and 1-tap Auto-reply control.',
    },
    faqs: [
      {
        q: 'What if a customer asks for a custom renovation price not on my standard list?',
        a: 'Zentra MY never guesses custom pricing. It collects their area, property type, and scope, then flags the chat under "Needs You Today" for your estimator.',
      },
      {
        q: 'Can my on-site supervisor still reply from WhatsApp directly?',
        a: 'Yes. Whenever anyone replies from your WhatsApp Business phone, the AI pauses automatically for 24 hours on that chat.',
      },
      {
        q: 'Does it work if customers send voice notes in BM or Chinese?',
        a: 'Yes — voice notes are automatically transcribed into readable text inside your Zentra MY inbox.',
      },
      {
        q: 'How much is it to try for one month?',
        a: 'RM997 one time for Month 1 (no setup fee, no lock-in). Continue on Starter (RM800/mo) or Growth (RM1,500/mo) only if it pays off.',
      },
    ],
  },
  {
    slug: 'whatsapp-follow-up-automotive-malaysia',
    breadcrumb: 'WhatsApp Follow-Up for Automotive Malaysia',
    shortTag: 'Car detailing, tinting, workshops & used cars',
    eyebrow: 'Malaysia Industry Guide · Automotive & Workshops',
    metaTitle: 'WhatsApp Follow-Up for Car Detailing, Tinting & Workshops Malaysia',
    metaDescription:
      'Turn quiet car tinting, coating, PPF & workshop WhatsApp enquiries into booked bays in Malaysia. Fast EN/BM/中文 replies, voice-note AI & Day 3 follow-ups. RM997 Month 1.',
    keywords: [
      'car detailing WhatsApp automation Malaysia',
      'car tinting WhatsApp follow up Malaysia',
      'auto workshop WhatsApp CRM Malaysia',
      'used car dealer WhatsApp follow up Malaysia',
      'PPF coating lead follow up Malaysia',
    ],
    h1: 'Fill your workshop bays from WhatsApp enquiries that went quiet.',
    intro:
      'Car owners message tinting, PPF, coating studios, and workshops at night asking "Civic FE coating berapa?". Zentra MY quotes accurate Sedan/SUV/MPV ranges fast and sends a polite pre-weekend nudge so open bays stay booked.',
    heroChecks: ['Quotes Sedan / SUV / MPV tiers', 'Day 3 & Day 7 auto nudges', 'IG & TikTok ready on Growth'],
    waChat: {
      initials: 'HV',
      contactName: 'Honda HR-V · Coating Enquiry',
      datePill: 'DAY 3 NUDGE · 09:15',
      customerMsg: 'Hi bro, how much ceramic coating for Honda HR-V?',
      timeIn: 'Tue 22:05',
      replyMsg:
        'Hi — checking back on your Honda HR-V ceramic coating enquiry. We have 1 bay open this Saturday morning if you would like to lock in a slot. (Reply STOP anytime.)',
      timeOut: 'Fri 09:15',
      customerConfirm: 'Nice! Can I drop off Saturday 9:30am?',
      timeConfirm: 'Fri 09:27',
      outcome: 'Saturday bay booked · sales advisor notified on Telegram',
    },
    problemHeading: 'Why Malaysian workshops lose half their leads before Friday.',
    painPoints: [
      {
        title: 'Noisy shop floor delays replies',
        text: 'When you reply 4 hours later, the car owner has already booked another detailing or tinting shop.',
      },
      {
        title: 'Night-time TikTok & IG browsers',
        text: 'Drivers ask for prices at 11pm, forget by Wednesday, and never hear back from your team before the weekend.',
      },
      {
        title: 'No follow-up after sending packages',
        text: 'Sending a PDF price list once and hoping they reply leaves easy RM1,500+ coating and PPF jobs on the table.',
      },
    ],
    appHeading: 'Automated Day 3 and Day 7 nudges that stop the second they reply.',
    appLead:
      'Set your follow-up rhythm once. Quiet car owners get a polite Day 3 nudge and Day 7 check-in after 9am — and any reply resets the sequence immediately.',
    appCallouts: [
      { title: 'Exact car-segment pricing', text: 'Upload Sedan, SUV, and MPV package prices so Zen quotes cleanly without guessing.' },
      { title: 'Test mode & 9am summary', text: 'Preview exactly who gets followed up before sending a single message.' },
      { title: 'WhatsApp + IG + TikTok (Growth)', text: 'Combine social DMs and ad tracking into one inbox from Month 2.' },
    ],
    appShot: {
      ...SHOTS.sequences,
      caption: 'Real Zentra MY Auto Follow-Up Sequence — customized to your workshop’s approved WhatsApp templates.',
    },
    faqs: [
      {
        q: 'Can the AI quote different prices for Sedan, SUV, and MPV?',
        a: 'Yes. We upload your exact package sheet by car segment so Zentra MY quotes accurate ranges and asks which model they drive.',
      },
      {
        q: 'What if a customer asks for a special discount or bundle?',
        a: 'Zentra MY never invents discounts — off-list requests are flagged for your sales advisor to approve or take over.',
      },
      {
        q: 'Can we track leads from TikTok and Instagram too?',
        a: 'Yes. Month 1 starts with your WhatsApp enquiries (RM997 one time); from Month 2, the Growth plan (RM1,500/month) adds Instagram, Facebook, TikTok, and Meta ad tracking.',
      },
      {
        q: 'Is there any long-term contract?',
        a: 'No lock-in and no auto-renewal. After Month 1, continue monthly only if the results make sense for your shop.',
      },
    ],
  },
];

export const WAVE_2_GUIDES = [
  {
    slug: 'whatsapp-follow-up-education-malaysia',
    breadcrumb: 'WhatsApp Follow-Up for Tuition & Courses Malaysia',
    shortTag: 'Tuition centres, enrichment & parent enquiries',
    eyebrow: 'Malaysia Industry Guide · Education & Tuition',
    metaTitle: 'WhatsApp Follow-Up for Tuition Centres & Courses Malaysia',
    metaDescription:
      'Convert quiet parent WhatsApp enquiries into enrolled students in Malaysia. Fast EN/BM/中文 replies on class schedules & fees + polite Day 3 follow-ups. RM997 Month 1.',
    keywords: [
      'tuition centre WhatsApp automation Malaysia',
      'education WhatsApp follow up Malaysia',
      'enrichment centre WhatsApp booking Malaysia',
      'course enquiry WhatsApp AI Malaysia',
      'student enrollment WhatsApp Malaysia',
    ],
    h1: 'Turn quiet parent WhatsApp enquiries into enrolled students.',
    intro:
      'Malaysian parents message tuition centres, music schools, coding academies, and enrichment centres at night comparing class timetables and fees. Zentra MY replies clearly in EN, BM, or 中文 and follows up politely before intake fills.',
    heroChecks: ['Answers timetables & fees fast', 'EN, BM & 中文 parent replies', 'No missed intake enquiries'],
    waChat: {
      initials: 'PL',
      contactName: 'Parent Enquiry · Form 3 Maths',
      datePill: 'DAY 3 CHECK-IN · 10:00',
      customerMsg: 'Hi, do you have Form 3 Maths evening classes in Cheras? How much per month?',
      timeIn: 'Mon 21:05',
      replyMsg:
        'Hi! Checking back on Form 3 Maths in Cheras (RM180/month, Wed & Fri 7:30pm). We have 2 seats left for this month’s intake — would you like to reserve a slot? (Reply STOP anytime.)',
      timeOut: 'Thu 10:00',
      customerConfirm: 'Yes please! Can we come this Friday to register?',
      timeConfirm: 'Thu 10:19',
      outcome: 'Student registration booked · centre admin alerted',
    },
    problemHeading: 'Why tuition & course centres lose warm parent enquiries.',
    painPoints: [
      {
        title: 'Teachers busy during class hours',
        text: 'Admin and teachers cannot reply quickly during peak 4pm–9pm teaching blocks.',
      },
      {
        title: 'Same schedule & fee questions 40x a week',
        text: 'Answering "What time is Standard 6 Science?" manually drains staff energy during every school term intake.',
      },
      {
        title: 'Parents forget after comparing centres',
        text: 'Busy parents mean to reply after checking their child’s timetable — one warm check-in wins the enrollment.',
      },
    ],
    appHeading: 'Keep every parent enquiry organized on one clean daily dashboard.',
    appLead:
      'See ready-to-enroll parents pinned at the top of "Needs You Today" while Zen handles routine timetable, location, and fee questions automatically.',
    appCallouts: [
      { title: 'Speaks parents’ preferred language', text: 'Switches seamlessly between English, Bahasa Malaysia, and Chinese.' },
      { title: 'Zero guessing on special placements', text: 'Custom syllabus or learning-need questions escalate straight to your head teacher.' },
      { title: 'Multi-branch ready', text: 'Add extra centre WhatsApp numbers under the same company for RM139 one-time setup.' },
    ],
    appShot: {
      ...SHOTS.dashboard,
      caption: 'Real Zentra MY 1-Page Owner Dashboard — customized to your centre’s classes, intake, and enquiries.',
    },
    faqs: [
      {
        q: 'Can Zentra MY answer different fees and timetables for Primary and Secondary levels?',
        a: 'Yes. We train Zen on your exact class schedule and monthly fee table so parents get accurate answers right away.',
      },
      {
        q: 'What if a parent asks to speak with the teacher directly?',
        a: 'Zen flags the chat under "Needs You Today" and alerts your team immediately — and pauses for 24 hours the moment your staff replies.',
      },
      {
        q: 'Can we follow up enquiries from last term’s intake?',
        a: 'Yes. Your RM997 Month 1 package cleans your lawful enquiry list, writes 3 polite approved messages, and follows up steadily over 14 days.',
      },
      {
        q: 'Do we have to sign a 12-month contract?',
        a: 'No. Start with RM997 once for Month 1, review your Day 14 report, and continue monthly (Starter RM800/mo or Growth RM1,500/mo) only if you want.',
      },
    ],
  },
  {
    slug: 'whatsapp-follow-up-beauty-salons-malaysia',
    breadcrumb: 'WhatsApp Follow-Up for Beauty & Salons Malaysia',
    shortTag: 'Facials, hair, lashes, slimming & spa bookings',
    eyebrow: 'Malaysia Industry Guide · Beauty & Wellness',
    metaTitle: 'WhatsApp Follow-Up for Beauty Salons & Spas Malaysia',
    metaDescription:
      'Turn quiet WhatsApp enquiries into booked facial, hair, lash & slimming appointments in Malaysia. Polite EN/BM/中文 replies & automated Day 3 follow-ups. RM997 Month 1.',
    keywords: [
      'beauty salon WhatsApp automation Malaysia',
      'facial spa WhatsApp follow up Malaysia',
      'hair salon WhatsApp booking Malaysia',
      'slimming centre WhatsApp lead follow up Malaysia',
      'lash studio WhatsApp AI Malaysia',
    ],
    h1: 'Keep your treatment rooms booked from quiet WhatsApp chats.',
    intro:
      'Beauticians and stylists cannot answer WhatsApp with clients in the chair. Zentra MY replies politely to treatment & package questions in EN, BM, or 中文 and nudges quiet enquiries before weekend slots go empty.',
    heroChecks: ['Fills quiet weekday & weekend slots', 'Polite, non-pushy salon tone', 'IG & TikTok ready on Growth'],
    waChat: {
      initials: 'SL',
      contactName: 'Facial Enquiry · Mont Kiara',
      datePill: 'DAY 3 FOLLOW-UP · 10:30',
      customerMsg: 'Hi, how much is your hydrating facial first-visit package?',
      timeIn: 'Tue 20:45',
      replyMsg:
        'Hi! Checking back on your hydrating facial enquiry. We have a quiet slot open this Saturday at 2pm if you would like to pamper yourself. (Reply STOP anytime.)',
      timeOut: 'Fri 10:30',
      customerConfirm: 'Ooh yes! Saturday 2pm is perfect, book me in please.',
      timeConfirm: 'Fri 10:44',
      outcome: 'Saturday 2pm facial booked · salon front desk alerted',
    },
    problemHeading: 'Why Malaysian beauty studios lose bookings every week.',
    painPoints: [
      {
        title: 'Stylists & therapists hands-on with clients',
        text: 'A 3-hour reply delay means the client already booked another salon in the same mall or area.',
      },
      {
        title: 'Instagram & TikTok leads go cold overnight',
        text: 'Clients see your transformation reel at 11pm, message once, and forget by the next afternoon.',
      },
      {
        title: 'Empty mid-week chairs despite high ad spend',
        text: 'Consistent Day 3 and Day 7 follow-ups turn past enquiries into steady bookings without raising ad spend.',
      },
    ],
    appHeading: 'Gentle, on-brand Day 3 and Day 7 follow-ups on autopilot.',
    appLead:
      'Every message matches your salon’s warm tone and stops the instant a client replies — zero spammy broadcasts.',
    appCallouts: [
      { title: 'Approve your exact salon wording', text: 'Nothing sends until you approve all 3 messages in English, BM, or 中文.' },
      { title: 'Instagram & TikTok inbox (Growth)', text: 'Capture IG comments, DMs, and TikTok enquiries alongside WhatsApp from Month 2.' },
      { title: 'Zero surprise Meta bills', text: 'See exact upfront Meta costs (~RM0.35/message at cost) before sending.' },
    ],
    appShot: {
      ...SHOTS.sequences,
      caption: 'Real Zentra MY Follow-Up Sequence — customized to your salon’s warm tone and treatment menu.',
    },
    faqs: [
      {
        q: 'Will automated messages feel pushy to beauty clients?',
        a: 'No. We write soft, polite check-ins in your brand tone, send a few at a time, and respect STOP immediately.',
      },
      {
        q: 'Can it handle Instagram DMs and comments too?',
        a: 'Yes — Month 1 starts with your WhatsApp enquiries (RM997 one time), and Growth (RM1,500/month from Month 2) adds Instagram comments & DMs, Facebook, and TikTok.',
      },
      {
        q: 'What if a regular client texts me personally on the same WhatsApp?',
        a: 'Any time you reply yourself, Zentra MY pauses AI on that chat for 24 hours automatically.',
      },
      {
        q: 'Can we connect 2 salon outlets?',
        a: 'Yes. Extra WhatsApp numbers under the same company are RM139 one-time setup each (max 3 on Starter/Growth; 4+ outlets use Custom).',
      },
    ],
  },
  {
    slug: 'whatsapp-follow-up-property-malaysia',
    breadcrumb: 'WhatsApp Follow-Up for Property Malaysia',
    shortTag: 'Real estate agents, agencies & viewing bookings',
    eyebrow: 'Malaysia Industry Guide · Property & Real Estate',
    metaTitle: 'WhatsApp Follow-Up for Property Agents & Agencies Malaysia',
    metaDescription:
      'Turn quiet property portal & Meta ad WhatsApp leads into booked showroom viewings in Malaysia. Qualifies budget & loan readiness in EN/BM/中文. RM997 Month 1.',
    keywords: [
      'property agent WhatsApp follow up Malaysia',
      'real estate WhatsApp automation Malaysia',
      'property lead follow up Malaysia',
      'showroom viewing WhatsApp booking Malaysia',
      'real estate WhatsApp CRM Malaysia',
    ],
    h1: 'Turn quiet property WhatsApp leads into showroom viewings.',
    intro:
      'Property buyers click 5 project ads in one night and forget which condo was yours by morning. Zentra MY replies fast in EN, BM, or 中文, qualifies budget & unit size, and follows up quietly until they book a viewing.',
    heroChecks: ['Qualifies budget & layout fast', 'Recovers quiet portal & ad leads', 'Zero awkward AI promises'],
    waChat: {
      initials: 'KL',
      contactName: 'Condo Enquiry · Bukit Jalil',
      datePill: 'DAY 3 FOLLOW-UP · 10:10',
      customerMsg: 'Hi, can send floor plan and price for the 3-bedroom unit in Bukit Jalil?',
      timeIn: 'Mon 22:30',
      replyMsg:
        'Hi — checking back on the 3-bedroom Bukit Jalil layout (from RM560k). Are you looking for own stay or investment? Happy to arrange a quick show-unit viewing this weekend. (Reply STOP anytime.)',
      timeOut: 'Thu 10:10',
      customerConfirm: 'Own stay! Can we view Sunday 3pm?',
      timeConfirm: 'Thu 10:25',
      outcome: 'Sunday 3pm viewing booked · tagged Hot Buyer & agent alerted',
    },
    problemHeading: 'Why Malaysian property teams leave commissions in WhatsApp.',
    painPoints: [
      {
        title: 'Buyers click 5 ads in 10 minutes',
        text: 'If you reply while driving back from a viewing 2 hours later, the buyer is already chatting with another negotiator.',
      },
      {
        title: 'Hundreds of cold "PM price" leads',
        text: 'Chasing 100 quiet enquiries manually every week burns out agents before serious buyers even reply.',
      },
      {
        title: 'No clear tracking of which project ad converts',
        text: 'Without ad-to-viewing tracking, agencies keep pouring budget into ads that bring window shoppers.',
      },
    ],
    appHeading: 'Prioritize serious buyers while Zen chases quiet enquiries.',
    appLead:
      'Your daily dashboard separates ready-to-view Hot buyers from early browsers — and sends an instant Telegram alert the moment a buyer asks for a viewing slot.',
    appCallouts: [
      { title: 'Qualifies own-stay vs investment', text: 'Gathers preferred layout, budget range, and viewing day before handing over.' },
      { title: 'Never invents rebates or loan promises', text: 'Stays strictly within your approved project facts sheet.' },
      { title: 'Ad-to-viewing tracking (Growth)', text: 'See which Facebook or Instagram project ad actually produces booked viewings.' },
    ],
    appShot: {
      ...SHOTS.dashboard,
      caption: 'Real Zentra MY Owner Dashboard — customized to your agency’s property projects and lead pipeline.',
    },
    faqs: [
      {
        q: 'Can Zentra MY handle multiple property projects at once?',
        a: 'Yes. We train Zen on your project fact sheets (location, starting price, layouts, key highlights) so it answers each buyer accurately.',
      },
      {
        q: 'Will it ever promise rebates or loan approval?',
        a: 'No. We lock strict pricing and compliance rules so any custom rebate or loan calculation is escalated to your negotiator.',
      },
      {
        q: 'Can I still reply personally from my WhatsApp when a buyer is hot?',
        a: 'Yes. The moment you reply from your phone, AI pauses automatically for 24 hours on that chat.',
      },
      {
        q: 'What is the cost to test on our quiet property leads?',
        a: 'RM997 one time for Month 1 (no setup fee, no lock-in). Continue from Month 2 on Starter (RM800/mo) or Growth (RM1,500/mo) only if it delivers viewings.',
      },
    ],
  },
  {
    slug: 'whatsapp-voice-note-ai-malaysia',
    breadcrumb: 'WhatsApp Voice-Note AI Malaysia',
    shortTag: 'Auto-transcribe EN, BM & 中文 voice notes',
    eyebrow: 'Malaysia Feature Guide · Voice-Note AI',
    metaTitle: 'WhatsApp Voice-Note AI Transcription Malaysia (EN, BM & 中文)',
    metaDescription:
      'Malaysian customers love sending WhatsApp voice notes. Zentra MY automatically transcribes English, BM & Chinese audio messages into text and drafts accurate replies. RM997.',
    keywords: [
      'WhatsApp voice note AI Malaysia',
      'WhatsApp voice message transcription Malaysia',
      'BM voice note WhatsApp AI',
      'transcribe WhatsApp audio business Malaysia',
      'Zentra MY voice note',
    ],
    h1: 'Turn Malaysian WhatsApp voice notes into clear text & fast replies.',
    intro:
      'Malaysian customers send voice notes while driving, walking, or holding kids — in English, Bahasa Malaysia, Manglish, and Chinese. Ordinary chatbots reply "Sorry, I cannot read audio." Zentra MY transcribes every voice note right inside your inbox.',
    heroChecks: ['Reads EN, BM & 中文 voice notes', 'Transcript shown inside inbox', 'Drafts accurate reply in seconds'],
    waChat: {
      initials: 'SN',
      contactName: 'Customer · Klang Delivery',
      datePill: 'VOICE NOTE · 0:18 TRANSCRIBED',
      customerMsg: '🎙️ [Transcript] "Hi boss, saya nak tanya kalau cat Jotun Majestic ada stok tak untuk 5 liter warna putih, boleh hantar ke Klang hari ni?"',
      timeIn: '14:50',
      replyMsg:
        'Hi! Ya, Jotun Majestic 5L warna putih ada stok. Penghantaran ke Klang hari ni boleh diatur sebelum 5 petang — nak saya lock berapa tin?',
      timeOut: '14:51',
      customerConfirm: 'Lock 3 tin ya boss, hantar ke Bukit Tinggi Klang.',
      timeConfirm: '14:53',
      outcome: 'Voice note understood in 1 second · order confirmed without replaying audio',
    },
    problemHeading: 'Why ordinary WhatsApp chatbots fail on Malaysian voice notes.',
    painPoints: [
      {
        title: '"Sorry, please type your message"',
        text: 'Forcing a driving customer to type kills the conversation instantly.',
      },
      {
        title: 'Staff waste time replaying 2-minute audio clips',
        text: 'In noisy shops, clinics, or offices, listening to 30 voice notes a day slows down every quote.',
      },
      {
        title: 'Mixed BM, English & Chinese phrasing',
        text: 'Customers rarely speak textbook English — you need transcription built for real Malaysian speech.',
      },
    ],
    appHeading: 'Every voice note transcribed right inside your Zentra MY inbox.',
    appLead:
      'Read the full transcript in 2 seconds, see the customer’s Hot/Warm/Cold temperature, and let Zen draft or send the right reply automatically.',
    appCallouts: [
      { title: 'Instant readable transcripts', text: 'Full text appears directly beneath the audio player so your team scans orders fast.' },
      { title: 'Feeds straight into Zen AI', text: 'Zen understands the voice note’s product, quantity, and location just like typed text.' },
      { title: 'Works alongside your phone', text: 'Keep using your existing WhatsApp Business app via official Meta QR Coexistence.' },
    ],
    appShot: {
      ...SHOTS.inbox,
      caption: 'Real Zentra MY Inbox showing automatic BM voice-note transcription beside Hot/Warm/Cold controls.',
    },
    faqs: [
      {
        q: 'Which voice-note languages does Zentra MY understand?',
        a: 'English, Bahasa Malaysia (BM), Chinese (中文), and everyday Malaysian mixed phrasing.',
      },
      {
        q: 'Is voice-note transcription included in the RM997 Month 1 and Starter plan?',
        a: 'Yes! Voice-note understanding is included from Day 1 in your RM997 Month 1 start and on all monthly plans (Starter, Growth, and Custom).',
      },
      {
        q: 'Can my staff still listen to the original audio if needed?',
        a: 'Yes — the audio player stays right above the transcript inside the Zentra MY inbox.',
      },
      {
        q: 'What if the voice note asks for a custom discount?',
        a: 'Zen transcribes it clearly and holds the chat for your team under "Needs You Today" instead of quoting an unapproved discount.',
      },
    ],
  },
  {
    slug: 'whatsapp-coexistence-malaysia',
    breadcrumb: 'WhatsApp Business QR Coexistence Malaysia',
    shortTag: 'Keep your WhatsApp Business app + official API',
    eyebrow: 'Malaysia Tech Guide · Official Meta Coexistence',
    metaTitle: 'WhatsApp Business QR Coexistence Malaysia (Keep Your Phone & App)',
    metaDescription:
      'Want WhatsApp AI automation in Malaysia without deleting your WhatsApp Business mobile app? Zentra MY uses official Meta QR Coexistence — scan once and keep your phone. RM997.',
    keywords: [
      'WhatsApp Coexistence Malaysia',
      'WhatsApp Business API keep mobile app Malaysia',
      'QR Coexistence WhatsApp Malaysia',
      'connect WhatsApp Business without losing app',
      'Zentra MY Coexistence',
    ],
    h1: 'Automate WhatsApp without giving up your WhatsApp Business app.',
    intro:
      'In the past, connecting to the official WhatsApp Business API meant deleting your mobile app forever. With official Meta QR Coexistence on Zentra MY, you scan one QR code, keep your exact phone and app, and get 24/7 AI + team inbox together.',
    heroChecks: ['Official Meta Tech Provider', 'Keep your phone & number', '24h AI pause when you reply'],
    waChat: {
      initials: 'CO',
      contactName: 'Owner Phone + Zentra Sync',
      datePill: 'QR COEXISTENCE · LIVE',
      customerMsg: 'Hi, is your showroom open this Sunday afternoon?',
      timeIn: '13:04',
      replyMsg:
        'Hi! Yes, we are open Sunday 10am–6pm. Would you like us to reserve a slot for you?',
      timeOut: '13:05',
      customerConfirm: 'Great, I will drop by around 2pm!',
      timeConfirm: '13:07',
      outcome: 'Synced live to both your WhatsApp Business phone and Zentra MY workspace',
    },
    problemHeading: 'Why Malaysian bosses used to refuse the WhatsApp Business API.',
    painPoints: [
      {
        title: 'Old API forced you to delete your app',
        text: 'Owners hated losing their familiar WhatsApp Business mobile app just to turn on automation.',
      },
      {
        title: 'Risky unofficial QR scrapers get banned',
        text: 'Cheap unofficial tools break WhatsApp’s terms and risk permanent bans on your main company number.',
      },
      {
        title: 'AI talking over the owner',
        text: 'Without smart sync, a bot sends awkward replies right after you already answered a VIP client from your phone.',
      },
    ],
    appHeading: 'Official Meta QR Coexistence + 3-speed AI control.',
    appLead:
      'Zentra MY connects via Meta’s official Tech Provider Coexistence flow. Your phone stays active, your team shares one workspace, and replying from your phone pauses AI for 24 hours automatically.',
    appCallouts: [
      { title: 'Scan QR in 2 minutes', text: 'No SIM swap, no new number, and no deleting your WhatsApp Business app.' },
      { title: 'Approve First → Full Auto', text: 'Control exactly how much freedom Zen has while keeping full visibility on your phone.' },
      { title: 'Add extra company numbers anytime', text: 'Connect up to 3 numbers under the same company (RM139 one-time setup per extra line).' },
    ],
    appShot: {
      ...SHOTS.approvals,
      caption: 'Real Zentra MY Zen AI controls — synced live with your existing WhatsApp Business app.',
    },
    faqs: [
      {
        q: 'Do I lose my existing WhatsApp Business phone app when connecting?',
        a: 'No! Official Meta QR Coexistence lets your existing WhatsApp Business mobile app and Zentra MY run side-by-side on the same number.',
      },
      {
        q: 'Is this an official Meta connection or an unofficial hack?',
        a: '100% official Meta Cloud API via approved Tech Provider Embedded Signup — zero unofficial scrapers.',
      },
      {
        q: 'What happens when I reply to a client from my phone?',
        a: 'Your reply syncs immediately into Zentra MY and automatically pauses AI on that chat for 24 hours so you never talk over each other.',
      },
      {
        q: 'How much does setup cost?',
        a: 'Zero setup fee — your RM997 one-time Month 1 payment includes full QR Coexistence connection, AI training, and 14-day follow-up.',
      },
    ],
  },
  {
    slug: 'whatsapp-broadcast-vs-follow-up-malaysia',
    breadcrumb: 'WhatsApp Broadcast vs Paced Follow-Up Malaysia',
    shortTag: 'Why mass blasts fail & how paced follow-ups win',
    eyebrow: 'Malaysia Playbook · Safe WhatsApp Outreach',
    metaTitle: 'WhatsApp Broadcast vs Paced Follow-Up Malaysia (Avoid Bans)',
    metaDescription:
      'Why mass WhatsApp blasts get ignored or banned in Malaysia — and how paced Day 3 & Day 7 follow-ups with STOP opt-out recover quiet buyers safely. RM997 Month 1.',
    keywords: [
      'WhatsApp broadcast vs follow up Malaysia',
      'avoid WhatsApp ban Malaysia business',
      'safe WhatsApp follow up Malaysia',
      'WhatsApp marketing message fee Malaysia',
      'paced WhatsApp follow up SME',
    ],
    h1: 'Why mass WhatsApp blasts get banned — and what actually books.',
    intro:
      'Blasting 1,000 contacts with a generic promo flyer triggers blocks, hurts your Meta quality rating, and annoys real buyers. Polite, paced Day 3 and Day 7 follow-ups tied to what they actually asked win replies safely.',
    heroChecks: ['Official Meta-approved templates', 'Upfront RM0.35 fee estimate', 'Instant STOP opt-out built in'],
    waChat: {
      initials: 'PF',
      contactName: 'Quiet Enquiry · Polite Nudge',
      datePill: 'PACED FOLLOW-UP · APPROVED',
      customerMsg: 'Hi, can share your package price for next month?',
      timeIn: 'Mon 16:20',
      replyMsg:
        'Hi — checking back on the package you asked about on Monday. Still planning for next month, or should I check back later? (Reply STOP anytime.)',
      timeOut: 'Thu 09:45',
      customerConfirm: 'Thanks for checking! Yes, let’s lock in next Tuesday.',
      timeConfirm: 'Thu 10:01',
      outcome: 'Warm reply without spam · sequence stopped automatically',
    },
    problemHeading: '3 mistakes that get Malaysian business WhatsApp numbers restricted.',
    painPoints: [
      {
        title: 'Blasting 500+ cold numbers at once',
        text: 'Sudden spikes of promo blasts trigger high block rates and drop your Meta quality rating to Red.',
      },
      {
        title: 'No clear STOP opt-out',
        text: 'When uninterested people have no easy way to say STOP, they hit Meta’s "Report Spam" button instead.',
      },
      {
        title: 'Surprise Meta billing without estimates',
        text: 'Blasting everyone indiscriminately wastes RM0.35/message on dead or already-booked contacts.',
      },
    ],
    appHeading: 'Paced daily follow-ups with built-in Fee Guard and instant STOP.',
    appLead:
      'Zentra MY cleans duplicates first, paces sends daily (15/day Starter, 50/day Growth), previews exact Meta costs upfront, and stops automatically the second a customer replies.',
    appCallouts: [
      { title: 'Clean list before sending', text: 'Removes duplicates, already-booked customers, and prior opt-outs automatically.' },
      { title: 'Run Preview & Test Mode', text: 'See exactly who will be messaged and the exact Meta fee before anything sends.' },
      { title: 'Respects STOP immediately', text: 'Anyone replying STOP is excluded permanently from every future sequence.' },
    ],
    appShot: {
      ...SHOTS.sequences,
      caption: 'Real Zentra MY Auto Follow-Up Sequence with Test Mode, Run Preview, and Day 3/7/10 pacing.',
    },
    faqs: [
      {
        q: 'How many follow-ups per day can we send safely?',
        a: 'Starter paces up to 15 follow-ups/day and Growth paces up to 50 follow-ups/day — steady daily volume that protects your WhatsApp number health.',
      },
      {
        q: 'How much does Meta charge per WhatsApp marketing message in Malaysia?',
        a: 'About RM0.35 per marketing message in Malaysia, passed on at Meta’s exact cost with zero markup and an estimate shown before sending.',
      },
      {
        q: 'Can I blast a bought or scraped phone list with Zentra MY?',
        a: 'No. We only work with lawful business enquiries who contacted your business and have permission to hear from you under Malaysia PDPA 2010 and Meta policy.',
      },
      {
        q: 'What happens if a customer replies STOP?',
        a: 'They are opted out immediately and automatically excluded from all future follow-ups.',
      },
    ],
  },
];

export const ALL_GUIDES = [...WAVE_1_GUIDES, ...WAVE_2_GUIDES];

export function getGuideBySlug(slug) {
  return ALL_GUIDES.find((g) => g.slug === slug);
}
