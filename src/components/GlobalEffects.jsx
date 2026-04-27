
import { useEffect } from 'react';
import { animateCount } from '../lib/utils';

export default function GlobalEffects() {
  useEffect(() => {
    /* Scroll reveal — .reveal, .feature-card, .pricing-card */
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal, .feature-card, .pricing-card').forEach((el) => {
      const idx = el.closest('.features-grid, .pricing-grid, .steps-container')
        ? Array.from(el.parentElement.children).indexOf(el)
        : 0;
      el.style.transitionDelay = (200 + idx * 120) + 'ms';
      revealObs.observe(el);
    });

    /* Reveal-left / reveal-right / reveal-scale */
    const dirObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          dirObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal-left, .reveal-right, .reveal-scale').forEach(el => dirObs.observe(el));

    /* Non-hero count-up */
    const countObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countObs.unobserve(entry.target);
          animateCount(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.count-up:not(.hero-stat-num)').forEach(el => countObs.observe(el));

    /* Magnetic buttons (non-hero) */
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      const onMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      };
      const onLeave = () => { btn.style.transform = ''; };
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
    });

    /* Smooth scroll for anchor links */
    const onAnchorClick = (e) => {
      const href = e.currentTarget.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(a => a.addEventListener('click', onAnchorClick));

    /* Scramble "faster" in features title */
    const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@ABCDFGH@#$JHNKF';
    const WORD = 'faster';
    const featTitle = document.querySelector('#features .section-title');
    if (featTitle) {
      featTitle.innerHTML = featTitle.innerHTML.replace(
        /faster/i,
        '<span id="scramble-word" style="color:#25D366;text-shadow:0 0 30px rgba(37,211,102,0.5)">faster</span>'
      );
      function scramble() {
        const el = document.getElementById('scramble-word');
        if (!el) return;
        let iter = 0;
        const total = WORD.length * 2.5;
        clearInterval(el._sc);
        el._sc = setInterval(() => {
          el.textContent = WORD.split('').map((ch, i) => {
            if (i < iter / 2.5) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)].toLowerCase();
          }).join('');
          iter++;
          if (iter > total) { el.textContent = WORD; clearInterval(el._sc); }
        }, 50);
      }
      const scrambleObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { scramble(); scrambleObs.disconnect(); }
      }, { threshold: 0.6 });
      scrambleObs.observe(featTitle);
    }

    /* Parallax scroll — data-parallax elements */
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    let rafParallax = null;
    const onParallaxScroll = () => {
      if (rafParallax) return;
      rafParallax = requestAnimationFrame(() => {
        const sy = window.scrollY;
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.dataset.parallax) || 0.15;
          const rect = el.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const offset = (center - window.innerHeight / 2) * speed;
          el.style.transform = `translateY(${offset}px)`;
        });
        rafParallax = null;
      });
    };
    if (parallaxEls.length) window.addEventListener('scroll', onParallaxScroll, { passive: true });

    return () => {
      revealObs.disconnect();
      dirObs.disconnect();
      countObs.disconnect();
      anchors.forEach(a => a.removeEventListener('click', onAnchorClick));
      if (parallaxEls.length) window.removeEventListener('scroll', onParallaxScroll);
    };
  }, []);

  return null;
}
