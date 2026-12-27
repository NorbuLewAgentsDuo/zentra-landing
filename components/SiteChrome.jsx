'use client';

import { useEffect, useState } from 'react';
import { leakFinderUrl } from '@/lib/config';

/**
 * Site-wide chrome rendered on top of the static design:
 *   - top scroll-progress bar
 *   - sticky mobile CTA bar (<=880px): hidden while the Hero CTA is on screen
 *     and hidden again at the final CTA / footer so two identical buttons never stack
 */
export default function SiteChrome() {
  const [progress, setProgress] = useState(0);
  const [heroVisible, setHeroVisible] = useState(true);
  const [bookVisible, setBookVisible] = useState(false);

  useEffect(() => {
    const doc = document.documentElement;
    const onScroll = () => {
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observers = [];
    if ('IntersectionObserver' in window) {
      const heroCta = document.querySelector('[data-z-hero-cta]') || document.getElementById('top');
      if (heroCta) {
        const ioHero = new IntersectionObserver(
          ([entry]) => setHeroVisible(entry.isIntersecting),
          { threshold: 0.05 }
        );
        ioHero.observe(heroCta);
        observers.push(ioHero);
      }

      const book = document.getElementById('book');
      const footer = document.querySelector('footer');
      if (book || footer) {
        const visibleSet = new Set();
        const ioBottom = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) visibleSet.add(en.target);
              else visibleSet.delete(en.target);
            });
            setBookVisible(visibleSet.size > 0);
          },
          { rootMargin: '0px 0px -15% 0px' }
        );
        if (book) ioBottom.observe(book);
        if (footer) ioBottom.observe(footer);
        observers.push(ioBottom);
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observers.forEach((io) => io.disconnect());
    };
  }, []);

  const hidden = heroVisible || bookVisible;

  return (
    <>
      <div className="z-progress" style={{ width: progress + '%' }} aria-hidden="true" />
      <div className={`z-mobile-cta${hidden ? ' is-hidden' : ''}`} aria-hidden={hidden}>
        <a className="z-mcta-book" href={leakFinderUrl} tabIndex={hidden ? -1 : 0}>
          Find your leak (2 minutes)
        </a>
      </div>
    </>
  );
}
