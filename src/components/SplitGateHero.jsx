import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, CalendarDays, MapPin } from 'lucide-react';
import { ASSETS, COUPLE } from '../data/weddingData';
import { AnimatedDownloadButton } from './AnimatedDownloadButton';

gsap.registerPlugin(ScrollTrigger);

// Opening Split-Gate Parallax:
// Boy (left) and Girl (right) stand together in the center.
// As the guest scrolls, Boy glides LEFT and Girl glides RIGHT like royal palace gates,
// smoothly revealing the next section rising straight out from the center between them —
// with a clean Download Invitation Card button (no card preview image at the start).
export function SplitGateHero({ onDownloadCard, onSaveCalendar }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: () => `+=${window.innerWidth < 700 ? 950 : 1250}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      // Fade out opening title cue slightly first
      tl.to('.gate-intro-cue', { opacity: 0, y: -24, duration: 0.28, ease: 'power2.in' }, 0);

      // Boy slides LEFT like a grand gate door
      tl.to(
        '.gate-left',
        { xPercent: -102, rotateY: 12, scale: 1.04, duration: 1, ease: 'power2.inOut' },
        0.08
      );
      tl.to(
        '.gate-left img',
        { xPercent: 8, scale: 1.08, duration: 1, ease: 'none' },
        0.08
      );

      // Girl slides RIGHT like a grand gate door
      tl.to(
        '.gate-right',
        { xPercent: 102, rotateY: -12, scale: 1.04, duration: 1, ease: 'power2.inOut' },
        0.08
      );
      tl.to(
        '.gate-right img',
        { xPercent: -8, scale: 1.08, duration: 1, ease: 'none' },
        0.08
      );

      // Golden seam dissolves as the gate parts
      tl.to('.gate-seam', { opacity: 0, scaleY: 1.25, duration: 0.35, ease: 'power2.out' }, 0.05);

      // Center emerging section rises dramatically from the middle between them
      tl.fromTo(
        '.gate-reveal-bg',
        { scale: 1.22, filter: 'brightness(0.32)' },
        { scale: 1.03, filter: 'brightness(0.56)', duration: 1, ease: 'power2.out' },
        0.05
      );
      tl.fromTo(
        '.gate-center-content',
        { scale: 0.84, y: 36, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.72, ease: 'power3.out' },
        0.18
      );
      tl.fromTo(
        '.gate-center-actions',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' },
        0.34
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="split-gate" id="home" ref={wrapRef} aria-label="Opening wedding gate">
      {/* Revealed Center Section (appears straight between Boy & Girl as gates part) */}
      <div className="gate-reveal-layer">
        <img
          src={ASSETS.heroCenterBackdrop}
          alt=""
          className="gate-reveal-bg"
          fetchPriority="high"
        />
        <div className="gate-reveal-shade" aria-hidden="true" />

        <div className="gate-center-content">
          <div className="gate-eyebrow">
            <span /> Wedding Invitation <span />
          </div>
          <div className="gate-seal">A♡V</div>
          <h1 className="gate-names">
            <span className="gate-groom-row">
              <span>{COUPLE.groomDisplay}</span>
              <em className="gate-alias">{COUPLE.groomAlias}</em>
            </span>
            <em className="gate-amp">&amp;</em>
            <span className="gate-bride-name">{COUPLE.bride}</span>
          </h1>

          <p className="gate-line">
            With the blessings of our families, we warmly invite you to our Betrothal &amp;
            Wedding celebrations.
          </p>

          <div className="gate-dates">
            <div>
              <small>Betrothal · Night</small>
              <strong>10 Feb 2027</strong>
              <span>6:30 PM – 8:00 PM</span>
            </div>
            <b aria-hidden="true" />
            <div>
              <small>Wedding · Morning</small>
              <strong>11 Feb 2027</strong>
              <span>7:35 AM – 8:30 AM</span>
            </div>
          </div>

          <div className="gate-venue">
            <MapPin size={14} /> {COUPLE.venue}, {COUPLE.venueAddress}
          </div>

          <div className="gate-center-actions">
            <AnimatedDownloadButton onClick={onDownloadCard} />
            <button type="button" className="outline-button" onClick={onSaveCalendar}>
              <CalendarDays size={15} /> Save Dates
            </button>
          </div>
        </div>
      </div>

      {/* Left Gate Panel — Groom (slides LEFT on scroll) */}
      <div className="gate-panel gate-left" aria-hidden="true">
        <img src={ASSETS.gateGroom} alt="" fetchPriority="high" />
        <div className="gate-panel-tint tint-left" />
        <div className="gate-name-tag tag-left">
          <small>The Groom</small>
          <strong>R. Ajeeth</strong>
        </div>
      </div>

      {/* Right Gate Panel — Bride (slides RIGHT on scroll) */}
      <div className="gate-panel gate-right" aria-hidden="true">
        <img src={ASSETS.gateBride} alt="" fetchPriority="high" />
        <div className="gate-panel-tint tint-right" />
        <div className="gate-name-tag tag-right">
          <small>The Bride</small>
          <strong>Dr. R. Vaishnavi</strong>
        </div>
      </div>

      {/* Glowing Center Seam */}
      <div className="gate-seam" aria-hidden="true" />

      {/* Opening Scroll Cue (sits cleanly over the joined couple gate before scrolling) */}
      <div className="gate-intro-cue">
        <div className="gate-intro-badge">A♡V</div>
        <p className="gate-intro-sub">Together Forever · 10 &amp; 11 Feb 2027</p>
        <div className="gate-scroll-pill">
          <span>Scroll to open gate</span>
          <ArrowDown size={14} />
        </div>
      </div>
    </section>
  );
}
