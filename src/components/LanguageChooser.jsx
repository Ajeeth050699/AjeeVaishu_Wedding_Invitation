import React, { useEffect } from 'react';
import { Sparkles, Globe } from 'lucide-react';
import { useLang } from '../context/LangContext';

// Elegant pre-scroll language chooser shown right after the fantasy loader.
// Choosing English or தமிழ் sets the whole website language immediately AND serves as
// the first user gesture so background music starts instantly with zero delay.
export function LanguageChooser({ open, onSelect }) {
  const { setLang } = useLang();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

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
          A<small>♡</small>V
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
