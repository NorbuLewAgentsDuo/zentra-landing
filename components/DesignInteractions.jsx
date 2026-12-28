'use client';

import { useEffect } from 'react';

const MOBILE_BREAKPOINT = 900; // matches the .z-nav media query in globals.css

/**
 * Client island that wires up the static markup (components/landingMarkup.js):
 *   - scroll reveal (.reveal -> .is-visible)
 *   - mobile menu ([data-z-toggle]/[data-z-close] -> [data-z-menu].open + aria-expanded)
 *   - exclusive-open FAQ ([data-z-faq-btn] -> [data-faq].open + aria-expanded)
 *   - scroll-spy: highlight the nav link for the section in view
 */
export default function DesignInteractions() {
  useEffect(() => {
    const cleanups = [];
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- scroll reveal (gentle and quick so fast scrollers never catch blank sections) ---
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((e) => e.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('is-visible');
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: '0px 0px -4% 0px' }
      );
      revealEls.forEach((e) => io.observe(e));
      cleanups.push(() => io.disconnect());
    }

    // --- mobile menu ---
    const menu = document.querySelector('[data-z-menu]');
    const toggles = Array.from(document.querySelectorAll('[data-z-toggle]'));
    const isOpen = () => Boolean(menu && menu.classList.contains('open'));
    const setMenu = (open) => {
      if (!menu) return;
      menu.classList.toggle('open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggles.forEach((b) => b.setAttribute('aria-expanded', open ? 'true' : 'false'));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    const onToggle = (e) => {
      e.stopPropagation();
      setMenu(!isOpen());
    };
    const onClose = () => setMenu(false);
    toggles.forEach((b) => {
      b.addEventListener('click', onToggle);
      cleanups.push(() => b.removeEventListener('click', onToggle));
    });
    document.querySelectorAll('[data-z-close]').forEach((b) => {
      b.addEventListener('click', onClose);
      cleanups.push(() => b.removeEventListener('click', onClose));
    });
    const onKeydown = (e) => {
      if (e.key === 'Escape' && isOpen()) {
        setMenu(false);
        if (toggles[0]) toggles[0].focus();
      }
    };
    const onDocClick = (e) => {
      if (isOpen() && menu && !menu.contains(e.target) && !e.target.closest('[data-z-toggle]')) {
        setMenu(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT && isOpen()) setMenu(false);
    };
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('click', onDocClick);
    window.addEventListener('resize', onResize);
    cleanups.push(() => document.removeEventListener('keydown', onKeydown));
    cleanups.push(() => document.removeEventListener('click', onDocClick));
    cleanups.push(() => window.removeEventListener('resize', onResize));
    cleanups.push(() => {
      document.body.style.overflow = '';
    });

    // --- FAQ accordion (exclusive open + aria-expanded sync) ---
    const onFaq = (e) => {
      const btn = e.currentTarget;
      const item = btn.closest('[data-faq]');
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('[data-faq].open').forEach((el) => {
        el.classList.remove('open');
        const b = el.querySelector('[data-z-faq-btn]');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    };
    document.querySelectorAll('[data-z-faq-btn]').forEach((b) => {
      b.addEventListener('click', onFaq);
      cleanups.push(() => b.removeEventListener('click', onFaq));
    });

    // --- Feature showcase tabs (click + keyboard Arrow/Home/End navigation) ---
    document.querySelectorAll('[data-feat-showcase]').forEach((root) => {
      const tabs = Array.from(root.querySelectorAll('[data-feat-tab]'));
      const panels = Array.from(root.querySelectorAll('[data-feat-panel]'));
      if (!tabs.length || !panels.length) return;

      const activate = (id, moveFocus = false) => {
        tabs.forEach((tab) => {
          const on = tab.getAttribute('data-feat-tab') === id;
          tab.classList.toggle('is-active', on);
          tab.setAttribute('aria-selected', on ? 'true' : 'false');
          tab.setAttribute('tabindex', on ? '0' : '-1');
          if (on && moveFocus) tab.focus();
        });
        panels.forEach((panel) => {
          const on = panel.getAttribute('data-feat-panel') === id;
          panel.classList.toggle('is-active', on);
          if (on) panel.removeAttribute('hidden');
          else panel.setAttribute('hidden', '');
        });
      };

      tabs.forEach((tab, idx) => {
        const onClick = () => activate(tab.getAttribute('data-feat-tab'));
        const onKey = (e) => {
          let next = null;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tabs.length - 1;
          if (next !== null) {
            e.preventDefault();
            activate(tabs[next].getAttribute('data-feat-tab'), true);
          }
        };
        tab.addEventListener('click', onClick);
        tab.addEventListener('keydown', onKey);
        cleanups.push(() => {
          tab.removeEventListener('click', onClick);
          tab.removeEventListener('keydown', onKey);
        });
      });
    });

    // --- Client feedback reel controls + single-video playback guard ---
    document.querySelectorAll('[data-reel-wrap]').forEach((wrap) => {
      const track = wrap.querySelector('[data-reel-track]');
      const prev = wrap.querySelector('[data-reel-prev]');
      const next = wrap.querySelector('[data-reel-next]');
      if (!track) return;

      const step = () => Math.max(280, Math.round(track.clientWidth * 0.78));
      const behavior = reduceMotion ? 'auto' : 'smooth';
      const syncButtons = () => {
        if (prev) prev.disabled = track.scrollLeft <= 4;
        if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      };
      const onPrev = () => track.scrollBy({ left: -step(), behavior });
      const onNext = () => track.scrollBy({ left: step(), behavior });

      if (prev) {
        prev.addEventListener('click', onPrev);
        cleanups.push(() => prev.removeEventListener('click', onPrev));
      }
      if (next) {
        next.addEventListener('click', onNext);
        cleanups.push(() => next.removeEventListener('click', onNext));
      }
      track.addEventListener('scroll', syncButtons, { passive: true });
      window.addEventListener('resize', syncButtons);
      syncButtons();
      cleanups.push(() => track.removeEventListener('scroll', syncButtons));
      cleanups.push(() => window.removeEventListener('resize', syncButtons));
    });

    const fbVideos = Array.from(document.querySelectorAll('[data-fb-video]'));
    fbVideos.forEach((vid) => {
      const onPlay = () => {
        fbVideos.forEach((other) => {
          if (other !== vid && !other.paused) other.pause();
        });
      };
      vid.addEventListener('play', onPlay);
      cleanups.push(() => vid.removeEventListener('play', onPlay));
    });

    // --- scroll-spy: highlight active section in the nav ---
    const navLinks = Array.from(document.querySelectorAll('.z-nav-links a[href^="#"]'));
    if ('IntersectionObserver' in window && navLinks.length) {
      const byId = new Map(
        navLinks.map((a) => [a.getAttribute('href').slice(1), a]).filter(([id]) => id)
      );
      const sections = [...byId.keys()]
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const setActive = (id) => {
        navLinks.forEach((a) =>
          a.classList.toggle('z-nav-active', a.getAttribute('href') === '#' + id)
        );
      };
      const spy = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((en) => en.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActive(visible.target.id);
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
      cleanups.push(() => spy.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
