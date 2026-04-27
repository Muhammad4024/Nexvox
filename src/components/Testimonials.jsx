
import { useEffect } from 'react';

const TESTIMONIALS = [
  {
    quote: '"Before Nexvox, our support team was drowning in WhatsApp messages across three different phones. Now everything is in one place and response time dropped from 4 hours to under 15 minutes."',
    name: 'Asim Rehman',
    role: 'Head of Customer Success · Khaadi',
    initials: 'AR',
    gradient: 'linear-gradient(135deg,#25D366,#128C7E)',
  },
  {
    quote: '"The broadcast campaigns alone paid for the subscription ten times over during our Eid sale. We reached 40,000 customers on WhatsApp in one click. Conversion was insane."',
    name: 'Nadia Iqbal',
    role: 'Marketing Director · Sapphire Retail',
    initials: 'NI',
    gradient: 'linear-gradient(135deg,#3B82F6,#8B5CF6)',
  },
  {
    quote: '"The chatbot handles 70% of our customer queries automatically — order status, store hours, return policies. Our human agents focus on complex cases only. Productivity doubled."',
    name: 'Usman Khalid',
    role: 'Operations Manager · Foodpanda PK',
    initials: 'UK',
    gradient: 'linear-gradient(135deg,#F59E0B,#EF4444)',
  },
  {
    quote: '"Setup took 8 minutes. I was skeptical but our whole team was live on WhatsApp with proper routing and canned replies before our morning standup was over. Remarkable onboarding."',
    name: 'Sara Ahmed',
    role: 'CX Lead · Daraz Pakistan',
    initials: 'SA',
    gradient: 'linear-gradient(135deg,#EC4899,#8B5CF6)',
  },
  {
    quote: '"We were losing leads because no one could track which WhatsApp messages had been replied to. Nexvox\'s inbox view solved that in a day. Our close rate went up 22% within a month."',
    name: 'Faisal Mirza',
    role: 'Sales Director · Zameen.com',
    initials: 'FM',
    gradient: 'linear-gradient(135deg,#06B6D4,#3B82F6)',
  },
  {
    quote: '"Analytics alone made the switch worth it. We could finally see average response times by agent, which shifts were slowest, and exactly where conversations were dropping off. Data we never had before."',
    name: 'Hira Baig',
    role: 'Support Manager · Careem PK',
    initials: 'HB',
    gradient: 'linear-gradient(135deg,#10B981,#059669)',
  },
  {
    quote: '"The quick-reply templates cut our average handle time in half. Agents stop typing the same answers thirty times a day. The time saved pays for the platform every single week."',
    name: 'Zara Khan',
    role: 'COO · Yayvo',
    initials: 'ZK',
    gradient: 'linear-gradient(135deg,#F97316,#EF4444)',
  },
];

export default function Testimonials() {
  useEffect(() => {
    const track = document.getElementById('tcarousel-track');
    const dotsContainer = document.getElementById('tcarousel-dots');
    if (!track || !dotsContainer) return;

    // Clear any previously cloned cards and dots (StrictMode / HMR safety)
    dotsContainer.innerHTML = '';
    Array.from(track.querySelectorAll('.testimonial-card.clone')).forEach(c => c.remove());

    const origCards = Array.from(track.querySelectorAll('.testimonial-card'));
    const total = origCards.length;
    const INTERVAL = 4000;
    let current = 0;
    let timer = null;
    let isTransitioning = false;

    origCards.forEach(c => {
      const clone = c.cloneNode(true);
      clone.classList.add('clone');
      track.appendChild(clone);
    });
    const allCards = Array.from(track.querySelectorAll('.testimonial-card'));

    const dots = origCards.map((_, i) => {
      const d = document.createElement('button');
      d.className = 'tcarousel-dot';
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', () => { if (!isTransitioning) jumpTo(i); });
      dotsContainer.appendChild(d);
      return d;
    });

    function getCardWidth() { return allCards[0].offsetWidth + 28; }

    function offsetForIndex(idx) {
      const cardW = getCardWidth();
      const wrapW = track.parentElement.offsetWidth;
      const naturalLeft = idx * cardW;
      return naturalLeft - (wrapW / 2) + (allCards[0].offsetWidth / 2);
    }

    function updateActiveClasses(absIdx) {
      allCards.forEach((c, i) => {
        c.classList.remove('active', 'adjacent');
        if (i === absIdx) c.classList.add('active');
        else if (i === absIdx - 1 || i === absIdx + 1) c.classList.add('adjacent');
      });
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function updateProgress(absIdx) {
      allCards.forEach(c => {
        const p = c.querySelector('.tcarousel-progress');
        if (p) { p.style.transition = 'none'; p.style.width = '0%'; }
      });
      const progressEl = allCards[absIdx].querySelector('.tcarousel-progress');
      if (!progressEl) return;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        progressEl.style.transition = `width ${INTERVAL}ms linear`;
        progressEl.style.width = '100%';
      }));
    }

    function slideTo(absIdx, animate) {
      track.style.transition = animate ? 'transform 0.7s cubic-bezier(0.4,0,0.2,1)' : 'none';
      track.style.transform = `translateX(${-Math.max(0, offsetForIndex(absIdx))}px)`;
      updateActiveClasses(absIdx);
      updateProgress(absIdx);
    }

    function jumpTo(logicalIdx) {
      current = logicalIdx;
      slideTo(current, true);
      resetTimer();
    }

    function advance() {
      if (isTransitioning) return;
      isTransitioning = true;
      const nextAbs = current + 1;
      slideTo(nextAbs, true);
      track.addEventListener('transitionend', function handler() {
        track.removeEventListener('transitionend', handler);
        isTransitioning = false;
        if (nextAbs >= total) {
          current = nextAbs - total;
          track.style.transition = 'none';
          track.style.transform = `translateX(${-Math.max(0, offsetForIndex(current))}px)`;
          updateActiveClasses(current);
        } else {
          current = nextAbs;
        }
        dots.forEach((d, i) => d.classList.toggle('active', i === current % total));
      });
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(advance, INTERVAL);
    }

    track.style.transition = 'none';
    slideTo(0, false);
    resetTimer();

    const onResize = () => {
      track.style.transition = 'none';
      track.style.transform = `translateX(${-Math.max(0, offsetForIndex(current))}px)`;
    };
    window.addEventListener('resize', onResize);

    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>

      <section id="testimonials">
        <div className="testimonials-inner">
          <div className="testimonials-header reveal">
            <span className="section-label">Customer Stories</span>
            <h2 className="section-title">Teams that switched<br />never looked back</h2>
          </div>

          <div className="testimonials-carousel">
            <div className="tcarousel-track-wrap">
              <div className="tcarousel-track" id="tcarousel-track">
                {TESTIMONIALS.map((t, i) => (
                  <article key={i} className="testimonial-card">
                    <div className="stars">
                      <span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span><span className="star">★</span>
                    </div>
                    <p className="testimonial-quote">{t.quote}</p>
                    <div className="testimonial-author">
                      <div className="author-avatar" style={{background:t.gradient,color:'#fff'}}>{t.initials}</div>
                      <div>
                        <div className="author-name">{t.name}</div>
                        <div className="author-role">{t.role}</div>
                      </div>
                    </div>
                    <div className="tcarousel-progress"></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="tcarousel-dots" id="tcarousel-dots"></div>
          </div>
        </div>
      </section>
    </>
  );
}
