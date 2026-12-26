import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  Share2,
  Sparkles,
  MessageCircle,
  Check,
  Copy,
  Expand,
  Download,
  Code2,
  Stethoscope,
  RotateCcw,
} from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  ASSETS,
  COUPLE,
  GALLERY_FOUR,
  ROADMAP_STEPS,
  downloadInvitationCard,
  downloadWeddingICS,
} from './data/weddingData';
import { RosePetalsCanvas } from './components/RosePetalsCanvas';
import { RoyalFantasyLoader } from './components/RoyalFantasyLoader';
import { MobileScrollGuide } from './components/MobileScrollGuide';
import { AUDIO_TRACKS, AudioButton, BgMusicPlayer } from './components/AmbientAudio';
import { SplitGateHero } from './components/SplitGateHero';
import { NightBetrothal } from './components/NightBetrothal';
import { SunriseTransition } from './components/SunriseTransition';
import { LightPalaceMarriage } from './components/LightPalaceMarriage';
import { Countdown } from './components/Countdown';
import { TiltCard } from './components/TiltCard';
import { Lightbox } from './components/Lightbox';
import { WishesRSVP } from './components/WishesRSVP';
import './style.css';

gsap.registerPlugin(ScrollTrigger);
// Prevent pinned sections from jumping when mobile Safari/Chrome URL bars expand or collapse
ScrollTrigger.config({ ignoreMobileResize: true });

const NAV_LINKS = [
  ['Betrothal', '#betrothal'],
  ['Sunrise', '#sunrise'],
  ['Marriage', '#marriage'],
  ['Families', '#family'],
  ['Gallery', '#gallery'],
  ['RSVP', '#rsvp'],
];

