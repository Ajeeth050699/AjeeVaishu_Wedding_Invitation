import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, CalendarDays, MapPin, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/weddingData';
import { AnimatedDownloadButton } from './AnimatedDownloadButton';
import { useLang } from '../context/LangContext';

gsap.registerPlugin(ScrollTrigger);

// Opening Split-Gate Parallax + Flying Love Fairy Angel:
// 1. Boy (left) and Girl (right) part like royal palace gates as you scroll.
// 2. Center welcome card (names, dates, venue, animated Download button) rises into view.
// 3. A small transparent Love Fairy Angel starts at the RIGHT corner near the couple's name,
//    then smoothly arcs around to rest cleanly on the LEFT side beside the Download button,
//    showing a tiny crisp speech bubble ("Download →" / "பதிவிறக்க →") with ZERO overlap!
export function SplitGateHero({ onDownloadCard, onSaveCalendar }) {
  const { t } = useLang();
  const wrapRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const w = window.innerWidth;
      const isMobile = w < 681;
      const isTablet = w >= 681 && w <= 1024;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: () => `+=${isMobile ? 1220 : 1620}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      // Opening title cue fades cleanly
      tl.to('.gate-intro-cue', { opacity: 0, y: -24, duration: 0.24, ease: 'power2.in' }, 0);

      // Boy slides LEFT like a grand gate door
      tl.to(
        '.gate-left',
        { xPercent: -102, rotateY: 12, scale: 1.04, duration: 0.78, ease: 'power2.inOut' },
        0.04
      );
      tl.to('.gate-left img', { xPercent: 8, scale: 1.08, duration: 0.78, ease: 'none' }, 0.04);

      // Girl slides RIGHT like a grand gate door
      tl.to(
        '.gate-right',
        { xPercent: 102, rotateY: -12, scale: 1.04, duration: 0.78, ease: 'power2.inOut' },
        0.04
      );
      tl.to('.gate-right img', { xPercent: -8, scale: 1.08, duration: 0.78, ease: 'none' }, 0.04);

      // Golden seam dissolves
      tl.to('.gate-seam', { opacity: 0, scaleY: 1.25, duration: 0.28, ease: 'power2.out' }, 0.04);

      // Center emerging section rises between the gates
      tl.fromTo(
        '.gate-reveal-bg',
        { scale: 1.22, filter: 'brightness(0.32)' },
        { scale: 1.03, filter: 'brightness(0.56)', duration: 0.85, ease: 'power2.out' },
        0.04
      );
      tl.fromTo(
        '.gate-center-content',
        { scale: 0.88, y: 30, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.56, ease: 'power3.out' },
        0.16
      );
      tl.fromTo(
        '.gate-center-actions',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out' },
        0.26
      );

      // Fairy flies FROM the RIGHT corner beside the couple's name
      // TO her exact resting spot (x:0, y:0) right beside the LEFT of the Download button!
      const startX = isMobile ? w * 0.62 : isTablet ? 470 : 620;
      const startY = isMobile ? -295 : isTablet ? -300 : -320;
      const midX = isMobile ? w * 0.42 : isTablet ? 330 : 420;
      const midY = isMobile ? -120 : -140;

      // Top right: fairy starts facing LEFT (looking toward the couple's names)
      gsap.set('.fairy-img', { scaleX: 1 });

      tl.fromTo(
        '.love-fairy-guide',
        { opacity: 0, scale: 0.5, x: startX, y: startY, rotate: 10 },
        { opacity: 1, scale: 1, x: startX * 0.92, y: startY, rotate: -6, duration: 0.16, ease: 'back.out(1.4)' },
        0.4
      );

      // Playful arc gliding down and across toward the LEFT of the button
      tl.to(
        '.love-fairy-guide',
        { x: midX, y: midY, rotate: 8, scale: 1.05, duration: 0.2, ease: 'sine.inOut' },
        0.54
      );
      tl.to(
        '.love-fairy-guide',
        { x: 0, y: 0, rotate: 0, scale: 1, duration: 0.24, ease: 'power2.out' },
        0.72
      );

      // As she lands on the left side, she smoothly turns around to face RIGHT toward the Download button!
      tl.to(
        '.fairy-img',
        { scaleX: -1, duration: 0.18, ease: 'power2.inOut' },
        0.7
      );

      // Tiny simple speech bubble pops right beside her pointing to the Download button
      tl.fromTo(
        '.fairy-speech-bubble',
        { opacity: 0, scale: 0.6, y: 6 },
        { opacity: 1, scale: 1, y: 0, duration: 0.16, ease: 'back.out(1.7)' },
        0.84
      );

      tl.to({}, { duration: 0.18 });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="split-gate" id="home" ref={wrapRef} aria-label="Opening wedding gate">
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
          <div className="gate-seal">
            <span className="av-monogram" aria-label="A and V">
              <span className="av-letter">A</span>
              <svg className="av-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20.5s-7.5-4.7-9.6-9.2C.9 8.1 2.7 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.1 1.7-1.9 3.4-3.1 5.6-3.1 3.7 0 5.5 3.6 4 6.8-2.1 4.5-9.6 9.2-9.6 9.2Z" />
              </svg>
              <span className="av-letter av-v">V</span>
            </span>
          </div>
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
            {/* Fairy lands cleanly to the LEFT of the Download button with zero overlap */}
            <div className="dl-with-fairy">
              <button
                type="button"
                className="love-fairy-guide"
                onClick={onDownloadCard}
                aria-label={t.dlBtn.label}
              >
                <span className="fairy-speech-bubble">
                  <Sparkles size={10} className="fsb-spark" aria-hidden="true" />
                  <span>{t.dlBtn.fairyMsg}</span>
                </span>
                <span className="fairy-figure">
                  <img
                    src={ASSETS.loveFairy}
                    alt=""
                    className="fairy-img"
                  />
                  <span className="fairy-dust d1" aria-hidden="true" />
                  <span className="fairy-dust d2" aria-hidden="true" />
                </span>
              </button>

              <AnimatedDownloadButton onClick={onDownloadCard} />
            </div>

            <button type="button" className="outline-button" onClick={onSaveCalendar}>
              <CalendarDays size={15} /> {t.gate.saveDates}
            </button>
          </div>
        </div>
      </div>

      {/* Left Gate Panel — Groom */}
      <div className="gate-panel gate-left" aria-hidden="true">
        <img src={ASSETS.gateGroom} alt="" fetchPriority="high" />
        <div className="gate-panel-tint tint-left" />
        <div className="gate-name-tag tag-left">
          <small>{t.gate.theGroom}</small>
          <strong>{t.couple.groomDisplay}</strong>
        </div>
      </div>

      {/* Right Gate Panel — Bride */}
      <div className="gate-panel gate-right" aria-hidden="true">
        <img src={ASSETS.gateBride} alt="" fetchPriority="high" />
        <div className="gate-panel-tint tint-right" />
        <div className="gate-name-tag tag-right">
          <small>{t.gate.theBride}</small>
          <strong>{t.couple.brideFull}</strong>
        </div>
      </div>

      <div className="gate-seam" aria-hidden="true" />

      <div className="gate-intro-cue">
        <div className="gate-intro-badge">
          <span className="av-monogram" aria-label="A and V">
            <span className="av-letter">A</span>
            <svg className="av-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20.5s-7.5-4.7-9.6-9.2C.9 8.1 2.7 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.1 1.7-1.9 3.4-3.1 5.6-3.1 3.7 0 5.5 3.6 4 6.8-2.1 4.5-9.6 9.2-9.6 9.2Z" />
            </svg>
            <span className="av-letter av-v">V</span>
          </span>
        </div>
        <p className="gate-intro-sub">{t.gate.togetherSub}</p>
        <div className="gate-scroll-pill">
          <span>{t.gate.scrollCue}</span>
          <ArrowDown size={14} />
        </div>
      </div>
    </section>
  );
}
