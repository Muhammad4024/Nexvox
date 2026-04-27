import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import Cursor from '../components/Cursor';

const isDesktop = window.innerWidth > 768 && !('ontouchstart' in window);

export default function FeatureLayout({ children }) {
  useLayoutEffect(() => {
    // Runs synchronously before browser paint — ensures scroll and overflow
    // are correct before the user ever sees the page.
    document.body.style.overflow = '';
    document.body.classList.add('hero-ready');
    // 'instant' bypasses html { scroll-behavior: smooth } — otherwise the
    // browser animates from the home page scroll position and user sees black.
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      {isDesktop && <Cursor />}

      {/* Background Orbs */}
      <div id="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
        <div className="bg-orb bg-orb-4"></div>
        <div className="bg-orb bg-orb-5"></div>
        <div className="bg-orb bg-orb-6"></div>
      </div>

      {/* Navbar */}
      <nav style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: 'calc(100% - 48px)',
        maxWidth: '1100px',
        background: 'rgba(8,8,8,0.7)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '100px',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '58px',
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="/nexvox-logo.svg" alt="Nexvox" style={{ height: '36px', width: 'auto', mixBlendMode: 'screen' }} />
        </Link>
        <Link
          to="/#features"
          style={{ fontSize: '0.875rem', fontWeight: 500, color: '#aaa', display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 18px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px', transition: 'color 0.2s, border-color 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#F0F0F0'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = '#aaa'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Features
        </Link>
      </nav>

      <main style={{ position: 'relative', zIndex: 1 }}>{children}</main>

      <footer style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.85rem', color: '#444', fontFamily: "'DM Sans', sans-serif" }}>© 2025 Nexvox. All rights reserved.</p>
      </footer>
    </>
  );
}
