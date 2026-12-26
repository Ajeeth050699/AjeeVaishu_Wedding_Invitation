import React, { useEffect, useState } from 'react';
import { COUPLE } from '../data/weddingData';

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
  const [target, setTarget] = useState('wedding');
  const iso = target === 'wedding' ? COUPLE.weddingIso : COUPLE.engagementIso;
  const [left, setLeft] = useState(() => getTimeLeft(iso));

  useEffect(() => {
    setLeft(getTimeLeft(iso));
    const id = setInterval(() => setLeft(getTimeLeft(iso)), 1000);
    return () => clearInterval(id);
  }, [iso]);

  const cells = [
    { label: 'Days', value: left.days },
    { label: 'Hours', value: left.hours },
    { label: 'Minutes', value: left.minutes },
    { label: 'Seconds', value: left.seconds },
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
          Betrothal · 10 Feb
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={target === 'wedding'}
          className={target === 'wedding' ? 'is-active' : ''}
          onClick={() => setTarget('wedding')}
        >
          Wedding · 11 Feb
        </button>
      </div>

      <p className="countdown-sub">
        {left.done
          ? 'The joyful celebration has begun!'
          : target === 'wedding'
          ? 'Counting down to the sacred Muhurtham · 7:35 AM IST'
          : 'Counting down to the Betrothal Evening · 6:30 PM IST'}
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
