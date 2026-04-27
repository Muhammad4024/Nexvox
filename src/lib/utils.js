export function animateCount(el) {
  const target = parseInt(el.dataset.target);
  const isNoSuffix = el.hasAttribute('data-nosuffix');
  const duration = 900;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = isNoSuffix ? current.toLocaleString() : current;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
