import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import Cursor from '../../components/Cursor';

const isDesktop = window.innerWidth > 768 && !('ontouchstart' in window);

const S = { stroke: '#25D366', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };

const ICONS = {
  /* Dollar vertical line draws in, S-curve stays */
  price: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <line x1="12" y1="1" x2="12" y2="23" strokeDasharray="22" strokeDashoffset="22"
        style={{ animation: 'cmpPriceDraw 2.6s ease-in-out infinite' }}/>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  ),
  /* Antenna pulses, buttons blink sequentially */
  robot: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <rect x="3" y="11" width="18" height="10" rx="2"/>
      <path d="M12 11V7"/>
      <circle cx="12" cy="5" r="2"
        style={{ transformOrigin: '12px 5px', animation: 'cmpAntenna 1.8s ease-in-out infinite' }}/>
      <line x1="7"  y1="15" x2="7"  y2="17" style={{ animation: 'cmpBlink 2.4s ease-in-out infinite 0s' }}/>
      <line x1="12" y1="15" x2="12" y2="17" style={{ animation: 'cmpBlink 2.4s ease-in-out infinite 0.38s' }}/>
      <line x1="17" y1="15" x2="17" y2="17" style={{ animation: 'cmpBlink 2.4s ease-in-out infinite 0.76s' }}/>
    </svg>
  ),
  /* Bolt flashes */
  speed: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"
        style={{ animation: 'cmpZap 2.8s ease-in-out infinite' }}/>
    </svg>
  ),
  /* Inner circle pulses, middle ring responds */
  target: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"
        style={{ transformOrigin: '12px 12px', animation: 'cmpTargetRing 2s ease-in-out infinite 0.25s' }}/>
      <circle cx="12" cy="12" r="2"
        style={{ transformOrigin: '12px 12px', animation: 'cmpTargetRing 2s ease-in-out infinite 0s' }}/>
    </svg>
  ),
  /* Bars animate to different heights in wave */
  chart: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <line x1="18" y1="20" x2="18" y2="10"
        style={{ transformOrigin: '18px 20px', animation: 'cmpBarWave 2s ease-in-out infinite 0s' }}/>
      <line x1="12" y1="20" x2="12" y2="4"
        style={{ transformOrigin: '12px 20px', animation: 'cmpBarWave 2s ease-in-out infinite 0.28s' }}/>
      <line x1="6"  y1="20" x2="6"  y2="14"
        style={{ transformOrigin: '6px 20px',  animation: 'cmpBarWave 2s ease-in-out infinite 0.56s' }}/>
    </svg>
  ),
  /* Ping ring expands from main avatar */
  users: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      <circle cx="9" cy="7" r="4" fill="none" strokeWidth="1.2"
        style={{ transformOrigin: '9px 7px', strokeOpacity: 0, animation: 'cmpPing 2.4s ease-out infinite' }}/>
    </svg>
  ),
  /* Typing dots bounce inside bubble */
  chat: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <circle cx="8"  cy="10" r="1" fill="#25D366" stroke="none"
        style={{ animation: 'cmpDot 1.6s ease-in-out infinite 0s' }}/>
      <circle cx="12" cy="10" r="1" fill="#25D366" stroke="none"
        style={{ animation: 'cmpDot 1.6s ease-in-out infinite 0.22s' }}/>
      <circle cx="16" cy="10" r="1" fill="#25D366" stroke="none"
        style={{ animation: 'cmpDot 1.6s ease-in-out infinite 0.44s' }}/>
    </svg>
  ),
  /* Meridian oval squeezes horizontally — globe spinning illusion */
  globe: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
        style={{ transformOrigin: '12px 12px', animation: 'cmpGlobe 3s ease-in-out infinite' }}/>
    </svg>
  ),
  /* Full refresh rotation */
  cycle: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <g style={{ transformOrigin: '12px 12px', animation: 'cmpSpin 3.5s linear infinite' }}>
        <polyline points="23 4 23 10 17 10"/>
        <polyline points="1 20 1 14 7 14"/>
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
      </g>
    </svg>
  ),
  /* Wrench rocks back and forth */
  tool: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
        style={{ transformOrigin: '12px 12px', animation: 'cmpWrench 2.6s ease-in-out infinite' }}/>
    </svg>
  ),
  /* Clock hands rotate */
  clock: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <circle cx="12" cy="12" r="10"/>
      <g style={{ transformOrigin: '12px 12px', animation: 'cmpClockSpin 5s linear infinite' }}>
        <line x1="12" y1="12" x2="12" y2="7.5"  strokeLinecap="round" strokeWidth="2"/>
        <line x1="12" y1="12" x2="15" y2="13.5" strokeLinecap="round" strokeWidth="1.6"/>
      </g>
    </svg>
  ),
  /* Trend line draws in, then resets */
  trending: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"
        strokeDasharray="30" strokeDashoffset="30"
        style={{ animation: 'cmpTrend 2.8s ease-in-out infinite' }}/>
      <polyline points="17 18 23 18 23 12"/>
    </svg>
  ),
  /* Arrow drops into inbox tray */
  inbox: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
      <line x1="12" y1="3" x2="12" y2="8" strokeLinecap="round"
        style={{ animation: 'cmpInboxDrop 2.2s ease-in-out infinite' }}/>
      <polyline points="10 7 12 9 14 7" strokeLinecap="round" strokeLinejoin="round"
        style={{ animation: 'cmpInboxDrop 2.2s ease-in-out infinite' }}/>
    </svg>
  ),
  /* Rings pulse outward from center with staggered delay */
  broadcast: (
    <svg width="22" height="22" viewBox="0 0 24 24" {...S}>
      <circle cx="12" cy="12" r="2"
        style={{ transformOrigin: '12px 12px', animation: 'cmpAntenna 1.8s ease-in-out infinite 0s' }}/>
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.25a6 6 0 0 1 0-8.49"
        style={{ animation: 'cmpBroadRing 2s ease-in-out infinite 0.3s' }}/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"
        style={{ animation: 'cmpBroadRing 2s ease-in-out infinite 0.6s' }}/>
    </svg>
  ),
};

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="10" fill="rgba(37,211,102,0.15)" />
      <polyline points="5,10 9,14 15,6" stroke="#25D366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Cross() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="10" fill="rgba(255,255,255,0.05)" />
      <line x1="7" y1="7" x2="13" y2="13" stroke="#555" strokeWidth="2" strokeLinecap="round" />
      <line x1="13" y1="7" x2="7" y2="13" stroke="#555" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const GLOBAL_STYLE = `
  /* ── Icon internal animations ── */
  @keyframes cmpPriceDraw {
    0%, 15%  { stroke-dashoffset: 22; }
    50%, 85% { stroke-dashoffset: 0; }
    100%     { stroke-dashoffset: 22; }
  }
  @keyframes cmpAntenna {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(1.55); }
  }
  @keyframes cmpBlink {
    0%, 35%, 100% { stroke-opacity: 1; }
    55%, 80%      { stroke-opacity: 0.08; }
  }
  @keyframes cmpZap {
    0%, 50%, 100% { stroke-opacity: 1; }
    68%, 84%      { stroke-opacity: 0.08; }
  }
  @keyframes cmpTargetRing {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(0.5); }
  }
  @keyframes cmpBarWave {
    0%, 100% { transform: scaleY(1); }
    50%      { transform: scaleY(0.4); }
  }
  @keyframes cmpPing {
    0%   { transform: scale(1);   stroke-opacity: 0.7; }
    100% { transform: scale(2.3); stroke-opacity: 0; }
  }
  @keyframes cmpDot {
    0%, 60%, 100% { opacity: 0.2; transform: translateY(0px); }
    30%            { opacity: 1;   transform: translateY(-2.5px); }
  }
  @keyframes cmpGlobe {
    0%, 100% { transform: scaleX(1); }
    50%      { transform: scaleX(0.07); }
  }
  @keyframes cmpSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes cmpWrench {
    0%, 100% { transform: rotate(0deg); }
    30%      { transform: rotate(-14deg); }
    70%      { transform: rotate(10deg); }
  }
  @keyframes cmpClockSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes cmpTrend {
    0%, 12%  { stroke-dashoffset: 30; }
    55%, 88% { stroke-dashoffset: 0; }
    100%     { stroke-dashoffset: 30; }
  }
  @keyframes cmpInboxDrop {
    0%   { transform: translateY(-5px); opacity: 0; }
    18%  { opacity: 1; }
    60%  { transform: translateY(0px);  opacity: 1; }
    100% { transform: translateY(0px);  opacity: 0; }
  }
  @keyframes cmpBroadRing {
    0%, 100% { stroke-opacity: 0.15; }
    50%      { stroke-opacity: 1; }
  }

  /* Badge repeating pulse */
  @keyframes cmpBadgePulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
    50%      { box-shadow: 0 0 0 6px rgba(37,211,102,0.12); }
  }

  /* Icon box float */
  @keyframes cmpIconFloat {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-5px); }
  }

  /* CTA glow breathe */
  @keyframes cmpCtaBreathe {
    0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
    50%      { box-shadow: 0 0 50px 0px rgba(37,211,102,0.1); }
  }

  /* Illustration card border shimmer */
  @keyframes cmpIllusShimmer {
    0%,100% { border-color: rgba(255,255,255,0.07); }
    50%      { border-color: rgba(37,211,102,0.22); }
  }

  /* Green text sweep */
  @keyframes cmpGreenSweep {
    0%   { background-position: 0% center; }
    100% { background-position: 200% center; }
  }

  /* Hover lift on key-point cards */
  .cmp-pt-card {
    transition: transform 0.3s cubic-bezier(0.2,0,0.2,1),
                border-color 0.3s ease,
                box-shadow 0.3s ease,
                background 0.3s ease;
    cursor: default;
  }
  .cmp-pt-card:hover {
    transform: translateY(-10px) scale(1.01);
    border-color: rgba(37,211,102,0.3) !important;
    box-shadow: 0 24px 60px rgba(37,211,102,0.12), 0 4px 16px rgba(0,0,0,0.4);
    background: rgba(255,255,255,0.065) !important;
  }
  .cmp-pt-card:hover .cmp-icon-box {
    background: rgba(37,211,102,0.2) !important;
    border-color: rgba(37,211,102,0.45) !important;
    transform: scale(1.08);
  }

  /* Icon box transitions (float handled by SVG via global CSS) */
  .cmp-icon-box {
    transition: background 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
  }

  /* Table row hover */
  .cmp-table-row { transition: background 0.15s ease; }
  .cmp-table-row:hover { background: rgba(37,211,102,0.04) !important; }

  /* Illustration card border animation */
  .cmp-illus-card { animation: cmpIllusShimmer 5s ease-in-out infinite; }

  /* CTA card breathe */
  .cmp-cta-card { animation: cmpCtaBreathe 4.5s ease-in-out infinite; }

  /* Badge pulse */
  .cmp-badge { animation: cmpBadgePulse 2.8s ease-in-out infinite; }

  /* Animated green gradient on "Nexvox" heading text */
  .cmp-green-sweep {
    background: linear-gradient(90deg, #25D366 0%, #7FFDB0 40%, #25D366 70%, #7FFDB0 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: cmpGreenSweep 4s linear infinite;
  }

  /* Nav "Back" link hover */
  .cmp-back-link {
    transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
  }
  .cmp-back-link:hover {
    color: #F0F0F0 !important;
    border-color: rgba(255,255,255,0.25) !important;
    transform: translateX(-3px);
  }

  /* CTA button pulse ring */
  @keyframes cmpCtaBtnRing {
    0%   { box-shadow: 0 0 0 0 rgba(37,211,102,0.4); }
    70%  { box-shadow: 0 0 0 10px rgba(37,211,102,0); }
    100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
  }
  .cmp-cta-card .btn-primary {
    animation: cmpCtaBtnRing 2.5s ease-out 2s infinite;
  }
`;

