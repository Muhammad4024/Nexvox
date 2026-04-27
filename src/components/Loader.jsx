import { useEffect } from 'react';

// The #intro-overlay div lives in index.html, outside React's component tree.
// This component only drives the animation and removes it imperatively.
// Never renders any JSX — React must never own the overlay node, otherwise
// overlay.remove() inside dismiss() causes a React removeChild crash.
export default function Loader() {
  useEffect(() => {
    const overlay = document.getElementById('intro-overlay');
    if (!overlay) return;

    const isMobile = document.body.getAttribute('data-mobile') === '1'
      || window.innerWidth <= 768
      || 'ontouchstart' in window;
    if (isMobile) {
      overlay.remove();
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    let heroFired = false;

    function dismiss() {
      if (heroFired) return;
      heroFired = true;
      if (overlay.parentNode) overlay.remove();
      document.body.style.overflow = '';
      triggerHero();
    }

    overlay.querySelectorAll('.intro-letter').forEach((l, i) => {
      setTimeout(() => l.classList.add('play'), 380 + i * 70);
    });

    setTimeout(() => {
      const wrap = overlay.querySelector('.intro-content-wrap');
      if (wrap) wrap.classList.add('fade-out');
    }, 1500);

    setTimeout(() => {
      overlay.classList.add('exit');
      setTimeout(dismiss, 820);
    }, 1820);

    setTimeout(dismiss, 3500);

    function triggerHero() {
      document.querySelectorAll('.hero-headline .word').forEach((w, i) => {
        w.style.animationDelay = (0.02 + i * 0.055) + 's';
      });
      const heroSub = document.querySelector('.hero-sub');
      if (heroSub) heroSub.style.animationDelay = '0.38s';
      const heroStats = document.querySelector('.hero-stats');
      if (heroStats) heroStats.style.animationDelay = '0.68s';
      const mockup = document.querySelector('.hero-mockup-wrap');
      if (mockup) mockup.style.animationDelay = '0.82s';
      document.body.classList.add('hero-ready');
    }

    return () => {
      // Unmounted mid-animation (user navigated away) — clean up immediately.
      if (overlay.parentNode) overlay.remove();
      document.body.style.overflow = '';
    };
  }, []);

  return null;
}
