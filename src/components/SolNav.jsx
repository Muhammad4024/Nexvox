
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { INDUSTRY_META } from '../data/industriesData';

const NAV_STYLE = `
  .sol-nav {
    position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
    z-index: 1000; width: calc(100% - 48px); max-width: 1100px;
    background: rgba(22,22,26,0.55); backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.13); border-radius: 100px;
    padding: 0 24px; display: flex; align-items: center;
    justify-content: space-between; height: 58px;
    transition: background 0.3s, box-shadow 0.3s, border-color 0.3s;
  }
  .sol-nav.scrolled {
    background: rgba(22,22,26,0.92); border-color: rgba(255,255,255,0.10);
    box-shadow: 0 8px 40px rgba(0,0,0,0.35);
  }
  .sol-nav-links {
    display: flex; align-items: center; gap: 2px; list-style: none; position: relative;
  }
  .sol-nav-links > li > a,
  .sol-nav-plain {
    font-size: 0.875rem; font-weight: 500; color: #999;
    padding: 6px 13px; border-radius: 100px; transition: color 0.2s;
    text-decoration: none; display: block;
  }
  .sol-nav-links > li > a:hover,
  .sol-nav-plain:hover { color: #F0F0F0; }
  .sol-nav-links > li > a.sol-active { color: #F0F0F0; background: rgba(255,255,255,0.09); }
  .sol-nav-actions { display: flex; align-items: center; gap: 8px; }
  .sol-nav-login {
    font-size: 0.875rem; font-weight: 500; color: #aaa; padding: 8px 14px;
    border-radius: 100px; transition: color 0.2s; text-decoration: none;
  }
  .sol-nav-login:hover { color: #F0F0F0; }
  .sol-nav-cta {
    background: transparent; border: 1px solid rgba(37,211,102,0.5); color: #25D366;
    font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 0.875rem;
    padding: 8px 20px; border-radius: 100px; cursor: pointer; text-decoration: none;
    display: inline-block; transition: background 0.2s, box-shadow 0.2s, color 0.2s;
    animation: navBtnPulse 2.5s ease-in-out infinite;
  }
  .sol-nav-cta:hover {
    background: rgba(37,211,102,0.1); box-shadow: 0 0 20px rgba(37,211,102,0.3);
    color: #fff; animation: none;
  }

  /* ── Dropdown ── */
  .sol-nav-dropdown-li { position: relative; list-style: none; }
  .sol-nav-dropdown-trigger {
    font-size: 0.875rem; font-weight: 500; color: #999;
    padding: 6px 13px; border-radius: 100px;
    display: flex; align-items: center; gap: 4px;
    cursor: default; transition: color 0.2s; user-select: none;
  }
  .sol-nav-dropdown-li:hover .sol-nav-dropdown-trigger { color: #F0F0F0; }
  .sol-nav-dropdown-trigger svg {
    transition: transform 0.22s ease;
  }
  .sol-nav-dropdown-li:hover .sol-nav-dropdown-trigger svg {
    transform: rotate(180deg);
  }

  .sol-nav-dropdown-menu {
    visibility: hidden; opacity: 0;
    position: absolute; top: calc(100% + 18px); left: 50%;
    transform: translateX(-50%) translateY(8px);
    transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s;
    background: rgba(17,17,20,0.98); border: 1px solid rgba(255,255,255,0.10);
    border-radius: 20px; padding: 10px; width: 340px;
    backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
    box-shadow: 0 24px 64px rgba(0,0,0,0.55); z-index: 200;
  }
  .sol-nav-dropdown-li:hover .sol-nav-dropdown-menu {
    visibility: visible; opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  .sol-nav-dropdown-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 4px;
  }
  .sol-nav-dropdown-item {
    display: flex; flex-direction: column; gap: 2px;
    padding: 10px 12px; border-radius: 12px;
    text-decoration: none; transition: background 0.14s;
  }
  .sol-nav-dropdown-item:hover { background: rgba(255,255,255,0.07); }
  .sol-nav-dropdown-item.sol-active-item { background: rgba(37,211,102,0.07); }
  .sol-nav-dropdown-name {
    font-size: 0.82rem; font-weight: 600; color: #C8C8C8; line-height: 1.2;
    font-family: 'DM Sans', sans-serif;
  }
  .sol-nav-dropdown-desc {
    font-size: 0.71rem; color: #555; font-family: 'DM Sans', sans-serif; line-height: 1.4;
  }
  .sol-nav-dropdown-item:hover .sol-nav-dropdown-name { color: #F0F0F0; }
  .sol-nav-dropdown-item:hover .sol-nav-dropdown-desc { color: #888; }
  .sol-nav-dropdown-item.sol-active-item .sol-nav-dropdown-name { color: #25D366; }
  .sol-nav-dropdown-footer {
    border-top: 1px solid rgba(255,255,255,0.07); margin-top: 8px; padding-top: 8px;
    text-align: center;
  }
  .sol-nav-dropdown-footer a {
    font-size: 0.79rem; font-weight: 500; color: #25D366; text-decoration: none;
    padding: 6px 12px; display: inline-block; border-radius: 8px;
    transition: background 0.14s;
  }
  .sol-nav-dropdown-footer a:hover { background: rgba(37,211,102,0.08); }

  @media (max-width: 820px) { .sol-nav-links { display: none; } }
`;

let styleInjected = false;

export default function SolNav() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!styleInjected) {
      const tag = document.createElement('style');
      tag.textContent = NAV_STYLE;
      document.head.appendChild(tag);
      styleInjected = true;
    }

    const nav = document.getElementById('sol-nav');
    const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="sol-nav" className="sol-nav">
      <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
        <img src="/nexvox-logo.svg" alt="Nexvox"
          style={{ height: '36px', width: 'auto', mixBlendMode: 'screen' }} />
      </Link>

      <ul className="sol-nav-links">
        <li><Link to="/#features">Features</Link></li>
        <li><Link to="/#showcase">Product</Link></li>
        <li><Link to="/#how-it-works">How It Works</Link></li>
        <li><Link to="/#pricing">Pricing</Link></li>

        <li className="sol-nav-dropdown-li">
          <span className="sol-nav-dropdown-trigger">
            Solutions
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </span>
          <div className="sol-nav-dropdown-menu">
            <div className="sol-nav-dropdown-grid">
              {INDUSTRY_META.map(ind => (
                <Link
                  key={ind.slug}
                  to={`/solutions/${ind.slug}`}
                  className={`sol-nav-dropdown-item${pathname === `/solutions/${ind.slug}` ? ' sol-active-item' : ''}`}
                >
                  <span className="sol-nav-dropdown-name">{ind.name}</span>
                  <span className="sol-nav-dropdown-desc">{ind.nav_desc}</span>
                </Link>
              ))}
            </div>
            <div className="sol-nav-dropdown-footer">
              <Link to="/solutions">All Solutions →</Link>
            </div>
          </div>
        </li>
      </ul>

      <div className="sol-nav-actions">
        <a href="https://app.nexvox.co/" target="_blank" rel="noopener noreferrer"
          className="sol-nav-login">Login</a>
        <Link to="/#pricing" className="sol-nav-cta">Buy Now</Link>
      </div>
    </nav>
  );
}
