
import { useEffect, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import Cursor from '../components/Cursor';
import SolNav from '../components/SolNav';
import PageLoader from '../components/PageLoader';

const isDesktop = window.innerWidth > 768 && !('ontouchstart' in window);

/* ─── Keyframes + page-scoped styles ──────────────────────────────────────── */
const SOL_STYLE = `
  @keyframes solFadeUp     { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
  @keyframes solShimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes solGlowBreath { 0%,100%{box-shadow:0 0 20px rgba(37,211,102,0.10)} 50%{box-shadow:0 0 44px rgba(37,211,102,0.28)} }
  @keyframes solCtaPulse   { 0%,100%{box-shadow:0 0 0 0 rgba(37,211,102,0)} 50%{box-shadow:0 0 18px rgba(37,211,102,0.4)} }
  @keyframes solStatReveal { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }

  /* Icon animations */
  @keyframes solBadgePulse { 0%,100%{transform:scale(1);opacity:0.5} 50%{transform:scale(1.35);opacity:1} }
  @keyframes solSpeedLine  { 0%,100%{stroke-opacity:0} 35%,65%{stroke-opacity:0.85} }
  @keyframes solDoorPulse  { 0%,100%{stroke-opacity:1} 50%{stroke-opacity:0.25} }
  @keyframes solCapDraw    { 0%,10%{stroke-dashoffset:28} 45%,90%{stroke-dashoffset:0} 100%{stroke-dashoffset:28} }
  @keyframes solSteamRise  { 0%,100%{opacity:0;transform:translateY(0)} 35%,65%{opacity:0.8;transform:translateY(-7px)} }
  @keyframes solPlaneRock  { 0%,100%{transform:rotate(-4deg)} 50%{transform:rotate(4deg)} }

  /* Layout */
  .sol-hero {
    min-height: 100vh;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 140px 24px 100px;
    text-align: center; position: relative;
  }
  .sol-hero-label {
    display: inline-block; font-size: 0.73rem; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase; color: #25D366;
    background: rgba(37,211,102,0.07); border: 1px solid rgba(37,211,102,0.22);
    border-radius: 100px; padding: 5px 16px; margin-bottom: 26px;
    animation: solFadeUp 0.7s ease both;
  }
  .sol-hero h1 {
    font-family: 'Space Grotesk', sans-serif;
    font-size: clamp(2.6rem, 6vw, 5rem);
    font-weight: 700; line-height: 1.08; letter-spacing: -0.03em;
    color: #F0F0F0; margin-bottom: 24px; max-width: 820px;
    animation: solFadeUp 0.7s 0.1s ease both;
  }
  .sol-green-word {
    background: linear-gradient(90deg, #25D366 0%, #1DB954 50%, #25D366 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: solShimmer 3s linear infinite;
  }
  .sol-hero-sub {
    font-size: 1.08rem; color: #888; line-height: 1.68; max-width: 540px;
    margin-bottom: 44px; font-family: 'DM Sans', sans-serif;
    animation: solFadeUp 0.7s 0.18s ease both;
  }
  .sol-hero-btns {
    display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
    justify-content: center; animation: solFadeUp 0.7s 0.26s ease both;
  }
  .sol-btn-primary {
    background: #25D366; color: #0a1a0f;
    font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 0.95rem;
    padding: 13px 28px; border-radius: 100px; border: none; cursor: pointer;
    text-decoration: none; display: inline-flex; align-items: center; gap: 7px;
    animation: solCtaPulse 2.5s ease-in-out infinite;
    transition: background 0.2s, transform 0.15s;
  }
  .sol-btn-primary:hover { background: #1fba58; transform: translateY(-2px); animation: none; }
  .sol-btn-ghost {
    background: transparent; color: #aaa;
    font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 0.95rem;
    padding: 13px 28px; border-radius: 100px; border: 1px solid rgba(255,255,255,0.12);
    cursor: pointer; text-decoration: none;
    display: inline-flex; align-items: center; gap: 6px;
    transition: color 0.2s, border-color 0.2s, transform 0.15s;
  }
  .sol-btn-ghost:hover { color: #F0F0F0; border-color: rgba(255,255,255,0.26); transform: translateY(-2px); }

  /* Section headers */
  .sol-section-label {
    display: inline-block; font-size: 0.73rem; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase; color: #25D366;
    background: rgba(37,211,102,0.07); border: 1px solid rgba(37,211,102,0.22);
    border-radius: 100px; padding: 5px 16px; margin-bottom: 18px;
  }
  .sol-section-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    font-weight: 700; letter-spacing: -0.025em; color: #F0F0F0; margin-bottom: 14px;
  }
  .sol-section-sub {
    font-size: 1rem; color: #777; max-width: 500px; margin: 0 auto;
    line-height: 1.66; font-family: 'DM Sans', sans-serif;
  }

  /* Industries */
  .sol-industries {
    padding: 100px 24px; max-width: 1160px; margin: 0 auto;
  }
  .sol-section-header { text-align: center; margin-bottom: 60px; }
  .sol-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px;
  }
  @media (max-width: 900px) { .sol-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 560px) { .sol-grid { grid-template-columns: 1fr; } }

  .sol-card {
    background: rgba(255,255,255,0.028); border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px; padding: 32px 28px; position: relative; overflow: hidden;
    transition: transform 0.22s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    cursor: default;
  }
  .sol-card::before {
    content: ''; position: absolute; inset: 0; border-radius: 20px;
    background: linear-gradient(135deg, rgba(37,211,102,0.045) 0%, transparent 55%);
    opacity: 0; transition: opacity 0.3s; pointer-events: none;
  }
  .sol-card:hover {
    border-color: rgba(37,211,102,0.32); transform: translateY(-6px);
    box-shadow: 0 14px 52px rgba(37,211,102,0.09), 0 2px 16px rgba(0,0,0,0.32);
  }
  .sol-card:hover::before { opacity: 1; }

  .sol-icon-box {
    width: 58px; height: 58px;
    background: rgba(37,211,102,0.07); border: 1px solid rgba(37,211,102,0.18);
    border-radius: 16px; display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px; transition: background 0.25s, box-shadow 0.25s;
  }
  .sol-icon-box svg { width: 28px; height: 28px; }
  .sol-card:hover .sol-icon-box {
    background: rgba(37,211,102,0.12);
    box-shadow: 0 0 22px rgba(37,211,102,0.22);
  }
  .sol-card-name {
    font-family: 'Space Grotesk', sans-serif; font-size: 1.12rem; font-weight: 700;
    color: #F0F0F0; margin-bottom: 10px; letter-spacing: -0.01em;
  }
  .sol-card-desc {
    font-size: 0.88rem; color: #888; line-height: 1.62; margin-bottom: 18px;
    font-family: 'DM Sans', sans-serif;
  }
  .sol-tags { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 18px; }
  .sol-tag {
    font-size: 0.7rem; font-weight: 500; font-family: 'DM Sans', sans-serif;
    color: #25D366; border: 1px solid rgba(37,211,102,0.26); border-radius: 100px;
    padding: 3px 10px; letter-spacing: 0.02em; background: rgba(37,211,102,0.04);
  }
  .sol-card-stat {
    font-size: 0.79rem; color: #555; font-family: 'DM Sans', sans-serif;
    margin-bottom: 18px; display: flex; align-items: center; gap: 7px;
  }
  .sol-card-stat::before {
    content: ''; display: inline-block; width: 5px; height: 5px;
    background: #25D366; border-radius: 50%; flex-shrink: 0;
  }
  .sol-card-cta {
    font-size: 0.84rem; font-weight: 500; color: #25D366;
    font-family: 'DM Sans', sans-serif; display: inline-flex; align-items: center;
    gap: 5px; opacity: 0.65; transition: opacity 0.2s, gap 0.2s; cursor: pointer;
  }
  .sol-card:hover .sol-card-cta { opacity: 1; gap: 9px; }

  /* Scenario strip */
  .sol-strip-section { padding: 80px 0 100px; overflow: hidden; }
  .sol-strip-header { text-align: center; margin-bottom: 44px; padding: 0 24px; }
  .sol-strip-track {
    display: flex; gap: 18px; padding: 12px 48px 24px;
    overflow-x: auto; -webkit-overflow-scrolling: touch;
    scrollbar-width: none; cursor: grab; user-select: none;
  }
  .sol-strip-track::-webkit-scrollbar { display: none; }
  .sol-strip-track.grabbing { cursor: grabbing; }
  .sol-strip-card {
    flex: 0 0 268px; background: rgba(255,255,255,0.023);
    border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; padding: 22px 20px;
    transition: border-color 0.22s, transform 0.22s;
  }
  .sol-strip-card:hover { border-color: rgba(37,211,102,0.22); transform: translateY(-3px); }
  .sol-strip-icon {
    width: 36px; height: 36px; background: rgba(37,211,102,0.06);
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    margin-bottom: 13px;
  }
  .sol-strip-icon svg { width: 18px; height: 18px; }
  .sol-strip-title {
    font-family: 'Space Grotesk', sans-serif; font-size: 0.88rem; font-weight: 600;
    color: #D0D0D0; margin-bottom: 8px; letter-spacing: -0.01em;
  }
  .sol-strip-msg {
    font-size: 0.8rem; color: #666; line-height: 1.55; font-family: 'DM Sans', sans-serif;
  }
  .sol-strip-badge {
    display: inline-block; font-size: 0.7rem; font-weight: 600; color: #25D366;
    background: rgba(37,211,102,0.08); border-radius: 100px; padding: 2px 9px; margin-top: 12px;
  }

  /* Stats */
  .sol-stats-wrap { padding: 80px 24px 100px; }
  .sol-stats-inner { max-width: 860px; margin: 0 auto; text-align: center; }
  .sol-stats-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; margin-top: 52px;
  }
  @media (max-width: 680px) { .sol-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; } }
  .sol-stat-item { opacity: 0; transform: translateY(16px); }
  .sol-stat-item.s-visible { animation: solStatReveal 0.55s ease-out forwards; }
  .sol-stat-num {
    font-family: 'Space Grotesk', sans-serif; font-size: 2.8rem; font-weight: 700;
    color: #25D366; letter-spacing: -0.04em; line-height: 1; margin-bottom: 9px;
  }
  .sol-stat-lbl {
    font-size: 0.86rem; color: #555; font-family: 'DM Sans', sans-serif;
  }

  /* Bottom CTA */
  .sol-cta-wrap { padding: 60px 24px 120px; text-align: center; }
  .sol-cta-card {
    max-width: 720px; margin: 0 auto;
    background: rgba(37,211,102,0.035); border: 1px solid rgba(37,211,102,0.14);
    border-radius: 28px; padding: 64px 48px;
    position: relative; overflow: hidden;
    animation: solGlowBreath 4.5s ease-in-out infinite;
  }
  .sol-cta-card::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 0%, rgba(37,211,102,0.07) 0%, transparent 65%);
    pointer-events: none;
  }
  .sol-cta-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 700;
    letter-spacing: -0.025em; color: #F0F0F0; margin-bottom: 14px; position: relative;
  }
  .sol-cta-sub {
    font-size: 0.96rem; color: #888; line-height: 1.68; max-width: 480px;
    margin: 0 auto 36px; font-family: 'DM Sans', sans-serif; position: relative;
  }

  /* Scroll reveal */
  .sol-reveal {
    opacity: 0; transform: translateY(28px);
    transition: opacity 0.62s ease, transform 0.62s ease;
  }
  .sol-reveal.s-visible { opacity: 1; transform: translateY(0); }

`;

/* ─── Industry Icons ──────────────────────────────────────────────────────── */
const S = { fill: 'none', stroke: '#25D366', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round' };

function IconEcommerce() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <circle cx="9" cy="21" r="1"/>
      <circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      <circle cx="20.5" cy="5.5" r="2.5" strokeWidth="1.3"
        style={{ transformOrigin: '20.5px 5.5px', animation: 'solBadgePulse 2s ease-in-out infinite' }}/>
    </svg>
  );
}

