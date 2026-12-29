import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SHOWCASE_SLIDES } from '../data/catalog';

export const WhyChooseUsShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const syncPlayback = useCallback((targetIdx: number, muted: boolean) => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      v.muted = muted;
      if (i === targetIdx) {
        const p = v.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        v.pause();
      }
    });
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPrefersReduced(reduced);

    if (reduced) {
      slideRefs.current[0]?.classList.remove('is-intro-zoom', 'is-caption-hidden');
      videoRefs.current.forEach((v) => {
        if (!v) return;
        v.controls = true;
        v.autoplay = false;
        v.pause();
      });
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const introTimer1 = window.setTimeout(() => {
      slideRefs.current[0]?.classList.remove('is-intro-zoom');
      syncPlayback(0, true);
    }, 120);
    const introTimer2 = window.setTimeout(() => {
      slideRefs.current[0]?.classList.remove('is-caption-hidden');
    }, 660);

    let scrollTicking = false;
    let currentNearest = 0;

    const updateFromScroll = () => {
      scrollTicking = false;
      const isDesktop = window.innerWidth >= 768;

      if (!isDesktop) {
        slideRefs.current.forEach((slide, i) => {
          if (slide) {
            slide.style.opacity = '1';
            slide.style.transform = 'none';
            slide.style.pointerEvents = 'auto';
          }
          const cap = captionRefs.current[i];
          if (cap) {
            cap.style.opacity = '1';
            cap.style.transform = 'none';
          }
        });
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(scrollable, -rect.top));
      const progress = (scrolled / scrollable) * (SHOWCASE_SLIDES.length - 1);
      const nearest = Math.max(
        0,
        Math.min(SHOWCASE_SLIDES.length - 1, Math.round(progress))
      );

      slideRefs.current.forEach((slide, i) => {
        if (!slide) return;
        const diff = i - progress;
        const cap = captionRefs.current[i];

        if (Math.abs(diff) >= 1) {
          slide.style.opacity = '0';
          slide.style.pointerEvents = 'none';
          slide.style.transform =
            diff < 0
              ? 'translate3d(0, -4%, 0) scale(0.92)'
              : 'translate3d(0, 14%, 0) scale(0.94)';
          if (cap && i > 0) {
            cap.style.opacity = '0';
            cap.style.transform = 'translate3d(0, 24px, 0)';
          }
          return;
        }

        if (diff <= 0) {
          const tOut = -diff;
          slide.style.opacity = (1 - tOut).toFixed(3);
          slide.style.transform = `translate3d(0, ${(-tOut * 3).toFixed(2)}%, 0) scale(${(1 - tOut * 0.08).toFixed(4)})`;
          slide.style.pointerEvents = tOut < 0.5 ? 'auto' : 'none';
          if (cap) {
            cap.style.opacity = Math.max(0, 1 - tOut * 1.65).toFixed(3);
            cap.style.transform = `translate3d(0, ${(tOut * 24).toFixed(1)}px, 0)`;
          }
        } else {
          const tIn = diff;
          slide.style.opacity = (1 - tIn).toFixed(3);
          slide.style.transform = `translate3d(0, ${(tIn * 14).toFixed(2)}%, 0) scale(${(0.94 + (1 - tIn) * 0.06).toFixed(4)})`;
          slide.style.pointerEvents = tIn < 0.5 ? 'auto' : 'none';
          if (cap) {
            cap.style.opacity = Math.max(0, 1 - tIn * 1.65).toFixed(3);
            cap.style.transform = `translate3d(0, ${(tIn * 24).toFixed(1)}px, 0)`;
          }
        }
      });

      if (nearest !== currentNearest) {
        currentNearest = nearest;
        setActiveIdx(nearest);
      }
    };

    const onScrollOrResize = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateFromScroll();

    return () => {
      window.clearTimeout(introTimer1);
      window.clearTimeout(introTimer2);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [syncPlayback]);

  // Keep active chapter video playing and sync mute state
  useEffect(() => {
    if (prefersReduced) return;
    syncPlayback(activeIdx, isMuted);
  }, [activeIdx, isMuted, prefersReduced, syncPlayback]);

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const jumpToChapter = (idx: number) => {
    const section = sectionRef.current;
    if (!section || window.innerWidth < 768) return;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetY =
      window.scrollY +
      rect.top +
      (idx / (SHOWCASE_SLIDES.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="relative bg-brand-pine text-on-brand-pine md:min-h-[360vh]"
      aria-label="Why Choose Jog & Eat"
    >
      <div
        id="why-pinned-stage"
        className="md:sticky md:top-0 md:h-screen flex flex-col justify-between max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg md:py-gutter-xl gap-gutter-md"
      >
        {/* Minimal Top Bar */}
        <div className="flex items-center justify-between gap-gutter-md shrink-0">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary-container">
              Why Choose Us
            </span>
            <span aria-hidden="true" className="text-on-brand-pine/30">
              •
            </span>
            <span className="font-mono text-mono-sm text-on-brand-pine/80 tabular-nums">
              0{activeIdx + 1} / 0{SHOWCASE_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-gutter-md">
            <div
              id="why-progress-dots"
              className="hidden md:flex items-center gap-2"
              role="tablist"
              aria-label="Video showcase chapters"
            >
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => jumpToChapter(idx)}
                    aria-label={`Jump to video ${idx + 1}: ${slide.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? 'w-7 bg-on-brand-pine'
                        : 'w-2.5 bg-on-brand-pine/30 hover:bg-on-brand-pine/60'
                    }`}
                  />
                );
              })}
            </div>

            <button
              id="why-mute-toggle"
              type="button"
              onClick={handleToggleMute}
              aria-pressed={!isMuted}
              aria-label={isMuted ? 'Unmute showcase video' : 'Mute showcase video'}
              className="inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-on-brand-pine border border-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                {isMuted ? 'volume_off' : 'volume_up'}
              </span>
              <span className="font-label text-label-sm">
                {isMuted ? 'Muted' : 'Sound on'}
              </span>
            </button>
          </div>
        </div>

        {/* Pinned Showcase Viewport */}
        <div
          id="why-showcase-viewport"
          className="relative flex-1 min-h-0 w-full flex flex-col gap-gutter-lg md:block"
        >
          {SHOWCASE_SLIDES.map((slide, idx) => (
            <article
              key={slide.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className={`showcase-slide ${
                idx === 0 ? 'is-intro-zoom is-caption-hidden' : ''
              } relative md:absolute md:inset-0 flex flex-col justify-end rounded-xl overflow-hidden bg-black/40 border border-white/10`}
              style={{
                opacity: idx === 0 ? 1 : 0,
                pointerEvents: idx === 0 ? 'auto' : 'none',
                zIndex: SHOWCASE_SLIDES.length - idx,
              }}
            >
              <div className="showcase-video-wrap relative md:absolute md:inset-0 w-full aspect-video md:aspect-auto md:h-full overflow-hidden rounded-xl bg-brand-pine">
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={slide.videoSrc}
                  poster={slide.poster}
                  preload={idx === 0 ? 'auto' : 'metadata'}
                  autoPlay={idx === 0 && !prefersReduced}
                  controls={isMobile || prefersReduced}
                  muted={isMuted}
                  loop
                  playsInline
                  aria-label={slide.alt}
                  className="showcase-video w-full h-full object-cover object-center"
                />
              </div>

              <div
                ref={(el) => {
                  captionRefs.current[idx] = el;
                }}
                className="showcase-caption relative md:absolute md:inset-x-0 md:bottom-0 p-gutter-lg md:p-gutter-xl bg-brand-pine md:bg-transparent md:bg-gradient-to-t md:from-black/85 md:via-black/50 md:to-transparent flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-mono-sm uppercase tracking-wider text-light-secondary-container tabular-nums">
                  {slide.kicker}
                </span>
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-brand-pine text-balance max-w-3xl">
                  {slide.title}
                </h3>
                <p className="font-body text-body-md md:text-body-lg text-on-brand-pine/85 text-pretty max-w-2xl">
                  {slide.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
