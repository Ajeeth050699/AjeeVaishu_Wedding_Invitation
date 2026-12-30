import React from 'react';
import { Sparkles, Globe } from 'lucide-react';
import { useLang } from '../context/LangContext';

// Elegant pre-scroll language chooser shown right after the fantasy loader.
// Choosing English or தமிழ் sets the whole website language immediately AND serves as
// the first user gesture so background music starts instantly with zero delay.
// Scroll lock is managed centrally in App so overlays can never deadlock body overflow.
export function LanguageChooser({ open, onSelect }) {
  const { setLang } = useLang();

  if (!open) return null;

  const choose = (code) => {
    setLang(code);
    onSelect?.(code);
  };

  return (
    <div
      className="lang-chooser-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Choose language"
    >
      <div className="lc-stars" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>

      <div className="lc-card">
        <div className="lc-seal" aria-hidden="true">
          <span className="av-monogram">
            <span className="av-letter">A</span>
            <svg className="av-heart av-heart-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20.5s-7.5-4.7-9.6-9.2C.9 8.1 2.7 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.1 1.7-1.9 3.4-3.1 5.6-3.1 3.7 0 5.5 3.6 4 6.8-2.1 4.5-9.6 9.2-9.6 9.2Z" />
            </svg>
            <span className="av-letter av-v">V</span>
          </span>
        </div>

        <div className="lc-eyebrow">
          <Globe size={13} />
          <span>Choose Your Language · மொழியைத் தேர்ந்தெடுக்கவும்</span>
        </div>

        <h2 className="lc-title">
          R. Ajeeth <em>&amp;</em> Dr. R. Vaishnavi
        </h2>
        <p className="lc-sub">
          Please select your preferred language before scrolling through our invitation
        </p>

        <div className="lc-options">
          <button
            type="button"
            className="lc-option"
            onClick={() => choose('en')}
          >
            <span className="lc-script">Aa</span>
            <strong>English</strong>
            <small>Continue in English</small>
          </button>

          <button
            type="button"
            className="lc-option lc-option-ta"
            onClick={() => choose('ta')}
          >
            <span className="lc-script">அ</span>
            <strong>தமிழ்</strong>
            <small>தமிழில் தொடரவும்</small>
          </button>
        </div>

        <p className="lc-hint">
          <Sparkles size={12} /> Music starts automatically · You can switch anytime at top
        </p>
      </div>
    </div>
  );
}
