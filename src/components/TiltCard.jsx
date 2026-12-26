import React, { useRef } from 'react';

export function TiltCard({ children, className = '', maxTilt = 9, glare = true }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (!ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    ref.current.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    ref.current.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    ref.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    ref.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    ref.current.classList.add('is-tilting');
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--rx', '0deg');
    ref.current.style.setProperty('--ry', '0deg');
    ref.current.classList.remove('is-tilting');
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
      {glare && <div className="tilt-glare" aria-hidden="true" />}
    </div>
  );
}
