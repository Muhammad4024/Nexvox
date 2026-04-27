
import { useEffect } from 'react';

export default function HowItWorks() {
  useEffect(() => {
    const line = document.getElementById('connector-line');
    const connector = document.querySelector('.step-connector');
    if (!line || !connector) return;

    function positionConnector() {
      const steps = document.querySelectorAll('.step-num');
      if (steps.length < 3) return;
      if (!connector.offsetParent) return;
      const c1 = steps[0].getBoundingClientRect();
      const c3 = steps[2].getBoundingClientRect();
      const parent = connector.offsetParent.getBoundingClientRect();
      const left  = (c1.left + c1.width / 2) - parent.left;
      const right = parent.right - (c3.left + c3.width / 2);
      connector.style.left  = left  + 'px';
      connector.style.right = right + 'px';
    }

    positionConnector();
    window.addEventListener('resize', positionConnector);

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        positionConnector();
        line.classList.add('drawn');
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    const section = document.getElementById('how-it-works');
    if (section) observer.observe(section);

    return () => {
      window.removeEventListener('resize', positionConnector);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section id="how-it-works">
        <div className="reveal">
          <span className="section-label">Getting Started</span>
          <h2 className="section-title">Up and running in<br />under 10 minutes</h2>
          <p className="section-sub">No technical knowledge required. Connect your WhatsApp Business number and your team is live.</p>
        </div>

        <div className="steps-container">
          <div className="step-connector">
            <svg className="connector-svg" preserveAspectRatio="none">
              <line className="connector-line" id="connector-line" x1="0" y1="1" x2="100%" y2="1"/>
            </svg>
          </div>

          <div className="step reveal">
            <div className="step-num">01</div>
            <h3 className="step-title">Connect Your Number</h3>
            <p className="step-desc">Link your official WhatsApp Business API number through our guided setup. Works with new numbers or existing business accounts. Verification takes under 5 minutes.</p>
          </div>

          <div className="step reveal">
            <div className="step-num">02</div>
            <h3 className="step-title">Invite Your Team</h3>
            <p className="step-desc">Add agents, create departments, and configure role-based permissions. Set up auto-assignment rules so conversations land in the right hands every time.</p>
          </div>

          <div className="step reveal">
            <div className="step-num">03</div>
            <h3 className="step-title">Start Serving Customers</h3>
            <p className="step-desc">Go live instantly. Respond faster with saved replies, run your first broadcast, and let your chatbot handle FAQs while your team focuses on what matters.</p>
          </div>
        </div>
      </section>
    </>
  );
}
