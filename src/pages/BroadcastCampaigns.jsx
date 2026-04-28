import { Link } from 'react-router-dom';
import FeatureLayout from './FeatureLayout';

function BroadcastIllustration() {
  const contacts = [
    { init: 'AR', color: '#25D366', deg: -60 },
    { init: 'FS', color: '#128C7E', deg: -30 },
    { init: 'KM', color: '#075E54', deg: 0 },
    { init: 'PL', color: '#25D366', deg: 30 },
    { init: 'TN', color: '#128C7E', deg: 60 },
    { init: 'ZR', color: '#25D366', deg: 90 },
  ];

  return (
    <>
      <style>{`
        @keyframes lineExpand {
          0% { stroke-dashoffset: 120; opacity: 0; }
          40% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes avatarPop {
          0% { opacity: 0; transform: scale(0.4); }
          70% { transform: scale(1.15); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes checkPop {
          0% { opacity: 0; transform: scale(0); }
          60% { transform: scale(1.3); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes centerPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.4); }
          50% { box-shadow: 0 0 0 14px rgba(37,211,102,0); }
        }
        .bc-line { stroke-dasharray: 120; animation: lineExpand 0.7s ease forwards; }
        .bc-line:nth-child(1) { animation-delay: 0.4s; }
        .bc-line:nth-child(2) { animation-delay: 0.55s; }
        .bc-line:nth-child(3) { animation-delay: 0.7s; }
        .bc-line:nth-child(4) { animation-delay: 0.85s; }
        .bc-line:nth-child(5) { animation-delay: 1.0s; }
        .bc-line:nth-child(6) { animation-delay: 1.15s; }
        .bc-avatar { opacity: 0; animation: avatarPop 0.4s ease forwards; }
        .bc-avatar:nth-child(1) { animation-delay: 0.8s; }
        .bc-avatar:nth-child(2) { animation-delay: 0.95s; }
        .bc-avatar:nth-child(3) { animation-delay: 1.1s; }
        .bc-avatar:nth-child(4) { animation-delay: 1.25s; }
        .bc-avatar:nth-child(5) { animation-delay: 1.4s; }
        .bc-avatar:nth-child(6) { animation-delay: 1.55s; }
        .bc-check { opacity: 0; animation: checkPop 0.3s ease forwards; }
        .bc-check:nth-child(1) { animation-delay: 1.1s; }
        .bc-check:nth-child(2) { animation-delay: 1.25s; }
        .bc-check:nth-child(3) { animation-delay: 1.4s; }
        .bc-check:nth-child(4) { animation-delay: 1.55s; }
        .bc-check:nth-child(5) { animation-delay: 1.7s; }
        .bc-check:nth-child(6) { animation-delay: 1.85s; }
        .bc-center { animation: centerPulse 2s ease-in-out infinite 0.5s; }
      `}</style>
      <div style={{ position: 'relative', width: '300px', height: '300px', margin: '0 auto' }}>
        {/* SVG lines */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
          {contacts.map((c, i) => {
            const rad = (c.deg - 90) * (Math.PI / 180);
            const r = 120;
            const cx = 150, cy = 150;
            const x2 = cx + r * Math.cos(rad);
            const y2 = cy + r * Math.sin(rad);
            return <line key={i} className="bc-line" x1={cx} y1={cy} x2={x2} y2={y2} stroke="rgba(37,211,102,0.35)" strokeWidth="1.5" />;
          })}
        </svg>

        {/* Center card */}
        <div className="bc-center" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'rgba(37,211,102,0.1)', border: '1.5px solid rgba(37,211,102,0.4)', borderRadius: '14px', padding: '12px 16px', textAlign: 'center', zIndex: 2 }}>
          <div style={{ fontSize: '0.65rem', color: '#25D366', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", marginBottom: '4px' }}>BROADCAST</div>
          <div style={{ fontSize: '0.6rem', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>Hi {'{name}'}, your order…</div>
        </div>

        {/* Avatars */}
        {contacts.map((c, i) => {
          const rad = (c.deg - 90) * (Math.PI / 180);
          const r = 120;
          const cx = 150, cy = 150;
          const x = cx + r * Math.cos(rad);
          const y = cy + r * Math.sin(rad);
          return (
            <div key={i} className="bc-avatar" style={{ position: 'absolute', left: x - 18, top: y - 18 }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700, color: '#080808' }}>{c.init}</div>
            </div>
          );
        })}

        {/* Checkmarks */}
        {contacts.map((c, i) => {
          const rad = (c.deg - 90) * (Math.PI / 180);
          const r = 120;
          const cx = 150, cy = 150;
          const x = cx + r * Math.cos(rad);
          const y = cy + r * Math.sin(rad);
          return (
            <div key={i} className="bc-check" style={{ position: 'absolute', left: x + 10, top: y - 18, background: '#25D366', width: '14px', height: '14px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="7" height="7" viewBox="0 0 10 10"><polyline points="2 5 4.5 7.5 8.5 2.5" stroke="#080808" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default function BroadcastCampaigns() {
  return (
    <FeatureLayout>
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '130px 24px 80px', textAlign: 'center' }}>
        <div className="feat-content-wrap" style={{ maxWidth: '720px', width: '100%' }}>
          <p style={{ fontSize: '0.75rem', color: '#444', marginBottom: '24px', fontFamily: "'DM Sans', sans-serif" }}>
            <Link to="/" style={{ color: '#444' }}>Home</Link> / <Link to="/#features" style={{ color: '#444' }}>Features</Link> / <span style={{ color: '#25D366' }}>Broadcast Campaigns</span>
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '100px', padding: '5px 14px', fontSize: '0.75rem', fontWeight: 500, color: '#25D366', marginBottom: '28px' }}>
            <span style={{ width: '5px', height: '5px', background: '#25D366', borderRadius: '50%', display: 'inline-block' }} />
            Mass messaging, zero effort
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: '#F0F0F0', lineHeight: 1.15, marginBottom: '20px' }}>
            Reach thousands.<br />One click.
          </h1>

          <p style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)', color: '#777', lineHeight: 1.8, marginBottom: '36px', fontFamily: "'DM Sans', sans-serif" }}>
            Send personalised WhatsApp messages to your entire contact list in seconds. Track who received, read, and replied — all from one dashboard.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <Link to="/" className="btn-primary">Get Started Free</Link>
            <Link to="/#pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </div>

        {/* Illustration */}
        <div className="feat-card-anim" style={{ width: '100%', maxWidth: '400px', margin: '0 auto 60px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px 24px' }}>
          <BroadcastIllustration />
        </div>

        {/* Quick bullets */}
        <div className="feat-bullets-anim" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '✦', text: 'Personalised per contact' },
            { icon: '✦', text: 'Rich media & buttons' },
            { icon: '✦', text: 'Live delivery stats' },
          ].map((b, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(37,211,102,0.06)', border: '1px solid rgba(37,211,102,0.12)', borderRadius: '100px', padding: '8px 18px', fontSize: '0.82rem', color: '#ccc', fontFamily: "'DM Sans', sans-serif" }}>
              <span style={{ color: '#25D366', fontSize: '0.6rem' }}>{b.icon}</span> {b.text}
            </div>
          ))}
        </div>
      </section>
    </FeatureLayout>
  );
}
