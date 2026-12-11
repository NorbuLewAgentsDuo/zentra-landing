'use client';

import { useEffect, useState } from 'react';
import { leakFinderUrl } from '@/lib/config';

/**
 * Site-wide chrome rendered on top of the static design:
 *   - top scroll-progress bar
 *   - sticky mobile CTA bar (<=880px) pointing to the Leak Finder
 */
export default function SiteChrome() {
  const [progress, setProgress] = useState(0);
  const [hideCta, setHideCta] = useState(false);

  useEffect(() => {
    const doc = document.documentElement;
    const onScroll = () => {
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let io;
    const book = document.getElementById('book');
    if (book && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => setHideCta(e.isIntersecting), {
        rootMargin: '0px 0px -35% 0px',
      });
      io.observe(book);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (io) io.disconnect();
    };
  }, []);

  return (
    <>
      <div className="z-progress" style={{ width: progress + '%' }} aria-hidden="true" />
      <div className={`z-mobile-cta${hideCta ? ' is-hidden' : ''}`}>
        <a className="z-mcta-book" href={leakFinderUrl}>
          Find your leak (2 minutes)
        </a>
      </div>
    </>
  );
}
