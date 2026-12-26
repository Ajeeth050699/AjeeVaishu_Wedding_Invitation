import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useLang } from '../context/LangContext';

// Lovable fantasy wedding invitation preloader.
// Plays a smooth magical golden monogram reveal on initial visit (~1.9s),
// then dissolves gracefully right into the Boy/Girl Split-Gate Hero.
export function RoyalFantasyLoader() {
  const { t } = useLang();
  const [phase, setPhase] = useState('loading'); // 'loading' | 'leaving' | 'gone'

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setPhase('leaving'), prefersReduced ? 280 : 1850);
    const t2 = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setPhase('gone');
    }, prefersReduced ? 560 : 2550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = prevOverflow;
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
            A<small>♡</small>V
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