function IconLogistics() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <rect x="1" y="3" width="15" height="13"/>
      <path d="M16 8h4l3 3v5h-7V8z"/>
      <circle cx="5.5" cy="18.5" r="2.5"/>
      <circle cx="18.5" cy="18.5" r="2.5"/>
      <line x1="0" y1="7" x2="3" y2="7" strokeWidth="1.3"
        style={{ animation: 'solSpeedLine 2.4s ease-in-out infinite 0s' }}/>
      <line x1="0" y1="10" x2="2" y2="10" strokeWidth="1.3"
        style={{ animation: 'solSpeedLine 2.4s ease-in-out infinite 0.35s' }}/>
    </svg>
  );
}

function IconRealEstate() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <path d="M9 22V12h6v10"
        style={{ animation: 'solDoorPulse 2.8s ease-in-out infinite' }}/>
    </svg>
  );
}

function IconEducation() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"
        strokeDasharray="28" strokeDashoffset="28"
        style={{ animation: 'solCapDraw 3.5s ease-in-out infinite' }}/>
    </svg>
  );
}

function IconRestaurant() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      <line x1="6"  y1="1" x2="6"  y2="4" style={{ animation: 'solSteamRise 2.2s ease-in-out infinite 0s' }}/>
      <line x1="10" y1="1" x2="10" y2="4" style={{ animation: 'solSteamRise 2.2s ease-in-out infinite 0.45s' }}/>
      <line x1="14" y1="1" x2="14" y2="4" style={{ animation: 'solSteamRise 2.2s ease-in-out infinite 0.9s' }}/>
    </svg>
  );
}

