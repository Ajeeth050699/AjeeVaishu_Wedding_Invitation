import React, { useEffect, useState } from 'react';
import { COUPLE } from '../data/weddingData';
import { useLang } from '../context/LangContext';

function getTimeLeft(iso) {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

export function Countdown() {
  const { t } = useLang();
  const [target, setTarget] = useState('wedding');
  const iso = target === 'wedding' ? COUPLE.weddingIso : COUPLE.engagementIso;
  const [left, setLeft] = useState(() => getTimeLeft(iso));

  useEffect(() => {
    setLeft(getTimeLeft(iso));
    const id = setInterval(() => setLeft(getTimeLeft(iso)), 1000);
    return () => clearInterval(id);
  }, [iso]);

  const cells = [
    { label: t.countdown.days, value: left.days },
    { label: t.countdown.hours, value: left.hours },
    { label: t.countdown.minutes, value: left.minutes },
    { label: t.countdown.seconds, value: left.seconds },
  ];

  return (
    <div className="countdown-shell reveal">
      <div className="countdown-tabs" role="tablist" aria-label="Choose ceremony countdown">
        <button
          type="button"
          role="tab"
          aria-selected={target === 'engagement'}
          className={target === 'engagement' ? 'is-active' : ''}
          onClick={() => setTarget('engagement')}
        >
          {t.countdown.tabBetrothal}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={target === 'wedding'}
          className={target === 'wedding' ? 'is-active' : ''}
          onClick={() => setTarget('wedding')}
        >
          {t.countdown.tabWedding}
        </button>
      </div>

      <p className="countdown-sub">
        {left.done
          ? t.countdown.done
          : target === 'wedding'
          ? t.countdown.subWedding
          : t.countdown.subBetrothal}
      </p>

      <div className="countdown-grid" aria-live="off">
        {cells.map(({ label, value }) => (
          <div className="countdown-card" key={label}>
            <div className="countdown-num">
              {String(value).padStart(label === 'Days' ? 1 : 2, '0')}
            </div>
            <div className="countdown-label">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