function App() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightHeader, setLightHeader] = useState(false);
  const [audioOn, setAudioOn] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const nextTrack = () => setTrackIdx((i) => (i + 1) % AUDIO_TRACKS.length);
  const [toast, setToast] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeId, setActiveId] = useState('home');

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2600);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let lenis = null;
    let rafId = 0;

    // Native touch momentum stays crisp on mobile; Lenis enhances desktop wheel smoothly.
    if (!prefersReduced && !isTouch) {
      lenis = new Lenis({ duration: 1.08, smoothWheel: true, lerp: 0.085 });
      const tick = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const bar = document.querySelector('.progress');
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }
      // Switch header ink automatically when scrolling through the bright Light Palace sections
      const marriage = document.getElementById('marriage');
      const finale = document.getElementById('finale');
      if (marriage && finale) {
        const my = marriage.getBoundingClientRect().top;
        const fy = finale.getBoundingClientRect().top;
        setLightHeader(my <= 90 && fy > 90);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    ROADMAP_STEPS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      gsap.utils.toArray('.parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7, scale: 1.12 },
          {
            yPercent: 7,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('section') || img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      gsap.fromTo(
        '.marquee-row',
        { xPercent: 0 },
        {
          xPercent: -24,
          ease: 'none',
          scrollTrigger: { trigger: '.palace-marquee', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        }
      );

      // Family section: curtain reveal + opposing parallax cards & rotating corner ornaments
      gsap.fromTo(
        '.family-photo-wrap',
        { clipPath: 'inset(10% 0% 10% 0% round 18px)', y: 55, opacity: 0.35 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 18px)',
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.family-photo-wrap', start: 'top 90%', end: 'top 42%', scrub: 0.8 },
        }
      );
      gsap.fromTo(
        '.parent-card-light',
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.parents-cards', start: 'top 86%', once: true },
        }
      );
      gsap.fromTo(
        '.profile-row-light',
        { x: 46, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.profile-cards', start: 'top 86%', once: true },
        }
      );
      gsap.to('.family-ornament-ring', {
        rotate: 140,
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: '.family-light', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });

      // Four Treasured Frames: ghost watermark glide + alternating column parallax depth
      gsap.fromTo(
        '.gallery-ghost-word',
        { xPercent: -12 },
        {
          xPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: '.gallery-light', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        }
      );
      gsap.utils.toArray('.gallery-four-card').forEach((card, i) => {
        const isEven = i % 2 === 0;
        gsap.fromTo(
          card,
          { y: isEven ? 75 : 20, opacity: 0.2, scale: 0.94 },
          {
            y: isEven ? -22 : 28,
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.gallery-four-grid', start: 'top 90%', end: 'bottom 25%', scrub: 0.85 },
          }
        );
      });

      // Venue section ("We Saved You a Seat"): expanding arch + golden divider draw + parallax glow
      gsap.to('.venue-mandala', {
        rotate: -150,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: '.venue-light', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.fromTo(
        '.venue-arch-frame',
        { scale: 0.9, opacity: 0.35 },
        {
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.venue-light', start: 'top 88%', end: 'top 36%', scrub: 0.8 },
        }
      );
      gsap.fromTo(
        '.venue-divider-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.venue-light', start: 'top 76%', end: 'top 44%', scrub: 0.7 },
        }
      );

      gsap.fromTo(
        '.finale-bg-photo',
        { scale: 1.16, yPercent: -10 },
        {
          scale: 1.02,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    }, rootRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 550);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());

    return () => {
      clearTimeout(refreshId);
      window.removeEventListener('load', onLoad);
      ctx.revert();
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  const handleDownloadCard = () => {
    downloadInvitationCard();
    showToast('Invitation card downloaded!');
  };

  const handleSaveCalendar = () => {
    downloadWeddingICS();
    showToast('Calendar invite downloaded!');
  };

  const shareInvite = async () => {
    const url = window.location.href;
    const data = {
      title: `${COUPLE.groom} & ${COUPLE.bride} — Wedding Invitation`,
      text: `Join us for the Betrothal (10 Feb 2027) & Wedding (11 Feb 2027) at ${COUPLE.venue}, ${COUPLE.venueAddress}.`,
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Invitation link copied!');
    } catch {
      showToast('Ready to share this invitation');
    }
  };

  const whatsappShare = () => {
    const msg = encodeURIComponent(
      `With best compliments from Family & Friends\n\n` +
        `Wedding Invitation:\n${COUPLE.groom}\nwith\n${COUPLE.bride}\n\n` +
        `• Betrothal: Wed, 10 Feb 2027 (6:30 PM – 8:00 PM)\n` +
        `• Wedding Muhurtham: Thu, 11 Feb 2027 (7:35 AM – 8:30 AM)\n` +
        `• Venue: ${COUPLE.venue}, ${COUPLE.venueAddress}\n\n` +
        `${window.location.href}`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${COUPLE.venue}, ${COUPLE.venueAddress}, Tamil Nadu`);
      showToast('Venue address copied!');
    } catch {
      showToast(`${COUPLE.venue}, ${COUPLE.venueAddress}`);
    }
  };

  return (
    <div ref={rootRef} className="site-shell">
      {/* Whole-Website Fantasy Wedding Loader */}
      <RoyalFantasyLoader />

      {/* Single Shared MP3 Background Music Engine (prevents echo) */}
      <BgMusicPlayer
        active={audioOn}
        onSetActive={setAudioOn}
        trackIdx={trackIdx}
        onTrackChange={setTrackIdx}
      />

      {/* Global Falling Rose Petals & Golden Pollen across whole site */}
      <RosePetalsCanvas />

      <div className="progress" aria-hidden="true" />

      {toast && (
        <div className="toast-pill" role="status">
          <Check size={14} /> {toast}
        </div>
      )}

      {/* Adaptive Header (switches dark ↔ sunlit light mode smoothly) */}
      <header className={`nav ${scrolled ? 'scrolled' : ''} ${lightHeader ? 'is-light' : ''}`}>
        <a className="monogram" href="#home" aria-label="A and V home">
          A<span>♡</span>V
        </a>

        <nav className="navlinks" aria-label="Primary">
          {NAV_LINKS.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <AudioButton
            active={audioOn}
            onToggle={() => setAudioOn((v) => !v)}
            trackIdx={trackIdx}
            onNextTrack={nextTrack}
            showSkip
          />
          <button type="button" className="nav-date" onClick={handleDownloadCard}>
            <Download size={13} /> <span>Card</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={shareInvite}
            aria-label="Share invitation"
          >
            <Share2 size={15} />
          </button>
        </div>

        <div className="mobile-header-tools">
          <AudioButton
            active={audioOn}
            onToggle={() => setAudioOn((v) => !v)}
            trackIdx={trackIdx}
            onNextTrack={nextTrack}
            showSkip
          />
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className={`mobile-menu ${lightHeader ? 'is-light' : ''}`}>
          {NAV_LINKS.map(([label, href]) => (
            <a href={href} onClick={() => setMenuOpen(false)} key={href}>
              {label}
            </a>
          ))}
          <div className="mobile-menu-actions">
            <AudioButton
              active={audioOn}
              onToggle={() => setAudioOn((v) => !v)}
              trackIdx={trackIdx}
              onNextTrack={nextTrack}
              showSkip
            />
            <button
              type="button"
              className="gold-button"
              onClick={() => {
                handleDownloadCard();
                setMenuOpen(false);
              }}
            >
              <Download size={15} /> Download Card
            </button>
          </div>
        </div>
      )}

      {/* Side Progress Dots on Desktop */}
      <nav className={`chapter-rail ${lightHeader ? 'is-light' : ''}`} aria-label="Scroll roadmap">
        {ROADMAP_STEPS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`rail-dot ${activeId === id ? 'is-active' : ''}`}
            aria-label={label}
            title={label}
          >
            <span className="rail-label">{label}</span>
          </a>
        ))}
      </nav>

      <main>
        {/* 01. SPLIT-GATE HERO: Boy slides LEFT, Girl slides RIGHT, next section rises from CENTER!
            Download button only — NO invitation card preview image shown here. */}
        <SplitGateHero
          onDownloadCard={handleDownloadCard}
          onSaveCalendar={handleSaveCalendar}
        />

        {/* Visual Interactive Parallax Journey Roadmap */}
        <section className="roadmap-strip" aria-label="Wedding journey roadmap">
          <div className="roadmap-inner">
            <span className="roadmap-eyebrow">Scroll Journey Roadmap</span>
            <div className="roadmap-track">
              {ROADMAP_STEPS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`roadmap-chip ${activeId === item.id ? 'is-active' : ''}`}
                >
                  <b>{item.step}</b>
                  <span>{item.label}</span>
                  <small>{item.theme}</small>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 02. NIGHT-THEMED BETROTHAL (6:30 PM – 8:00 PM) */}
        <NightBetrothal onDownloadCard={handleDownloadCard} />

        {/* 03. SCROLL-DRIVEN SUNRISE TRANSITION (Night → Dawn → Light Palace Mode!) */}
        <SunriseTransition />

        {/* 04. LIGHT-MODE ROYAL PALACE MARRIAGE (7:35 AM – 8:30 AM) */}
        <LightPalaceMarriage onSaveCalendar={handleSaveCalendar} />

        {/* Sunlit Calligraphy Scroll Marquee */}
        <div className="palace-marquee" aria-hidden="true">
          <div className="marquee-row">
            <span>Selvan R. Ajeeth @ Saravana</span>
            <i>✦</i>
            <span>Dr. R. Vaishnavi</span>
            <i>♡</i>
            <span>10 &amp; 11 February 2027</span>
            <i>✦</i>
            <span>A.P.S. Kalyana Mandapam</span>
            <i>❀</i>
            <span>Selvan R. Ajeeth @ Saravana</span>
            <i>✦</i>
            <span>Dr. R. Vaishnavi</span>
          </div>
        </div>

        {/* 05. LIGHT PALACE: LIVE COUNTDOWN + FAMILIES & PROFILES */}
        <section className="family-light section" id="family">
          <div className="family-bg-pattern" aria-hidden="true" />
          <div className="family-ornament-ring" aria-hidden="true" />
          <div className="family-header reveal">
            <div className="eyebrow-dark">With Best Compliments from Family &amp; Friends</div>
            <h2 className="title-dark">
              Two proud families, <em>one sacred blessing</em>
            </h2>
          </div>

          <Countdown />

          <div className="family-grid">
            <div className="family-photo-wrap reveal">
              <img
                className="parallax-img"
                src={ASSETS.familyPortrait}
                alt="Selvan R. Ajeeth and Dr. R. Vaishnavi together"
                loading="lazy"
                style={{ objectPosition: 'center 20%' }}
              />
            </div>

            <div className="family-info reveal">
              <div className="parents-cards">
                <div className="parent-card-light">
                  <small>Groom’s Parents · {COUPLE.groomTown}</small>
                  <strong>{COUPLE.groomParents}</strong>
                </div>
                <div className="parent-card-light">
                  <small>Bride’s Parents · {COUPLE.brideTown}</small>
                  <strong>{COUPLE.brideParents}</strong>
                </div>
              </div>

              <div className="profile-cards">
                <div className="profile-row-light">
                  <span className="profile-icon-light">
                    <Code2 size={17} />
                  </span>
                  <div>
                    <strong>{COUPLE.groom}</strong>
                    <p>{COUPLE.groomRole}</p>
                  </div>
                </div>
                <div className="profile-row-light">
                  <span className="profile-icon-light">
                    <Stethoscope size={17} />
                  </span>
                  <div>
                    <strong>{COUPLE.bride}</strong>
                    <p>{COUPLE.brideRole}</p>
                  </div>
                </div>
              </div>

              <div className="family-actions">
                <button type="button" className="gold-button" onClick={handleDownloadCard}>
                  <Download size={15} /> Download Invitation Card
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 06. CURATED 4-IMAGE GALLERY (No similar photos, NO invitation card!) */}
        <section className="gallery-light section" id="gallery">
          <div className="gallery-bg-wash" aria-hidden="true" />
          <div className="gallery-ghost-word" aria-hidden="true">
            Moments in Gold &nbsp;✦&nbsp; Forever
          </div>
          <div className="family-header reveal">
            <div className="eyebrow-dark">Four Treasured Frames</div>
            <h2 className="title-dark">
              Moments in <em>sunlight &amp; gold</em>
            </h2>
            <p className="sub-dark">Tap any image to view in full resolution.</p>
          </div>

          <div className="gallery-four-grid">
            {GALLERY_FOUR.map((item, idx) => (
              <TiltCard key={item.src} className="gallery-four-card" maxTilt={6}>
                <button
                  type="button"
                  className="gallery-four-btn"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${item.title}`}
                >
                  <div className="gallery-four-media">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      style={{ objectPosition: item.position }}
                    />
                    <span className="gallery-four-tag">{item.category}</span>
                    <span className="gallery-four-expand" aria-hidden="true">
                      <Expand size={14} />
                    </span>
                  </div>
                  <div className="gallery-four-copy">
                    <h3>{item.title}</h3>
                    <p>{item.caption}</p>
                  </div>
                </button>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* 07. VENUE (Warm Light Palace Courtyard Mode) */}
        <section className="venue-light section" id="venue">
          <div className="venue-bg-glow" aria-hidden="true" />
          <div className="venue-mandala" aria-hidden="true" />
          <div className="venue-arch-frame">
            <div className="venue-ornament reveal">❧</div>
            <div className="eyebrow-dark reveal">We Saved You a Seat</div>
            <h2 className="title-dark reveal">
              Meet us at <em>the mandapam</em>
            </h2>
            <div className="venue-divider-line" aria-hidden="true" />
            <div className="venue-name reveal">{COUPLE.venue}</div>
            <p className="venue-town reveal">{COUPLE.venueAddress}, Tamil Nadu</p>
            <div className="venue-events reveal">
              <span>Betrothal · Wed, 10 Feb · 6:30 PM</span>
              <i>✦</i>
              <span>Marriage · Thu, 11 Feb · 7:35 AM</span>
            </div>
            <div className="venue-actions reveal">
              <a className="gold-button" href={COUPLE.mapUrl} target="_blank" rel="noreferrer">
                <MapPin size={16} /> Get Directions <ArrowUpRight size={15} />
              </a>
              <button type="button" className="outline-dark-button" onClick={copyAddress}>
                <Copy size={15} /> Copy Address
              </button>
            </div>
          </div>
        </section>

        {/* 08. RSVP & BLESSINGS WALL (Warm Light Palace Mode) */}
        <WishesRSVP />

        {/* 09. STARLIT LANTERN FINALE */}
        <section className="finale section" id="finale">
          <div className="finale-bg-wrap" aria-hidden="true">
            <img
              className="finale-bg-photo"
              src={ASSETS.finaleLanternBg}
              alt=""
              loading="lazy"
            />
          </div>
          <div className="finale-shade" aria-hidden="true" />
          <div className="finale-content reveal">
            <div className="eyebrow-light">With Best Compliments from Family &amp; Friends</div>
            <div className="finale-seal">A♡V</div>
            <h2 className="title-light">
              We can’t wait to celebrate <em>with you.</em>
            </h2>
            <div className="finale-names">
              {COUPLE.groomDisplay} <i>&amp;</i> {COUPLE.bride}
            </div>
            <p>Your presence and blessings are our greatest gift.</p>

            <div className="finale-actions">
              <button type="button" className="gold-button" onClick={handleDownloadCard}>
                <Download size={15} /> Download Invitation Card
              </button>
              <button type="button" className="outline-button" onClick={whatsappShare}>
                <MessageCircle size={15} /> Share on WhatsApp
              </button>
              <button type="button" className="outline-button" onClick={handleSaveCalendar}>
                <CalendarDays size={15} /> Save Dates
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="replay-btn" href="#home">
          <RotateCcw size={13} /> Back to Opening Gate
        </a>
        <span>A♡V</span>
        <p>Crafted with love · February 2027 · {COUPLE.venue}, Thiruthangal</p>
        <small>
          {COUPLE.groom} &amp; {COUPLE.bride}
        </small>
      </footer>

      {/* Persistent Animated Scroll Guide for Mobile & Tablet */}
      <MobileScrollGuide />

      <div className="grain" aria-hidden="true" />

      <Lightbox
        items={GALLERY_FOUR}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
