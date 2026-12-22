import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 850;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      onClick={onComplete}
      role="status"
      aria-label="Loading Ranbeer Raja portfolio"
      className="fixed inset-0 z-50 bg-[#090b0e] flex flex-col items-center justify-center px-6 select-none cursor-pointer"
    >
      <div className="w-full max-w-xs sm:max-w-sm">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#f1f5f9]">
            Ranbeer Raja
          </span>
          <span className="font-mono text-xs tabular-nums text-[#9aa5b4]">
            {Math.round(progress)}%
          </span>
        </div>

        <div className="h-[2px] w-full bg-[#232933] overflow-hidden rounded-full">
          <div
            className="h-full bg-[#ef4444] transition-transform duration-75 origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <p className="mt-4 text-xs text-[#6e7a8a] tracking-wide">
          Mechanical &amp; Embedded Systems
        </p>
      </div>
    </motion.div>
  );
};
