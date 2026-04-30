
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ICON_STYLE = `
  @keyframes typeDot {
    0%, 60%, 100% { opacity: 0.2; transform: translateY(0px); }
    30%            { opacity: 1;   transform: translateY(-2.5px); }
  }
  @keyframes signalArc {
    0%, 100% { stroke-opacity: 0;   }
    20%      { stroke-opacity: 0.9; }
    60%      { stroke-opacity: 0.9; }
    90%      { stroke-opacity: 0;   }
  }
  @keyframes lineReveal {
    0%, 8%   { stroke-dashoffset: 7; }
    45%, 92% { stroke-dashoffset: 0; }
    100%     { stroke-dashoffset: 7; }
  }
  @keyframes pingRing {
    0%   { transform: scale(1);   stroke-opacity: 0.7; }
    100% { transform: scale(2.2); stroke-opacity: 0;   }
  }
  @keyframes barWave {
    0%, 100% { transform: scaleY(1);    }
    50%      { transform: scaleY(0.4);  }
  }
  @keyframes clockSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
`;

/* 1. Unified Inbox — three typing dots bouncing inside the bubble */
function InboxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
      <circle cx="8"  cy="10.5" r="1.05" fill="#25D366" stroke="none"
        style={{ animation: 'typeDot 1.6s ease-in-out infinite 0s' }}/>
      <circle cx="12" cy="10.5" r="1.05" fill="#25D366" stroke="none"
        style={{ animation: 'typeDot 1.6s ease-in-out infinite 0.22s' }}/>
      <circle cx="16" cy="10.5" r="1.05" fill="#25D366" stroke="none"
        style={{ animation: 'typeDot 1.6s ease-in-out infinite 0.44s' }}/>
    </svg>
  );
}

/* 2. Broadcast Campaigns — two signal arcs fading in/out from phone top-right */
function BroadcastIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.82 19.79 19.79 0 01.01 1.2 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14z"/>
      <path d="M14.8 5 a3.5 3.5 0 0 1 3.5 -3.5"
        strokeWidth="1.5" strokeLinecap="round" fill="none"
        style={{ animation: 'signalArc 2.2s ease-in-out infinite 0s', strokeOpacity: 0 }}/>
      <path d="M13.5 7 a6 6 0 0 1 6 -6"
        strokeWidth="1.5" strokeLinecap="round" fill="none"
        style={{ animation: 'signalArc 2.2s ease-in-out infinite 0.38s', strokeOpacity: 0 }}/>
    </svg>
  );
}

/* 3. Chatbot Builder — text lines typing in one by one */
function ChatbotIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <line x1="9" y1="9"  x2="15" y2="9"
        strokeLinecap="round" strokeDasharray="6" strokeDashoffset="6"
        style={{ animation: 'lineReveal 3s ease-in-out infinite 0s' }}/>
      <line x1="9" y1="12" x2="15" y2="12"
        strokeLinecap="round" strokeDasharray="6" strokeDashoffset="6"
        style={{ animation: 'lineReveal 3s ease-in-out infinite 0.6s' }}/>
      <line x1="9" y1="15" x2="13" y2="15"
        strokeLinecap="round" strokeDasharray="4" strokeDashoffset="4"
        style={{ animation: 'lineReveal 3s ease-in-out infinite 1.2s' }}/>
    </svg>
  );
}

/* 4. Team Collaboration — expanding ping ring from main avatar */
function TeamIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      {/* Ping ring */}
      <circle cx="9" cy="7" r="4" fill="none" strokeWidth="1.4"
        style={{ transformOrigin: '9px 7px', animation: 'pingRing 2.4s ease-out infinite', strokeOpacity: 0 }}/>
    </svg>
  );
}

/* 5. Analytics & Reports — bars animate to different heights in a loop */
function AnalyticsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2.2" strokeLinecap="round">
      <line x1="18" y1="20" x2="18" y2="10"
        style={{ transformOrigin: '18px 20px', animation: 'barWave 2s ease-in-out infinite 0s' }}/>
      <line x1="12" y1="20" x2="12" y2="4"
        style={{ transformOrigin: '12px 20px', animation: 'barWave 2s ease-in-out infinite 0.28s' }}/>
      <line x1="6"  y1="20" x2="6"  y2="14"
        style={{ transformOrigin: '6px 20px',  animation: 'barWave 2s ease-in-out infinite 0.56s' }}/>
    </svg>
  );
}

/* 6. Smart Automations — clock hands slowly rotate */
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10"/>
      <g style={{ transformOrigin: '12px 12px', animation: 'clockSpin 5s linear infinite' }}>
        <line x1="12" y1="12" x2="12" y2="7.5"   strokeLinecap="round" strokeWidth="2"/>
        <line x1="12" y1="12" x2="15" y2="13.5"   strokeLinecap="round" strokeWidth="1.6"/>
      </g>
    </svg>
  );
}

const ICONS = [InboxIcon, BroadcastIcon, ChatbotIcon, TeamIcon, AnalyticsIcon, ClockIcon];

const FEATURES = [
  {
    title: 'Unified Inbox',
    desc: 'All your WhatsApp conversations from every number, in one shared team inbox. Assign, tag, and resolve without switching tabs.',
    href: '/features/unified-inbox',
  },
  {
    title: 'Broadcast Campaigns',
    desc: 'Send personalised WhatsApp messages to thousands of contacts at once. Rich media, buttons, and precise delivery analytics included.',
    href: '/features/broadcast-campaigns',
  },
  {
    title: 'Chatbot Builder',
    desc: 'Build no-code conversation flows with a visual drag-and-drop editor. Automate FAQs, lead capture, order tracking, and more — 24/7.',
    href: '/features/chatbot-builder',
  },
  {
    title: 'Team Collaboration',
    desc: 'Add unlimited agents, create departments, set permissions, and route conversations automatically using smart assignment rules.',
    href: '/features/team-collaboration',
  },
  {
    title: 'Analytics & Reports',
    desc: 'Real-time dashboards track response times, resolution rates, agent performance, and campaign ROI — everything exportable to CSV.',
    href: '/features/analytics-reports',
  },
  {
    title: 'Smart Automations',
    desc: 'Trigger sequences based on keywords, time delays, or customer actions. Auto-reply outside hours, escalate urgent tickets, close idle chats.',
    href: '/features/smart-automations',
  },
];

export default function Features() {
  useEffect(() => {
    // 3D card tilt
    document.querySelectorAll('.feature-card').forEach(card => {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      };
      const onLeave = () => { card.style.transform = ''; };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
    });
  }, []);

  return (
    <>
      <style>{ICON_STYLE}</style>
      <section id="features">
        <div className="reveal">
          <span className="section-label">Platform Capabilities</span>
          <h2 className="section-title">Everything your support team<br />needs to move faster</h2>
          <p className="section-sub">From first message to resolved ticket — Nexvox gives your team the tools to handle high-volume WhatsApp support without breaking a sweat.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[i];
            return (
              <article key={f.title} className="feature-card">
                <div className="feature-icon"><Icon /></div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <Link to={f.href} className="feature-learn-more">Learn more <span className="feature-learn-arrow">→</span></Link>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
