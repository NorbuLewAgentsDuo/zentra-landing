// Client feedback configuration and auto-adapting layout builder.
//
// IMPORTANT: Keep showTestimonials = false until Norbu has:
//   1. Watched each video below,
//   2. Confirmed what work each video is about (fill in workDone + optional highlightQuote),
//   3. Confirmed each person agreed to be shown on zentramy.com, and
//   4. Added accurate WebVTT caption files (.vtt) made from what is actually said.
//
// Auto-adapting layout rule (Rex, 2026-12-28):
//   - 1 to 3 videos  -> Alternating Zig-Zag Stories (Option 2: spacious, quote beside video)
//   - 4+ videos      -> Horizontal Swipe Reel Strip (Option 3: desktop arrows + phone swipe)
//
// Never reuse the unverified quotes from legacy/react-app/components/Testimonials.jsx.

export const showTestimonials = false;
export const REEL_THRESHOLD = 4;

export const videoTestimonials = [
  {
    name: 'Akira',
    handle: '@akira.ugc',
    instagram: 'https://www.instagram.com/akira.ugc/',
    business: '',
    video: '/testimonials/akira-testimonial.mp4',
    poster: '/testimonials/akira-testimonial-poster.png',
    duration: '50s',
    workDone: '',
    highlightQuote: '', // Optional exact verified sentence from the video
    captionsSrc: '',
  },
  {
    name: 'ezekutee',
    handle: '@ezekutee',
    instagram: 'https://www.instagram.com/ezekutee/',
    business: '',
    video: '/testimonials/zekai-testimonial.mp4',
    poster: '/testimonials/zekai-testimonial-poster.png',
    duration: '72s',
    workDone: '',
    highlightQuote: '', // Optional exact verified sentence from the video
    captionsSrc: '',
  },
];

// Add verified written quotes here when available:
// {
//   name: 'Full Name',
//   business: 'Business Name',
//   workDone: 'What Zentra did for them',
//   quote: 'Exact words from the client',
// }
// Empty or incomplete entries are ignored automatically.
export const writtenQuotes = [];

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getClientFeedbackNavItem() {
  return showTestimonials ? '<li><a href="#feedback">Client feedback</a></li>' : '';
}

export function getClientFeedbackMobileNavItem() {
  return showTestimonials ? '<a href="#feedback" data-z-close="">Client feedback</a>' : '';
}

export function getClientFeedbackFooterItem() {
  return showTestimonials ? '<a href="#feedback" class="z-footer-link">Client feedback</a>' : '';
}

function renderHandle(item) {
  const handle = escapeHtml(item.handle || '');
  if (item.instagram && handle) {
    return `<a href="${escapeHtml(item.instagram)}" target="_blank" rel="noreferrer" class="z-link-inline" style="font-size:13px;">${handle}</a>`;
  }
  if (handle) {
    return `<span class="z-mono" style="font-size:12.5px; color:var(--text-muted);">${handle}</span>`;
  }
  return '';
}

function renderVideoElement(item) {
  const name = escapeHtml(item.name);
  const videoSrc = escapeHtml(item.video);
  const posterAttr = item.poster ? ` poster="${escapeHtml(item.poster)}"` : '';
  const trackTag = item.captionsSrc
    ? `\n            <track kind="captions" src="${escapeHtml(item.captionsSrc)}" srclang="en" label="English" default>`
    : '';
  return `<video class="z-video-player" controls playsinline preload="none"${posterAttr} data-fb-video="" aria-label="${name} sharing feedback on Zentra MY">
            <source src="${videoSrc}" type="video/mp4">${trackTag}
          </video>`;
}

function renderZigZagVideos(validVideos) {
  const rows = validVideos
    .map((item, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const name = escapeHtml(item.name);
      const business = escapeHtml(item.business || '');
      const workDone = escapeHtml(item.workDone || 'Earlier Zentra work');
      const duration = escapeHtml(item.duration || '');
      const quote = escapeHtml(item.highlightQuote || '');
      const handleMarkup = renderHandle(item);
      const reversedClass = idx % 2 === 1 ? ' is-reversed' : '';

      return `
      <article class="z-fb-story${reversedClass}">
        <div class="z-fb-media">
          <div class="z-video-frame">
            ${renderVideoElement(item)}
          </div>
          ${duration ? `<span class="z-fb-dur" aria-label="Video length ${duration}">${duration}</span>` : ''}
        </div>
        <div class="z-fb-copy">
          <div class="z-fb-meta-top">
            <span class="z-fb-num">${num}</span>
            <span class="z-fb-work">${workDone}</span>
          </div>
          ${quote ? `<blockquote class="z-fb-quote">&ldquo;${quote}&rdquo;</blockquote>` : ''}
          <div class="z-fb-author">
            <div>
              <div class="z-fb-name">${name}</div>
              ${business ? `<div class="z-fb-biz">${business}</div>` : ''}
            </div>
            ${handleMarkup}
          </div>
        </div>
      </article>`;
    })
    .join('');

  return `<div class="reveal z-fb-zigzag">${rows}\n    </div>`;
}

