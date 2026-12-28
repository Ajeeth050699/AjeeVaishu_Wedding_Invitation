import React, { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';

// Bottom-center animated realistic Hand Scroll Denoter for mobile & tablet users (<= 820px):
// - Shows a compact, unobtrusive "Scroll" / "நகர்த்தவும்" tooltip directly above an AI-generated
//   realistic hand gliding smoothly from bottom to top with a golden swipe trail & touch ripple.
// - Also shows a thin golden progress line inside the tooltip pill.
// - Stays visible through the whole site; flips to "↑ Top" / "↑ மேலே" at the end (>= 93%).
export function MobileScrollGuide() {
  const { t } = useLang();
  const [progress, setProgress] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(pct);
      setAtEnd(pct >= 0.93);
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const handleTap = () => {
    if (atEnd) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: Math.round(window.innerHeight * 0.78), behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      className={`mobile-hand-guide ${atEnd ? 'is-end' : ''}`}
      onClick={handleTap}
      aria-label={atEnd ? t.gate.scrollTop : t.gate.scrollCue}
    >
      {/* Compact floating Tooltip right on top of the realistic swiping hand */}
      <span className="mhg-tooltip">
        <span className="mhg-tip-text">
          {atEnd ? `↑ ${t.gate.scrollTop}` : t.gate.scrollTip}
        </span>
        {!atEnd && (
          <svg viewBox="0 0 12 8" width="7" height="5" fill="none" className="mhg-tip-chev" aria-hidden="true">
            <path d="M1.5 1.5L6 6l4.5-4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        <span className="mhg-progress-bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${progress})` }} />
        </span>
      </span>

      {/* Realistic AI-generated hand swiping bottom-to-top with golden touch trail & ripple */}
      {!atEnd && (
        <span className="mhg-hand-stage" aria-hidden="true">
          <span className="mhg-track" />
          <span className="mhg-ripple" />
          <span className="mhg-touch-dot" />
          <img
            src="/assets/scroll-hand-real.png"
            alt=""
            className="mhg-hand-img"
            decoding="async"
            draggable="false"
          />
        </span>
      )}
    </button>
  );
}
