import React, { useEffect, useState } from 'react';

// Mobile/Tablet persistent animated scroll indicator (shown only on <= 820px).
// - Circular gold progress ring fills continuously from top to end of the page.
// - Animated downward chevron invites guests to keep scrolling through every section.
// - Tapping smoothly advances to the next view (~75vh).
// - At the very end of the page (>= 93%), smoothly flips to an upward arrow to return to the top.
export function MobileScrollGuide() {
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

  const r = 19;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - progress);

  return (
    <button
      type="button"
      className={`mobile-scroll-guide ${atEnd ? 'is-end' : ''}`}
      onClick={handleTap}
      aria-label={atEnd ? 'Scroll back to top' : 'Scroll down to next section'}
    >
      <svg className="msg-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r={r} className="msg-track" />
        <circle
          cx="22"
          cy="22"
          r={r}
          className="msg-fill"
          style={{ strokeDasharray: circ, strokeDashoffset: dashOffset }}
        />
      </svg>

      <span className="msg-icon" aria-hidden="true">
        {atEnd ? (
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
            <path
              d="M10 15V5m0 0-4.5 4.5M10 5l4.5 4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 20 22" width="15" height="17" fill="none" className="msg-chevrons">
            <path
              className="msg-c1"
              d="M5 4l5 5 5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="msg-c2"
              d="M5 11l5 5 5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </button>
  );
}
