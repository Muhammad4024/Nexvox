import { Link } from 'react-router-dom';
import FeatureLayout from './FeatureLayout';

function ChatbotIllustration() {
  return (
    <>
      <style>{`
        @keyframes nodeAppear {
          0% { opacity: 0; transform: scale(0.7); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes pathDraw {
          0% { stroke-dashoffset: 80; opacity: 0; }
          30% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes typingBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .cb-node { opacity: 0; animation: nodeAppear 0.4s ease forwards; }
        .cb-node-1 { animation-delay: 0.2s; }
        .cb-node-2 { animation-delay: 0.7s; }
        .cb-node-3 { animation-delay: 1.1s; }
        .cb-node-4 { animation-delay: 1.5s; }
        .cb-node-5 { animation-delay: 1.9s; }
        .cb-path { stroke-dasharray: 80; animation: pathDraw 0.5s ease forwards; }
        .cb-path-1 { animation-delay: 0.5s; }
        .cb-path-2 { animation-delay: 0.9s; }
        .cb-path-3 { animation-delay: 1.3s; }
        .cb-path-4 { animation-delay: 1.7s; }
        .cb-cursor { animation: typingBlink 0.9s step-end infinite 2.3s; }
      `}</style>
      <div style={{ position: 'relative', width: '100%', maxWidth: '400px', margin: '0 auto', fontFamily: "'Space Grotesk', sans-serif" }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '240px', overflow: 'visible', pointerEvents: 'none' }}>
          <line className="cb-path cb-path-1" x1="50%" y1="38" x2="50%" y2="80" stroke="#25D366" strokeWidth="1.5" />
          <line className="cb-path cb-path-2" x1="50%" y1="120" x2="28%" y2="160" stroke="#25D366" strokeWidth="1.5" />
          <line className="cb-path cb-path-3" x1="50%" y1="120" x2="72%" y2="160" stroke="#25D366" strokeWidth="1.5" />
          <line className="cb-path cb-path-4" x1="28%" y1="200" x2="50%" y2="236" stroke="#128C7E" strokeWidth="1.5" />
        </svg>

        <div style={{ paddingTop: '0px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
          {/* Trigger */}
          <div className="cb-node cb-node-1" style={{ background: 'rgba(37,211,102,0.1)', border: '1.5px solid rgba(37,211,102,0.4)', borderRadius: '10px', padding: '8px 16px', textAlign: 'center', fontSize: '0.7rem', color: '#25D366', fontWeight: 600 }}>
            👋 User sends message
          </div>
          <div style={{ height: '42px' }} />
          {/* Decision */}
          <div className="cb-node cb-node-2" style={{ background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '8px 18px', textAlign: 'center', fontSize: '0.68rem', color: '#E0E0E0', fontWeight: 600 }}>
            🤔 What do they need?
          </div>
          <div style={{ height: '42px' }} />
          {/* Two branches */}
          <div style={{ display: 'flex', gap: '16px', width: '100%', justifyContent: 'center' }}>
            <div className="cb-node cb-node-3" style={{ background: 'rgba(37,211,102,0.06)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '10px', padding: '8px 12px', textAlign: 'center', fontSize: '0.63rem', color: '#aaa', flex: 1 }}>
              📦 Order status
            </div>
            <div className="cb-node cb-node-4" style={{ background: 'rgba(37,211,102,0.06)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '10px', padding: '8px 12px', textAlign: 'center', fontSize: '0.63rem', color: '#aaa', flex: 1 }}>
              💬 Talk to agent
            </div>
          </div>
          <div style={{ height: '42px' }} />
          {/* Reply */}
          <div className="cb-node cb-node-5" style={{ background: 'rgba(18,140,126,0.08)', border: '1px solid rgba(18,140,126,0.2)', borderRadius: '10px', padding: '10px 16px', textAlign: 'left', fontSize: '0.63rem', color: '#aaa' }}>
            <span style={{ color: '#128C7E', fontWeight: 600, display: 'block', marginBottom: '4px' }}>AUTO REPLY</span>
            Your order #4521 is out for delivery<span className="cb-cursor">|</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default function ChatbotBuilder() {
  return (
    <FeatureLayout>
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '130px 24px 80px', textAlign: 'center' }}>
        <div className="feat-content-wrap" style={{ maxWidth: '720px', width: '100%' }}>
          <p style={{ fontSize: '0.75rem', color: '#444', marginBottom: '24px', fontFamily: "'DM Sans', sans-serif" }}>
            <Link to="/" style={{ color: '#444' }}>Home</Link> / <Link to="/#features" style={{ color: '#444' }}>Features</Link> / <span style={{ color: '#25D366' }}>Chatbot Builder</span>
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '100px', padding: '5px 14px', fontSize: '0.75rem', fontWeight: 500, color: '#25D366', marginBottom: '28px' }}>
            <span style={{ width: '5px', height: '5px', background: '#25D366', borderRadius: '50%', display: 'inline-block' }} />
            No code required
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: '#F0F0F0', lineHeight: 1.15, marginBottom: '20px' }}>
            Automate replies.<br />24 hours a day.
          </h1>

          <p style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)', color: '#777', lineHeight: 1.8, marginBottom: '36px', fontFamily: "'DM Sans', sans-serif" }}>
            Build conversation flows that answer FAQs, track orders, and qualify leads — without writing a single line of code. Your chatbot works while your team sleeps.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <Link to="/" className="btn-primary">Get Started Free</Link>
            <Link to="/#pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </div>

        {/* Illustration */}
        <div className="feat-card-anim" style={{ width: '100%', maxWidth: '460px', margin: '0 auto 60px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '36px 32px' }}>
          <ChatbotIllustration />
        </div>

        {/* Quick bullets */}
        <div className="feat-bullets-anim" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '✦', text: 'Visual drag-and-drop editor' },
            { icon: '✦', text: '24/7 auto-replies' },
            { icon: '✦', text: 'Handoff to live agent' },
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
