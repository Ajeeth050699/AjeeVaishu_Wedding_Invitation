import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, ArrowDown } from 'lucide-react';
import { ASSETS } from '../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

// Iconic South Indian Dravidian Temple Sunrise Transition (Srivilliputhur Andal & Madurai Meenakshi inspired)
// 1. Before Sunrise: Full-bleed Rajagopuram appears as a dramatic dark shadow silhouette under starry midnight sky.
// 2. On Scroll: Golden morning sun rises with rotating volumetric rays & glowing sky crossfade.
// 3. After Sunrise: The temple gracefully transforms from shadow into its TRUE vibrant real painted colors!
export function SunriseTransition() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 700;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: () => `+=${isMobile ? 1050 : 1350}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      // Sky gradient shifts from Midnight Night -> Rose-Amber Dawn -> Radiant Morning Sky
      tl.to('.temple-tint-night', { opacity: 0, duration: 0.62, ease: 'power1.inOut' }, 0.08);
      tl.to('.temple-tint-dawn', { opacity: 0.85, duration: 0.36, ease: 'power1.inOut' }, 0.14);
      tl.to('.temple-tint-dawn', { opacity: 0, duration: 0.42, ease: 'power1.inOut' }, 0.5);
      tl.to('.sunrise-stars', { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.06);

      // MAIN MAGIC: The exact same Rajagopuram shifts from dark SHADOW silhouette -> FULL REAL PAINTED COLORS!
      tl.fromTo(
        '.temple-gopuram-img',
        {
          filter: 'brightness(0.11) contrast(1.42) saturate(0.12) sepia(0.2)',
          scale: 1.12,
          yPercent: 5,
        },
        {
          filter: 'brightness(1.04) contrast(1.04) saturate(1.18) sepia(0)',
          scale: 1.0,
          yPercent: -2,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        0.04
      );

      // Sun rises dynamically above the gopuram with golden halo & rotating volumetric rays
      tl.fromTo(
        '.sun-assembly',
        { yPercent: 95, scale: 0.7, opacity: 0.1 },
        { yPercent: -26, scale: 1.18, opacity: 0.95, duration: 0.92, ease: 'power2.out' },
        0.08
      );
      tl.fromTo(
        '.sun-rays',
        { rotate: 0, opacity: 0 },
        { rotate: 52, opacity: 0.55, duration: 0.95, ease: 'none' },
        0.1
      );

      // Text morph: Night Anticipation -> Sacred Golden Dawn
      tl.to('.sunrise-night-label', { opacity: 0, y: -28, duration: 0.34, ease: 'power2.in' }, 0.08);
      tl.fromTo(
        '.sunrise-morning-label',
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out' },
        0.5
      );
      tl.to('.temple-color-badge', { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.65);

      // Gentle bright ivory veil blends seamlessly into the Light Palace Marriage section
      tl.fromTo(
        '.sunrise-light-veil',
        { opacity: 0 },
        { opacity: 0.85, duration: 0.22, ease: 'power1.in' },
        0.82
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="sunrise-section temple-sunrise"
      id="sunrise"
      ref={ref}
      aria-label="South Indian temple sunrise transition from shadow to morning colors"
    >
      {/* Master full-bleed Dravidian Rajagopuram: animates smoothly from dark shadow -> real vibrant colors */}
      <div className="temple-gopuram-wrap" aria-hidden="true">
        <img
          src={ASSETS.templeGopuramSunrise}
          alt=""
          className="temple-gopuram-img"
          loading="lazy"
        />
      </div>

      {/* Atmospheric sky tints crossfading Night -> Dawn -> Morning */}
      <div className="temple-tint-night" aria-hidden="true" />
      <div className="temple-tint-dawn" aria-hidden="true" />

      {/* Twinkling stars visible before sunrise */}
      <div className="sunrise-stars" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>

      {/* Radiant Rising Sun + Volumetric Rays (screen-blended for natural glow over sky) */}
      <div className="sun-assembly temple-sun-blend" aria-hidden="true">
        <div className="sun-halo" />
        <div className="sun-rays" />
        <div className="rising-sun" />
      </div>

      {/* Subtle bottom vignette so text stays crisp in all light conditions */}
      <div className="temple-text-scrim" aria-hidden="true" />

      <div className="sunrise-copy">
        <div className="sunrise-night-label">
          <small>Before Sunrise · 11 February 2027</small>
          <h3>In quiet shadow, the temple waits…</h3>
          <span className="sunrise-cue">
            Scroll to watch the sun rise <ArrowDown size={13} />
          </span>
        </div>

        <div className="sunrise-morning-label">
          <div className="morning-sun-pill">
            <Sun size={14} /> Sunrise · Sacred Muhurtham Morning
          </div>
          <h2>Awakened in Golden Light</h2>
          <p>Inspired by Srivilliputhur Andal &amp; Madurai Meenakshi heritage</p>
        </div>
      </div>

      <div className="temple-color-badge" aria-hidden="true">
        11 Feb 2027 · 7:35 AM Muhurtham
      </div>

      <div className="sunrise-light-veil" aria-hidden="true" />
    </section>
  );
}
