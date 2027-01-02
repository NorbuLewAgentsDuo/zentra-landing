import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_GUIDES } from '../lib/seo-guides.mjs';

const BANNED_RE = /\b(free|guaranteed|demo|sprint)\b/i;

test('all 12 Malaysia SEO landing pages have unique metadata, valid screenshots, and 0 banned words', () => {
  assert.equal(ALL_GUIDES.length, 12);

  const slugs = new Set();
  const titles = new Set();
  const descs = new Set();
  const h1s = new Set();

  for (const g of ALL_GUIDES) {
    assert.ok(!slugs.has(g.slug), `Duplicate slug: ${g.slug}`);
    assert.ok(!titles.has(g.metaTitle), `Duplicate metaTitle: ${g.metaTitle}`);
    assert.ok(!descs.has(g.metaDescription), `Duplicate metaDescription: ${g.metaDescription}`);
    assert.ok(!h1s.has(g.h1), `Duplicate h1: ${g.h1}`);

    slugs.add(g.slug);
    titles.add(g.metaTitle);
    descs.add(g.metaDescription);
    h1s.add(g.h1);

    const shotPath = path.join(process.cwd(), 'public', g.appShot.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(shotPath), `Missing app screenshot on disk: ${shotPath}`);

    assert.equal(g.painPoints.length, 3, `${g.slug} must have 3 painPoints`);
    assert.equal(g.appCallouts.length, 3, `${g.slug} must have 3 appCallouts`);
    assert.equal(g.faqs.length, 4, `${g.slug} must have 4 FAQs`);

    const allText = JSON.stringify(g);
    assert.doesNotMatch(allText, BANNED_RE, `Banned word found in ${g.slug}`);
  }
});
