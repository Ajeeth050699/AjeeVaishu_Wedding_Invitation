import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';

export const AUDIO_TRACKS = [
  { src: '/audio/bg-music-1.mp3', label: 'Song 1' },
  { src: '/audio/bg-music-2.mp3', label: 'Song 2' },
];

// Single shared MP3 background music engine (mounted ONCE in App to prevent duplicate audio!).
// Loops smoothly, auto-falls back to Song 2 on load error, and unlocks cleanly on first user tap
// if the browser blocks initial autoplay.
export function BgMusicPlayer({ active, onSetActive, trackIdx, onTrackChange }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.src = AUDIO_TRACKS[trackIdx].src;
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0.42;

    if (active) {
      el.play().catch(() => {
        // Browser blocked autoplay until first user gesture; listen once
        const unlock = () => {
          el.play()
            .then(() => {
              onSetActive?.(true);
            })
            .catch(() => {});
          window.removeEventListener('pointerdown', unlock);
          window.removeEventListener('keydown', unlock);
        };
        window.addEventListener('pointerdown', unlock, { once: true, passive: true });
        window.addEventListener('keydown', unlock, { once: true, passive: true });
      });
    } else {
      el.pause();
    }
  }, [active, trackIdx, onSetActive]);

  const handleError = () => {
    if (trackIdx === 0) {
      onTrackChange(1);
    }
  };

  return <audio ref={audioRef} onError={handleError} playsInline />;
}

export function AudioButton({ active, onToggle, trackIdx, onNextTrack, showSkip = false }) {
  const label = active ? AUDIO_TRACKS[trackIdx].label : 'Music';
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
