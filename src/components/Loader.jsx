
import { useEffect } from 'react';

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
      overlay.remove();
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
  }, []);

  return (
    <div id="intro-overlay">
      <div className="intro-content-wrap">
        <div className="intro-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.06L2 22l5.11-1.34A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" fill="#080808"/>
            <path d="M16.5 14.5c-.28-.14-1.65-.81-1.9-.9-.26-.1-.45-.14-.63.14-.19.28-.72.9-.88 1.09-.16.19-.32.21-.6.07-.28-.14-1.18-.44-2.24-1.39-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.19-.29.28-.48.09-.19.05-.36-.02-.5-.07-.14-.63-1.52-.87-2.08-.23-.55-.46-.47-.63-.48l-.54-.01c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.39 0 1.41 1.02 2.77 1.17 2.96.14.19 2.01 3.07 4.87 4.31.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.12.55-.08 1.65-.67 1.89-1.32.23-.65.23-1.21.16-1.32-.07-.11-.26-.18-.54-.32z" fill="#080808"/>
          </svg>
        </div>
        <div className="intro-wordmark">
          <span className="intro-letter">N</span><span className="intro-letter">E</span><span className="intro-letter">X</span><span className="intro-letter green">V</span><span className="intro-letter green">O</span><span className="intro-letter green">X</span>
        </div>
        <div className="intro-line"></div>
        <p className="intro-tagline">WhatsApp Business Platform</p>
      </div>
    </div>
  );
}
