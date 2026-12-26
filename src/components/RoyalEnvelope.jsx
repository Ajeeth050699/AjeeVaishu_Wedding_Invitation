import React, { useEffect, useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { COUPLE } from '../data/weddingData';

export function RoyalEnvelope({ onOpen, onOpenWithSound }) {
  const [opening, setOpening] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    if (!hidden) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = prev;
    };
  }, [hidden]);

  const triggerOpen = (withSound) => {
    if (opening) return;
    setOpening(true);
    if (withSound) onOpenWithSound?.();
    else onOpen?.();
    window.setTimeout(() => {
      document.body.style.overflow = '';
      setHidden(true);
    }, 1350);
  };

  if (hidden) return null;

  return (
    <div
      className={`envelope-overlay ${opening ? 'is-opening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation"
    >
      <div className="envelope-door door-left" aria-hidden="true">
        <div className="door-filigree" />
      </div>
      <div className="envelope-door door-right" aria-hidden="true">
        <div className="door-filigree" />
      </div>

      <div className="envelope-sparkles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>

      <div className="envelope-center">
        <p className="envelope-kicker">
          <span /> Wedding Invitation <span />
        </p>

        <button
          type="button"
          className="wax-seal-btn"
          onClick={() => triggerOpen(false)}
          aria-label="Tap wax seal to open invitation"
        >
          <span className="seal-ring ring-outer" aria-hidden="true" />
          <span className="seal-ring ring-inner" aria-hidden="true" />
          <span className="seal-monogram">
            A<small>♡</small>V
          </span>
        </button>

        <h1 className="envelope-names">
          {COUPLE.groomDisplay} <em>&amp;</em> {COUPLE.bride}
        </h1>
        <p className="envelope-date">10 &amp; 11 February 2027 · {COUPLE.venue}, Thiruthangal</p>

        <div className="envelope-actions">
          <button
            type="button"
            className="gold-button"
            onClick={() => triggerOpen(true)}
          >
            <Volume2 size={15} /> Enter with Music
          </button>
          <button
            type="button"
            className="envelope-skip"
            onClick={() => triggerOpen(false)}
          >
            <Sparkles size={13} /> Open silently
          </button>
        </div>
      </div>
    </div>
  );
}
