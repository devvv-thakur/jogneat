import React, { useEffect, useMemo, useState } from 'react';
import {
  BRAND_LOGO_URL,
  BULK_BANNER_IMAGE_URL,
  FILTER_OPTIONS,
  MENU_DISHES,
  type MenuDish,
  type MenuFilter,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface MenuCoverflowSectionProps {
  activeDishIds: string[];
  onToggleDish: (dish: MenuDish) => void;
  onOpenDetails: (dish: MenuDish) => void;
  onOpenFullMenu: (initialFilter?: MenuFilter) => void;
}

export const MenuCoverflowSection: React.FC<MenuCoverflowSectionProps> = ({
  activeDishIds,
  onToggleDish,
  onOpenDetails,
  onOpenFullMenu,
}) => {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>('all');
  const [activeIndex, setActiveIndex] = useState(1); // Start with Chocolate Oats centered
  const [isPaused, setIsPaused] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  const visibleDishes = useMemo(() => {
    if (activeFilter === 'all') return MENU_DISHES;
    return MENU_DISHES.filter((d) => d.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const onResize = () => setIsSmallScreen(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (isPaused || visibleDishes.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleDishes.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, visibleDishes.length]);

  const safeActiveIndex =
    visibleDishes.length > 0
      ? ((activeIndex % visibleDishes.length) + visibleDishes.length) %
        visibleDishes.length
      : 0;

  const handleFilterChange = (filter: MenuFilter) => {
    setActiveFilter(filter);
    setActiveIndex(filter === 'all' ? 1 : 0);
  };

  const handlePrev = () => {
    if (visibleDishes.length <= 1) return;
    setActiveIndex(
      (prev) => (prev - 1 + visibleDishes.length) % visibleDishes.length
    );
  };

  const handleNext = () => {
    if (visibleDishes.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % visibleDishes.length);
  };

  const step1 = isSmallScreen ? 245 : 350;
  const step2 = isSmallScreen ? 380 : 560;

  return (
    <section
      id="menu"
      className="reveal-section relative overflow-hidden bg-light-surface py-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-light-secondary-container/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-light-surface-variant/30 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        {/* Translucent Glassmorphic Menu Panel */}
        <div className="glass-panel-menu rounded-xl px-gutter-md py-gutter-xl md:p-gutter-2xl flex flex-col gap-gutter-xl border-light-outline-variant/20">
          {/* Centered Header */}
          <div className="flex flex-col items-center text-center gap-gutter-sm max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-gutter-sm">
              <SafeImage
                src={BRAND_LOGO_URL}
                alt="Jog & Eat"
                fallbackLabel="J&E"
                className="h-6 w-auto object-contain bg-light-surface-container-lowest px-2 py-0.5 rounded-full"
              />
              <span className="font-label text-label-lg text-light-primary">
                JOG &amp; EAT KITCHEN
              </span>
            </div>
            <h2 className="font-headline text-headline-lg md:text-display-lg text-light-on-surface text-balance">
              Our menu
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Browse our oats, toasts, smoothies, juices, and salads. The carousel moves
              automatically — use the arrows to explore.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div
            className="flex flex-wrap items-center justify-center gap-gutter-sm"
            role="group"
            aria-label="Filter menu by category"
          >
            {FILTER_OPTIONS.map((opt) => {
              const selected = activeFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleFilterChange(opt.value)}
                  className={
                    selected
                      ? 'inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-brand-pine text-on-brand-pine font-label text-body-md transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                      : 'inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high font-label text-body-md transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* 3D Coverflow Carousel Stage */}
          <div className="relative w-full overflow-hidden py-gutter-lg coverflow-mask">
            <div
              className="menu-coverflow-stage relative w-full h-[640px] sm:h-[710px]"
              role="region"
              aria-roledescription="carousel"
              aria-label="Jog & Eat menu products"
            >
              {MENU_DISHES.map((dish) => {
                const visibleIdx = visibleDishes.findIndex((d) => d.id === dish.id);
                const isVisible = visibleIdx !== -1;

                let offset = 999;
                if (isVisible) {
                  offset = visibleIdx - safeActiveIndex;
                  const total = visibleDishes.length;
                  if (total >= 5) {
                    if (offset > Math.floor(total / 2)) offset -= total;
                    if (offset < -Math.floor(total / 2)) offset += total;
                  }
                }

                const abs = Math.abs(offset);
                let style: React.CSSProperties;

                if (!isVisible) {
                  style = {
                    opacity: 0,
                    pointerEvents: 'none',
                    zIndex: 0,
                    transform: 'translateX(-50%) scale(0.7)',
                  };
                } else if (offset === 0) {
                  style = {
                    transform: 'translateX(-50%) translateY(0px) scale(1) rotateY(0deg)',
                    backdropFilter: 'blur(22px)',
                    WebkitBackdropFilter: 'blur(22px)',
                    opacity: 1,
                    zIndex: 30,
                    pointerEvents: 'auto',
                  };
                } else if (abs === 1) {
                  style = {
                    transform: `translateX(calc(-50% + ${offset * step1}px)) translateY(16px) scale(0.88) rotateY(${offset * -14}deg)`,
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    opacity: 0.96,
                    zIndex: 20,
                    pointerEvents: 'auto',
                  };
                } else if (abs === 2) {
                  style = {
                    transform: `translateX(calc(-50% + ${offset * step2}px)) translateY(32px) scale(0.76) rotateY(${offset * -24}deg)`,
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    opacity: 0.78,
                    zIndex: 10,
                    pointerEvents: 'auto',
                  };
                } else {
                  style = {
                    transform: `translateX(calc(-50% + ${offset > 0 ? step2 * 1.3 : -step2 * 1.3}px)) translateY(44px) scale(0.65)`,
                    opacity: 0,
                    zIndex: 0,
                    pointerEvents: 'none',
                  };
                }

                const isAdded = activeDishIds.includes(dish.id);

                return (
                  <article
                    key={dish.id}
                    style={style}
                    onClick={() => {
                      if (isVisible && offset !== 0) {
                        setActiveIndex(visibleIdx);
                      }
                    }}
                    className="menu-coverflow-card bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-xl p-gutter-lg shadow-md flex flex-col justify-between gap-gutter-sm w-[330px] sm:w-[440px] h-[610px] sm:h-[670px] cursor-pointer"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="relative w-full h-56 rounded-lg bg-light-surface-container overflow-hidden sm:h-64">
                        <SafeImage
                          src={dish.image}
                          alt={dish.name}
                          fallbackLabel={dish.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-light-surface-container-lowest/90 text-light-secondary font-label text-label-lg">
                          {dish.categoryLabel}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-gutter-xs">
                        <div>
                          <h3 className="font-headline text-headline-lg-mobile text-light-on-surface leading-tight">
                            {dish.name}
                          </h3>
                          <p className="font-label text-body-md text-light-primary mt-0.5">
                            {dish.subtitle}
                          </p>
                        </div>
                        <span className="font-mono text-title-md text-brand-pine tabular-nums shrink-0 pt-1">
                          ₹{dish.price}
                        </span>
                      </div>

                      <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-light-secondary-container/75 text-light-on-secondary-container font-mono text-mono-md tabular-nums w-fit">
                        {dish.protein}g protein • {dish.kcal} kcal • {dish.fiber}g fiber
                      </div>

                      <p className="font-body text-body-lg leading-snug text-light-on-surface-variant line-clamp-3">
                        {dish.description}
                      </p>
                    </div>

                    <footer
                      style={{ visibility: offset === 0 ? 'visible' : 'hidden' }}
                      className="pt-gutter-xs flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant/40"
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenDetails(dish);
                        }}
                        className="font-label text-body-md text-light-secondary hover:underline cursor-pointer"
                      >
                        Details
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleDish(dish);
                        }}
                        className={
                          isAdded
                            ? 'inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg transition-colors duration-state-change cursor-pointer'
                            : 'inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change cursor-pointer'
                        }
                      >
                        <span>{isAdded ? 'Added' : 'Add to Plan'}</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Centered Carousel Controls & Complimentary Callout */}
          <div className="flex flex-col items-center gap-gutter-md">
            <div className="flex items-center justify-center gap-gutter-sm">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous menu item"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-pressed={isPaused}
                className="glass-panel rounded-full px-gutter-md py-2 inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-high transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isPaused ? 'play_arrow' : 'pause'}
                </span>
                <span>{isPaused ? 'Play' : 'Pause'}</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next menu item"
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="glass-panel rounded-full px-gutter-md py-1.5 inline-flex items-center gap-gutter-sm shadow-sm">
              <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                Complimentary
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                nut-stuffed dates with every order.
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenFullMenu('all')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-brand-pine text-on-brand-pine font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Order Full Menu on WhatsApp</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Need More Quantity? Bulk / Catering Banner */}
        <div className="bg-brand-pine text-on-brand-pine rounded-xl p-gutter-lg md:p-gutter-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 rounded-lg overflow-hidden bg-light-surface-container-lowest">
            <SafeImage
              src={BULK_BANNER_IMAGE_URL}
              alt="Jog & Eat complete breakfast spread with bowls, chia jars, seed toast, and nut cups"
              fallbackLabel="Jog & Eat Breakfast Spread"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm">
              <SafeImage
                src={BRAND_LOGO_URL}
                alt="Jog & Eat"
                fallbackLabel="J&E"
                className="h-6 w-auto object-contain bg-light-surface-container-lowest px-2 py-0.5 rounded-full"
              />
              <span className="font-label text-label-sm text-light-secondary-container">
                BULK &amp; CORPORATE MORNINGS
              </span>
            </div>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-brand-pine text-balance">
              Need More Quantity?
            </h3>
            <p className="font-body text-body-lg text-light-secondary-container text-pretty">
              For bulk meal plans, office breakfasts, or event catering — Jog &amp; Eat has got
              you covered.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onOpenFullMenu('all')}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
              >
                <span>Menu</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <a
                href="#enquire"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-white transition-colors duration-state-change"
              >
                <span>Enquire Bulk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
