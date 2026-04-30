import { useEffect, useRef, useState } from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Connect Your Number',
    tag: 'Setup in 5 min',
    desc: 'Link your official WhatsApp Business API number through our guided setup. Works with new numbers or existing business accounts. Verification takes under 5 minutes.',
    icon: (active) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
        stroke={active ? '#25D366' : '#444'} strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round"
        style={{ transition: 'stroke 0.4s ease' }}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.65 3.5 2 2 0 0 1 3.62 1.5h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.1a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        {/* Signal arcs — always green, pulse in/out */}
        <path d="M14.8 5 a3.5 3.5 0 0 1 3.5 -3.5"
          stroke="#25D366" strokeWidth="1.4" fill="none"
          style={{ strokeOpacity: 0, animation: 'hiwSignal 2.2s ease-in-out infinite 0s' }}/>
        <path d="M13.2 7.2 a6 6 0 0 1 6.2 -6.2"
          stroke="#25D366" strokeWidth="1.4" fill="none"
          style={{ strokeOpacity: 0, animation: 'hiwSignal 2.2s ease-in-out infinite 0.38s' }}/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Invite Your Team',
    tag: 'Unlimited agents',
    desc: 'Add agents, create departments, and configure role-based permissions. Set up auto-assignment rules so conversations land in the right hands every time.',
    icon: (active) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
        stroke={active ? '#25D366' : '#444'} strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round"
        style={{ transition: 'stroke 0.4s ease' }}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        {/* Expanding ping ring */}
        <circle cx="9" cy="7" r="4" fill="none" stroke="#25D366" strokeWidth="1.4"
          style={{ transformOrigin: '9px 7px', strokeOpacity: 0, animation: 'hiwPing 2.4s ease-out infinite' }}/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Start Serving Customers',
    tag: 'Live in 10 min',
    desc: 'Go live instantly. Respond faster with saved replies, run your first broadcast, and let your chatbot handle FAQs while your team focuses on what matters.',
    icon: (active) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
        stroke={active ? '#25D366' : '#444'} strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round"
        style={{ transition: 'stroke 0.4s ease' }}>
        {/* Bolt flashes bright then dims */}
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"
          style={{ animation: 'hiwZap 2.8s ease-in-out infinite' }}/>
      </svg>
    ),
  },
];