function IconTravel() {
  return (
    <svg viewBox="0 0 24 24" {...S}
      style={{ transformOrigin: '12px 12px', animation: 'solPlaneRock 3s ease-in-out infinite' }}>
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19 4c-2 0-4 2-3.5 3.5L12 11 4.8 7.2a1 1 0 0 0-1.1.1L2 9l7 4-2 2.5L5 16l2 1 1 2 1.5-2 2.5-2 4 7 1.7-1.7a1 1 0 0 0 .1-1.1z"/>
    </svg>
  );
}

/* ─── Data ────────────────────────────────────────────────────────────────── */
const INDUSTRIES = [
  {
    Icon: IconEcommerce, name: 'E-Commerce', slug: 'ecommerce',
    desc: 'Recover abandoned carts, confirm COD orders, and send real-time shipping updates — all over WhatsApp.',
    tags: ['Cart Recovery', 'Order Tracking', 'COD Confirm'],
    stat: 'Avg. 3× higher cart recovery rate',
  },
  {
    Icon: IconLogistics, name: 'Logistics & Delivery', slug: 'logistics',
    desc: 'Keep customers informed at every milestone. Dispatch alerts, POD collection, and driver coordination — automated.',
    tags: ['Delivery Alerts', 'Live Tracking', 'POD Collect'],
    stat: '40% fewer inbound "Where is my parcel?" calls',
  },
  {
    Icon: IconRealEstate, name: 'Real Estate', slug: 'real-estate',
    desc: 'Qualify leads, schedule site visits, and share property listings with images and virtual tours via WhatsApp.',
    tags: ['Lead Qualify', 'Site Visit Booking', 'Catalog Share'],
    stat: '2× more qualified leads per agent',
  },
  {
    Icon: IconEducation, name: 'Education', slug: 'education',
    desc: 'Automate admission inquiries, send class reminders, collect fees, and run parent communication — effortlessly.',
    tags: ['Admissions', 'Reminders', 'Fee Payments'],
    stat: '91% attendance confirmation rate',
  },
  {
    Icon: IconRestaurant, name: 'Restaurants & F&B', slug: 'restaurants',
    desc: 'Accept reservations, share daily menus, send order confirmations, and collect feedback in one WhatsApp thread.',
    tags: ['Reservations', 'Menu Sharing', 'Feedback'],
    stat: 'Zero no-shows with automated reminders',
  },
  {
    Icon: IconTravel, name: 'Travel & Hospitality', slug: 'travel',
    desc: 'Send booking confirmations, itinerary PDFs, proactive delay alerts, and handle last-minute support — 24/7.',
    tags: ['Booking Confirm', 'Itinerary', 'Delay Alerts'],
    stat: '100% proactive passenger reach on disruptions',
  },
];

