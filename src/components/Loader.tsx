import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface LoaderProps {
  visible: boolean;
  onComplete: () => void;
}

export default function Loader({ visible, onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    let rafId = 0;
    const start = performance.now();
    const duration = 1150;

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(onComplete, 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070d] px-6 text-slate-100"
          role="dialog"
          aria-label="Portfolio loading sequence"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(6,182,212,0.14),rgba(59,130,246,0.06)_38%,transparent_70%)]"
          />

          {/* 3D-perspective MK Emblem */}
          <motion.div
            initial={{ opacity: 0, rotateX: 28, rotateY: -24, scale: 0.85 }}
            animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 900 }}
            className="relative mb-8 flex flex-col items-center"
          >
            <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#0b1120] shadow-[0_0_50px_rgba(6,182,212,0.18)]">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-xl border border-blue-400/20"
              />
              <span className="font-display bg-gradient-to-br from-cyan-300 via-sky-200 to-indigo-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
                MK
              </span>
            </div>
            <p className="mt-5 font-display text-sm font-medium tracking-[0.22em] text-slate-300 uppercase">
              Mohankumar T
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="relative w-full max-w-xs">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
              <span>Loading experience</span>
              <span className="font-mono-tabular text-cyan-300">{progress}%</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-8 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <span>Enter Portfolio</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
