import React, { useCallback, useEffect, useRef, useState } from 'react';
import { INTRO_POSTER_URL } from '../data/catalog';

const INTRO_VIDEO_SRC = '/assets/aistudio/Untitled_design_3f42ab7f.mp4';

export const IntroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  const scrollToSiteHeader = useCallback(() => {
    const header = document.getElementById('site-header');
    if (!header) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    header.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  // Lock page scrolling until the intro video finishes playing
  useEffect(() => {
    if (hasEnded) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [hasEnded]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    const pct = Math.min(100, (video.currentTime / video.duration) * 100);
    setProgress(pct);
    setSecondsLeft(Math.max(0, Math.ceil(video.duration - video.currentTime)));
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (hasEnded || video.ended) {
      video.currentTime = 0;
      setProgress(0);
      setHasEnded(false);
      video.play().catch(() => {});
      setIsPlaying(true);
      return;
    }
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleEnded = () => {
    setProgress(100);
    setSecondsLeft(0);
    setIsPlaying(false);
    setHasEnded(true);
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    window.requestAnimationFrame(() => {
      scrollToSiteHeader();
    });
  };

  const handleEnterWebsite = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!hasEnded) return;
    scrollToSiteHeader();
  };

  return (
    <section
      id="intro-video-section"
      aria-label="Jog & Eat Intro Video"
      className="relative w-full h-[100dvh] bg-[#0c3523] text-on-brand-pine overflow-hidden"
    >
      <video
        ref={videoRef}
        id="intro-hero-video"
        src={INTRO_VIDEO_SRC}
        poster={INTRO_POSTER_URL}
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Bottom scrim + lower overlaid controls */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/35 to-transparent pt-10 pb-2.5 sm:pb-3 px-gutter-md md:px-page-margin">
        {/* Progress bar along bottom edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-white/15 overflow-hidden"
        >
          <div
            className="h-full bg-light-primary-container transition-[width] duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap shrink-0">
              JOG &amp; EAT
            </span>
            <span className="hidden sm:inline font-label text-label-lg text-white drop-shadow-sm">
              Fresh Morning Bowls &amp; Cold-Pressed Juices
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            {!isPlaying && !hasEnded && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="Play intro video"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md text-white border border-white/25 font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  play_arrow
                </span>
                <span>Play</span>
              </button>
            )}

            {hasEnded && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="Replay intro video"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md text-white border border-white/25 font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  replay
                </span>
                <span>Replay</span>
              </button>
            )}

            <button
              id="intro-mute-btn"
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md text-white border border-white/25 font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-label-lg"
                aria-hidden="true"
              >
                {isMuted ? 'volume_off' : 'volume_up'}
              </span>
              <span>{isMuted ? 'Unmute' : 'Mute'}</span>
            </button>

            {hasEnded ? (
              <a
                id="intro-skip-btn"
                href="#site-header"
                onClick={handleEnterWebsite}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-light-surface-container-lowest text-brand-pine hover:bg-light-secondary-container font-label text-label-sm transition-colors duration-state-change shadow-md whitespace-nowrap shrink-0"
              >
                <span>Enter Website</span>
                <span
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  arrow_downward
                </span>
              </a>
            ) : (
              <span
                aria-live="polite"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white/90 border border-white/20 font-label text-label-sm whitespace-nowrap shrink-0 tabular-nums"
              >
                <span
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span>
                  {secondsLeft !== null
                    ? `Starting in ${secondsLeft}s`
                    : 'Watch intro to enter'}
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