export default function CompareTemplate({ competitor, tagline, subtitle, table, points, Illustration }) {
  useLayoutEffect(() => {
    document.body.style.overflow = '';
    document.body.classList.add('hero-ready');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <style>{GLOBAL_STYLE}</style>

      {isDesktop && <Cursor />}

      {/* Background orbs */}
      <div id="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
        <div className="bg-orb bg-orb-4" />
      </div>

      {/* Navbar */}
      <nav style={{ position:'fixed', top:'20px', left:'50%', transform:'translateX(-50%)', zIndex:1000, width:'calc(100% - 48px)', maxWidth:'1100px', background:'rgba(22,22,26,0.72)', backdropFilter:'blur(16px)', WebkitBackdropFilter:'blur(16px)', border:'1px solid rgba(255,255,255,0.13)', borderRadius:'100px', padding:'0 24px', display:'flex', alignItems:'center', justifyContent:'space-between', height:'58px' }}>
        <Link to="/" style={{ display:'flex', alignItems:'center' }}>
          <img src="/nexvox-logo.svg" alt="Nexvox" style={{ height:'36px', width:'auto', mixBlendMode:'screen' }} />
        </Link>
        <Link
          to="/"
          className="cmp-back-link"
          style={{ fontSize:'0.875rem', fontWeight:500, color:'#aaa', display:'inline-flex', alignItems:'center', gap:'6px', padding:'8px 18px', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'100px' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          Back to Home
        </Link>
      </nav>

      <main style={{ position:'relative', zIndex:1 }}>

        {/* ── Hero ── */}
        <section className="feat-content-wrap" style={{ minHeight:'60vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'140px 24px 80px', textAlign:'center' }}>
          <p style={{ fontSize:'0.75rem', color:'#444', marginBottom:'20px', fontFamily:"'DM Sans', sans-serif" }}>
            <Link to="/" style={{ color:'#444' }}>Home</Link>
            <span style={{ margin:'0 6px' }}>/</span>
            <span style={{ color:'#25D366' }}>Nexvox vs {competitor}</span>
          </p>

          <div className="cmp-badge" style={{ display:'inline-flex', alignItems:'center', gap:'7px', background:'rgba(37,211,102,0.08)', border:'1px solid rgba(37,211,102,0.2)', borderRadius:'100px', padding:'5px 14px', fontSize:'0.75rem', fontWeight:500, color:'#25D366', marginBottom:'28px' }}>
            <span style={{ width:'5px', height:'5px', background:'#25D366', borderRadius:'50%', display:'inline-block' }} />
            Platform comparison
          </div>

          <h1 style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'clamp(2.4rem, 5.5vw, 4rem)', fontWeight:700, color:'#F0F0F0', lineHeight:1.12, marginBottom:'20px', letterSpacing:'-0.03em' }}>
            Nexvox vs <span className="cmp-green-sweep">{competitor}</span>
          </h1>
          <p style={{ fontSize:'clamp(1rem, 1.8vw, 1.15rem)', color:'#777', lineHeight:1.8, maxWidth:'560px', marginBottom:'40px', fontFamily:"'DM Sans', sans-serif" }}>
            {subtitle}
          </p>
          <div style={{ display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap' }}>
            <a href="https://app.nexvox.co/" target="_blank" rel="noopener noreferrer" className="btn-primary">Try Nexvox Free</a>
            <Link to="/#pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </section>

        {/* ── Comparison Table ── */}
        <section style={{ padding:'0 24px 100px', maxWidth:'780px', margin:'0 auto' }}>
          <div className="feat-card-anim" style={{ background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'20px', overflow:'hidden' }}>
            {/* Header row */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', background:'rgba(255,255,255,0.03)', borderBottom:'1px solid rgba(255,255,255,0.07)', padding:'18px 28px' }}>
              <span style={{ fontSize:'0.8rem', color:'#555', fontFamily:"'Space Grotesk', sans-serif", fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em' }}>Feature</span>
              <span style={{ fontSize:'0.85rem', fontWeight:700, color:'#25D366', fontFamily:"'Space Grotesk', sans-serif", textAlign:'center' }}>Nexvox</span>
              <span style={{ fontSize:'0.85rem', fontWeight:700, color:'#888', fontFamily:"'Space Grotesk', sans-serif", textAlign:'center' }}>{competitor}</span>
            </div>
            {/* Rows */}
            {table.map((row, i) => (
              <div key={i} className="cmp-table-row" style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', padding:'16px 28px', borderBottom: i < table.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', alignItems:'center', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                <span style={{ fontSize:'0.88rem', color:'#ccc', fontFamily:"'DM Sans', sans-serif" }}>{row.feature}</span>
                <span style={{ textAlign:'center', display:'flex', justifyContent:'center' }}>
                  {row.nexvox === true ? <Check /> : row.nexvox === false ? <Cross /> : (
                    <span style={{ fontSize:'0.82rem', fontWeight:600, color:'#25D366', fontFamily:"'Space Grotesk', sans-serif" }}>{row.nexvox}</span>
                  )}
                </span>
                <span style={{ textAlign:'center', display:'flex', justifyContent:'center' }}>
                  {row.them === true ? <Check /> : row.them === false ? <Cross /> : (
                    <span style={{ fontSize:'0.82rem', fontWeight:500, color:'#888', fontFamily:"'Space Grotesk', sans-serif" }}>{row.them}</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Illustration ── */}
        <section style={{ padding:'0 24px 100px', maxWidth:'700px', margin:'0 auto' }}>
          <div className="feat-card-anim cmp-illus-card" style={{ background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'20px', padding:'40px 32px' }}>
            <Illustration />
          </div>
        </section>

        {/* ── Key Points ── */}
        <section style={{ padding:'0 24px 120px', maxWidth:'1000px', margin:'0 auto' }}>
          <h2 style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'clamp(1.6rem, 3vw, 2.2rem)', fontWeight:700, color:'#F0F0F0', textAlign:'center', marginBottom:'56px', letterSpacing:'-0.02em' }}>
            Why teams choose <span className="cmp-green-sweep">Nexvox</span>
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'20px' }}>
            {points.map((pt, i) => (
              <div key={i} className="cmp-pt-card feat-bullets-anim" style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'16px', padding:'32px 28px' }}>
                <div className={`cmp-icon-box${i > 0 ? ` cmp-icon-box-${i}` : ''}`} style={{ width:'46px', height:'46px', borderRadius:'12px', background:'rgba(37,211,102,0.1)', border:'1px solid rgba(37,211,102,0.22)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'20px' }}>
                  {ICONS[pt.icon] ?? pt.icon}
                </div>
                <h3 style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'1.05rem', fontWeight:700, color:'#F0F0F0', marginBottom:'10px' }}>{pt.title}</h3>
                <p style={{ fontSize:'0.9rem', color:'#666', lineHeight:1.75, fontFamily:"'DM Sans', sans-serif" }}>{pt.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section style={{ padding:'0 24px 140px', textAlign:'center' }}>
          <div className="cmp-cta-card" style={{ background:'rgba(37,211,102,0.05)', border:'1px solid rgba(37,211,102,0.15)', borderRadius:'20px', padding:'60px 40px', maxWidth:'600px', margin:'0 auto' }}>
            <h2 style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:'clamp(1.6rem, 3vw, 2.2rem)', fontWeight:700, color:'#F0F0F0', marginBottom:'14px', letterSpacing:'-0.02em' }}>
              Ready to switch?
            </h2>
            <p style={{ fontSize:'1rem', color:'#666', lineHeight:1.75, fontFamily:"'DM Sans', sans-serif", marginBottom:'32px', maxWidth:'400px', margin:'0 auto 32px' }}>
              {tagline}
            </p>
            <a href="https://app.nexvox.co/" target="_blank" rel="noopener noreferrer" className="btn-primary">Get Started Free</a>
          </div>
        </section>

      </main>

      <footer style={{ position:'relative', zIndex:1, borderTop:'1px solid rgba(255,255,255,0.06)', padding:'32px 24px', textAlign:'center' }}>
        <p style={{ fontSize:'0.85rem', color:'#444', fontFamily:"'DM Sans', sans-serif" }}>© 2025 Nexvox. All rights reserved.</p>
      </footer>
    </>
  );
}