const SCENARIOS = [
  {
    title: 'Order Status Query',
    msg: 'Customer texts "Where is my order?" at 2 AM — bot replies with live tracking link in under 2 seconds.',
    badge: 'Resolved in 1.8s',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    ),
  },
  {
    title: 'Abandoned Cart Recovery',
    msg: 'Cart abandoned for 45 min → personalised WhatsApp sent with product image and one-click link → customer buys.',
    badge: '23% recovered',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
        <polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
  },
  {
    title: 'Property Lead Capture',
    msg: '"Tell me about 2BHK in downtown" → bot shares 3 listings with images, price, and visit booking button.',
    badge: '47 leads/day',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    title: 'Class Reminders',
    msg: 'Reminder broadcast sent to 240 enrolled students one hour before class — attendance confirmations tracked automatically.',
    badge: '91% showed up',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
  },
  {
    title: 'Table Reservation',
    msg: '"Table for 4 at 8 PM Friday" → confirmed instantly via bot, reminder sent 1 hour before, feedback collected after.',
    badge: 'Zero no-shows',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      </svg>
    ),
  },
  {
    title: 'Flight Delay Alert',
    msg: 'Flight delayed by 2 hours → all 186 passengers notified proactively on WhatsApp with rebooking options.',
    badge: '100% reached',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19 4c-2 0-4 2-3.5 3.5L12 11 4.8 7.2a1 1 0 0 0-1.1.1L2 9l7 4-2 2.5L5 16l2 1 1 2 1.5-2 2.5-2 4 7 1.7-1.7a1 1 0 0 0 .1-1.1z"/>
      </svg>
    ),
  },
  {
    title: 'COD Verification',
    msg: 'Cash-on-delivery order placed → WhatsApp confirmation sent with order details → customer replies "Confirm" → dispatched.',
    badge: '99% confirmed',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
  },
];

