const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/nexvox.co',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4.5"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61566690884706',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/NexvoxCo',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'Threads',
    href: 'https://www.threads.com/@nexvox.co',
    icon: (
      <svg width="18" height="18" viewBox="0 0 192 192" fill="currentColor">
        <path d="M141.537 88.988a66.667 66.667 0 0 0-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1h-.34c-14.986 0-27.449 6.396-35.12 18.036l13.779 9.452c5.73-8.695 14.724-10.548 21.347-10.548h.23c8.249.053 14.474 2.452 18.502 7.129 2.932 3.405 4.893 8.111 5.864 14.05-7.314-1.243-15.224-1.626-23.68-1.14-23.82 1.371-39.134 15.264-38.105 34.568.522 9.792 5.4 18.216 13.735 23.719 7.047 4.652 16.124 6.927 25.557 6.412 12.458-.683 22.231-5.436 29.049-14.127 5.178-6.6 8.453-15.153 9.899-25.93 5.937 3.583 10.337 8.298 12.767 13.966 4.132 9.635 4.373 25.468-8.546 38.376-11.319 11.308-24.925 16.2-45.488 16.351-22.809-.169-40.06-7.484-51.275-21.742C35.236 148.034 29.808 128.75 29.606 104c.202-24.75 5.63-44.034 16.134-57.342C56.954 32.625 74.204 25.31 97.013 25.141c22.975.17 40.526 7.52 52.171 21.847 5.71 7.026 10.015 15.861 12.853 26.162l19.147-5.308c-3.44-12.68-8.853-23.606-16.219-32.668C148.096 16.443 126.262 7.031 97.129 6.839h-.238C67.755 7.03 46.165 16.478 31.661 34.916 18.755 51.01 12.097 73.84 11.874 102.457v.09c.223 28.617 6.881 51.447 19.787 67.541 14.504 18.438 36.094 27.886 64.172 28.078h.234c25.96-.173 44.354-6.708 57.848-21.189 18.963-18.945 18.392-42.692 12.142-57.27-4.484-10.454-13.033-18.945-24.52-24.709zm-45.24 42.981c-9.44.527-19.286-3.953-19.75-12.09-.344-6.542 4.949-13.856 21.112-14.765 1.966-.113 3.895-.169 5.79-.169 6.235 0 12.068.606 17.371 1.765-.982 24.702-14.586 24.957-24.523 25.259z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/nexvox-co',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
];

const COMPARE = [
  { label: 'Nexvox vs Wati',       to: '/compare/nexvox-vs-wati' },
  { label: 'Nexvox vs Respond.io', to: '/compare/nexvox-vs-respond-io' },
  { label: 'Nexvox vs AiSensy',    to: '/compare/nexvox-vs-aisensy' },
  { label: 'Nexvox vs Interakt',   to: '/compare/nexvox-vs-interakt' },
  { label: 'Nexvox vs Twilio',     to: '/compare/nexvox-vs-twilio' },
];

import { Link } from 'react-router-dom';

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">

        {/* Top row */}
        <div className="footer-top">
          {/* Left: logo + nav */}
          <div className="footer-left">
            <div className="footer-logo">
              <img src="/nexvox-logo.svg" alt="Nexvox" />
            </div>
            <ul className="footer-nav">
              <li><a href="#features" onClick={e => { e.preventDefault(); scrollTo('features'); }}>Features</a></li>
              <li><a href="#showcase" onClick={e => { e.preventDefault(); scrollTo('showcase'); }}>Product</a></li>
              <li><a href="#pricing" onClick={e => { e.preventDefault(); scrollTo('pricing'); }}>Pricing</a></li>
              <li><a href="#how-it-works" onClick={e => { e.preventDefault(); scrollTo('how-it-works'); }}>How It Works</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>

          {/* Right: Compare column */}
          <div className="footer-compare">
            <p className="footer-compare-heading">Compare</p>
            <ul className="footer-compare-list">
              {COMPARE.map(item => (
                <li key={item.label}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Nexvox. All rights reserved.</p>
          <div className="footer-socials">
            {SOCIALS.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="footer-social-btn"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
