
import { useEffect } from 'react';

const CHECK_YES = (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
);
const CHECK_NO = (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);

export default function Pricing() {
  useEffect(() => {
    document.querySelectorAll('.pricing-card').forEach(card => {
      const spotlight = card.querySelector('.pricing-spotlight');
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = card.classList.contains('featured')
          ? `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-20px)`
          : `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
        if (spotlight) {
          spotlight.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100).toFixed(1) + '%');
          spotlight.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100).toFixed(1) + '%');
        }
      };
      const onLeave = () => {
        card.style.transform = card.classList.contains('featured') ? 'translateY(-16px)' : '';
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
    });
  }, []);

  return (
    <>
      <section id="pricing">
        <div className="pricing-header reveal">
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Scale with confidence,<br />not surprise bills</h2>
          <p className="section-sub" style={{margin:'0 auto',textAlign:'center'}}>Transparent pricing built for growing Pakistani businesses. No per-message fees. No hidden charges.</p>
        </div>

        <div className="pricing-grid">
          {/* Starter */}
          <div className="pricing-card">
            <div className="pricing-tier">Starter</div>
            <div className="pricing-price">
              <span className="price-val" style={{fontSize:'2.6rem'}}>Free</span>
            </div>
            <p className="pricing-desc">Perfect for small businesses and solo operators just getting started with WhatsApp support.</p>
            <div className="pricing-divider"></div>
            <ul className="pricing-features">
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>1 WhatsApp Number</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>3 Agent Seats</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Shared Inbox</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Broadcast Campaigns</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Basic Chatbot (5 flows)</li>
              <li><span className="feature-check check-no">{CHECK_NO}</span>Analytics Dashboard</li>
              <li><span className="feature-check check-no">{CHECK_NO}</span>API Access</li>
            </ul>
            <button className="pricing-cta outline-cta magnetic-btn">Get Started Free</button>
          </div>

          {/* Growth */}
          <div className="pricing-card featured">
            <div className="pricing-shimmer"></div>
            <div className="pricing-spotlight"></div>
            <div className="pricing-badge">Most Popular</div>
            <div className="pricing-tier">Growth</div>
            <div className="pricing-price">
              <span className="price-currency">$</span>
              <span className="price-val count-up" data-target="50" data-nosuffix>0</span>
              <span className="price-period">/month</span>
            </div>
            <p className="pricing-desc">For growing teams that need multi-agent support, automation, and deep analytics to scale.</p>
            <div className="pricing-divider"></div>
            <ul className="pricing-features">
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>3 WhatsApp Numbers</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>15 Agent Seats</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Team Departments &amp; Routing</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Advanced Broadcasts</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Unlimited Chatbot Flows</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Full Analytics Dashboard</li>
              <li><span className="feature-check check-no">{CHECK_NO}</span>Dedicated Account Manager</li>
            </ul>
            <button className="pricing-cta primary-cta magnetic-btn">Start 14-Day Free Trial</button>
          </div>

          {/* Enterprise */}
          <div className="pricing-card">
            <div className="pricing-tier">Enterprise</div>
            <div className="pricing-price" style={{alignItems:'center'}}>
              <span className="price-val" style={{fontSize:'2rem'}}>Custom</span>
            </div>
            <p className="pricing-desc">For large enterprises needing unlimited scale, SLA guarantees, dedicated infrastructure, and white-glove onboarding.</p>
            <div className="pricing-divider"></div>
            <ul className="pricing-features">
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>AI-Powered Automation</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Custom Integrations (CRM, ERP)</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Full API Access</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>99.99% SLA Uptime</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>Dedicated Account Manager</li>
              <li className="included"><span className="feature-check check-yes">{CHECK_YES}</span>On-site Training &amp; Onboarding</li>
            </ul>
            <button className="pricing-cta outline-cta magnetic-btn">Contact Sales</button>
          </div>
        </div>
      </section>
    </>
  );
}
