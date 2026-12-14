import React, { useEffect, useRef, useId } from 'react';

export const XMAS_FOOTER_IMAGE =
  'https://lh3.googleusercontent.com/d/18htcx6OUiYvuXVuDvC4pIoBZJdGwcE35';
export const XMAS_SANTA_SLEIGH_IMAGE =
  'https://lh3.googleusercontent.com/d/14g9m-5x22iYePgDjsjcO4Jt9eNx-yI-v';

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

/**
 * Ultra-lightweight 60fps micro-snowfall canvas + GPU-composited flying Santa & Reindeer.
 * - Caps DPR at 1.5 and pauses automatically when tab is hidden
 * - Respects prefers-reduced-motion
 * - Always-on seasonal Christmas atmosphere with zero layout shift
 */
export const ChristmasAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let isRunning = true;

    const createFlakes = (count: number): SnowFlake[] =>
      Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.75,
        vy: 0.28 + Math.random() * 0.62,
        vx: (Math.random() - 0.5) * 0.28,
        alpha: 0.22 + Math.random() * 0.58,
        phase: Math.random() * Math.PI * 2,
      }));

    const targetCount = () => (width < 768 ? 30 : 54);
    let flakes = createFlakes(targetCount());

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const needed = targetCount();
      if (flakes.length !== needed) {
        flakes = createFlakes(needed);
      }
    };

    resize();

    let lastTime = performance.now();
    const tick = (now: number) => {
      if (!isRunning) return;
      const dt = Math.min((now - lastTime) / 16.6667, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.014 * dt;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * 0.22) * dt;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 248, 255, ${f.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        isRunning = false;
        window.cancelAnimationFrame(rafId);
      } else {
        isRunning = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Crisp 60fps Micro-Snowfall */}
      <canvas ref={canvasRef} className="block w-full h-full opacity-85" />

      {/* Cinematic Golden Santa & Reindeer Sleigh Gliding Across Upper Sky */}
      <div className="xmas-santa-track">
        <img
          src={XMAS_SANTA_SLEIGH_IMAGE}
          alt=""
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-[230px] sm:w-[320px] md:w-[390px] h-auto object-contain opacity-90 drop-shadow-[0_0_18px_rgba(240,184,87,0.45)]"
        />
      </div>
    </div>
  );
};

/**
 * Delicate accumulated snow ridge resting along the top edge of dark glass bars/cards
 * (inspired by refined dark-mode frost aesthetics).
 */
export const SnowCapRidge: React.FC<{ className?: string }> = ({ className = '' }) => {
  const gradId = useId();
  return (
    <div
      className={`pointer-events-none absolute inset-x-3 -top-[5px] h-[7px] overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 18"
        preserveAspectRatio="none"
        className="w-full h-full drop-shadow-[0_0_6px_rgba(235,244,255,0.55)]"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#DCE8F8" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#A9C4E4" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          d="M0,18 C42,8 88,12 136,7 C188,2 238,11 294,6 C348,1 402,10 462,6 C520,2 574,11 634,5 C694,0 748,10 808,6 C868,2 924,11 982,6 C1040,1 1094,10 1148,7 C1176,5 1190,11 1200,18 Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    </div>
  );
};

/**
 * Minimalist warm gold & ruby micro fairy lights along the navbar edge.
 */
export const HeaderFairyLights: React.FC = () => {
  const bulbs = [
    { left: '8%', color: '#F6D98C', delay: '0s' },
    { left: '19%', color: '#E85D5D', delay: '0.7s' },
    { left: '31%', color: '#FFF4D6', delay: '1.4s' },
    { left: '44%', color: '#F0B857', delay: '0.3s' },
    { left: '56%', color: '#E85D5D', delay: '1.1s' },
    { left: '69%', color: '#F6D98C', delay: '1.8s' },
    { left: '81%', color: '#FFF4D6', delay: '0.5s' },
    { left: '92%', color: '#F0B857', delay: '1.3s' },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-x-5 -bottom-[2px] h-[5px] overflow-visible select-none"
      aria-hidden="true"
    >
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="xmas-fairy-bulb"
          style={{
            left: b.left,
            backgroundColor: b.color,
            boxShadow: `0 0 8px 1.5px ${b.color}`,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
};
