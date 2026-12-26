import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useLang } from '../context/LangContext';

// Unique luxury animated Download Invitation Card button:
// - Sweeping champagne-gold light shimmer across the pill
// - Subtle expanding pulse halo ring around the button
// - Animated downward arrow icon gliding continuously into the golden tray bar
// - Tactile checkmark confirmation state for 2.2s after clicking
export function AnimatedDownloadButton({ onClick }) {
  const { t } = useLang();
  const [downloaded, setDownloaded] = useState(false);
  const label = t.dlBtn.label;

  const handlePress = () => {
    onClick?.();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <div className="dl-anim-wrap">
      <button
        type="button"
        className={`dl-anim-btn ${downloaded ? 'is-done' : ''}`}
        onClick={handlePress}
        aria-label={label}
      >
        <span className="dl-pulse-ring" aria-hidden="true" />
        <span className="dl-shimmer" aria-hidden="true" />

        <span className="dl-icon-box" aria-hidden="true">
          {downloaded ? (
            <Check size={16} strokeWidth={2.5} className="dl-check-pop" />
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" className="dl-arrow-svg">
              <path
                className="dl-arrow-drop"
                d="M12 3.5v11.2m0 0-4.2-4.2M12 14.7l4.2-4.2"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="dl-tray"
                d="M5 17.5v1.3A1.7 1.7 0 0 0 6.7 20.5h10.6A1.7 1.7 0 0 0 19 18.8v-1.3"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>

        <span className="dl-text-col">
          <span className="dl-main-label">
            {downloaded ? t.dlBtn.saved : label}
          </span>
          <small className="dl-sub-label">
            {downloaded ? t.dlBtn.savedSub : t.dlBtn.sub}
          </small>
        </span>

        <Sparkles size={14} className="dl-spark-end" aria-hidden="true" />
      </button>

      {/* Subtle guiding animated downward arrow cue below button */}
      {!downloaded && (
        <span className="dl-guide-cue" aria-hidden="true">
          <svg viewBox="0 0 20 14" width="14" height="10" fill="none">
            <path d="M2 2l8 8 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.dlBtn.guide}
        </span>
      )}
    </div>
  );
}
