"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolioConfig } from "@/config/portfolio";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 850; // Crisp, fast boot without blocking UX

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -14,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#050a18] p-6 sm:p-10"
        >
          <div className="flex items-center justify-between font-mono-tech text-xs tracking-widest text-slate-400">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
              SYSTEM BOOT · {portfolioConfig.identity.degreeBadge}
            </span>
            <span>WEBGL + NEXT.JS</span>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-col items-center gap-5 text-center">
            <div className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {portfolioConfig.identity.name}
              <span className="ml-2 font-serif-italic font-normal text-sky-400">
                Portfolio
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-slate-800/80">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex w-full items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-400">
              <span>INITIALIZING 3D WORKSPACE</span>
              <span className="text-sky-300">
                {String(progress).padStart(3, "0")}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] text-slate-500">
            <span>{portfolioConfig.identity.monogram} {"//"} DEV.PORTFOLIO</span>
            <span>READY</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