const STATS = [
  { num: 98,   suffix: '%',  label: 'Open Rate'       },
  { num: 3,    suffix: '×',  label: 'Faster Response' },
  { num: 500,  suffix: '+',  label: 'Businesses'      },
  { num: 10,   suffix: 'k+', label: 'Daily Messages'  },
];

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function Solutions() {
  useLayoutEffect(() => {
    document.body.style.overflow = '';
    document.body.classList.add('hero-ready');
    const l = window.__lenis;
    if (l) l.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    /* Scroll reveal */
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('s-visible'); revealObs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.sol-reveal').forEach(el => revealObs.observe(el));

    /* 3D tilt on cards */
    document.querySelectorAll('.sol-card').forEach(card => {
      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`;
      };
      const onLeave = () => { card.style.transform = ''; };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
    });

    /* Drag-to-scroll strip */
    const track = document.querySelector('.sol-strip-track');
    if (track) {
      let isDown = false, startX, scrollLeft;
      const down = (e) => { isDown = true; track.classList.add('grabbing'); startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; };
      const up   = () => { isDown = false; track.classList.remove('grabbing'); };
      const move = (e) => {
        if (!isDown) return; e.preventDefault();
        track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.5;
      };
      track.addEventListener('mousedown', down);
      track.addEventListener('mouseleave', up);
      track.addEventListener('mouseup', up);
      track.addEventListener('mousemove', move);
    }

    /* Count-up stats */
    const countUp = (el, target, suffix, dur = 1500) => {
      let t0 = null;
      const step = (ts) => {
        if (!t0) t0 = ts;
        const p = Math.min((ts - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(ease * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(step);
    };
    const statsGrid = document.querySelector('.sol-stats-grid');
    if (statsGrid) {
      const statsObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          document.querySelectorAll('.sol-stat-item').forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('s-visible');
              const numEl = item.querySelector('.sol-stat-num');
              if (numEl) countUp(numEl, +item.dataset.target, item.dataset.suffix);
            }, i * 130);
          });
          statsObs.disconnect();
        }
      }, { threshold: 0.4 });
      statsObs.observe(statsGrid);
    }

    return () => { revealObs.disconnect(); };
  }, []);

  return (
    <>
      <PageLoader />
      <style>{SOL_STYLE}</style>
      {isDesktop && <Cursor />}

      {/* Background orbs */}
      <div id="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb-1"/>
        <div className="bg-orb bg-orb-2"/>
        <div className="bg-orb bg-orb-3"/>
        <div className="bg-orb bg-orb-4"/>
      </div>

      <SolNav />

      <main style={{ position: 'relative', zIndex: 1 }}>

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="sol-hero">
          <span className="sol-hero-label">Built for Every Industry</span>
          <h1>
            Nexvox works for<br />
            <span className="sol-green-word">your industry</span>
          </h1>
          <p className="sol-hero-sub">
            From retail to logistics, our WhatsApp platform adapts to how your customers communicate.
            Pick your industry and see Nexvox in action.
          </p>
          <div className="sol-hero-btns">
            <a href="#industries" className="sol-btn-primary"
              onClick={e => { e.preventDefault(); document.getElementById('industries')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Explore industries
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
            </a>
            <Link to="/#pricing" className="sol-btn-ghost">
              Book a Demo
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>
        </section>

        {/* ── Industries Grid ───────────────────────────────────────────────── */}
        <section id="industries" className="sol-industries">
          <div className="sol-section-header sol-reveal">
            <span className="sol-section-label">Industries</span>
            <h2 className="sol-section-title">One platform. Every vertical.</h2>
            <p className="sol-section-sub">
              Nexvox ships pre-configured playbooks for the most demanding WhatsApp use cases across six industries.
            </p>
          </div>
          <div className="sol-grid">
            {INDUSTRIES.map(({ Icon, name, slug, desc, tags, stat }) => (
              <article key={name} className="sol-card sol-reveal"
                onClick={() => window.location.href = `/solutions/${slug}`}
                style={{ cursor: 'pointer' }}>
                <div className="sol-icon-box"><Icon /></div>
                <h3 className="sol-card-name">{name}</h3>
                <p className="sol-card-desc">{desc}</p>
                <div className="sol-tags">{tags.map(t => <span key={t} className="sol-tag">{t}</span>)}</div>
                <p className="sol-card-stat">{stat}</p>
                <Link to={`/solutions/${slug}`} className="sol-card-cta"
                  onClick={e => e.stopPropagation()}>
                  See how it works
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ── Scenario strip ───────────────────────────────────────────────── */}
        <section className="sol-strip-section">
          <div className="sol-strip-header sol-reveal">
            <span className="sol-section-label">Real Conversations</span>
            <h2 className="sol-section-title">One platform, every conversation</h2>
            <p className="sol-section-sub">Drag to explore how Nexvox handles real-world scenarios across industries.</p>
          </div>
          <div className="sol-strip-track">
            {SCENARIOS.map(({ title, msg, badge, icon }) => (
              <div key={title} className="sol-strip-card">
                <div className="sol-strip-icon">{icon}</div>
                <p className="sol-strip-title">{title}</p>
                <p className="sol-strip-msg">{msg}</p>
                <span className="sol-strip-badge">{badge}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Stats ─────────────────────────────────────────────────────────── */}
        <section className="sol-stats-wrap">
          <div className="sol-stats-inner">
            <div className="sol-reveal">
              <span className="sol-section-label">By the Numbers</span>
              <h2 className="sol-section-title">Results that speak for themselves</h2>
              <p className="sol-section-sub">Across every industry, businesses using Nexvox see faster resolution times and higher engagement.</p>
            </div>
            <div className="sol-stats-grid">
              {STATS.map(({ num, suffix, label }, i) => (
                <div key={label} className="sol-stat-item" data-target={num} data-suffix={suffix}
                  style={{ animationDelay: `${i * 0.13}s` }}>
                  <div className="sol-stat-num">{num}{suffix}</div>
                  <div className="sol-stat-lbl">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ───────────────────────────────────────────────────── */}
        <section className="sol-cta-wrap">
          <div className="sol-cta-card sol-reveal">
            <h2 className="sol-cta-title">Every industry.<br />One platform.</h2>
            <p className="sol-cta-sub">
              Stop juggling tools. Nexvox handles WhatsApp support, marketing, and automation for any business type — out of the box.
            </p>
            <Link to="/#pricing" className="sol-btn-primary" style={{ margin: '0 auto', display: 'inline-flex', position: 'relative' }}>
              Book a Demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>
        </section>

      </main>

      <footer style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.85rem', color: '#444', fontFamily: "'DM Sans', sans-serif" }}>© 2025 Nexvox. All rights reserved.</p>
      </footer>
    </>
  );
}