function renderSwipeReelVideos(validVideos) {
  const count = validVideos.length;
  const cards = validVideos
    .map((item, idx) => {
      const name = escapeHtml(item.name);
      const business = escapeHtml(item.business || '');
      const workDone = escapeHtml(item.workDone || 'Earlier Zentra work');
      const duration = escapeHtml(item.duration || '');
      const quote = escapeHtml(item.highlightQuote || '');
      const handleMarkup = renderHandle(item);

      return `
      <article class="z-reel-card" aria-label="Client video ${idx + 1} of ${count}">
        <div class="z-reel-media">
          <div class="z-video-frame z-video-frame-reel">
            ${renderVideoElement(item)}
          </div>
          ${duration ? `<span class="z-fb-dur">${duration}</span>` : ''}
        </div>
        <div class="z-reel-body">
          <div class="z-fb-work">${workDone}</div>
          ${quote ? `<p class="z-reel-quote">&ldquo;${quote}&rdquo;</p>` : ''}
          <div class="z-video-meta">
            <div>
              <div class="z-fb-name" style="font-size:15.5px;">${name}</div>
              ${business ? `<div class="z-fb-biz">${business}</div>` : ''}
            </div>
            ${handleMarkup}
          </div>
        </div>
      </article>`;
    })
    .join('');

  return `
    <div class="reveal z-reel-wrap" data-reel-wrap="">
      <div class="z-reel-controls">
        <span class="z-mono" style="font-size:12px; color:var(--text-muted);">${count} client videos · swipe or use arrows</span>
        <div class="z-reel-arrows">
          <button type="button" class="z-reel-btn" data-reel-prev="" aria-label="Previous videos">&larr;</button>
          <button type="button" class="z-reel-btn" data-reel-next="" aria-label="Next videos">&rarr;</button>
        </div>
      </div>
      <div class="z-reel-track" data-reel-track="" tabindex="0" role="region" aria-label="Client feedback videos">${cards}
      </div>
    </div>`;
}

export function renderClientFeedbackSection({
  forceShow = false,
  videos = videoTestimonials,
  quotes = writtenQuotes,
} = {}) {
  if (!showTestimonials && !forceShow) return '';

  const validVideos = (videos || []).filter((item) => item && item.name && item.video);
  const validQuotes = (quotes || []).filter(
    (item) => item && String(item.name || '').trim() && String(item.quote || '').trim()
  );

  if (validVideos.length === 0 && validQuotes.length === 0) return '';

  const videosMarkup =
    validVideos.length === 0
      ? ''
      : validVideos.length >= REEL_THRESHOLD
      ? renderSwipeReelVideos(validVideos)
      : renderZigZagVideos(validVideos);

  const quoteCards =
    validQuotes.length > 0
      ? `
    <div class="reveal z-quote-grid">
      ${validQuotes
        .map((item) => {
          const name = escapeHtml(item.name);
          const business = escapeHtml(item.business || '');
          const workDone = escapeHtml(item.workDone || '');
          const quote = escapeHtml(item.quote);
          const metaLine = [business, workDone].filter(Boolean).join(' · ');
          return `
      <blockquote class="z-quote-card">
        <p class="z-quote-text">&ldquo;${quote}&rdquo;</p>
        <footer class="z-quote-meta">
          <strong style="color:#fff;">${name}</strong>${metaLine ? `<span style="color:var(--text-muted);"> · ${metaLine}</span>` : ''}
        </footer>
      </blockquote>`;
        })
        .join('')}
    </div>`
      : '';

  return `
<!-- ===================== CLIENT FEEDBACK ===================== -->
<section id="feedback" class="z-section">
  <div class="z-wrap">
    <div class="reveal z-eyebrow">
      <span class="z-eyebrow-dot" aria-hidden="true"></span>
      <span>Client feedback</span>
    </div>
    <div class="reveal z-section-head">
      <h2 class="z-h2" style="margin:0;">People we&rsquo;ve worked with.</h2>
      <p style="font-size:15px; line-height:1.62; color:var(--text-body); max-width:48ch; margin:0;">
        These are about earlier Zentra work, not results from the 14-day follow-up. We&rsquo;ll add new results when we have them.
      </p>
    </div>
    ${videosMarkup}${quoteCards}
  </div>
</section>`;
}
