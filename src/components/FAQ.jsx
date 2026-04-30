import { useState } from 'react';

const FAQS = [
  {
    q: 'Do I need a developer or technical knowledge to use Nexvox?',
    a: 'No. Nexvox is built for support teams, not engineers. If you can use WhatsApp, you can use Nexvox. Setup takes minutes with no coding required.',
  },
  {
    q: 'Is Nexvox officially connected to WhatsApp? Is it safe?',
    a: 'Yes. Nexvox is built on the official WhatsApp Business Platform by Meta. Your account is fully compliant and your customer data is secure.',
  },
  {
    q: 'Can multiple agents reply from the same WhatsApp number?',
    a: 'Yes — that\'s exactly what Nexvox is built for. Your entire team can manage conversations from one shared WhatsApp number without stepping on each other.',
  },
  {
    q: 'What happens to my existing WhatsApp chats and contacts?',
    a: 'Your contacts and history are safe. We walk you through the migration process and nothing gets lost when you switch.',
  },
  {
    q: 'How is Nexvox different from the free WhatsApp Business App?',
    a: 'The free app only works for one person on one device. Nexvox gives your whole team access, adds automation, broadcasts, analytics, and a shared inbox — everything the free app can\'t do.',
  },
  {
    q: 'Will my customers know they\'re talking to a shared inbox tool?',
    a: 'No. From your customer\'s side it looks and feels exactly like a normal WhatsApp conversation.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq-section reveal">
      <div className="faq-inner">
        <div className="faq-header">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common questions</h2>
          <p className="section-sub" style={{ marginBottom: 0 }}>
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, i) => (
            <div
              key={i}
              className={`faq-item${open === i ? ' faq-open' : ''}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <button className="faq-question" aria-expanded={open === i}>
                <span>{item.q}</span>
                <span className="faq-icon">{open === i ? '−' : '+'}</span>
              </button>
              <div className="faq-answer">
                <div><p>{item.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
