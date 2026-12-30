import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  Share2,
  MessageCircle,
  Check,
  Copy,
  Expand,
  Download,
  Code2,
  Stethoscope,
  RotateCcw,
  Globe,
} from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  COUPLE,
  ASSETS,
  GALLERY_FOUR,
  ROADMAP_STEPS,
  downloadInvitationCard,
  downloadWeddingICS,
} from './data/weddingData';
import { LangProvider, useLang } from './context/LangContext';
import { RosePetalsCanvas } from './components/RosePetalsCanvas';
import { RoyalFantasyLoader } from './components/RoyalFantasyLoader';
import { LanguageChooser } from './components/LanguageChooser';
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

function App() {
  const { lang, toggleLang, t } = useLang();
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightHeader, setLightHeader] = useState(false);
  const [audioOn, setAudioOn] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const [toast, setToast] = useState('');
  const [loaderDone, setLoaderDone] = useState(false);
  const [showLangPicker, setShowLangPicker] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeId, setActiveId] = useState('home');

  // Single source of truth for body scroll lock (prevents loader/picker race condition!)
  useEffect(() => {
    const locked = !loaderDone || showLangPicker;
    document.body.style.overflow = locked ? 'hidden' : '';
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    if (!locked) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => clearTimeout(id);
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [loaderDone, showLangPicker]);

  const nextTrack = () => setTrackIdx((i) => (i + 1) % AUDIO_TRACKS.length);

  const navLinks = [
    [t.nav.betrothal, '#betrothal'],
    [t.nav.sunrise, '#sunrise'],
    [t.nav.marriage, '#marriage'],
    [t.nav.families, '#family'],
    [t.nav.gallery, '#gallery'],
    [t.nav.rsvp, '#rsvp'],
  ];

  const localizedGallery = GALLERY_FOUR.map((item, idx) => ({
    ...item,
    ...(t.gallery.items[idx] || {}),
  }));

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2600);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let lenis = null;
    let rafId = 0;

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

  // Re-measure ScrollTrigger cleanly when toggling English ↔ Tamil (different text wrapping heights)
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => clearTimeout(id);
  }, [lang]);

  const handleDownloadCard = () => {
    downloadInvitationCard();
    showToast(t.toasts.cardDownloaded);
  };

  const handleSaveCalendar = () => {
    downloadWeddingICS();
    showToast(t.toasts.calendarDownloaded);
  };

  const shareInvite = async () => {
    const url = window.location.href;
    const data = {
      title: `${t.couple.groomFull} & ${t.couple.brideFull}`,
      text: `${t.couple.temple} · ${t.couple.venue}, ${t.couple.venueAddress}`,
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
      showToast(t.toasts.linkCopied);
    } catch {
      showToast(t.toasts.linkReady);
    }
  };

  const whatsappShare = () => {
    const msg = encodeURIComponent(
      `${t.couple.groomFull}\n&\n${t.couple.brideFull}\n\n` +
        `• ${t.betrothal.titleEm}: ${t.betrothal.date} (${t.betrothal.time})\n` +
        `• ${t.marriage.titleEm}: ${t.marriage.dateShort} (${t.marriage.time})\n` +
        `• ${t.couple.temple}, ${t.couple.groomTown}\n` +
        `• ${t.couple.venue}, ${t.couple.venueAddress}\n\n` +
        `${window.location.href}`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${COUPLE.venue}, ${COUPLE.venueAddress}, Tamil Nadu`);
      showToast(t.toasts.addressCopied);
    } catch {
      showToast(`${t.couple.venue}, ${t.couple.venueAddress}`);
    }
  };

  return (
    <div ref={rootRef} className={`site-shell ${lang === 'ta' ? 'lang-ta' : 'lang-en'}`}>
      <RoyalFantasyLoader onDone={() => setLoaderDone(true)} />

      <LanguageChooser
        open={showLangPicker}
        onSelect={() => {
          setShowLangPicker(false);
          setAudioOn(true);
        }}
      />

      <BgMusicPlayer
        active={audioOn}
        onSetActive={setAudioOn}
        trackIdx={trackIdx}
        onTrackChange={setTrackIdx}
      />

      <RosePetalsCanvas />

      <div className="progress" aria-hidden="true" />

      {toast && (
        <div className="toast-pill" role="status">
          <Check size={14} /> {toast}
        </div>
      )}

      {/* Adaptive Header (Dark Night ↔ Sunlit Light Mode) */}
      <header className={`nav ${scrolled ? 'scrolled' : ''} ${lightHeader ? 'is-light' : ''}`}>
        <a className="monogram" href="#home" aria-label="A and V home">
          A<span>♡</span>V
        </a>

        <nav className="navlinks" aria-label="Primary">
          {navLinks.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lang-btn"
            onClick={toggleLang}
            title={t.langSwitchTitle}
            aria-label={t.langSwitchTitle}
          >
            <Globe size={13} />
            <span>{t.langSwitchLabel}</span>
          </button>

          <AudioButton
            active={audioOn}
            onToggle={() => setAudioOn((v) => !v)}
            trackIdx={trackIdx}
            onNextTrack={nextTrack}
            showSkip
          />
          <button type="button" className="nav-date" onClick={handleDownloadCard}>
            <Download size={13} /> <span>{t.nav.card}</span>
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
          <button
            type="button"
            className="lang-btn lang-btn-mobile"
            onClick={toggleLang}
            title={t.langSwitchTitle}
            aria-label={t.langSwitchTitle}
          >
            <span>{t.langSwitchLabel}</span>
          </button>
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
          {navLinks.map(([label, href]) => (
            <a href={href} onClick={() => setMenuOpen(false)} key={href}>
              {label}
            </a>
          ))}
          <div className="mobile-menu-actions">
            <button
              type="button"
              className="gold-button"
              onClick={() => {
                handleDownloadCard();
                setMenuOpen(false);
              }}
            >
              <Download size={15} /> {t.nav.downloadCard}
            </button>
          </div>
        </div>
      )}

      {/* Side Progress Dots on Desktop */}
      <nav className={`chapter-rail ${lightHeader ? 'is-light' : ''}`} aria-label="Scroll roadmap">
        {t.roadmap.map(({ id, label }) => (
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
        <SplitGateHero
          onDownloadCard={handleDownloadCard}
          onSaveCalendar={handleSaveCalendar}
        />

        {/* Visual Interactive Parallax Journey Roadmap */}
        <section className="roadmap-strip" aria-label={t.roadmapEyebrow}>
          <div className="roadmap-inner">
            <span className="roadmap-eyebrow">{t.roadmapEyebrow}</span>
            <div className="roadmap-track">
              {t.roadmap.map((item) => (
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

        <NightBetrothal onDownloadCard={handleDownloadCard} />
        <SunriseTransition />
        <LightPalaceMarriage onSaveCalendar={handleSaveCalendar} />

        {/* Sunlit Calligraphy Scroll Marquee */}
        <div className="palace-marquee" aria-hidden="true">
          <div className="marquee-row">
            {t.marquee.map((phrase, idx) => (
              <React.Fragment key={idx}>
                <span>{phrase}</span>
                <i>{idx % 2 === 0 ? '✦' : '♡'}</i>
              </React.Fragment>
            ))}
            <span>{t.marquee[0]}</span>
            <i>✦</i>
            <span>{t.marquee[1]}</span>
          </div>
        </div>

        {/* 05. LIGHT PALACE: COUNTDOWN & FAMILIES */}
        <section className="family-light section" id="family">
          <div className="family-bg-pattern" aria-hidden="true" />
          <div className="family-ornament-ring" aria-hidden="true" />
          <div className="family-header reveal">
            <div className="eyebrow-dark">{t.family.eyebrow}</div>
            <h2 className="title-dark">
              {t.family.titleStart} <em>{t.family.titleEm}</em>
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
                  <small>
                    {t.family.groomsParents} · {t.couple.groomTown}
                  </small>
                  <strong>{t.couple.groomParents}</strong>
                </div>
                <div className="parent-card-light">
                  <small>
                    {t.family.bridesParents} · {t.couple.brideTown}
                  </small>
                  <strong>{t.couple.brideParents}</strong>
                </div>
              </div>

              <div className="profile-cards">
                <div className="profile-row-light">
                  <span className="profile-icon-light">
                    <Code2 size={17} />
                  </span>
                  <div>
                    <strong>{t.couple.groomFull}</strong>
                    <p>{t.couple.groomRole}</p>
                  </div>
                </div>
                <div className="profile-row-light">
                  <span className="profile-icon-light">
                    <Stethoscope size={17} />
                  </span>
                  <div>
                    <strong>{t.couple.brideFull}</strong>
                    <p>{t.couple.brideRole}</p>
                  </div>
                </div>
              </div>

              <div className="family-actions">
                <button type="button" className="gold-button" onClick={handleDownloadCard}>
                  <Download size={15} /> {t.dlBtn.label}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 06. CURATED 4-IMAGE GALLERY */}
        <section className="gallery-light section" id="gallery">
          <div className="gallery-bg-wash" aria-hidden="true" />
          <div className="gallery-ghost-word" aria-hidden="true">
            {t.gallery.ghost}
          </div>
          <div className="family-header reveal">
            <div className="eyebrow-dark">{t.gallery.eyebrow}</div>
            <h2 className="title-dark">
              {t.gallery.titleStart} <em>{t.gallery.titleEm}</em>
            </h2>
            <p className="sub-dark">{t.gallery.sub}</p>
          </div>

          <div className="gallery-four-grid">
            {localizedGallery.map((item, idx) => (
              <TiltCard key={item.src} className="gallery-four-card" maxTilt={6}>
                <button
                  type="button"
                  className="gallery-four-btn"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={item.title}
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

        {/* 07. VENUE */}
        <section className="venue-light section" id="venue">
          <div className="venue-bg-glow" aria-hidden="true" />
          <div className="venue-mandala" aria-hidden="true" />
          <div className="venue-arch-frame">
            <div className="venue-ornament reveal">❧</div>
            <div className="eyebrow-dark reveal">{t.venue.eyebrow}</div>
            <h2 className="title-dark reveal">
              {t.venue.titleStart} <em>{t.venue.titleEm}</em>
            </h2>
            <div className="venue-divider-line" aria-hidden="true" />
            <div className="venue-name reveal">{t.couple.venue}</div>
            <p className="venue-town reveal">{t.couple.venueFull}</p>
            <div className="venue-events reveal">
              <span>{t.venue.betrothalShort}</span>
              <i>✦</i>
              <span>{t.venue.marriageShort}</span>
            </div>
            <div className="venue-actions reveal">
              <a className="gold-button" href={COUPLE.mapUrl} target="_blank" rel="noreferrer">
                <MapPin size={16} /> {t.venue.directions} <ArrowUpRight size={15} />
              </a>
              <button type="button" className="outline-dark-button" onClick={copyAddress}>
                <Copy size={15} /> {t.venue.copy}
              </button>
            </div>
          </div>
        </section>

        <WishesRSVP />

        {/* 09. FINALE */}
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
            <div className="eyebrow-light">{t.finale.eyebrow}</div>
            <div className="finale-seal">
              <span className="av-monogram" aria-label="A and V">
                <span className="av-letter">A</span>
                <svg className="av-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5s-7.5-4.7-9.6-9.2C.9 8.1 2.7 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.1 1.7-1.9 3.4-3.1 5.6-3.1 3.7 0 5.5 3.6 4 6.8-2.1 4.5-9.6 9.2-9.6 9.2Z" />
                </svg>
                <span className="av-letter av-v">V</span>
              </span>
            </div>
            <h2 className="title-light">
              {t.finale.titleStart} <em>{t.finale.titleEm}</em>
            </h2>
            <div className="finale-names">
              {t.couple.groomDisplay} <i>&amp;</i> {t.couple.brideFull}
            </div>
            <p>{t.finale.sub}</p>

            <div className="finale-actions">
              <button type="button" className="gold-button" onClick={handleDownloadCard}>
                <Download size={15} /> {t.dlBtn.label}
              </button>
              <button type="button" className="outline-button" onClick={whatsappShare}>
                <MessageCircle size={15} /> {t.finale.whatsapp}
              </button>
              <button type="button" className="outline-button" onClick={handleSaveCalendar}>
                <CalendarDays size={15} /> {t.finale.saveDates}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="replay-btn" href="#home">
          <RotateCcw size={13} /> {t.footer.replay}
        </a>
        <span>A♡V</span>
        <p>
          {t.footer.crafted} · {t.couple.venue}, {t.couple.groomTown}
        </p>
        <small>
          {t.couple.groomFull} &amp; {t.couple.brideFull}
        </small>
      </footer>

      <MobileScrollGuide />

      <div className="grain" aria-hidden="true" />

      <Lightbox
        items={localizedGallery}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <LangProvider>
    <App />
  </LangProvider>
);
