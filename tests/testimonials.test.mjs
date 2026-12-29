import test from 'node:test';
import assert from 'node:assert/strict';
import {
  showTestimonials,
  REEL_THRESHOLD,
  renderClientFeedbackSection,
} from '../lib/testimonials.js';

test('testimonials stay hidden by default while showTestimonials is false', () => {
  assert.equal(showTestimonials, false);
  assert.equal(renderClientFeedbackSection(), '');
});

test('1 to 3 videos render Alternating Zig-Zag layout with preload="none" and no autoplay', () => {
  const html = renderClientFeedbackSection({ forceShow: true });
  assert.match(html, /class="reveal z-fb-zigzag"/);
  assert.match(html, /class="z-fb-story is-reversed"/);
  assert.match(html, /preload="none"/);
  assert.doesNotMatch(html, /autoplay/i);
});

test('4+ videos automatically switch to Horizontal Swipe Reel strip and escape HTML', () => {
  assert.equal(REEL_THRESHOLD, 4);
  const tenVideos = Array.from({ length: 10 }, (_, i) => ({
    name: `Client ${i + 1}`,
    video: `/testimonials/v${i + 1}.mp4`,
    duration: '45s',
    workDone: 'WhatsApp follow-up',
    highlightQuote: 'Saved us hours <script>alert(1)</script>',
  }));
  const html = renderClientFeedbackSection({ forceShow: true, videos: tenVideos });
  assert.match(html, /class="reveal z-reel-wrap"/);
  assert.match(html, /10 client videos/);
  assert.match(html, /data-reel-prev=""/);
  assert.match(html, /data-reel-next=""/);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
});
