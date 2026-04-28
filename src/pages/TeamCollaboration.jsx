import { Link } from 'react-router-dom';
import FeatureLayout from './FeatureLayout';

function TeamIllustration() {
  const agents = [
    { init: 'AK', color: '#25D366', name: 'Support', badge: '3' },
    { init: 'MR', color: '#128C7E', name: 'Sales', badge: '5' },
    { init: 'SB', color: '#075E54', name: 'Billing', badge: '2' },
  ];

  return (
    <>
      <style>{`
        @keyframes cardIn {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes assignLine {
          0% { stroke-dashoffset: 100; opacity: 0; }
          40% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes agentIn {
          0% { opacity: 0; transform: scale(0.7); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes badgePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        .tc-queue { opacity: 0; animation: cardIn 0.45s ease forwards; }
        .tc-queue:nth-child(1) { animation-delay: 0.2s; }
        .tc-queue:nth-child(2) { animation-delay: 0.45s; }
        .tc-queue:nth-child(3) { animation-delay: 0.7s; }
        .tc-line { stroke-dasharray: 100; animation: assignLine 0.5s ease forwards; }
        .tc-line:nth-child(1) { animation-delay: 0.9s; }
        .tc-line:nth-child(2) { animation-delay: 1.1s; }
        .tc-line:nth-child(3) { animation-delay: 1.3s; }
        .tc-agent { opacity: 0; animation: agentIn 0.4s ease forwards; }
        .tc-agent:nth-child(1) { animation-delay: 1.1s; }
        .tc-agent:nth-child(2) { animation-delay: 1.3s; }
        .tc-agent:nth-child(3) { animation-delay: 1.5s; }
        .tc-badge { animation: badgePulse 1.8s ease-in-out infinite 1.8s; }
      `}</style>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', justifyContent: 'center' }}>
        {/* Queue */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '0.62rem', color: '#555', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, textAlign: 'center', marginBottom: '4px' }}>INCOMING</div>
          {['Order help', 'Pricing?', 'Refund req.'].map((msg, i) => (
            <div key={i} className="tc-queue" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '8px', padding: '8px 12px', fontSize: '0.62rem', color: '#aaa', width: '110px', textAlign: 'left' }}>
              💬 {msg}
            </div>
          ))}
        </div>

        {/* SVG arrows */}
        <div style={{ position: 'relative', width: '60px', height: '120px' }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
            <line className="tc-line" x1="0" y1="20" x2="60" y2="20" stroke="#25D366" strokeWidth="1.5" />
            <line className="tc-line" x1="0" y1="60" x2="60" y2="60" stroke="#128C7E" strokeWidth="1.5" />
            <line className="tc-line" x1="0" y1="100" x2="60" y2="100" stroke="#075E54" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Agents */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '0.62rem', color: '#555', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, textAlign: 'center', marginBottom: '4px' }}>ASSIGNED TO</div>
          {agents.map((a, i) => (
            <div key={i} className="tc-agent" style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '8px 12px', width: '140px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700, color: '#080808', flexShrink: 0 }}>{a.init}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 600, color: '#E0E0E0', fontFamily: "'Space Grotesk', sans-serif" }}>{a.name}</div>
              </div>
              <div className="tc-badge" style={{ background: a.color, color: '#080808', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', fontWeight: 700 }}>{a.badge}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function TeamCollaboration() {
  return (
    <FeatureLayout>
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '130px 24px 80px', textAlign: 'center' }}>
        <div className="feat-content-wrap" style={{ maxWidth: '720px', width: '100%' }}>
          <p style={{ fontSize: '0.75rem', color: '#444', marginBottom: '24px', fontFamily: "'DM Sans', sans-serif" }}>
            <Link to="/" style={{ color: '#444' }}>Home</Link> / <Link to="/#features" style={{ color: '#444' }}>Features</Link> / <span style={{ color: '#25D366' }}>Team Collaboration</span>
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '100px', padding: '5px 14px', fontSize: '0.75rem', fontWeight: 500, color: '#25D366', marginBottom: '28px' }}>
            <span style={{ width: '5px', height: '5px', background: '#25D366', borderRadius: '50%', display: 'inline-block' }} />
            Built for teams
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: '#F0F0F0', lineHeight: 1.15, marginBottom: '20px' }}>
            Your whole team.<br />One platform.
          </h1>

          <p style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)', color: '#777', lineHeight: 1.8, marginBottom: '36px', fontFamily: "'DM Sans', sans-serif" }}>
            Add agents, create departments, and automatically route conversations to the right person. Everyone always knows exactly who owns what.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <Link to="/" className="btn-primary">Get Started Free</Link>
            <Link to="/#pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </div>

        {/* Illustration */}
        <div className="feat-card-anim" style={{ width: '100%', maxWidth: '520px', margin: '0 auto 60px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '36px 28px' }}>
          <TeamIllustration />
        </div>

        {/* Quick bullets */}
        <div className="feat-bullets-anim" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '✦', text: 'Unlimited agents' },
            { icon: '✦', text: 'Smart auto-assign' },
            { icon: '✦', text: 'Role-based permissions' },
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
