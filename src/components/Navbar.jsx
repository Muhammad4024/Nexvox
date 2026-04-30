
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { INDUSTRY_META } from '../data/industriesData';

export default function Navbar() {
  useEffect(() => {
    const nav = document.getElementById('navbar');
    // Only section-level links (with data-section) participate in indicator
    const sectionLinks = document.querySelectorAll('.nav-links a[data-section]');
    const indicator = document.getElementById('nav-indicator');
    const navLinksEl = document.getElementById('nav-links');

    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });

    function moveIndicator(link) {
      if (!indicator || !navLinksEl) return;
      const linkRect = link.getBoundingClientRect();
      const navRect = navLinksEl.getBoundingClientRect();
      indicator.style.left = (linkRect.left - navRect.left) + 'px';
      indicator.style.width = linkRect.width + 'px';
    }

    const sections = ['features', 'showcase', 'how-it-works', 'pricing'];
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          sectionLinks.forEach(link => {
            const isActive = link.dataset.section === id;
            link.classList.toggle('active', isActive);
            if (isActive) moveIndicator(link);
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    // Only intercept hash links — route links navigate normally
    sectionLinks.forEach(link => {
      link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (!href?.startsWith('#')) return;
        e.preventDefault();
        const id = href.slice(1);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });

    sectionLinks.forEach(link => link.addEventListener('mouseenter', () => moveIndicator(link)));
    if (navLinksEl) {
      navLinksEl.addEventListener('mouseleave', () => {
        const activeLink = document.querySelector('.nav-links a.active');
        if (activeLink) moveIndicator(activeLink);
      });
    }

    const navCta = document.getElementById('nav-cta');
    const ctaBanner = document.getElementById('cta-banner');
    if (navCta && ctaBanner) {
      navCta.addEventListener('click', () =>
        ctaBanner.scrollIntoView({ behavior: 'smooth' })
      );
    }

    // Burger menu
    const burger = document.getElementById('nav-burger');
    const mobileMenu = document.getElementById('nav-mobile-menu');
    let menuOpen = false;

    function closeMobileMenu() {
      menuOpen = false;
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (burger && mobileMenu) {
      burger.addEventListener('click', () => {
        menuOpen = !menuOpen;
        burger.classList.toggle('open', menuOpen);
        mobileMenu.classList.toggle('open', menuOpen);
        document.body.style.overflow = menuOpen ? 'hidden' : '';
      });

      const closeBtn = document.getElementById('nav-mobile-close');
      if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);

      mobileMenu.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
          e.preventDefault();
          closeMobileMenu();
          const id = a.getAttribute('href').slice(1);
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      });

      // Close mobile menu when a Link (route link) is clicked
      mobileMenu.querySelectorAll('a:not([href^="#"])').forEach(a => {
        a.addEventListener('click', closeMobileMenu);
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <>
      <nav id="navbar">
        <div className="nav-logo">
          <img src="/nexvox-logo.svg" alt="Nexvox" />
        </div>

        <ul className="nav-links" id="nav-links">
          <div className="nav-indicator" id="nav-indicator"></div>
          <li><a href="#features" data-section="features">Features</a></li>
          <li><a href="#showcase" data-section="showcase">Product</a></li>
          <li><a href="#how-it-works" data-section="how-it-works">How It Works</a></li>
          <li><a href="#pricing" data-section="pricing">Pricing</a></li>

          {/* Solutions dropdown */}
          <li className="nav-dropdown-li">
            <span className="nav-dropdown-trigger">
              Solutions
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </span>
            <div className="nav-dropdown">
              <div className="nav-dropdown-grid">
                {INDUSTRY_META.map(ind => (
                  <Link key={ind.slug} to={`/solutions/${ind.slug}`}
                    className="nav-dropdown-item">
                    <span className="nav-dropdown-name">{ind.name}</span>
                    <span className="nav-dropdown-desc">{ind.nav_desc}</span>
                  </Link>
                ))}
              </div>
              <div className="nav-dropdown-footer">
                <Link to="/solutions">All Solutions →</Link>
              </div>
            </div>
          </li>
        </ul>

        <div className="nav-actions">
          <a href="https://app.nexvox.co/" target="_blank" rel="noopener noreferrer"
            className="nav-login">Login</a>
          <button className="nav-cta" id="nav-cta">Buy Now</button>
        </div>
        <button className="nav-burger" id="nav-burger" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div id="nav-mobile-menu">
        <button id="nav-mobile-close" aria-label="Close menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <a href="#features">Features</a>
        <a href="#showcase">Product</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#pricing">Pricing</a>

        {/* Solutions section in mobile menu */}
        <div className="nav-mobile-sol-label">Solutions</div>
        <div className="nav-mobile-sol-grid">
          {INDUSTRY_META.map(ind => (
            <Link key={ind.slug} to={`/solutions/${ind.slug}`}
              className="nav-mobile-sol-item">
              {ind.name}
            </Link>
          ))}
        </div>

        <div className="nav-mobile-actions">
          <a href="https://app.nexvox.co/" target="_blank" rel="noopener noreferrer"
            className="nav-mobile-login">Login</a>
          <a href="#pricing" className="nav-mobile-cta">Buy Now</a>
        </div>
      </div>
    </>
  );
}
