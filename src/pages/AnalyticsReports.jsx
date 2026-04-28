import { Link } from 'react-router-dom';
import FeatureLayout from './FeatureLayout';

function AnalyticsIllustration() {
  const bars = [
    { h: 55, color: '#128C7E', label: 'Mon', delay: '0.5s' },
    { h: 80, color: '#25D366', label: 'Tue', delay: '0.7s' },
    { h: 65, color: '#128C7E', label: 'Wed', delay: '0.9s' },
    { h: 90, color: '#25D366', label: 'Thu', delay: '1.1s' },
    { h: 75, color: '#128C7E', label: 'Fri', delay: '1.3s' },
    { h: 95, color: '#25D366', label: 'Sat', delay: '1.5s' },
  ];

  return (
    <>
      <style>{`
        @keyframes barGrow {
          0% { transform: scaleY(0); opacity: 0; }
          60% { opacity: 1; }
          100% { transform: scaleY(1); opacity: 1; }
        }
        @keyframes statFade {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes lineTrace {
          0% { stroke-dashoffset: 280; }
          100% { stroke-dashoffset: 0; }
        }
        .an-bar { transform-origin: bottom; transform: scaleY(0); animation: barGrow 0.5s ease forwards; }
        .an-stat { opacity: 0; animation: statFade 0.4s ease forwards; }
        .an-stat:nth-child(1) { animation-delay: 1.8s; }
        .an-stat:nth-child(2) { animation-delay: 2.0s; }
        .an-stat:nth-child(3) { animation-delay: 2.2s; }
        .an-line { stroke-dasharray: 280; animation: lineTrace 1.2s ease forwards 1.7s; }
      `}</style>

      <div style={{ width: '100%' }}>
        {/* Stat pills */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
          {[
            { label: 'Avg Response', value: '1.4 min' },
            { label: 'Resolved', value: '98%' },
            { label: 'This Week', value: '1,240' },
          ].map((s, i) => (
            <div key={i} className="an-stat" style={{ background: 'rgba(37,211,102,0.07)', border: '1px solid rgba(37,211,102,0.15)', borderRadius: '10px', padding: '8px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.6rem', color: '#555', fontFamily: "'DM Sans', sans-serif", marginBottom: '3px' }}>{s.label}</div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#25D366', fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '100px', justifyContent: 'center', marginBottom: '6px' }}>
          {bars.map((b, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div className="an-bar" style={{ width: '32px', height: b.h * 0.9 + 'px', background: b.color, borderRadius: '6px 6px 0 0', animationDelay: b.delay, opacity: 0.85 }} />
              <span style={{ fontSize: '0.55rem', color: '#444', fontFamily: "'DM Sans', sans-serif" }}>{b.label}</span>
            </div>
          ))}
        </div>

        {/* Trend line overlay */}
        <div style={{ textAlign: 'center', marginTop: '8px' }}>
          <svg width="240" height="40" viewBox="0 0 240 40">
            <polyline className="an-line" points="0,35 40,22 80,28 120,12 160,20 200,8 240,4" fill="none" stroke="#25D366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="280" />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function AnalyticsReports() {
  return (
    <FeatureLayout>
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '130px 24px 80px', textAlign: 'center' }}>
        <div className="feat-content-wrap" style={{ maxWidth: '720px', width: '100%' }}>
          <p style={{ fontSize: '0.75rem', color: '#444', marginBottom: '24px', fontFamily: "'DM Sans', sans-serif" }}>
            <Link to="/" style={{ color: '#444' }}>Home</Link> / <Link to="/#features" style={{ color: '#444' }}>Features</Link> / <span style={{ color: '#25D366' }}>Analytics & Reports</span>
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '100px', padding: '5px 14px', fontSize: '0.75rem', fontWeight: 500, color: '#25D366', marginBottom: '28px' }}>
            <span style={{ width: '5px', height: '5px', background: '#25D366', borderRadius: '50%', display: 'inline-block' }} />
            Data that drives decisions
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: '#F0F0F0', lineHeight: 1.15, marginBottom: '20px' }}>
            Numbers that<br />actually help.
          </h1>

          <p style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)', color: '#777', lineHeight: 1.8, marginBottom: '36px', fontFamily: "'DM Sans', sans-serif" }}>
            See response times, resolution rates, and agent performance on one live dashboard. Export any report to CSV and share it with your team in seconds.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <Link to="/" className="btn-primary">Get Started Free</Link>
            <Link to="/#pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </div>

        {/* Illustration */}
        <div className="feat-card-anim" style={{ width: '100%', maxWidth: '520px', margin: '0 auto 60px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px 28px' }}>
          <AnalyticsIllustration />
        </div>

        {/* Quick bullets */}
        <div className="feat-bullets-anim" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '✦', text: 'Real-time dashboard' },
            { icon: '✦', text: 'Agent performance scores' },
            { icon: '✦', text: 'Export to CSV anytime' },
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
