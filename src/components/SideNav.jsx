
import { useEffect } from 'react';

const DOTS = [
  { target: 'hero',         label: 'Home' },
  { target: 'features',     label: 'Features' },
  { target: 'showcase',     label: 'Product' },
  { target: 'how-it-works', label: 'How It Works' },
  { target: 'testimonials', label: 'Reviews' },
  { target: 'pricing',      label: 'Pricing' },
];

export default function SideNav() {
  useEffect(() => {
    const dots = document.querySelectorAll('.side-dot');
    const sections = DOTS.map(d => document.getElementById(d.target)).filter(Boolean);

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          dots.forEach(d => d.classList.remove('active'));
          const active = document.querySelector(`.side-dot[data-target="${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.5 });

    sections.forEach(s => observer.observe(s));

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const id = dot.dataset.target;
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div id="side-nav">
      {DOTS.map(d => (
        <div
          key={d.target}
          className={`side-dot${d.target === 'hero' ? ' active' : ''}`}
          data-target={d.target}
          data-label={d.label}
        />
      ))}
    </div>
  );
}
