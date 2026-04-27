import { useEffect } from 'react';
import { animateCount } from '../lib/utils';

export default function Stats() {
  useEffect(() => {
    const section = document.getElementById('stats-section');
    if (!section) return;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        section.classList.add('stats-section-visible');
        section.querySelectorAll('.stat-count-num').forEach((el, i) => {
          setTimeout(() => animateCount(el), 200 + i * 150);
        });
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    obs.observe(section);
  }, []);

  return (
    <section id="stats-section" className="stats-section">
      <div className="stats-grid">
        <div className="stat-block">
          <div className="stat-big-num">
            <span className="stat-count-num" data-target="3">0</span>
            <span className="stat-big-unit">×</span>
          </div>
          <div className="stat-big-label">Faster response time</div>
        </div>
        <div className="stat-block">
          <div className="stat-big-num">
            <span className="stat-count-num" data-target="10">0</span>
            <span className="stat-big-unit">k+</span>
          </div>
          <div className="stat-big-label">Conversations daily</div>
        </div>
        <div className="stat-block">
          <div className="stat-big-num">
            <span className="stat-count-num" data-target="98">0</span>
            <span className="stat-big-unit">%</span>
          </div>
          <div className="stat-big-label">Customer satisfaction</div>
        </div>
        <div className="stat-block">
          <div className="stat-big-num">
            <span className="stat-count-num" data-target="500">0</span>
            <span className="stat-big-unit">+</span>
          </div>
          <div className="stat-big-label">Businesses trust Nexvox</div>
        </div>
      </div>
    </section>
  );
}
