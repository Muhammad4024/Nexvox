
import { useEffect, useLayoutEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Cursor from '../components/Cursor';
import SolNav from '../components/SolNav';
import PageLoader from '../components/PageLoader';
import { INDUSTRIES, INDUSTRY_META } from '../data/industriesData';

const isDesktop = window.innerWidth > 768 && !('ontouchstart' in window);

/* ─── keyframes + layout styles ──────────────────────────────────────────── */
const IND_STYLE = `
  @keyframes indFadeUp     { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes indShimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes indGlowBreath { 0%,100%{box-shadow:0 0 22px rgba(37,211,102,0.10)} 50%{box-shadow:0 0 48px rgba(37,211,102,0.28)} }
  @keyframes indCtaPulse   { 0%,100%{box-shadow:0 0 0 0 rgba(37,211,102,0)} 50%{box-shadow:0 0 20px rgba(37,211,102,0.4)} }
  @keyframes indStatReveal { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes indIconBadge  { 0%,100%{transform:scale(1);opacity:0.5} 50%{transform:scale(1.35);opacity:1} }
  @keyframes indSpeedLine  { 0%,100%{stroke-opacity:0} 35%,65%{stroke-opacity:0.85} }
  @keyframes indDoorPulse  { 0%,100%{stroke-opacity:1} 50%{stroke-opacity:0.25} }
  @keyframes indCapDraw    { 0%,10%{stroke-dashoffset:28} 45%,90%{stroke-dashoffset:0} 100%{stroke-dashoffset:28} }
  @keyframes indSteam      { 0%,100%{opacity:0;transform:translateY(0)} 35%,65%{opacity:0.75;transform:translateY(-7px)} }
  @keyframes indPlaneRock  { 0%,100%{transform:rotate(-4deg)} 50%{transform:rotate(4deg)} }
  @keyframes indCartBounce { 0%,100%{transform:scale(1);opacity:0.5} 50%{transform:scale(1.3);opacity:1} }

  @keyframes indIconBlurIn {
    from { opacity:0; transform:scale(0.68); filter:blur(10px); }
    to   { opacity:1; transform:scale(1);    filter:blur(0);    }
  }
  @keyframes indBlurUp {
    from { opacity:0; transform:translateY(20px); filter:blur(7px); }
    to   { opacity:1; transform:translateY(0);    filter:blur(0);   }
  }
  @keyframes indGreenReveal {
    from { clip-path:inset(0 100% 0 0); }
    to   { clip-path:inset(0 0% 0 0);   }
  }
  @keyframes indScanLine {
    0%   { top:-2px; opacity:0; }
    6%   { opacity:1; }
    92%  { opacity:1; }
    100% { top:100%; opacity:0; }
  }
  @keyframes indOrbitSpin {
    from { transform:rotate(0deg); }
    to   { transform:rotate(360deg); }
  }
  @keyframes indPulseRingExp {
    0%   { transform:scale(1);   opacity:0.55; }
    100% { transform:scale(2.8); opacity:0;    }
  }
  @keyframes indScrollBounce {
    0%,100% { transform:translateY(0);   opacity:0.35; }
    50%     { transform:translateY(7px); opacity:0.75; }
  }

  /* hero */
  .ind-hero {
    min-height:100vh; display:flex; flex-direction:column;
    align-items:center; justify-content:center;
    padding:140px 24px 100px; text-align:center; position:relative;
    overflow:hidden;
  }
  .ind-hero-bg {
    position:absolute; inset:0; pointer-events:none; z-index:-1; overflow:hidden;
  }
  .ind-hero-glow {
    position:absolute; top:-80px; left:50%; transform:translateX(-50%);
    width:700px; height:700px; border-radius:50%;
    background:radial-gradient(circle, rgba(37,211,102,0.075) 0%, transparent 65%);
    animation:indGlowBreath 5s ease-in-out infinite;
  }
  .ind-scan-line {
    position:absolute; left:-5%; right:-5%; top:0; height:1px;
    background:linear-gradient(90deg, transparent 0%, rgba(37,211,102,0.8) 40%, rgba(37,211,102,0.8) 60%, transparent 100%);
    filter:blur(0.5px);
    box-shadow:0 0 10px rgba(37,211,102,0.5);
    animation:indScanLine 1.6s 0.68s cubic-bezier(0.4,0,0.6,1) forwards;
  }
  .ind-icon-wrap {
    position:relative; display:flex; align-items:center; justify-content:center;
    width:72px; height:72px; margin:0 auto 26px;
    animation:indIconBlurIn 0.65s 0.72s cubic-bezier(0.34,1.4,0.64,1) both;
  }
  .ind-hero-icon {
    width:72px; height:72px;
    background:rgba(37,211,102,0.07); border:1px solid rgba(37,211,102,0.2);
    border-radius:22px; display:flex; align-items:center; justify-content:center;
    position:relative; z-index:2;
  }
  .ind-hero-icon svg { width:36px; height:36px; }
  .ind-orbit-ring {
    position:absolute; inset:-22px; border-radius:50%;
    border:1px dashed rgba(37,211,102,0.22);
    animation:indOrbitSpin 7s linear infinite;
    pointer-events:none;
  }
  .ind-orbit-dot {
    width:6px; height:6px; border-radius:50%;
    background:#25D366; box-shadow:0 0 8px rgba(37,211,102,0.9);
    position:absolute; top:-3px; left:50%; transform:translateX(-3px);
  }
  .ind-pulse-ring {
    position:absolute; inset:-10px; border-radius:50%;
    border:1px solid rgba(37,211,102,0.45);
    animation:indPulseRingExp 2.4s 1.1s ease-out infinite;
    pointer-events:none; z-index:1;
  }
  .ind-pulse-ring-2 {
    animation:indPulseRingExp 2.4s 1.65s ease-out infinite;
  }
  .ind-label {
    display:inline-block; font-size:0.73rem; font-weight:600;
    letter-spacing:0.1em; text-transform:uppercase; color:#25D366;
    background:rgba(37,211,102,0.07); border:1px solid rgba(37,211,102,0.22);
    border-radius:100px; padding:5px 16px; margin-bottom:22px;
    animation:indBlurUp 0.55s 0.9s cubic-bezier(0.25,0,0.3,1) both;
  }
  .ind-hero h1 {
    font-family:'Space Grotesk',sans-serif;
    font-size:clamp(2.4rem,5.5vw,4.6rem);
    font-weight:700; line-height:1.08; letter-spacing:-0.03em;
    color:#F0F0F0; margin-bottom:22px; max-width:800px;
    animation:indBlurUp 0.6s 1.02s cubic-bezier(0.25,0,0.3,1) both;
  }
  .ind-green-wrap {
    display:inline-block;
    animation:indGreenReveal 0.75s 1.22s cubic-bezier(0.25,0,0.15,1) both;
  }
  .ind-green {
    background:linear-gradient(90deg, #25D366 0%, #1DB954 50%, #25D366 100%);
    background-size:200% auto;
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text; animation:indShimmer 3s linear infinite;
  }
  .ind-hero-sub {
    font-size:1.06rem; color:#888; line-height:1.7; max-width:580px;
    margin-bottom:44px; font-family:'DM Sans',sans-serif;
    animation:indBlurUp 0.6s 1.18s cubic-bezier(0.25,0,0.3,1) both;
  }
  .ind-hero-btns {
    display:flex; align-items:center; gap:14px; flex-wrap:wrap;
    justify-content:center;
    animation:indBlurUp 0.55s 1.35s cubic-bezier(0.25,0,0.3,1) both;
  }
  .ind-scroll-hint {
    position:absolute; bottom:36px; left:50%; transform:translateX(-50%);
    display:flex; flex-direction:column; align-items:center; gap:5px;
    animation:indBlurUp 0.5s 1.65s ease both;
  }
  .ind-scroll-arrow {
    width:30px; height:30px; display:flex; align-items:center; justify-content:center;
    border:1px solid rgba(255,255,255,0.1); border-radius:50%;
    animation:indScrollBounce 2.1s 2.1s ease-in-out infinite;
  }
  .ind-btn-primary {
    background:#25D366; color:#0a1a0f;
    font-family:'DM Sans',sans-serif; font-weight:600; font-size:0.95rem;
    padding:13px 28px; border-radius:100px; border:none; cursor:pointer;
    text-decoration:none; display:inline-flex; align-items:center; gap:7px;
    animation: indCtaPulse 2.5s ease-in-out infinite;
    transition:background 0.2s, transform 0.15s;
  }
  .ind-btn-primary:hover { background:#1fba58; transform:translateY(-2px); animation:none; }
  .ind-btn-ghost {
    background:transparent; color:#aaa;
    font-family:'DM Sans',sans-serif; font-weight:500; font-size:0.95rem;
    padding:13px 28px; border-radius:100px; border:1px solid rgba(255,255,255,0.12);
    cursor:pointer; text-decoration:none;
    display:inline-flex; align-items:center; gap:6px;
    transition:color 0.2s, border-color 0.2s, transform 0.15s;
  }
  .ind-btn-ghost:hover { color:#F0F0F0; border-color:rgba(255,255,255,0.26); transform:translateY(-2px); }

  /* section layout */
  .ind-section { padding:90px 24px; max-width:1100px; margin:0 auto; }
  .ind-section-center { text-align:center; margin-bottom:54px; }
  .ind-section-title {
    font-family:'Space Grotesk',sans-serif;
    font-size: clamp(1.7rem,3.8vw,2.6rem);
    font-weight:700; letter-spacing:-0.025em; color:#F0F0F0; margin-bottom:13px;
  }
  .ind-section-sub {
    font-size:0.97rem; color:#777; max-width:500px; margin:0 auto;
    line-height:1.67; font-family:'DM Sans',sans-serif;
  }

  /* pain cards */
  .ind-pains-grid {
    display:grid; grid-template-columns:repeat(3,1fr); gap:20px;
  }
  @media(max-width:860px){ .ind-pains-grid{grid-template-columns:1fr 1fr} }
  @media(max-width:540px){ .ind-pains-grid{grid-template-columns:1fr} }
  .ind-pain-card {
    background:rgba(255,255,255,0.025); border:1px solid rgba(255,255,255,0.07);
    border-radius:18px; padding:28px 24px;
    transition:border-color 0.22s, transform 0.22s;
  }
  .ind-pain-card:hover { border-color:rgba(255,255,255,0.14); transform:translateY(-4px); }
  .ind-pain-icon {
    width:40px; height:40px;
    background:rgba(255,120,80,0.07); border:1px solid rgba(255,120,80,0.18);
    border-radius:11px; display:flex; align-items:center; justify-content:center;
    margin-bottom:16px;
  }
  .ind-pain-title {
    font-family:'Space Grotesk',sans-serif; font-size:1rem; font-weight:700;
    color:#D0D0D0; margin-bottom:9px; letter-spacing:-0.01em;
  }
  .ind-pain-desc {
    font-size:0.87rem; color:#666; line-height:1.65;
    font-family:'DM Sans',sans-serif;
  }

  /* solution cards */
  .ind-sol-grid {
    display:grid; grid-template-columns:repeat(2,1fr); gap:22px;
  }
  @media(max-width:680px){ .ind-sol-grid{grid-template-columns:1fr} }
  .ind-sol-card {
    background:rgba(255,255,255,0.028); border:1px solid rgba(255,255,255,0.08);
    border-radius:20px; padding:30px 26px; position:relative; overflow:hidden;
    transition:border-color 0.22s, transform 0.22s, box-shadow 0.22s;
    cursor:default;
  }
  .ind-sol-card::before {
    content:''; position:absolute; inset:0; border-radius:20px;
    background:linear-gradient(135deg,rgba(37,211,102,0.04) 0%,transparent 55%);
    opacity:0; transition:opacity 0.3s; pointer-events:none;
  }
  .ind-sol-card:hover {
    border-color:rgba(37,211,102,0.28); transform:translateY(-5px);
    box-shadow:0 12px 40px rgba(37,211,102,0.08),0 2px 12px rgba(0,0,0,0.28);
  }
  .ind-sol-card:hover::before { opacity:1; }
  .ind-sol-num {
    font-family:'Space Grotesk',sans-serif; font-size:0.72rem; font-weight:700;
    color:#25D366; letter-spacing:0.08em; margin-bottom:12px;
    display:flex; align-items:center; gap:8px;
  }
  .ind-sol-num::before {
    content:''; display:inline-block; width:20px; height:1px;
    background:#25D366; opacity:0.5;
  }
  .ind-sol-title {
    font-family:'Space Grotesk',sans-serif; font-size:1.08rem; font-weight:700;
    color:#F0F0F0; margin-bottom:10px; letter-spacing:-0.01em;
  }
  .ind-sol-desc {
    font-size:0.88rem; color:#888; line-height:1.66;
    font-family:'DM Sans',sans-serif;
  }

  /* workflow */
  .ind-workflow { max-width:680px; margin:0 auto; }
  .ind-step {
    display:flex; gap:20px; position:relative; padding-bottom:30px;
  }
  .ind-step:last-child { padding-bottom:0; }
  .ind-step::after {
    content:''; position:absolute; left:18px; top:42px;
    height:calc(100% - 22px); width:1px;
    background:linear-gradient(to bottom, rgba(37,211,102,0.25), transparent);
  }
  .ind-step:last-child::after { display:none; }
  .ind-step-num {
    width:38px; height:38px; border-radius:50%; flex-shrink:0;
    background:rgba(37,211,102,0.09); border:1px solid rgba(37,211,102,0.3);
    display:flex; align-items:center; justify-content:center;
    font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:0.85rem;
    color:#25D366;
  }
  .ind-step-body { flex:1; }
  .ind-step-title {
    font-family:'Space Grotesk',sans-serif; font-size:1rem; font-weight:700;
    color:#E0E0E0; margin-bottom:6px; line-height:1.35;
  }
  .ind-step-desc {
    font-size:0.87rem; color:#666; line-height:1.65;
    font-family:'DM Sans',sans-serif;
  }

  /* stats */
  .ind-stats-wrap { padding:80px 24px 90px; }
  .ind-stats-inner { max-width:860px; margin:0 auto; text-align:center; }
  .ind-stats-grid {
    display:grid; grid-template-columns:repeat(4,1fr); gap:28px; margin-top:52px;
  }
  @media(max-width:660px){ .ind-stats-grid{grid-template-columns:repeat(2,1fr); gap:20px} }
  .ind-stat-item { opacity:0; transform:translateY(14px); }
  .ind-stat-item.s-vis { animation: indStatReveal 0.5s ease-out forwards; }
  .ind-stat-num {
    font-family:'Space Grotesk',sans-serif; font-size:2.8rem; font-weight:700;
    color:#25D366; letter-spacing:-0.04em; line-height:1; margin-bottom:8px;
  }
  .ind-stat-lbl { font-size:0.85rem; color:#555; font-family:'DM Sans',sans-serif; }

  /* CTA */
  .ind-cta-wrap { padding:60px 24px 110px; text-align:center; }
  .ind-cta-card {
    max-width:680px; margin:0 auto;
    background:rgba(37,211,102,0.035); border:1px solid rgba(37,211,102,0.14);
    border-radius:28px; padding:60px 40px; position:relative; overflow:hidden;
    animation: indGlowBreath 4.5s ease-in-out infinite;
  }
  .ind-cta-card::before {
    content:''; position:absolute; inset:0;
    background:radial-gradient(ellipse at 50% 0%, rgba(37,211,102,0.07) 0%, transparent 65%);
    pointer-events:none;
  }
  .ind-cta-title {
    font-family:'Space Grotesk',sans-serif;
    font-size: clamp(1.5rem,3.5vw,2.2rem); font-weight:700;
    letter-spacing:-0.025em; color:#F0F0F0; margin-bottom:12px; position:relative;
  }
  .ind-cta-sub {
    font-size:0.94rem; color:#888; line-height:1.68; max-width:460px;
    margin:0 auto 32px; font-family:'DM Sans',sans-serif; position:relative;
  }

  /* other industries row */
  .ind-others { padding:0 24px 90px; max-width:1100px; margin:0 auto; }
  .ind-others-title {
    font-family:'Space Grotesk',sans-serif; font-size:1rem; font-weight:600;
    color:#555; margin-bottom:18px; letter-spacing:0.04em; text-transform:uppercase;
    font-size:0.75rem;
  }
  .ind-others-row { display:flex; flex-wrap:wrap; gap:10px; }
  .ind-others-chip {
    font-size:0.82rem; font-weight:500; color:#888; font-family:'DM Sans',sans-serif;
    border:1px solid rgba(255,255,255,0.09); border-radius:100px; padding:7px 16px;
    text-decoration:none; transition:color 0.18s, border-color 0.18s, background 0.18s;
    display:inline-flex; align-items:center; gap:5px;
  }
  .ind-others-chip:hover {
    color:#F0F0F0; border-color:rgba(37,211,102,0.3);
    background:rgba(37,211,102,0.05);
  }

  /* scroll reveal — up / left / right */
  .ind-reveal       { opacity:0; transform:translateY(26px);  transition:opacity 0.65s ease, transform 0.65s ease; }
  .ind-reveal-left  { opacity:0; transform:translateX(-34px); transition:opacity 0.65s ease, transform 0.65s ease; }
  .ind-reveal-right { opacity:0; transform:translateX(34px);  transition:opacity 0.65s ease, transform 0.65s ease; }
  .ind-reveal.s-vis, .ind-reveal-left.s-vis, .ind-reveal-right.s-vis {
    opacity:1; transform:translate(0);
  }

  /* divider */
  .ind-divider {
    width:100%; height:1px; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent);
    border:none; margin:0;
  }
`;

/* ─── Industry icon components ────────────────────────────────────────────── */
const S = { fill:'none', stroke:'#25D366', strokeWidth:'1.8', strokeLinecap:'round', strokeLinejoin:'round' };

function EcommerceIcon() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <circle cx="9" cy="21" r="1"/>
      <circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      <circle cx="20.5" cy="5.5" r="2.5" strokeWidth="1.3"
        style={{ transformOrigin:'20.5px 5.5px', animation:'indIconBadge 2s ease-in-out infinite' }}/>
    </svg>
  );
}
function LogisticsIcon() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <rect x="1" y="3" width="15" height="13"/>
      <path d="M16 8h4l3 3v5h-7V8z"/>
      <circle cx="5.5" cy="18.5" r="2.5"/>
      <circle cx="18.5" cy="18.5" r="2.5"/>
      <line x1="0" y1="7" x2="3" y2="7" strokeWidth="1.3"
        style={{ animation:'indSpeedLine 2.4s ease-in-out infinite 0s' }}/>
      <line x1="0" y1="10" x2="2" y2="10" strokeWidth="1.3"
        style={{ animation:'indSpeedLine 2.4s ease-in-out infinite 0.35s' }}/>
    </svg>
  );
}
function RealEstateIcon() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <path d="M9 22V12h6v10"
        style={{ animation:'indDoorPulse 2.8s ease-in-out infinite' }}/>
    </svg>
  );
}
function EducationIcon() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"
        strokeDasharray="28" strokeDashoffset="28"
        style={{ animation:'indCapDraw 3.5s ease-in-out infinite' }}/>
    </svg>
  );
}
function RestaurantIcon() {
  return (
    <svg viewBox="0 0 24 24" {...S}>
      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      <line x1="6"  y1="1" x2="6"  y2="4" style={{ animation:'indSteam 2.2s ease-in-out infinite 0s' }}/>
      <line x1="10" y1="1" x2="10" y2="4" style={{ animation:'indSteam 2.2s ease-in-out infinite 0.45s' }}/>
      <line x1="14" y1="1" x2="14" y2="4" style={{ animation:'indSteam 2.2s ease-in-out infinite 0.9s' }}/>
    </svg>
  );
}
function TravelIcon() {
  return (
    <svg viewBox="0 0 24 24" {...S}
      style={{ transformOrigin:'12px 12px', animation:'indPlaneRock 3s ease-in-out infinite' }}>
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19 4c-2 0-4 2-3.5 3.5L12 11 4.8 7.2a1 1 0 0 0-1.1.1L2 9l7 4-2 2.5L5 16l2 1 1 2 1.5-2 2.5-2 4 7 1.7-1.7a1 1 0 0 0 .1-1.1z"/>
    </svg>
  );
}

