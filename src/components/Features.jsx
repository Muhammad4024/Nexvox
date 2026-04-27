
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
    title: 'Unified Inbox',
    desc: 'All your WhatsApp conversations from every number, in one shared team inbox. Assign, tag, and resolve without switching tabs.',
    href: '/features/unified-inbox',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.82 19.79 19.79 0 01.01 1.2 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14z"/></svg>,
    title: 'Broadcast Campaigns',
    desc: 'Send personalised WhatsApp messages to thousands of contacts at once. Rich media, buttons, and precise delivery analytics included.',
    href: '/features/broadcast-campaigns',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 12h6M9 15h4"/></svg>,
    title: 'Chatbot Builder',
    desc: 'Build no-code conversation flows with a visual drag-and-drop editor. Automate FAQs, lead capture, order tracking, and more — 24/7.',
    href: '/features/chatbot-builder',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    title: 'Team Collaboration',
    desc: 'Add unlimited agents, create departments, set permissions, and route conversations automatically using smart assignment rules.',
    href: '/features/team-collaboration',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    title: 'Analytics & Reports',
    desc: 'Real-time dashboards track response times, resolution rates, agent performance, and campaign ROI — everything exportable to CSV.',
    href: '/features/analytics-reports',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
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
      <section id="features">
        <div className="reveal">
          <span className="section-label">Platform Capabilities</span>
          <h2 className="section-title">Everything your support team<br />needs to move faster</h2>
          <p className="section-sub">From first message to resolved ticket — Nexvox gives your team the tools to handle high-volume WhatsApp support without breaking a sweat.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <article key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <Link to={f.href} className="feature-learn-more">Learn more <span className="feature-learn-arrow">→</span></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
