import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, Clock3, MapPin, Sparkles, CalendarDays } from 'lucide-react';
import { ASSETS } from '../data/weddingData';
import { useLang } from '../context/LangContext';

gsap.registerPlugin(ScrollTrigger);

// Light-Mode Royal Palace Marriage Section (7:35 AM – 8:30 AM)
// Sunlit sandstone, ivory cream, antique gold, multi-layer palace parallax!
export function LightPalaceMarriage({ onSaveCalendar }) {
  const { t } = useLang();
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.palace-bg-img', {
        yPercent: 18,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.to('.palace-pillar.pillar-l', {
        xPercent: -26,
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.palace-pillar.pillar-r', {
        xPercent: 26,
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.palace-sun-mandala', {
        rotate: 160,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.fromTo(
        '.marriage-main-frame',
        { y: 65, scale: 0.94, opacity: 0.25 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.marriage-main-frame', start: 'top 90%', end: 'top 42%', scrub: 0.8 },
        }
      );
      gsap.fromTo(
        '.marriage-float-lamps',
        { y: 70, rotate: -4 },
        {
          y: -35,
          rotate: 2,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="palace-light-section"
      id="marriage"
      ref={ref}
      aria-label="Morning palace wedding muhurtham"
    >
      {/* Sunlit palace dawn backdrop */}
      <div className="palace-bg-wrap" aria-hidden="true">
        <img className="palace-bg-img" src={ASSETS.palaceDawnBg} alt="" loading="lazy" />
      </div>
      <div className="palace-light-wash" aria-hidden="true" />

      {/* Parallax palace pillars framing left & right */}
      <div className="palace-pillar pillar-l" aria-hidden="true" />
      <div className="palace-pillar pillar-r" aria-hidden="true" />

      {/* Rotating golden sun mandala behind heading */}
      <div className="palace-sun-mandala" aria-hidden="true" />

      <div className="palace-inner">
        <div className="palace-heading reveal">
          <div className="palace-pill">
            <Sun size={13} /> {t.marriage.pill}
          </div>
          <h2 className="palace-title">
            {t.marriage.titleStart} <em>{t.marriage.titleEm}</em>
          </h2>
          <p className="palace-sub">{t.marriage.sub}</p>
        </div>

        <div className="palace-stage">
          <div className="marriage-visuals">
            <div className="marriage-main-frame">
              <img
                src={ASSETS.marriageCouple}
                alt="Traditional Tamil wedding vows inside the palace mandapam"
                loading="lazy"
              />
              <span className="palace-chip">{t.marriage.chip}</span>
            </div>
            <div className="marriage-float-lamps" aria-hidden="true">
              <img src={ASSETS.marriageLamps} alt="" loading="lazy" />
            </div>
          </div>

          <div className="marriage-card reveal">
            <div className="marriage-date-banner">
              <small>{t.marriage.day}</small>
              <strong>{t.marriage.dateShort}</strong>
              <span>{t.marriage.muhurtham}</span>
            </div>

            <div className="marriage-detail-row">
              <Clock3 size={16} />
              <div>
                <b>{t.marriage.time}</b>
                <small>{t.marriage.arriveNote}</small>
              </div>
            </div>

            <div className="marriage-detail-row">
              <MapPin size={16} />
              <div>
                <b>{t.couple.temple}</b>
                <small>
                  {t.couple.templeLocation} · {t.marriage.feastNote} {t.couple.venue}
                </small>
              </div>
            </div>

            <ul className="marriage-list">
              {t.marriage.highlights.map((h) => (
                <li key={h}>
                  <Sparkles size={12} /> {h}
                </li>
              ))}
            </ul>

            <button type="button" className="gold-button" onClick={onSaveCalendar}>
              <CalendarDays size={15} /> {t.marriage.saveBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