const ICON_MAP = {
  ecommerce:   EcommerceIcon,
  logistics:   LogisticsIcon,
  'real-estate': RealEstateIcon,
  education:   EducationIcon,
  restaurants: RestaurantIcon,
  travel:      TravelIcon,
};

/* ─── helpers ─────────────────────────────────────────────────────────────── */
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function IndustrySolution() {
  const { industry } = useParams();
  const navigate = useNavigate();
  const data = INDUSTRIES[industry];

  useLayoutEffect(() => {
    if (!data) { navigate('/solutions', { replace: true }); return; }
    document.body.style.overflow = '';
    document.body.classList.add('hero-ready');
    const l = window.__lenis;
    if (l) l.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [industry]);

  useEffect(() => {
    if (!data) return;

    /* Scroll reveal */
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('s-vis'); revealObs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.ind-reveal, .ind-reveal-left, .ind-reveal-right').forEach(el => revealObs.observe(el));

    /* Card 3D tilt */
    document.querySelectorAll('.ind-sol-card, .ind-pain-card').forEach(card => {
      const onMove = e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-5px)`;
      };
      const onLeave = () => { card.style.transform = ''; };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
    });

    /* Count-up stats */
    const countUp = (el, target, suffix, display, dur = 1400) => {
      if (display) { el.textContent = display; return; }
      let t0 = null;
      const tick = ts => {
        if (!t0) t0 = ts;
        const p = Math.min((ts - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(ease * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(tick);
    };
    const grid = document.querySelector('.ind-stats-grid');
    if (grid) {
      const statsObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          document.querySelectorAll('.ind-stat-item').forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('s-vis');
              const numEl = item.querySelector('.ind-stat-num');
              if (numEl) countUp(numEl, +item.dataset.target, item.dataset.suffix, item.dataset.display);
            }, i * 130);
          });
          statsObs.disconnect();
        }
      }, { threshold: 0.4 });
      statsObs.observe(grid);
    }

    return () => revealObs.disconnect();
  }, [industry]);

  if (!data) return null;

  const Icon = ICON_MAP[industry];
  const others = INDUSTRY_META.filter(m => m.slug !== industry);

  return (
    <>
      <PageLoader key={industry} />
      <style>{IND_STYLE}</style>
      {isDesktop && <Cursor />}

      <div id="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb-1"/>
        <div className="bg-orb bg-orb-2"/>
        <div className="bg-orb bg-orb-3"/>
        <div className="bg-orb bg-orb-4"/>
      </div>

      <SolNav />

      <main key={industry} style={{ position:'relative', zIndex:1 }}>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="ind-hero">
          <div className="ind-hero-bg" aria-hidden="true">
            <div className="ind-hero-glow" />
            <div className="ind-scan-line" />
          </div>

          <div className="ind-icon-wrap">
            <div className="ind-pulse-ring" aria-hidden="true" />
            <div className="ind-pulse-ring ind-pulse-ring-2" aria-hidden="true" />
            <div className="ind-hero-icon">{Icon && <Icon />}</div>
            <div className="ind-orbit-ring" aria-hidden="true">
              <div className="ind-orbit-dot" />
            </div>
          </div>

          <span className="ind-label">{data.tagline}</span>
          <h1>
            {data.headline[0]}<br />
            <span className="ind-green-wrap">
              <span className="ind-green">{data.headline[1]}</span>
            </span>
          </h1>
          <p className="ind-hero-sub">{data.sub}</p>
          <div className="ind-hero-btns">
            <Link to="/#pricing" className="ind-btn-primary">
              Get Started Free <ArrowRight />
            </Link>
            <Link to="/#pricing" className="ind-btn-ghost">
              Book a Demo
            </Link>
          </div>

          <div className="ind-scroll-hint" aria-hidden="true">
            <div className="ind-scroll-arrow">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="rgba(255,255,255,0.38)" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>
        </section>

        <hr className="ind-divider" />

        {/* ── Pain Points ───────────────────────────────────────────────── */}
        <section className="ind-section">
          <div className="ind-section-center ind-reveal">
            <span className="ind-label" style={{ marginBottom:'14px' }}>The Challenge</span>
            <h2 className="ind-section-title">Sound familiar?</h2>
            <p className="ind-section-sub">
              These are the problems {data.name.toLowerCase()} businesses tell us about most — before switching to Nexvox.
            </p>
          </div>
          <div className="ind-pains-grid">
            {data.pains.map((p, i) => (
              <article key={i} className="ind-pain-card ind-reveal-left" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="ind-pain-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="rgba(255,140,80,0.85)" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                  </svg>
                </div>
                <h3 className="ind-pain-title">{p.title}</h3>
                <p className="ind-pain-desc">{p.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <hr className="ind-divider" />

        {/* ── Solutions ─────────────────────────────────────────────────── */}
        <section className="ind-section">
          <div className="ind-section-center ind-reveal">
            <span className="ind-label" style={{ marginBottom:'14px' }}>The Solution</span>
            <h2 className="ind-section-title">Here's exactly how Nexvox fixes it</h2>
            <p className="ind-section-sub">
              Every feature is built around real {data.name.toLowerCase()} workflows — not generic templates.
            </p>
          </div>
          <div className="ind-sol-grid">
            {data.solutions.map((s, i) => (
              <article key={i} className={`ind-sol-card ${i % 2 === 0 ? 'ind-reveal-left' : 'ind-reveal-right'}`} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="ind-sol-num">0{i + 1}</div>
                <h3 className="ind-sol-title">{s.title}</h3>
                <p className="ind-sol-desc">{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <hr className="ind-divider" />

        {/* ── Workflow ──────────────────────────────────────────────────── */}
        <section className="ind-section">
          <div className="ind-section-center ind-reveal">
            <span className="ind-label" style={{ marginBottom:'14px' }}>Workflow</span>
            <h2 className="ind-section-title">How it works for {data.name.toLowerCase()}</h2>
            <p className="ind-section-sub">
              From first touchpoint to post-sale — every step automated, nothing falling through the cracks.
            </p>
          </div>
          <div className="ind-workflow ind-reveal">
            {data.workflow.map((w, i) => (
              <div key={i} className="ind-step">
                <div className="ind-step-num">{i + 1}</div>
                <div className="ind-step-body">
                  <div className="ind-step-title">{w.step}</div>
                  <div className="ind-step-desc">{w.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="ind-divider" />

        {/* ── Stats ─────────────────────────────────────────────────────── */}
        <section className="ind-stats-wrap">
          <div className="ind-stats-inner">
            <div className="ind-reveal">
              <span className="ind-label" style={{ marginBottom:'14px' }}>Results</span>
              <h2 className="ind-section-title">What {data.name.toLowerCase()} teams see</h2>
              <p className="ind-section-sub">
                Across businesses of all sizes — from local shops to national operations.
              </p>
            </div>
            <div className="ind-stats-grid">
              {data.stats.map(({ num, suffix, label, display }, i) => (
                <div key={label} className="ind-stat-item"
                  data-target={num} data-suffix={suffix}
                  data-display={display || ''}
                  style={{ animationDelay:`${i * 0.13}s` }}>
                  <div className="ind-stat-num">{num}{suffix}</div>
                  <div className="ind-stat-lbl">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="ind-divider" />

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="ind-cta-wrap">
          <div className="ind-cta-card ind-reveal">
            <h2 className="ind-cta-title">{data.ctaHeadline}</h2>
            <p className="ind-cta-sub">{data.ctaSub}</p>
            <Link to="/#pricing" className="ind-btn-primary"
              style={{ margin:'0 auto', display:'inline-flex', position:'relative' }}>
              Get Started Free <ArrowRight />
            </Link>
          </div>
        </section>

        {/* ── Other Industries ──────────────────────────────────────────── */}
        <section className="ind-others ind-reveal">
          <p className="ind-others-title">Explore other industries</p>
          <div className="ind-others-row">
            {others.map(m => (
              <Link key={m.slug} to={`/solutions/${m.slug}`} className="ind-others-chip">
                {m.name}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </Link>
            ))}
          </div>
        </section>

      </main>

      <footer style={{ position:'relative', zIndex:1, borderTop:'1px solid rgba(255,255,255,0.06)', padding:'32px 24px', textAlign:'center' }}>
        <p style={{ fontSize:'0.85rem', color:'#444', fontFamily:"'DM Sans', sans-serif" }}>© 2025 Nexvox. All rights reserved.</p>
      </footer>
    </>
  );
}
