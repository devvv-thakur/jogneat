import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BRAND_LOGO_URL, HERO_DISHES } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [activeLayer, setActiveLayer] = useState<'a' | 'b'>('a');
  const [isPaused, setIsPaused] = useState(false);

  const layerARef = useRef<HTMLDivElement | null>(null);
  const layerBRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const triggerSheen = useCallback(() => {
    const sheen = sheenRef.current;
    if (!sheen) return;
    sheen.classList.remove('is-sweeping');
    void sheen.offsetWidth;
    sheen.classList.add('is-sweeping');
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number, explicitDir?: 1 | -1) => {
      const len = HERO_DISHES.length;
      const next = ((targetIdx % len) + len) % len;
      if (next === heroIndex && explicitDir === undefined) return;
      const dir: 1 | -1 = explicitDir ?? (next > heroIndex ? 1 : -1);

      setPrevIndex(heroIndex);
      setHeroIndex(next);
      setDirection(dir);
      setActiveLayer((cur) => (cur === 'a' ? 'b' : 'a'));
    },
    [heroIndex]
  );

  useEffect(() => {
    const layerA = layerARef.current;
    const layerB = layerBRef.current;
    if (!layerA || !layerB) return;

    const incoming = activeLayer === 'a' ? layerA : layerB;
    const outgoing = activeLayer === 'a' ? layerB : layerA;

    incoming.style.transition = 'none';
    incoming.style.transform = `translate3d(${direction > 0 ? '100%' : '-100%'}, 0, 0) scale(0.96)`;
    incoming.style.opacity = '0.35';
    incoming.style.filter = 'blur(6px)';
    incoming.style.zIndex = '12';
    outgoing.style.zIndex = '10';

    void incoming.offsetWidth;

    incoming.style.transition = '';
    outgoing.style.transition = '';
    incoming.style.transform = 'translate3d(0, 0, 0) scale(1)';
    incoming.style.opacity = '1';
    incoming.style.filter = 'blur(0px)';

    outgoing.style.transform = `translate3d(${direction > 0 ? '-28%' : '28%'}, 0, 0) scale(0.94)`;
    outgoing.style.opacity = '0';
    outgoing.style.filter = 'blur(6px)';

    triggerSheen();
  }, [heroIndex, activeLayer, direction, triggerSheen]);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      goToSlide(heroIndex + 1, 1);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [heroIndex, isPaused, goToSlide]);

  const currentDish = HERO_DISHES[heroIndex];
  const layerADish = activeLayer === 'a' ? currentDish : HERO_DISHES[prevIndex];
  const layerBDish = activeLayer === 'b' ? currentDish : HERO_DISHES[prevIndex];

  return (
    <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-gutter-xl pb-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
          <span className="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg">
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="Jog & Eat"
              fallbackLabel="J&E"
              className="h-5 w-auto object-contain bg-light-surface-container-lowest px-1.5 py-0.5 rounded-full"
            />
            <span>Healthy Choices. Happier You!</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Power Your Day. Eat Smart. Stay Strong
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            Fresh bowls, nutritious meals and a healthier lifestyle — all in one place.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span>Explore Menu</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <a
              href="#enquire"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span>Enquire Now</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-light-outline-variant/50 w-full">
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-secondary text-title-md shrink-0"
                aria-hidden="true"
              >
                eco
              </span>
              <span className="font-label text-label-sm text-light-on-surface">
                100% Natural
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-secondary text-title-md shrink-0"
                aria-hidden="true"
              >
                fitness_center
              </span>
              <span className="font-label text-label-sm text-light-on-surface">
                Fitness Focused
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-secondary text-title-md shrink-0"
                aria-hidden="true"
              >
                groups
              </span>
              <span className="font-label text-label-sm text-light-on-surface">
                Community Driven
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-secondary text-title-md shrink-0"
                aria-hidden="true"
              >
                favorite
              </span>
              <span className="font-label text-label-sm text-light-on-surface">
                Better You
              </span>
            </div>
          </div>
        </div>

        {/* Right Glass Carousel Card */}
        <div className="lg:col-span-6">
          <div
            id="hero-carousel-card"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative glass-panel-warm rounded-xl p-gutter-md md:p-gutter-lg shadow-sm"
          >
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-brand-pine relative ring-1 ring-white/25">
              <div
                ref={layerARef}
                className="hero-slide-layer z-10"
                style={{ transform: 'translate3d(0, 0, 0)', opacity: 1 }}
              >
                <SafeImage
                  src={layerADish.img}
                  alt={layerADish.alt}
                  fallbackLabel={layerADish.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                ref={layerBRef}
                className="hero-slide-layer z-0"
                style={{ transform: 'translate3d(100%, 0, 0)', opacity: 0 }}
              >
                <SafeImage
                  src={layerBDish.img}
                  alt={layerBDish.alt}
                  fallbackLabel={layerBDish.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div ref={sheenRef} className="hero-glass-sheen" aria-hidden="true" />

              <button
                type="button"
                onClick={() => goToSlide(heroIndex - 1, -1)}
                aria-label="Previous featured dish"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass-panel flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => goToSlide(heroIndex + 1, 1)}
                aria-label="Next featured dish"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass-panel flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-lowest transition-colors shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            {/* Floating Dish & Macro Pill */}
            <div className="mt-gutter-md glass-panel rounded-lg p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">
                  {currentDish.tag}
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {currentDish.title}
                </h2>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm tabular-nums whitespace-nowrap">
                  {currentDish.protein}
                </span>
                <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-mono text-mono-sm tabular-nums whitespace-nowrap">
                  {currentDish.kcal}
                </span>
              </div>
            </div>

            {/* Switcher Buttons & Dots */}
            <div className="mt-gutter-sm flex flex-col gap-gutter-sm">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Featured morning dishes"
              >
                {HERO_DISHES.map((dish, idx) => (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => goToSlide(idx, idx >= heroIndex ? 1 : -1)}
                    className={
                      idx === heroIndex
                        ? 'px-2.5 py-1 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors'
                        : 'px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors'
                    }
                  >
                    {dish.switchLabel}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-end gap-1.5" aria-hidden="true">
                {HERO_DISHES.map((dish, idx) => (
                  <span
                    key={dish.id}
                    className={
                      idx === heroIndex
                        ? 'w-2.5 h-2.5 rounded-full bg-brand-pine transition-all'
                        : 'w-2 h-2 rounded-full bg-light-outline-variant transition-all'
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
