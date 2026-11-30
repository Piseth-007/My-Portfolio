import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function PageLoader({ isLoading, onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) return;

    // Lock body scroll briefly while intro loader plays
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const baseUrl = import.meta.env.BASE_URL || './';
    const preloadUrls = [
      `${baseUrl}portraits/portrait-original.png?v=3`,
      `${baseUrl}portraits/portrait-gold.png?v=3`,
    ];

    let assetsReady = false;
    let loadedCount = 0;

    const markAsset = () => {
      loadedCount += 1;
      if (loadedCount >= preloadUrls.length) {
        assetsReady = true;
      }
    };

    preloadUrls.forEach((src) => {
      const img = new Image();
      img.onload = markAsset;
      img.onerror = markAsset;
      img.src = src;
    });

    // Safety fallback so loader never stalls on slow networks
    const fallbackTimer = setTimeout(() => {
      assetsReady = true;
    }, 1600);

    const minDuration = 1150;
    const start = performance.now();
    let rafId;
    let finished = false;

    const tick = (now) => {
      const elapsed = now - start;
      const timeRatio = Math.min(elapsed / minDuration, 1);
      // Smooth ease-out curve up to 92% while waiting on assets, then 100% once ready
      const eased = 1 - Math.pow(1 - timeRatio, 3);
      const cap = assetsReady ? 100 : 92;
      const nextVal = Math.min(cap, Math.round(eased * 100));

      setProgress(nextVal);

      if (nextVal >= 100 && timeRatio >= 1 && !finished) {
        finished = true;
        setTimeout(() => {
          onComplete?.();
        }, 180);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      clearTimeout(fallbackTimer);
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [isLoading, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A1120] px-6 py-8 text-[#F4F6F5] select-none sm:px-12 sm:py-10"
        >
          {/* Subtle Ambient Radial Cyan Glow + Expanding Pulse Ring */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00BCD4]/[0.07] blur-3xl" />
            <motion.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: [0.75, 1.25], opacity: [0.28, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
              className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00BCD4]/30"
            />
          </div>

          {/* Top Minimal Bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px]">
            <span className="font-mono-tech tracking-[0.2em] text-white/50 uppercase">
              PORTFOLIO // {new Date().getFullYear()}
            </span>
            <span className="font-mono-tech tracking-[0.18em] text-white/50 uppercase">
              PHNOM PENH, KH
            </span>
          </div>

          {/* Center Framed Identity Reveal */}
          <div className="relative z-10 mx-auto w-full max-w-md px-7 py-8 text-center">
            <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-white/30" />
            <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-white/30" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/30" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/30" />

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl leading-none font-extrabold tracking-tight text-white uppercase sm:text-6xl"
              >
                {PERSONAL_INFO.fullName}
              </motion.div>
            </div>

            <div className="mt-2.5 overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono-tech text-[11px] tracking-[0.22em] text-[#00BCD4] uppercase"
              >
                {PERSONAL_INFO.role}
              </motion.p>
            </div>

            {/* Sleek Hairline Progress Bar */}
            <div className="mt-7 h-[2px] w-full overflow-hidden bg-white/12">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-[#00BCD4] transition-[width] duration-75 ease-out"
              />
            </div>
          </div>

          {/* Bottom Numeric Counter */}
          <div className="relative z-10 flex items-end justify-between">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-white/45 uppercase">
              LOADING EXPERIENCE
            </span>
            <span className="font-display text-4xl leading-none font-extrabold tabular-nums text-white sm:text-5xl">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
