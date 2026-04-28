import { Link } from 'react-router-dom';
import FeatureLayout from './FeatureLayout';

function InboxIllustration() {
  return (
    <>
      <style>{`
        @keyframes msgSlideIn {
          0% { opacity: 0; transform: translateX(-28px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes arrowFlow {
          0%, 100% { opacity: 0.3; transform: translateX(0); }
          50% { opacity: 1; transform: translateX(5px); }
        }
        @keyframes inboxGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
          50% { box-shadow: 0 0 24px rgba(37,211,102,0.2); }
        }
        @keyframes pingDot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.6); opacity: 0.5; }
        }
        .src-row { opacity: 0; animation: msgSlideIn 0.5s ease forwards; }
        .src-row:nth-child(1) { animation-delay: 0.3s; }
        .src-row:nth-child(2) { animation-delay: 0.6s; }
        .src-row:nth-child(3) { animation-delay: 0.9s; }
        .flow-arrow { animation: arrowFlow 1.6s ease-in-out infinite; }
        .flow-arrow:nth-child(2) { animation-delay: 0.3s; }
        .flow-arrow:nth-child(3) { animation-delay: 0.6s; }
        .inbox-box { animation: inboxGlow 2.5s ease-in-out infinite; }
        .live-dot { animation: pingDot 1.4s ease-in-out infinite; }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {/* Sources */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'Sales', color: '#25D366', msg: 'Need pricing…' },
            { label: 'Support', color: '#128C7E', msg: 'Order issue' },
            { label: 'Marketing', color: '#075E54', msg: '12 replies' },
          ].map((s, i) => (
            <div key={i} className="src-row" style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '10px 14px', width: '160px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 700, color: '#080808', flexShrink: 0 }}>{s.label[0]}</div>
              <div>
                <div style={{ fontSize: '0.68rem', fontWeight: 600, color: '#E0E0E0', fontFamily: "'Space Grotesk', sans-serif" }}>{s.label}</div>
                <div style={{ fontSize: '0.6rem', color: '#555' }}>{s.msg}</div>
              </div>
            </div>
          ))}
        </div>
        {/* Arrows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {[0,1,2].map(i => <div key={i} className="flow-arrow" style={{ color: '#25D366', fontSize: '1.1rem' }}>→</div>)}
        </div>
        {/* Inbox */}
        <div className="inbox-box" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(37,211,102,0.25)', borderRadius: '14px', overflow: 'hidden', width: '200px' }}>
          <div style={{ background: 'rgba(37,211,102,0.08)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="live-dot" style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#25D366' }} />
            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#25D366', fontFamily: "'Space Grotesk', sans-serif" }}>Unified Inbox</span>
          </div>
          {[
            { init: 'AK', name: 'Ayesha K.', preview: 'Pricing info?', badge: '2', color: '#25D366' },
            { init: 'MR', name: 'Muhammad R.', preview: 'Order issue', color: '#128C7E' },
            { init: 'SB', name: 'Sara B.', preview: 'Campaign reply', color: '#075E54' },
          ].map((m, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none', background: i === 0 ? 'rgba(37,211,102,0.05)' : 'transparent' }}>
              <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', fontWeight: 700, color: '#080808', flexShrink: 0 }}>{m.init}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.64rem', fontWeight: 600, color: '#E0E0E0' }}>{m.name}</div>
                <div style={{ fontSize: '0.58rem', color: '#555', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.preview}</div>
              </div>
              {m.badge && <div style={{ background: '#25D366', color: '#080808', borderRadius: '50%', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', fontWeight: 700 }}>{m.badge}</div>}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function UnifiedInbox() {
  return (
    <FeatureLayout>
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '130px 24px 80px', textAlign: 'center' }}>
        <div className="feat-content-wrap" style={{ maxWidth: '720px', width: '100%' }}>
          <p style={{ fontSize: '0.75rem', color: '#444', marginBottom: '24px', fontFamily: "'DM Sans', sans-serif" }}>
            <Link to="/" style={{ color: '#444' }}>Home</Link> / <Link to="/#features" style={{ color: '#444' }}>Features</Link> / <span style={{ color: '#25D366' }}>Unified Inbox</span>
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '100px', padding: '5px 14px', fontSize: '0.75rem', fontWeight: 500, color: '#25D366', marginBottom: '28px' }}>
            <span style={{ width: '5px', height: '5px', background: '#25D366', borderRadius: '50%', display: 'inline-block' }} />
            All conversations, one place
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: '#F0F0F0', lineHeight: 1.15, marginBottom: '20px' }}>
            One inbox.<br />Every conversation.
          </h1>

          <p style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)', color: '#777', lineHeight: 1.8, marginBottom: '36px', fontFamily: "'DM Sans', sans-serif" }}>
            Stop juggling multiple devices and numbers. Every WhatsApp message from every channel lands in one shared team inbox — assigned, tagged, and resolved fast.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <Link to="/" className="btn-primary">Get Started Free</Link>
            <Link to="/#pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </div>

        {/* Illustration */}
        <div className="feat-card-anim" style={{ width: '100%', maxWidth: '560px', margin: '0 auto 60px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px 24px' }}>
          <InboxIllustration />
        </div>

        {/* Quick bullets */}
        <div className="feat-bullets-anim" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '✦', text: 'All numbers, one view' },
            { icon: '✦', text: 'Auto-assign to agents' },
            { icon: '✦', text: 'Full message history' },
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
