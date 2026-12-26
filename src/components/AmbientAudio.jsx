import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';
import { useLang } from '../context/LangContext';

export const AUDIO_TRACKS = [
  { src: '/audio/bg-music-1.mp3', label: 'Song 1' },
  { src: '/audio/bg-music-2.mp3', label: 'Song 2' },
];

// Single shared MP3 background music engine (mounted ONCE in App to prevent duplicate audio).
// Attempts instant zero-delay autoplay immediately on mount; if the browser's autoplay policy
// blocks unmuted audio on first visit, unlocks immediately on the very first touch/click/key anywhere.
export function BgMusicPlayer({ active, onSetActive, trackIdx, onTrackChange }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const targetSrc = AUDIO_TRACKS[trackIdx].src;
    if (!el.src.endsWith(targetSrc)) {
      el.src = targetSrc;
      el.load();
    }
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0.45;

    if (!active) {
      el.pause();
      return;
    }

    let cleanupUnlock = () => {};

    const tryPlay = () => {
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          onSetActive?.(true);
          cleanupUnlock();
        }).catch(() => {
          // Browser blocked unmuted autoplay until first real user gesture
        });
      }
    };

    // Instant zero-delay attempt on load
    tryPlay();

    const unlock = () => {
      if (!active) return;
      if (el.paused) {
        el.play()
          .then(() => {
            onSetActive?.(true);
            cleanupUnlock();
          })
          .catch(() => {});
      } else {
        cleanupUnlock();
      }
    };

    const opts = { capture: true, passive: true };
    const events = ['touchstart', 'pointerdown', 'click', 'keydown'];
    events.forEach((ev) => window.addEventListener(ev, unlock, opts));

    cleanupUnlock = () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock, opts));
    };

    return () => {
      cleanupUnlock();
    };
  }, [active, trackIdx, onSetActive]);

  const handleError = () => {
    if (trackIdx === 0) {
      onTrackChange(1);
    }
  };

  return <audio ref={audioRef} autoPlay loop preload="auto" onError={handleError} playsInline />;
}

export function AudioButton({ active, onToggle, trackIdx, onNextTrack, showSkip = false }) {
  const { t } = useLang();
  const trackLabel = trackIdx === 0 ? t.nav.song1 : t.nav.song2;
  const label = active ? trackLabel : t.nav.music;
  return (
    <div className="audio-control">
      <button
        type="button"
        className={`sound-btn ${active ? 'is-on' : ''}`}
        onClick={onToggle}
        aria-label={active ? 'Mute wedding song' : 'Play wedding song'}
        title={active ? `Playing ${AUDIO_TRACKS[trackIdx].label} — tap to mute` : 'Tap to play wedding song'}
      >
        {active ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span className="sound-label">{label}</span>
        {active && (
          <span className="sound-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>

      {showSkip && (
        <button
          type="button"
          className="track-skip-btn"
          onClick={onNextTrack}
          aria-label={`Switch to ${AUDIO_TRACKS[(trackIdx + 1) % AUDIO_TRACKS.length].label}`}
          title={`Switch to ${AUDIO_TRACKS[(trackIdx + 1) % AUDIO_TRACKS.length].label}`}
        >
          <SkipForward size={12} />
        </button>
      )}
    </div>
  );
}
