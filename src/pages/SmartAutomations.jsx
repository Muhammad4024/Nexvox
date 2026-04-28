import { Link } from 'react-router-dom';
import FeatureLayout from './FeatureLayout';

function AutomationIllustration() {
  const steps = [
    { icon: '⚡', label: 'TRIGGER', detail: 'Keyword: "urgent"', color: '#25D366' },
    { icon: '🔍', label: 'CONDITION', detail: 'Outside work hours?', color: '#128C7E' },
    { icon: '🚀', label: 'ACTION', detail: 'Escalate to manager', color: '#075E54' },
  ];

  return (
    <>
      <style>{`
        @keyframes stepIn {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes arrowSlide {
          0%, 100% { opacity: 0.3; transform: translateX(0); }
          50% { opacity: 1; transform: translateX(5px); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
          50% { box-shadow: 0 0 20px rgba(37,211,102,0.2); }
        }
        .sa-step { opacity: 0; animation: stepIn 0.5s ease forwards; }
        .sa-step:nth-child(1) { animation-delay: 0.3s; }
        .sa-step:nth-child(2) { animation-delay: 0.7s; }
        .sa-step:nth-child(3) { animation-delay: 1.1s; }
        .sa-arrow { animation: arrowSlide 1.4s ease-in-out infinite; }
        .sa-arrow:nth-child(1) { animation-delay: 0.5s; }
        .sa-arrow:nth-child(2) { animation-delay: 0.9s; }
        .sa-glow { animation: glowPulse 2.5s ease-in-out infinite 1.5s; }

        @keyframes ruleAppear {
          0% { opacity: 0; transform: translateX(-10px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .sa-rule { opacity: 0; animation: ruleAppear 0.4s ease forwards; }
        .sa-rule:nth-child(1) { animation-delay: 1.6s; }
        .sa-rule:nth-child(2) { animation-delay: 1.9s; }
        .sa-rule:nth-child(3) { animation-delay: 2.2s; }
      `}</style>

      <div style={{ width: '100%' }}>
        {/* Flow steps */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {steps.map((s, i) => (
            <>
              <div key={s.label} className="sa-step" style={{ background: 'rgba(255,255,255,0.03)', border: `1.5px solid ${s.color}30`, borderRadius: '12px', padding: '12px 16px', textAlign: 'center', minWidth: '110px' }}>
                <div style={{ fontSize: '1.2rem', marginBottom: '6px' }}>{s.icon}</div>
                <div style={{ fontSize: '0.6rem', fontWeight: 700, color: s.color, fontFamily: "'Space Grotesk', sans-serif", marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '0.58rem', color: '#666', fontFamily: "'DM Sans', sans-serif" }}>{s.detail}</div>
              </div>
              {i < steps.length - 1 && (
                <div key={`arrow-${i}`} className="sa-arrow" style={{ color: '#25D366', fontSize: '1.2rem', opacity: 0.5 }}>→</div>
              )}
            </>
          ))}
        </div>

        {/* Example rules */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '16px 20px' }}>
          <div style={{ fontSize: '0.6rem', color: '#444', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Active Rules</div>
          {[
            { trigger: 'Outside hours', action: 'Send auto-reply', on: true },
            { trigger: '"Refund" keyword', action: 'Escalate to billing', on: true },
            { trigger: 'Idle 10 min', action: 'Close conversation', on: false },
          ].map((r, i) => (
            <div key={i} className="sa-rule" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
              <div>
                <span style={{ fontSize: '0.63rem', color: '#aaa' }}>{r.trigger}</span>
                <span style={{ fontSize: '0.58rem', color: '#444', margin: '0 6px' }}>→</span>
                <span style={{ fontSize: '0.63rem', color: '#777' }}>{r.action}</span>
              </div>
              <div style={{ width: '28px', height: '14px', background: r.on ? '#25D366' : 'rgba(255,255,255,0.1)', borderRadius: '100px', position: 'relative', flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: '2px', left: r.on ? '14px' : '2px', width: '10px', height: '10px', background: r.on ? '#080808' : '#555', borderRadius: '50%', transition: 'left 0.2s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function SmartAutomations() {
  return (
    <FeatureLayout>
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '130px 24px 80px', textAlign: 'center' }}>
        <div className="feat-content-wrap" style={{ maxWidth: '720px', width: '100%' }}>
          <p style={{ fontSize: '0.75rem', color: '#444', marginBottom: '24px', fontFamily: "'DM Sans', sans-serif" }}>
            <Link to="/" style={{ color: '#444' }}>Home</Link> / <Link to="/#features" style={{ color: '#444' }}>Features</Link> / <span style={{ color: '#25D366' }}>Smart Automations</span>
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '100px', padding: '5px 14px', fontSize: '0.75rem', fontWeight: 500, color: '#25D366', marginBottom: '28px' }}>
            <span style={{ width: '5px', height: '5px', background: '#25D366', borderRadius: '50%', display: 'inline-block' }} />
            Set it and forget it
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: '#F0F0F0', lineHeight: 1.15, marginBottom: '20px' }}>
            Work smarter<br />with automations.
          </h1>

          <p style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)', color: '#777', lineHeight: 1.8, marginBottom: '36px', fontFamily: "'DM Sans', sans-serif" }}>
            Set rules that trigger automatically based on keywords, time, or customer actions. Reply outside hours, escalate urgent chats, and close idle conversations — all without lifting a finger.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <Link to="/" className="btn-primary">Get Started Free</Link>
            <Link to="/#pricing" className="btn-secondary">View Pricing</Link>
          </div>
        </div>

        {/* Illustration */}
        <div className="feat-card-anim" style={{ width: '100%', maxWidth: '520px', margin: '0 auto 60px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '32px 28px' }}>
          <AutomationIllustration />
        </div>

        {/* Quick bullets */}
        <div className="feat-bullets-anim" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '✦', text: 'Keyword triggers' },
            { icon: '✦', text: 'Time-based rules' },
            { icon: '✦', text: 'Instant escalation' },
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
