import React, { useEffect, useRef } from 'react';

export const GreenGlassCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const liquidRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    const liquidEl = liquidRef.current;
    if (!cursorEl) return;

    const finePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) return;

    let targetX = -100;
    let targetY = -100;
    let currX = -100;
    let currY = -100;
    let visible = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX + 14;
      targetY = e.clientY + 14;
      if (!visible) {
        visible = true;
        cursorEl.classList.remove('opacity-0');
        cursorEl.classList.add('opacity-100');
      }
    };

    const handleLeave = () => {
      visible = false;
      cursorEl.classList.remove('opacity-100');
      cursorEl.classList.add('opacity-0');
    };

    const animate = () => {
      const dx = targetX - currX;
      const dy = targetY - currY;
      currX += dx * 0.18;
      currY += dy * 0.18;
      const tilt = Math.max(-14, Math.min(14, dx * 0.35));
      cursorEl.style.transform = `translate3d(${currX.toFixed(1)}px, ${currY.toFixed(1)}px, 0) rotate(${(tilt * 0.45).toFixed(1)}deg)`;
      if (liquidEl) {
        liquidEl.style.transform = `rotate(${(-tilt * 0.6).toFixed(1)}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      id="green-glass-cursor"
      ref={cursorRef}
      aria-hidden="true"
      className="hidden md:block fixed top-0 left-0 z-50 pointer-events-none transition-opacity duration-200 opacity-0"
      style={{
        width: '34px',
        height: '42px',
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    >
      <svg
        viewBox="0 0 36 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        <defs>
          <clipPath id="glass-clip">
            <path d="M6 7H30L26.5 38C26.3 39.7 24.9 41 23.2 41H12.8C11.1 41 9.7 39.7 9.5 38L6 7Z" />
          </clipPath>
        </defs>
        <path
          d="M6 7H30L26.5 38C26.3 39.7 24.9 41 23.2 41H12.8C11.1 41 9.7 39.7 9.5 38L6 7Z"
          fill="rgba(255,255,255,0.45)"
          stroke="#14452F"
          strokeWidth="1.6"
        />
        <g clipPath="url(#glass-clip)">
          <g ref={liquidRef} className="liquid-wave">
            <path
              d="M2 18C7 15.5 13 20.5 18 18C23 15.5 29 20.5 34 18V44H2V18Z"
              fill="#2E6F40"
              opacity="0.88"
            />
            <path
              d="M2 20C8 22.5 14 17.5 20 20C26 22.5 30 18.5 34 20V44H2V20Z"
              fill="#14452F"
              opacity="0.55"
            />
          </g>
          <circle cx="14" cy="28" r="1.4" fill="#B8EBCC" />
          <circle cx="21" cy="33" r="1.1" fill="#B8EBCC" />
          <circle cx="18" cy="24" r="0.9" fill="#FFFFFF" opacity="0.8" />
        </g>
        <ellipse
          cx="18"
          cy="7"
          rx="12"
          ry="2.2"
          fill="rgba(255,255,255,0.65)"
          stroke="#14452F"
          strokeWidth="1.3"
        />
      </svg>
    </div>
  );
};
