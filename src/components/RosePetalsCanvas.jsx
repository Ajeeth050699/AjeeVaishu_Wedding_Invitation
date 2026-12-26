import React, { useEffect, useRef } from 'react';

// Smooth GPU-friendly falling rose petals & golden pollen across the entire website.
// Gently reacts to scroll velocity, pauses when the tab is hidden, and disables under prefers-reduced-motion.
export function RosePetalsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const PETAL_PALETTES = [
      ['#f9ccd4', '#d45a78'], // soft blush rose
      ['#f3a7b8', '#9e2e4f'], // deep velvet rose
      ['#fde5e8', '#e2889b'], // pale pink petal
      ['#e97393', '#7f1f3d'], // magenta-crimson rose (echoes bride's saree)
      ['#fff6e9', '#e8cfa6'], // jasmine / champagne petal
    ];

    const isMobile = width < 700;
    const petalCount = isMobile ? 22 : 42;
    const dustCount = isMobile ? 12 : 24;

    const makePetal = (randomY = true) => {
      const size = 7 + Math.random() * 11;
      const depth = 0.45 + Math.random() * 0.75;
      const pal = PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];
      return {
        x: Math.random() * (width + 120) - 60,
        y: randomY ? Math.random() * height : -30 - Math.random() * 140,
        size: size * depth,
        speedY: (0.55 + Math.random() * 1.15) * depth,
        speedX: (-0.35 + Math.random() * 0.8) * depth,
        swayAmp: 18 + Math.random() * 34,
        swayFreq: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (-0.018 + Math.random() * 0.036) * depth,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.016 + Math.random() * 0.028,
        alpha: 0.42 + depth * 0.42,
        c1: pal[0],
        c2: pal[1],
        depth,
      };
    };

    const makeDust = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vy: 0.16 + Math.random() * 0.34,
      vx: -0.18 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.45,
    });

    const petals = Array.from({ length: petalCount }, () => makePetal(true));
    const dusts = Array.from({ length: dustCount }, () => makeDust());

    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    const onScroll = () => {
      const sy = window.scrollY;
      const delta = sy - lastScrollY;
      lastScrollY = sy;
      scrollBoost = Math.max(-2.6, Math.min(2.6, scrollBoost + delta * 0.018));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);

    let rafId = 0;
    let t = 0;
    let paused = document.hidden;

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        rafId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const scaleX = Math.cos(p.flip);
      ctx.scale(scaleX === 0 ? 0.05 : scaleX, 1);
      ctx.globalAlpha = p.alpha;

      const s = p.size;
      const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.25, s * 0.05, 0, 0, s * 1.1);
      grad.addColorStop(0, p.c1);
      grad.addColorStop(1, p.c2);
      ctx.fillStyle = grad;

      // Natural organic curved rose-petal silhouette with subtle notch
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.95);
      ctx.bezierCurveTo(s * 0.95, -s * 0.72, s * 0.92, s * 0.52, 0, s * 0.95);
      ctx.bezierCurveTo(-s * 0.92, s * 0.52, -s * 0.95, -s * 0.72, 0, -s * 0.95);
      ctx.closePath();
      ctx.fill();

      // Delicate highlight edge
      ctx.strokeStyle = 'rgba(255, 240, 232, 0.35)';
      ctx.lineWidth = 0.5;
      ctx.stroke();

      ctx.restore();
    };

    const draw = () => {
      if (paused) return;
      t += 1;
      scrollBoost *= 0.93;

      ctx.clearRect(0, 0, width, height);

      // Gentle drifting golden sparkles
      for (const d of dusts) {
        d.y -= d.vy + scrollBoost * 0.12;
        d.x += d.vx + Math.sin(t * 0.01 + d.phase) * 0.18;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        } else if (d.y > height + 10) {
          d.y = -10;
        }
        const twinkle = 0.45 + 0.55 * Math.sin(t * 0.04 + d.phase);
        ctx.save();
        ctx.globalAlpha = d.alpha * twinkle;
        ctx.fillStyle = '#f6dfb2';
        ctx.shadowColor = '#d6b477';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Softly tumbling rose petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY + scrollBoost * p.depth * 0.85;
        p.x += p.speedX + Math.sin(t * p.swayFreq + p.phase) * (0.45 + p.swayAmp * 0.008);
        p.rot += p.rotSpeed + scrollBoost * 0.004;
        p.flip += p.flipSpeed;

        if (p.y > height + 40) {
          petals[i] = makePetal(false);
        } else if (p.y < -80 && scrollBoost < 0) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x > width + 80) p.x = -50;
        if (p.x < -80) p.x = width + 50;

        drawPetal(p);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="rose-petals-canvas" aria-hidden="true" />;
}
