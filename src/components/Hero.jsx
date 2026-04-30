
import { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    // Headline word stagger
    const headline = document.getElementById('hero-headline');
    if (headline && headline.children.length === 0) {
      const text = 'Manage Every WhatsApp Conversation at Scale';
      const glowWords = ['WhatsApp', 'Scale'];
      text.split(' ').forEach((word, i, arr) => {
        const span = document.createElement('span');
        span.className = 'word' + (glowWords.includes(word) ? ' glow-word' : '');
        span.textContent = word;
        span.style.animationDelay = (0.2 + i * 0.08) + 's';
        headline.appendChild(span);
        if (i < arr.length - 1) headline.appendChild(document.createTextNode(' '));
      });
    }

    // Orb parallax
    const orb = document.getElementById('hero-orb');
    const onOrbMove = (e) => {
      if (!orb) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      orb.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    document.addEventListener('mousemove', onOrbMove);

    // Floating particles
    const container = document.getElementById('hero-particles');
    if (container) {
      for (let i = 0; i < 8; i++) {
        const p = document.createElement('div');
        p.className = 'hero-particle';
        const size = Math.random() < 0.4 ? 3 : 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = (Math.random() * 96 + 2) + '%';
        p.style.top  = (Math.random() * 90 + 5) + '%';
        p.style.setProperty('--dur', (12 + Math.random() * 16).toFixed(1) + 's');
        p.style.setProperty('--vx', ((Math.random() - 0.5) * 60).toFixed(0) + 'px');
        p.style.setProperty('--vy', (-(20 + Math.random() * 60)).toFixed(0) + 'px');
        p.style.animationDelay = (Math.random() * -20).toFixed(1) + 's';
        container.appendChild(p);
      }
    }

    // Buy Now strong magnetic follow
    const btn = document.getElementById('hero-primary-btn');
    if (btn) {
      let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
      let rafId = null, isHovered = false;

      const onEnter = () => {
        isHovered = true;
        btn.style.transition = 'box-shadow 0.2s';
        function spring() {
          currentX += (targetX - currentX) * 0.18;
          currentY += (targetY - currentY) * 0.18;
          btn.style.transform = `translate(${currentX}px, ${currentY}px) scale(1.06)`;
          if (isHovered || Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
            rafId = requestAnimationFrame(spring);
          }
        }
        rafId = requestAnimationFrame(spring);
      };
      const onBtnMove = (e) => {
        const rect = btn.getBoundingClientRect();
        targetX = (e.clientX - rect.left - rect.width / 2) * 0.55;
        targetY = (e.clientY - rect.top - rect.height / 2) * 0.55;
      };
      const onLeave = () => {
        isHovered = false;
        targetX = 0; targetY = 0;
        btn.style.transition = 'transform 0.5s cubic-bezier(0.2,0,0.2,1), box-shadow 0.2s';
        btn.style.transform = 'translate(0px,0px) scale(1)';
        cancelAnimationFrame(rafId);
      };
      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mousemove', onBtnMove);
      btn.addEventListener('mouseleave', onLeave);
    }

    // Prevent hash from being appended to URL for hero anchor buttons
    document.querySelectorAll('#hero a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const el = document.getElementById(a.getAttribute('href').slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });

    /* ── Mockup futuristic entry sequence ── */
    const mockupWrap = document.getElementById('hero-mockup');
    let mockSeqDone = false;
    let bodyClassObs = null;

    function startMockupSequence() {
      if (mockSeqDone || !mockupWrap) return;
      mockSeqDone = true;
      const innerMockup = mockupWrap.querySelector('.hero-mockup');
      if (!innerMockup) return;

      // 1. Scan line sweeps through the window
      const scan = document.createElement('div');
      scan.className = 'mock-scan-line';
      innerMockup.appendChild(scan);
      setTimeout(() => scan.parentNode && scan.remove(), 1600);

      // 2. Columns + messages reveal via CSS (triggered by class)
      mockupWrap.classList.add('mock-revealed');

      // 4. Typing indicator appears then disappears (live-feel)
      setTimeout(() => {
        const msgs = innerMockup.querySelector('.chat-messages');
        if (!msgs) return;
        const typing = document.createElement('div');
        typing.className = 'mock-typing-indicator';
        typing.innerHTML = '<div class="mock-typing-dot"></div><div class="mock-typing-dot"></div><div class="mock-typing-dot"></div>';
        msgs.appendChild(typing);
        setTimeout(() => typing.parentNode && typing.remove(), 1400);
      }, 2000);
    }

    if (document.body.classList.contains('hero-ready')) {
      setTimeout(startMockupSequence, 250);
    } else {
      bodyClassObs = new MutationObserver(() => {
        if (document.body.classList.contains('hero-ready')) {
          bodyClassObs.disconnect();
          bodyClassObs = null;
          setTimeout(startMockupSequence, 1750);
        }
      });
      bodyClassObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }

    /* ── Scroll exit: blur-fade mockup as it leaves upward ── */
    const onHeroScroll = () => {
      if (!mockupWrap) return;
      const rect = mockupWrap.getBoundingClientRect();
      const trigger = window.innerHeight * 0.42;
      if (rect.bottom > trigger) {
        mockupWrap.style.opacity = '';
        mockupWrap.style.filter = '';
      } else if (rect.bottom <= 0) {
        mockupWrap.style.opacity = '0';
        mockupWrap.style.filter = 'blur(6px)';
      } else {
        const prog = 1 - rect.bottom / trigger;
        mockupWrap.style.opacity = Math.max(0.2, 1 - prog * 0.8) + '';
        mockupWrap.style.filter = `blur(${(prog * 6).toFixed(1)}px)`;
      }
    };
    window.addEventListener('scroll', onHeroScroll, { passive: true });

    return () => {
      document.removeEventListener('mousemove', onOrbMove);
      window.removeEventListener('scroll', onHeroScroll);
      if (bodyClassObs) bodyClassObs.disconnect();
    };
  }, []);

  return (
    <section id="hero">
      <div className="hero-orb" id="hero-orb"></div>
      <div className="hero-orb-b"></div>
      <div className="hero-orb-c"></div>
      <div className="hero-particles" id="hero-particles"></div>

      <div className="hero-badge">
        <div className="hero-badge-dot"></div>
        Trusted by 500+ businesses worldwide
      </div>

      <h1 className="hero-headline" id="hero-headline"></h1>

      <p className="hero-sub">
        Nexvox brings your entire WhatsApp support operation into one powerful platform — manage conversations, automate replies, and scale campaigns without the chaos.
      </p>

      <div className="hero-ctas">
        <a href="#pricing" className="btn-primary magnetic-btn" id="hero-primary-btn">Buy Now</a>
        <a href="#cta-banner" className="btn-secondary magnetic-btn">Contact Us</a>
      </div>

      <div className="hero-mockup-wrap" id="hero-mockup">
        <div className="hero-mockup-glow"></div>
        <div className="hero-mockup">
          <div className="mockup-topbar">
            <div className="mockup-dot red"></div>
            <div className="mockup-dot yellow"></div>
            <div className="mockup-dot green"></div>
            <div className="mockup-title">Nexvox — Inbox</div>
          </div>
          <div className="mockup-body">
            <div className="chat-list">
              <div className="chat-list-header">
                <span>Inbox</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </div>
              <div className="chat-search">
                <span className="chat-search-icon">⌕</span>
                <span className="chat-search-text">Search conversations…</span>
              </div>
              <div className="chat-item active">
                <div className="chat-avatar" style={{background:'linear-gradient(135deg,#25D366,#128C7E)',color:'#fff'}}>AK</div>
                <div className="chat-info">
                  <div className="chat-name">Ayesha Khan</div>
                  <div className="chat-preview">My order hasn&apos;t arrived yet</div>
                </div>
                <div><div className="chat-meta">2m</div><div className="chat-badge">2</div></div>
              </div>
              <div className="chat-item">
                <div className="chat-avatar" style={{background:'linear-gradient(135deg,#3B82F6,#8B5CF6)',color:'#fff'}}>MR</div>
                <div className="chat-info"><div className="chat-name">Muhammad Raza</div><div className="chat-preview">Can I get a refund?</div></div>
                <div><div className="chat-meta">15m</div></div>
              </div>
              <div className="chat-item">
                <div className="chat-avatar" style={{background:'linear-gradient(135deg,#F59E0B,#EF4444)',color:'#fff'}}>SB</div>
                <div className="chat-info"><div className="chat-name">Sara Baig</div><div className="chat-preview">Thanks! Great service 👍</div></div>
                <div><div className="chat-meta">1h</div></div>
              </div>
              <div className="chat-item">
                <div className="chat-avatar" style={{background:'linear-gradient(135deg,#8B5CF6,#EC4899)',color:'#fff'}}>FA</div>
                <div className="chat-info"><div className="chat-name">Farhan Ali</div><div className="chat-preview">What are your timings?</div></div>
                <div><div className="chat-meta">3h</div></div>
              </div>
            </div>
            <div className="chat-window">
              <div className="chat-header">
                <div className="chat-header-avatar">AK</div>
                <div className="chat-header-info">
                  <div className="chat-header-name">Ayesha Khan</div>
                  <div className="chat-header-status"><div className="status-dot"></div>Online</div>
                </div>
                <div className="chat-header-actions">
                  <div className="header-action-btn"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
                  <div className="header-action-btn"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></div>
                </div>
              </div>
              <div className="chat-messages">
                <div className="msg incoming"><div className="msg-bubble">Hi, my order #4521 was supposed to arrive yesterday but I haven&apos;t received it yet.</div><div className="msg-time">10:32 AM</div></div>
                <div className="msg outgoing"><div className="msg-bubble">Hi Ayesha! I&apos;m sorry to hear that. Let me check your order status right away. 🔍</div><div className="msg-time">10:33 AM <span className="msg-check">✓✓</span></div></div>
                <div className="msg incoming"><div className="msg-bubble">Please hurry, I need it for an event today!</div><div className="msg-time">10:34 AM</div></div>
                <div className="msg outgoing"><div className="msg-bubble">Your order is out for delivery and should arrive by 2 PM today. I&apos;ve flagged it as urgent. 📦</div><div className="msg-time">10:35 AM <span className="msg-check">✓✓</span></div></div>
              </div>
              <div className="chat-input-bar">
                <div className="chat-input">Type a message…</div>
                <div className="chat-send-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="#080808"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
