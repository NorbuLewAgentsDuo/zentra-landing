// Client feedback configuration and markup builder.
//
// IMPORTANT: Keep showTestimonials = false until Norbu has:
//   1. Watched both videos below,
//   2. Confirmed what earlier Zentra work each video is about (fill in workDone),
//   3. Confirmed both people agreed to be shown on zentramy.com, and
//   4. Added accurate WebVTT caption files (.vtt) made from what is actually said.
//
// Never reuse the unverified quotes from legacy/react-app/components/Testimonials.jsx.

export const showTestimonials = false;

export const videoTestimonials = [
  {
    name: 'Akira',
    handle: '@akira.ugc',
    instagram: 'https://www.instagram.com/akira.ugc/',
    video: '/testimonials/akira-testimonial.mp4',
    poster: '/testimonials/akira-testimonial-poster.png',
    duration: '50s',
    workDone: '',
    captionsSrc: '',
  },
  {
    name: 'ezekutee',
    handle: '@ezekutee',
    instagram: 'https://www.instagram.com/ezekutee/',
    video: '/testimonials/zekai-testimonial.mp4',
    poster: '/testimonials/zekai-testimonial-poster.png',
    duration: '72s',
    workDone: '',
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

export function renderClientFeedbackSection({ forceShow = false } = {}) {
  if (!showTestimonials && !forceShow) return '';

  const validVideos = videoTestimonials.filter((item) => item && item.name && item.video);
  const validQuotes = writtenQuotes.filter(
    (item) => item && String(item.name || '').trim() && String(item.quote || '').trim()
  );

  if (validVideos.length === 0 && validQuotes.length === 0) return '';

  const videoCards = validVideos
    .map((item) => {
      const name = escapeHtml(item.name);
      const handle = escapeHtml(item.handle || '');
      const workDone = escapeHtml(item.workDone || 'Earlier Zentra work');
      const videoSrc = escapeHtml(item.video);
      const posterAttr = item.poster ? ` poster="${escapeHtml(item.poster)}"` : '';
      const trackTag = item.captionsSrc
        ? `\n            <track kind="captions" src="${escapeHtml(item.captionsSrc)}" srclang="en" label="English" default>`
        : '';
      const handleMarkup =
        item.instagram && handle
          ? `<a href="${escapeHtml(item.instagram)}" target="_blank" rel="noreferrer" class="z-link-inline" style="font-size:13px;">${handle}</a>`
          : handle
          ? `<span class="z-mono" style="font-size:12.5px; color:var(--text-muted);">${handle}</span>`
          : '';

      return `
      <article class="z-video-card">
        <div class="z-video-frame">
          <video class="z-video-player" controls playsinline preload="none"${posterAttr} aria-label="${name} sharing feedback on earlier Zentra work">
            <source src="${videoSrc}" type="video/mp4">${trackTag}
          </video>
        </div>
        <div class="z-video-meta">
          <div>
            <div style="font-size:16px; font-weight:600; color:#fff;">${name}</div>
            <div style="font-size:13.5px; color:var(--text-muted); margin-top:2px;">${workDone}</div>
          </div>
          ${handleMarkup}
        </div>
      </article>`;
    })
    .join('');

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
    ${validVideos.length > 0 ? `<div class="reveal z-feedback-grid">${videoCards}\n    </div>` : ''}${quoteCards}
  </div>
</section>`;
}
