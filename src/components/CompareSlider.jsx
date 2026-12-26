import React, { useState } from 'react';
import { MoveHorizontal, Sparkles, Camera } from 'lucide-react';

export function CompareSlider({
  realSrc,
  animaticSrc,
  realLabel = 'Original Photo',
  animaticLabel = '3D Animatic',
  title,
  subtitle,
  note,
  position = 'center 20%',
}) {
  const [split, setSplit] = useState(52);

  return (
    <article className="compare-card">
      <div className="compare-stage" style={{ '--split': `${split}%` }}>
        <img
          src={animaticSrc}
          alt={`${title} — ${animaticLabel}`}
          className="compare-img compare-after"
          style={{ objectPosition: position }}
          loading="lazy"
        />
        <div className="compare-before-clip">
          <img
            src={realSrc}
            alt={`${title} — ${realLabel}`}
            className="compare-img compare-before"
            style={{ objectPosition: position }}
            loading="lazy"
          />
        </div>

        <span className="compare-pill pill-left">
          <Camera size={12} /> {realLabel}
        </span>
        <span className="compare-pill pill-right">
          <Sparkles size={12} /> {animaticLabel}
        </span>

        <div className="compare-divider" aria-hidden="true">
          <span className="compare-handle">
            <MoveHorizontal size={16} />
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={`Slide to compare ${realLabel} and ${animaticLabel} for ${title}`}
          className="compare-range"
        />
      </div>

      <div className="compare-meta">
        <div className="compare-sub">{subtitle}</div>
        <h3>{title}</h3>
        <p>{note}</p>
        <div className="compare-quick">
          <button
            type="button"
            className={split >= 85 ? 'is-active' : ''}
            onClick={() => setSplit(100)}
          >
            Original
          </button>
          <button
            type="button"
            className={split > 15 && split < 85 ? 'is-active' : ''}
            onClick={() => setSplit(50)}
          >
            Split
          </button>
          <button
            type="button"
            className={split <= 15 ? 'is-active' : ''}
            onClick={() => setSplit(0)}
          >
            3D Animatic
          </button>
        </div>
      </div>
    </article>
  );
}
