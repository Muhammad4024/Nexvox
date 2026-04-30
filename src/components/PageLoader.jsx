
import { useEffect, useState } from 'react';

/* Injected once into <head> — safe across remounts */
const STYLE = `
  @keyframes plBar {
    0%   { width: 0%;   opacity: 1; }
    75%  { width: 92%;  opacity: 1; }
    100% { width: 100%; opacity: 1; }
  }
  @keyframes plLogoIn {
    from { opacity: 0; transform: scale(0.84) translateY(6px); }
    to   { opacity: 1; transform: scale(1)    translateY(0);   }
  }
  @keyframes plDotPulse {
    0%,80%,100% { transform: scale(0); opacity: 0;   }
    40%         { transform: scale(1); opacity: 0.55; }
  }

  .pg-loader {
    position: fixed; inset: 0; z-index: 9900;
    background: #131316;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 28px;
    transition: opacity 0.38s cubic-bezier(0.4,0,0.2,1),
                transform 0.38s cubic-bezier(0.4,0,0.2,1);
    will-change: opacity, transform;
  }
  .pg-loader.pl-out {
    opacity: 0;
    transform: translateY(-10px);
    pointer-events: none;
  }

  /* top progress bar */
  .pg-loader-bar {
    position: absolute; top: 0; left: 0; height: 2px;
    background: linear-gradient(90deg, #25D366 0%, #1fba58 60%, #25D366 100%);
    border-radius: 0 2px 2px 0;
    box-shadow: 0 0 10px rgba(37,211,102,0.55);
    animation: plBar 0.68s cubic-bezier(0.25,0.46,0.45,0.94) forwards;
  }

  /* centered logo */
  .pg-loader-logo {
    height: 40px; width: auto;
    mix-blend-mode: screen;
    animation: plLogoIn 0.42s 0.08s cubic-bezier(0.34,1.4,0.64,1) both;
  }

  /* three loading dots */
  .pg-loader-dots {
    display: flex; align-items: center; gap: 7px;
  }
  .pg-loader-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: rgba(37,211,102,0.6);
    animation: plDotPulse 1.1s ease-in-out infinite;
  }
  .pg-loader-dot:nth-child(1) { animation-delay: 0s;    }
  .pg-loader-dot:nth-child(2) { animation-delay: 0.18s; }
  .pg-loader-dot:nth-child(3) { animation-delay: 0.36s; }
`;

let _styleInjected = false;

/**
 * Shows a full-screen loader overlay on mount, then fades out.
 * duration  – ms before starting exit  (default 700)
 * fadeTime  – ms the exit animation takes (must match CSS transition, default 380)
 */
export default function PageLoader({ duration = 700, fadeTime = 380 }) {
  const [out,  setOut]  = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!_styleInjected) {
      const tag = document.createElement('style');
      tag.textContent = STYLE;
      document.head.appendChild(tag);
      _styleInjected = true;
    }
    const t1 = setTimeout(() => setOut(true),            duration);
    const t2 = setTimeout(() => setGone(true), duration + fadeTime);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (gone) return null;

  return (
    <div className={`pg-loader${out ? ' pl-out' : ''}`}>
      <div className="pg-loader-bar" />
      <img src="/nexvox-logo.svg" alt="" className="pg-loader-logo" />
      <div className="pg-loader-dots">
        <div className="pg-loader-dot" />
        <div className="pg-loader-dot" />
        <div className="pg-loader-dot" />
      </div>
    </div>
  );
}
