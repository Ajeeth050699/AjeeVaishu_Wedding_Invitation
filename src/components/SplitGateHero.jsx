import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, CalendarDays, MapPin } from 'lucide-react';
import { ASSETS } from '../data/weddingData';
import { AnimatedDownloadButton } from './AnimatedDownloadButton';
import { useLang } from '../context/LangContext';

gsap.registerPlugin(ScrollTrigger);

// Opening Split-Gate Parallax:
// Boy (left) and Girl (right) stand together in the center.
// As the guest scrolls, Boy glides LEFT and Girl glides RIGHT like royal palace gates,
// smoothly revealing the next section rising straight out from the center between them —
// with a clean Download Invitation Card button (no card preview image at the start).
export function SplitGateHero({ onDownloadCard, onSaveCalendar }) {
  const { t } = useLang();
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
            <span /> {t.gate.eyebrow} <span />
          </div>
          <div className="gate-seal">A♡V</div>
          <h1 className="gate-names">
            <span className="gate-groom-row">
              <span>{t.couple.groomDisplay}</span>
              <em className="gate-alias">{t.couple.groomAlias}</em>
            </span>
            <em className="gate-amp">&amp;</em>
            <span className="gate-bride-name">{t.couple.brideFull}</span>
          </h1>

          <p className="gate-line">{t.gate.line}</p>

          <div className="gate-dates">
            <div>
              <small>{t.gate.betrothalLabel}</small>
              <strong>{t.gate.betrothalDate}</strong>
              <span>{t.gate.betrothalTime}</span>
            </div>
            <b aria-hidden="true" />
            <div>
              <small>{t.gate.weddingLabel}</small>
              <strong>{t.gate.weddingDate}</strong>
              <span>{t.gate.weddingTime}</span>
            </div>
          </div>

          <div className="gate-venue">
            <MapPin size={14} /> {t.couple.venue}, {t.couple.venueAddress}
          </div>

          <div className="gate-center-actions">
            <AnimatedDownloadButton onClick={onDownloadCard} />
            <button type="button" className="outline-button" onClick={onSaveCalendar}>
              <CalendarDays size={15} /> {t.gate.saveDates}
            </button>
          </div>
        </div>
      </div>

      {/* Left Gate Panel — Groom (slides LEFT on scroll) */}
      <div className="gate-panel gate-left" aria-hidden="true">
        <img src={ASSETS.gateGroom} alt="" fetchPriority="high" />
        <div className="gate-panel-tint tint-left" />
        <div className="gate-name-tag tag-left">
          <small>{t.gate.theGroom}</small>
          <strong>{t.couple.groomDisplay}</strong>
        </div>
      </div>

      {/* Right Gate Panel — Bride (slides RIGHT on scroll) */}
      <div className="gate-panel gate-right" aria-hidden="true">
        <img src={ASSETS.gateBride} alt="" fetchPriority="high" />
        <div className="gate-panel-tint tint-right" />
        <div className="gate-name-tag tag-right">
          <small>{t.gate.theBride}</small>
          <strong>{t.couple.brideFull}</strong>
        </div>
      </div>

      {/* Glowing Center Seam */}
      <div className="gate-seam" aria-hidden="true" />

      {/* Opening Scroll Cue (sits cleanly over the joined couple gate before scrolling) */}
      <div className="gate-intro-cue">
        <div className="gate-intro-badge">A♡V</div>
        <p className="gate-intro-sub">{t.gate.togetherSub}</p>
        <div className="gate-scroll-pill">
          <span>{t.gate.scrollCue}</span>
          <ArrowDown size={14} />
        </div>
      </div>
    </section>
  );
}