const STYLE = `
  @keyframes hiwSignal {
    0%, 100% { stroke-opacity: 0; }
    25%       { stroke-opacity: 0.9; }
    65%       { stroke-opacity: 0.9; }
    90%       { stroke-opacity: 0; }
  }
  @keyframes hiwPing {
    0%   { transform: scale(1);   stroke-opacity: 0.7; }
    100% { transform: scale(2.3); stroke-opacity: 0; }
  }
  @keyframes hiwZap {
    0%, 50%, 100% { stroke-opacity: 1; }
    68%, 82%      { stroke-opacity: 0.1; }
  }

  #how-it-works {
    padding: 140px 24px;
    max-width: 1160px;
    margin: 0 auto;
  }

  .hiw-header { max-width: 520px; }

  .hiw-grid {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 80px;
    align-items: start;
    margin-top: 80px;
  }

  /* ── Left sticky panel ── */
  .hiw-sticky {
    position: sticky;
    top: 110px;
  }

  .hiw-steps-label {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.72rem;
    font-weight: 600;
    color: #585858;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 24px;
  }

  .hiw-nav {
    position: relative;
    padding-left: 36px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .hiw-nav-track {
    position: absolute;
    left: 9px;
    top: 10px;
    bottom: 10px;
    width: 2px;
    background: rgba(255,255,255,0.07);
    border-radius: 2px;
  }

  .hiw-nav-fill {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    border-radius: 2px;
    background: linear-gradient(180deg, #25D366, #1aaa52);
    transition: height 0.18s ease-out;
    box-shadow: 0 0 8px rgba(37,211,102,0.4);
  }

  .hiw-nav-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 0;
    cursor: default;
    position: relative;
  }

  .hiw-nav-dot {
    position: absolute;
    left: -36px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.1);
    background: rgba(19,19,22,1);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
    transition: border-color 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
  }

  .hiw-nav-dot.done {
    border-color: rgba(37,211,102,0.5);
    background: rgba(37,211,102,0.08);
  }

  .hiw-nav-dot.active {
    border-color: #25D366;
    background: rgba(37,211,102,0.15);
    box-shadow: 0 0 14px rgba(37,211,102,0.35);
  }

  @keyframes hiwDotPulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); }
    50%      { box-shadow: 0 0 0 5px rgba(37,211,102,0); }
  }
  .hiw-nav-dot.active { animation: hiwDotPulse 2s ease-in-out infinite; }

  .hiw-dot-inner {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #25D366;
    opacity: 0;
    transform: scale(0);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .hiw-nav-dot.active .hiw-dot-inner {
    opacity: 1;
    transform: scale(1);
  }

  .hiw-nav-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    color: #484848;
    font-weight: 400;
    transition: color 0.3s ease, font-weight 0.3s ease;
    line-height: 1.3;
  }
  .hiw-nav-item.active .hiw-nav-label {
    color: #e8e8e8;
    font-weight: 600;
  }
  .hiw-nav-item.done .hiw-nav-label {
    color: #686868;
  }

  /* ── Step cards ── */
  .hiw-steps-col {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .hiw-step {
    position: relative;
    padding: 44px 48px;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.06);
    background: rgba(255,255,255,0.02);
    overflow: hidden;
    opacity: 0;
    transform: translateY(32px);
    transition:
      opacity     0.55s cubic-bezier(0.2,0,0.2,1),
      transform   0.55s cubic-bezier(0.2,0,0.2,1),
      border-color 0.4s ease,
      background   0.4s ease,
      box-shadow   0.4s ease;
  }

  .hiw-step.in-view {
    opacity: 0.45;
    transform: translateY(0);
  }

  .hiw-step.active {
    opacity: 1;
    border-color: rgba(37,211,102,0.22);
    background: rgba(37,211,102,0.035);
    box-shadow:
      0 0 0 1px rgba(37,211,102,0.08),
      0 24px 64px rgba(37,211,102,0.07),
      inset 0 0 60px rgba(37,211,102,0.025);
  }

  /* Radial glow at top-left corner */
  .hiw-step::after {
    content: '';
    position: absolute;
    top: -40px;
    left: -40px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,211,102,0.1) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.5s ease;
    pointer-events: none;
  }
  .hiw-step.active::after { opacity: 1; }

  /* Scan line at top of active card */
  @keyframes hiwScan {
    0%   { transform: translateX(-100%); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 1; }
    100% { transform: translateX(500%); opacity: 0; }
  }
  .hiw-scan {
    position: absolute;
    top: 0;
    left: 0;
    width: 22%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #25D366, rgba(37,211,102,0.4), transparent);
    opacity: 0;
    pointer-events: none;
  }
  .hiw-step.active .hiw-scan {
    animation: hiwScan 3s ease-in-out 0.6s infinite;
  }

  /* Big background number */
  .hiw-step-num {
    position: absolute;
    top: 28px;
    right: 36px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 5rem;
    font-weight: 800;
    letter-spacing: -0.06em;
    line-height: 1;
    color: rgba(255,255,255,0.04);
    transition: color 0.4s ease;
    user-select: none;
  }
  .hiw-step.active .hiw-step-num {
    color: rgba(37,211,102,0.1);
  }

  /* Icon box */
  .hiw-icon-box {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 22px;
    transition: border-color 0.4s ease, background 0.4s ease, box-shadow 0.4s ease;
  }
  .hiw-step.active .hiw-icon-box {
    border-color: rgba(37,211,102,0.28);
    background: rgba(37,211,102,0.1);
    box-shadow: 0 0 20px rgba(37,211,102,0.12);
  }

  /* Tag pill */
  .hiw-tag {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 4px 13px;
    border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.03);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.72rem;
    font-weight: 600;
    color: #585858;
    margin-bottom: 18px;
    transition: border-color 0.4s ease, background 0.4s ease, color 0.4s ease;
  }
  .hiw-tag-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #585858;
    transition: background 0.4s ease;
  }
  .hiw-step.active .hiw-tag {
    border-color: rgba(37,211,102,0.22);
    background: rgba(37,211,102,0.08);
    color: #25D366;
  }
  .hiw-step.active .hiw-tag-dot { background: #25D366; }

  .hiw-step-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.35rem;
    font-weight: 700;
    color: #F0F0F0;
    margin-bottom: 12px;
    letter-spacing: -0.02em;
  }

  .hiw-step-desc {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.92rem;
    color: #585858;
    line-height: 1.85;
    transition: color 0.4s ease;
    max-width: 480px;
  }
  .hiw-step.active .hiw-step-desc { color: #8a8a8a; }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    #how-it-works { padding: 90px 20px; }
    .hiw-header { max-width: 100%; }
    .hiw-grid { grid-template-columns: 1fr; gap: 0; margin-top: 48px; }

    /* Hide the sticky nav — step numbers on cards make order clear */
    .hiw-sticky { display: none; }

    .hiw-steps-col { gap: 14px; }

    .hiw-step {
      opacity: 1 !important;
      transform: none !important;
      padding: 32px 28px;
    }
    .hiw-step-desc { max-width: 100%; }
  }

  @media (max-width: 540px) {
    #how-it-works { padding: 72px 16px; }
    .hiw-steps-col { gap: 12px; }
    .hiw-step { padding: 26px 20px; }
    .hiw-step-num { font-size: 3rem; top: 18px; right: 18px; }
    .hiw-step-title { font-size: 1.18rem; }
    .hiw-step-desc { font-size: 0.875rem; line-height: 1.75; }
    .hiw-icon-box { width: 46px; height: 46px; margin-bottom: 16px; }
    .hiw-tag { font-size: 0.68rem; padding: 3px 11px; margin-bottom: 14px; }
  }
`;

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const stepsColRef = useRef(null);
  const navRef = useRef(null);
  const navFillRef = useRef(null);

  useEffect(() => {
    // Sync nav height to 40% of steps column height
    const syncHeight = () => {
      if (stepsColRef.current && navRef.current) {
        navRef.current.style.height = (stepsColRef.current.offsetHeight * 0.4) + 'px';
      }
    };
    syncHeight();
    window.addEventListener('resize', syncHeight);

    // Entry observer — fade in cards
    const entryObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in-view');
        });
      },
      { threshold: 0.12 }
    );
    stepRefs.current.forEach((r) => r && entryObs.observe(r));

    // Scroll → active step + nav line (direct DOM write, no setState for fill)
    const onScroll = () => {
      const mid = window.innerHeight * 0.46;
      let bestIdx = 0;
      let bestDist = Infinity;

      stepRefs.current.forEach((ref, i) => {
        if (!ref) return;
        const rect = ref.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - mid);
        if (dist < bestDist) { bestDist = dist; bestIdx = i; }
      });

      setActiveStep(bestIdx);

      // Nav fill only needed on desktop (panel is hidden on mobile)
      if (window.innerWidth > 900) {
        const first = stepRefs.current[0];
        const last  = stepRefs.current[stepRefs.current.length - 1];
        if (first && last && navFillRef.current) {
          const fRect = first.getBoundingClientRect();
          const lRect = last.getBoundingClientRect();
          const total   = lRect.bottom - fRect.top;
          const scrolled = mid - fRect.top;
          const pct = Math.min(100, Math.max(0, (scrolled / total) * 100));
          navFillRef.current.style.height = pct + '%';
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncHeight);
      entryObs.disconnect();
    };
  }, []);

  return (
    <>
      <style>{STYLE}</style>

      <section id="how-it-works">

        {/* Section header */}
        <div className="hiw-header reveal">
          <span className="section-label">Getting Started</span>
          <h2 className="section-title">Up and running in<br />under 10 minutes</h2>
          <p className="section-sub">No technical knowledge required. Connect your WhatsApp Business number and your team is live.</p>
        </div>

        <div className="hiw-grid">

          {/* ── Left sticky panel ── */}
          <div className="hiw-sticky">
            <p className="hiw-steps-label">Steps</p>

            <div className="hiw-nav" ref={navRef}>
              {/* Progress track + fill */}
              <div className="hiw-nav-track">
                <div className="hiw-nav-fill" ref={navFillRef} />
              </div>

              {STEPS.map((s, i) => (
                <div
                  key={i}
                  className={`hiw-nav-item${activeStep === i ? ' active' : activeStep > i ? ' done' : ''}`}
                >
                  <div className={`hiw-nav-dot${activeStep === i ? ' active' : activeStep > i ? ' done' : ''}`}>
                    {activeStep > i ? (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <polyline points="2,5.5 4.2,8 8,3" stroke="#25D366" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <div className="hiw-dot-inner" />
                    )}
                  </div>
                  <span className="hiw-nav-label">{s.title}</span>
                </div>
              ))}
            </div>

          </div>

          {/* ── Right step cards ── */}
          <div className="hiw-steps-col" ref={stepsColRef}>
            {STEPS.map((s, i) => (
              <div
                key={i}
                ref={(el) => (stepRefs.current[i] = el)}
                className={`hiw-step${activeStep === i ? ' active' : ''}`}
              >
                {/* Animated scan line */}
                <div className="hiw-scan" />

                {/* Large background number */}
                <span className="hiw-step-num">{s.num}</span>

                {/* Icon */}
                <div className="hiw-icon-box">{s.icon(activeStep === i)}</div>

                {/* Tag */}
                <div className="hiw-tag">
                  <span className="hiw-tag-dot" />
                  {s.tag}
                </div>

                <h3 className="hiw-step-title">{s.title}</h3>
                <p className="hiw-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
