import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Moon, Clock3, MapPin, Sparkles, Download } from 'lucide-react';
import { ASSETS } from '../data/weddingData';
import { useLang } from '../context/LangContext';

gsap.registerPlugin(ScrollTrigger);

// Night-Themed Betrothal Section (6:30 PM – 8:00 PM)
// Photorealistic 2-Frame Cinematic Ring-Exchange Parallax:
// 1. Frame 1 (Approaching): Groom's hand holds the diamond ring toward the Bride's mehndi hand.
// 2. Scroll triggers a golden lens-flare crossfade into Frame 2 (Placed):
//    Groom gently slides the diamond ring onto the Bride's ring finger!
// 3. The joined-hands cinema frame smoothly scales down and glides UPWARD,
//    revealing all Betrothal night details, portrait & Download button beneath it.
export function NightBetrothal({ onDownloadCard }) {
  const { t } = useLang();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 700;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${isMobile ? 1400 : 1850}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      // Subtle royal night palace backdrop parallax + gentle glowing moon drift
      tl.fromTo(
        '.night-bg-img',
        { scale: 1.12, yPercent: -4 },
        { scale: 1.02, yPercent: 6, duration: 1, ease: 'none' },
        0
      );
      tl.fromTo(
        '.night-crescent-wrap',
        { yPercent: -8, xPercent: 0, rotate: -6, opacity: 0.95 },
        { yPercent: 48, xPercent: -12, rotate: 8, opacity: 0.85, duration: 1, ease: 'none' },
        0
      );
      tl.fromTo(
        '.night-stars',
        { yPercent: 0, opacity: 0.95 },
        { yPercent: 18, opacity: 0.72, duration: 1, ease: 'none' },
        0
      );

      // Phase 1 (0 -> 0.36): Prompt fades out; Frame 1 (approaching hands) glides gently closer
      tl.to('.ring-stage-cue', { opacity: 0, y: -16, duration: 0.2, ease: 'power2.in' }, 0.04);
      tl.fromTo(
        '.ring-frame-approach',
        { scale: 1.09, y: 18, opacity: 0.92 },
        { scale: 1.0, y: 0, opacity: 1, duration: 0.38, ease: 'power2.out' },
        0
      );

      // Phase 2 (0.34 -> 0.62): Golden diamond flash + smooth morph into Frame 2 (ring placed on finger!)
      tl.fromTo(
        '.ring-frame-placed',
        { opacity: 0, scale: 1.07 },
        { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.inOut' },
        0.34
      );
      tl.to('.ring-frame-approach', { opacity: 0, scale: 0.98, duration: 0.28, ease: 'power2.inOut' }, 0.36);

      // Radiant diamond flare + sparkle burst centered right on the ring finger
      tl.fromTo(
        '.ring-aura',
        { scale: 0.25, opacity: 0 },
        { scale: 1.55, opacity: 0.95, duration: 0.22, ease: 'power2.out' },
        0.36
      );
      tl.fromTo(
        '.ring-diamond-star',
        { scale: 0, rotate: -35, opacity: 0 },
        { scale: 1.35, rotate: 25, opacity: 1, duration: 0.22, ease: 'power2.out' },
        0.38
      );
      tl.fromTo(
        '.ring-sparkles i',
        { scale: 0, opacity: 0, x: 0, y: 0 },
        {
          scale: 1.15,
          opacity: 1,
          x: (i) => Math.cos((i / 12) * Math.PI * 2) * (isMobile ? 64 : 110),
          y: (i) => Math.sin((i / 12) * Math.PI * 2) * (isMobile ? 46 : 74),
          duration: 0.3,
          ease: 'power2.out',
        },
        0.38
      );

      tl.to('.ring-caption', { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.42);
      tl.to('.ring-sparkles i', { opacity: 0, duration: 0.2, ease: 'power1.in' }, 0.62);
      tl.to('.ring-diamond-star', { opacity: 0.4, scale: 0.9, duration: 0.25 }, 0.6);
      tl.to('.ring-aura', { opacity: 0.32, scale: 1.1, duration: 0.28 }, 0.6);
      tl.to('.ring-caption', { opacity: 0, y: -10, duration: 0.16 }, 0.63);

      // Phase 3 (0.62 -> 1.0): Joined hands cinema frame glides smoothly UPWARD,
      // revealing all Betrothal details & portrait below!
      tl.to(
        '.ring-stage-wrap',
        {
          yPercent: isMobile ? -34 : -31,
          scale: isMobile ? 0.68 : 0.62,
          duration: 0.4,
          ease: 'power3.inOut',
        },
        0.6
      );

      tl.fromTo(
        '.night-content-panel',
        { y: isMobile ? 120 : 140, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out' },
        0.66
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="night-section"
      id="betrothal"
      ref={sectionRef}
      aria-label="Night betrothal ring exchange ceremony"
    >
      {/* Royal Night Palace / Kalyana Mandapam Backdrop */}
      <div className="night-bg-wrap" aria-hidden="true">
        <img className="night-bg-img" src={ASSETS.betrothalPalaceBg} alt="" loading="lazy" />
      </div>
      <div className="night-shade" aria-hidden="true" />
      <div className="night-palace-arch" aria-hidden="true" />

      {/* Rich twinkling starfield + larger glowing crescent moon over the night palace sky */}
      <div className="night-stars" aria-hidden="true">
        {Array.from({ length: 56 }, (_, i) => (
          <i
            key={i}
            style={{
              '--i': i,
              top: `${((i * 37 + 11) % 64)}%`,
              left: `${((i * 53 + 7) % 98) + 1}%`,
            }}
          />
        ))}
      </div>
      <div className="night-crescent-wrap" aria-hidden="true">
        <div className="crescent-glow" />
        <svg viewBox="0 0 100 100" className="crescent-svg">
          <defs>
            <linearGradient id="moonGradNight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffdf2" />
              <stop offset="55%" stopColor="#f8e3ae" />
              <stop offset="100%" stopColor="#d9b778" />
            </linearGradient>
          </defs>
          <path
            d="M66 12 A38 38 0 1 0 88 74 A30 30 0 1 1 66 12 Z"
            fill="url(#moonGradNight)"
          />
        </svg>
      </div>

      {/* ===== Photorealistic 2-Frame Ring-Exchange Cinema Stage ===== */}
      <div className="ring-stage-wrap">
        <div className="ring-stage-cue">
          <Moon size={13} /> {t.betrothal.cue}
        </div>

        <div className="ring-cinema-frame">
          {/* Frame 1: Groom hand approaching Bride hand holding diamond ring */}
          <img
            src={ASSETS.ringApproach}
            alt="Groom holding a diamond engagement ring toward the bride's mehndi hand"
            className="ring-photo ring-frame-approach"
          />

          {/* Frame 2: Groom gently placing diamond ring on Bride's ring finger */}
          <img
            src={ASSETS.ringPlaced}
            alt="Groom placing the sparkling diamond ring onto the bride's ring finger"
            className="ring-photo ring-frame-placed"
          />

          {/* Soft golden vignette border */}
          <div className="ring-cinema-border" aria-hidden="true" />

          {/* Golden diamond aura, star glint & sparkle burst */}
          <div className="ring-aura" aria-hidden="true" />
          <svg
            className="ring-diamond-star"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M40 0 L44 34 L80 40 L44 46 L40 80 L36 46 L0 40 L36 34 Z"
              fill="#fffdf0"
            />
          </svg>
          <div className="ring-sparkles" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>

        <div className="ring-caption">{t.betrothal.caption}</div>
      </div>

      {/* ===== Betrothal Night Details & Portrait (rises cleanly right after hands move up) ===== */}
      <div className="night-content-panel">
        <div className="night-inner">
          <div className="night-copy">
            <div className="night-pill">
              <Moon size={13} /> {t.betrothal.pill}
            </div>
            <h2 className="night-title">
              {t.betrothal.titleStart} <em>{t.betrothal.titleEm}</em>
            </h2>
            <p className="night-lead">{t.betrothal.lead}</p>

            <div className="night-info-card">
              <div className="night-date-row">
                <strong>{t.betrothal.date}</strong>
                <span>{t.betrothal.day}</span>
              </div>
              <div className="night-meta">
                <Clock3 size={15} /> {t.betrothal.time}
              </div>
              <div className="night-meta">
                <MapPin size={15} /> {t.couple.venue}, {t.couple.venueAddress}
              </div>
              <ul className="night-highlights">
                {t.betrothal.highlights.map((h) => (
                  <li key={h}>
                    <Sparkles size={12} /> {h}
                  </li>
                ))}
              </ul>
              <button type="button" className="gold-button" onClick={onDownloadCard}>
                <Download size={15} /> {t.dlBtn.label}
              </button>
            </div>
          </div>

          <div className="night-visuals">
            <div className="night-portrait">
              <img
                src={ASSETS.betrothalCouple}
                alt="Selvan R. Ajeeth and Dr. R. Vaishnavi betrothal 3D scene"
                loading="lazy"
              />
              <span className="night-img-badge">{t.betrothal.badge}</span>
            </div>
            <div className="night-ring-float" aria-hidden="true">
              <img src={ASSETS.betrothalRings} alt="" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
