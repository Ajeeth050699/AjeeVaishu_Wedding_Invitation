import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useLang } from '../context/LangContext';

// Lovable fantasy wedding invitation preloader.
// Plays a smooth magical golden monogram reveal on initial visit (~1.9s),
// then dissolves gracefully right into the Boy/Girl Split-Gate Hero.
export function RoyalFantasyLoader({ onDone }) {
  const { t } = useLang();
  const [phase, setPhase] = useState('loading'); // 'loading' | 'leaving' | 'gone'
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const t1 = window.setTimeout(() => setPhase('leaving'), prefersReduced ? 280 : 1850);
    const t2 = window.setTimeout(() => {
      setPhase('gone');
      onDoneRef.current?.();
    }, prefersReduced ? 560 : 2550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      className={`fantasy-loader ${phase === 'leaving' ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Opening wedding invitation"
    >
      <div className="fl-stars" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>

      <div className="fl-halo" aria-hidden="true" />

      <div className="fl-center">
        <div className="fl-mandala-wrap" aria-hidden="true">
          <div className="fl-ring ring-a" />
          <div className="fl-ring ring-b" />
          <div className="fl-seal">
            <span className="av-monogram" aria-label="A and V">
              <span className="av-letter">A</span>
              <svg className="av-heart av-heart-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20.5s-7.5-4.7-9.6-9.2C.9 8.1 2.7 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.1 1.7-1.9 3.4-3.1 5.6-3.1 3.7 0 5.5 3.6 4 6.8-2.1 4.5-9.6 9.2-9.6 9.2Z" />
              </svg>
              <span className="av-letter av-v">V</span>
            </span>
          </div>
        </div>

        <p className="fl-kicker">
          <Sparkles size={12} /> {t.loader.kicker} <Sparkles size={12} />
        </p>

        <h2 className="fl-names">
          {t.loader.namesA} <em>&amp;</em> {t.loader.namesB}
        </h2>

        <div className="fl-bar" aria-hidden="true">
          <span className="fl-bar-fill" />
        </div>

        <p className="fl-hint">{t.loader.hint}</p>
        <p className="fl-tap-music">{t.loader.tapMusic}</p>
      </div>
    </div>
  );
}
