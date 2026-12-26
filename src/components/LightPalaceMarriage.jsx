import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, Clock3, MapPin, Sparkles, CalendarDays } from 'lucide-react';
import { ASSETS, COUPLE } from '../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

// Light-Mode Royal Palace Marriage Section (7:35 AM – 8:30 AM)
// Sunlit sandstone, ivory cream, antique gold, multi-layer palace parallax!
export function LightPalaceMarriage({ onSaveCalendar }) {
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
            <Sun size={13} /> Morning · Sacred Kovil Ceremony
          </div>
          <h2 className="palace-title">
            The Sacred Temple <em>Marriage</em>
          </h2>
          <p className="palace-sub">
            At the divine Sri Ninranarayana Perumal Temple, morning sunbeams illuminate carved
            stone pillars as sacred vows unite two souls forever.
          </p>
        </div>

        <div className="palace-stage">
          <div className="marriage-visuals">
            <div className="marriage-main-frame">
              <img
                src={ASSETS.marriageCouple}
                alt="Traditional Tamil wedding vows inside the palace mandapam"
                loading="lazy"
              />
              <span className="palace-chip">Sacred Muhurtham · 3D Scene</span>
            </div>
            <div className="marriage-float-lamps" aria-hidden="true">
              <img src={ASSETS.marriageLamps} alt="" loading="lazy" />
            </div>
          </div>

          <div className="marriage-card reveal">
            <div className="marriage-date-banner">
              <small>Thursday Morning</small>
              <strong>11 FEB 2027</strong>
              <span>Auspicious Muhurtham</span>
            </div>

            <div className="marriage-detail-row">
              <Clock3 size={16} />
              <div>
                <b>7:35 AM – 8:30 AM IST</b>
                <small>Please arrive early for the sacred ceremony</small>
              </div>
            </div>

            <div className="marriage-detail-row">
              <MapPin size={16} />
              <div>
                <b>Sri Ninranarayana Perumal Temple</b>
                <small>Thiruthangal, Tamil Nadu · Reception &amp; Feast at {COUPLE.venue}</small>
              </div>
            </div>

            <ul className="marriage-list">
              <li>
                <Sparkles size={12} /> Traditional Tamil Muhurtham &amp; Nadaswaram
              </li>
              <li>
                <Sparkles size={12} /> Shower of Fresh Jasmine &amp; Rose Petals
              </li>
              <li>
                <Sparkles size={12} /> Grand South Indian Banana-Leaf Feast
              </li>
              <li>
                <Sparkles size={12} /> Attire: Kanchipuram Silk · Antique Gold · Maroon
              </li>
            </ul>

            <button type="button" className="gold-button" onClick={onSaveCalendar}>
              <CalendarDays size={15} /> Save Muhurtham to Calendar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
