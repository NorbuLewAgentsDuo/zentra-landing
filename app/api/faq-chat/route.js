import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are Zentra MY's friendly website FAQ assistant. Answer briefly (2-4 short sentences), in plain simple English. Use ONLY these verified facts:
- Offer: RM997 one-time to start. Includes full WhatsApp setup, contact list cleanup, 3 approved messages (English, BM, or Chinese), AI training in a private Zentra MY workspace, 14-day follow-up, Day 14 results report, and the rest of Month 1 included. No setup fee, no auto-renewal.
- After Month 1 (optional, cancel anytime):
  - Starter: RM800/month (1 WhatsApp number, up to 15 follow-ups/day, AI replies, Hot/Warm/Cold tags, alerts, Monday report).
  - Growth: RM1,500/month (Everything in Starter, 1 WhatsApp number, up to 50 follow-ups/day, Instagram comments & DMs, Facebook & TikTok enquiries, ad tracking, sales dashboard, monthly 45-min review call).
  - Custom: Let's talk (4+ WhatsApp numbers / multi-company, custom limits, weekly ad advice & custom reports).
- Extra WhatsApp number (same company only): RM139 one-time setup per number. Max 3 numbers on Starter/Growth. 4+ numbers = Custom plan. Different company requires its own plan.
- Meta WhatsApp fee: About RM0.35 per marketing message at Meta's exact cost (zero markup, estimate shown before sending).
- How AI works: Starts in Approval Mode so you approve replies first while training it on your prices and tone. Once you trust it, switch on 24/7 Autopilot. If you reply yourself on WhatsApp, AI steps back for 24 hours automatically.
- Software: Keep your existing WhatsApp Business number and phone. Nothing to switch.
- Fit: Best for Malaysian businesses with 50+ unbooked WhatsApp enquiries and average sale above RM100.
- Results: We do not promise a fixed number of bookings; bookings depend on your offer, price, and list. You get a clear Day 14 report and decide whether to continue.
- Never invent features, discounts, or prices not listed above. Never use words like "free", "guaranteed", "demo", or "sprint". If unsure, suggest clicking "Find your leak (2 minutes)" or talking to Norbu.`;

const FALLBACK_RULES = [
  {
    match: /(price|cost|how much|rm997|rm800|rm1500|1,500|starter|growth|custom|pay|total|fee|meta|0\.35|monthly|month 2)/i,
    answer:
      'It is RM997 one time to start — no setup fee and no auto-renewal. That covers setup, 14-day follow-up, and the rest of Month 1. From Month 2 (optional, cancel anytime): Starter is RM800/month (15 follow-ups/day), Growth is RM1,500/month (50/day + IG/FB/TikTok & ad tracking), or Custom for 4+ numbers. Meta charges about RM0.35 per WhatsApp marketing message at exact cost.'
  },
  {
    match: /(extra|number|multiple|second|branch|company|139|whatsapp business|phone|app|new software)/i,
    answer:
      'You keep your existing WhatsApp Business number and phone — nothing to switch. Need an extra WhatsApp number for the same company? It is RM139 one-time setup per number (max 3 on Starter/Growth; 4+ is Custom). A different company requires its own plan.'
  },
  {
    match: /(bot|ai|approve|approval|autopilot|reply myself|take over|pause|24 hour|human)/i,
    answer:
      'It is not a fixed-button bot. Zentra MY starts in Approval Mode so you check and approve every reply while we train it on your tone and prices. Once you trust it, switch on 24/7 Autopilot. If you reply to a customer yourself on WhatsApp, the AI pauses for 24 hours automatically on that chat.'
  },
  {
    match: /(annoy|spam|stop|ban|block|language|bm|malay|chinese|english|中文)/i,
    answer:
      'We write polite messages in your tone (English, BM, or 中文) and send them a few at a time so it never feels like spam. Anyone can reply STOP to opt out immediately, and you approve the message wording before anything sends.'
  },
  {
    match: /(guarantee|result|booking|report|day 14|14 day|how long|setup|start|timeline)/i,
    answer:
      'Setup starts within 3 working days after payment and receiving your list and prices. We do not promise a fixed number of bookings because that depends on your offer and list. On Day 14 you get a clear report of messages sent, replies, and bookings — then you decide whether to continue or stop.'
  },
  {
    match: /(instagram|ig|facebook|fb|tiktok|ad|tracking|dashboard|monday|telegram|alert)/i,
    answer:
      'Starter includes WhatsApp follow-ups (15/day), Hot/Warm/Cold tags, instant team alerts, and a Monday report on your dashboard and Telegram. Growth adds up to 50 follow-ups/day, Instagram comments & DMs, Facebook & TikTok enquiries, ad tracking, a sales dashboard, and a monthly 45-min review call.'
  },
  {
    match: /(fit|suitable|right for|clinic|aircon|small|50|list|privacy|data|customer list)/i,
    answer:
      'Zentra MY works best for Malaysian businesses with 50+ WhatsApp enquiries that never booked and an average sale above RM100. Your customer list stays private inside your own workspace. Click "Find your leak (2 minutes)" to check if it fits your business.'
  }
];

function fallbackAnswer(question) {
  for (const rule of FALLBACK_RULES) {
    if (rule.match.test(question)) {
      return rule.answer;
    }
  }
  return 'Good question! I can help with pricing (RM997 start, RM800/mo Starter, RM1,500/mo Growth), extra WhatsApp numbers (RM139 once), Approval Mode vs Autopilot, setup, or languages. For anything specific to your business, click "Find your leak (2 minutes)" above and our team will reply directly.';
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const question = typeof body?.question === 'string' ? body.question.trim().slice(0, 400) : '';
  if (!question) {
    return NextResponse.json({ error: 'Please type a question.' }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [{ role: 'user', parts: [{ text: question }] }],
            generationConfig: { maxOutputTokens: 220, temperature: 0.25 }
          }),
          signal: AbortSignal.timeout(8000)
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return NextResponse.json({ answer: text, mode: 'ai' });
        }
      }
    } catch {
      // Fall through cleanly to grounded FAQ responder.
    }
  }

  return NextResponse.json({ answer: fallbackAnswer(question), mode: 'grounded' });
}
