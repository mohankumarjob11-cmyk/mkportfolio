import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  Box,
  Download,
  FileText,
  FolderKanban,
  Mail,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadVerifiedPdf } from '../utils/resumeDownload';
import ThreeScene from './ThreeScene';

interface HeroProps {
  reducedMotion: boolean;
  onViewResume: () => void;
}

export default function Hero({ reducedMotion, onViewResume }: HeroProps) {
  const [wireframe, setWireframe] = useState(false);
  const [paused, setPaused] = useState(false);
  const [resetToken, setResetToken] = useState(0);

  const handleResumeDownload = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    void downloadVerifiedPdf(PROFILE.resumePath, PROFILE.resumeDownloadName);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05070d] pt-24 pb-16"
    >
      {/* Subtle non-overlapping radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgba(6,182,212,0.14),rgba(59,130,246,0.06)_36%,transparent_68%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
              {PROFILE.name} · {PROFILE.roleHeadline}
            </p>

            <p className="mt-2.5 text-sm font-medium text-slate-300">
              {PROFILE.roleSubline}
            </p>

            <h1 className="font-display text-balance mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.heroSupporting}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap shrink-0"
              >
                <FolderKanban className="h-4 w-4" aria-hidden="true" />
                <span>Explore My Projects</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                onClick={handleResumeDownload}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onViewResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-blue-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Viewport */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative flex h-[380px] flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#080c17] sm:h-[440px] lg:h-[480px]">
              <div className="relative flex-1">
                <ThreeScene
                  wireframe={wireframe}
                  paused={paused}
                  resetToken={resetToken}
                  reducedMotion={reducedMotion}
                />
              </div>

              {/* Compact Bottom Viewport Controls (solid rgba fill, zero backdrop-blur over WebGL) */}
              <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 bg-[#070b15]/95 px-4 py-2.5">
                <span className="text-xs text-slate-400">Drag to inspect 3D core</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWireframe((w) => !w)}
                    aria-pressed={wireframe}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                      wireframe
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Box className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{wireframe ? 'Solid' : 'Wireframe'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-pressed={paused}
                    aria-label={paused ? 'Resume 3D orbit' : 'Pause 3D orbit'}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    {paused ? (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{paused ? 'Play' : 'Pause'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setResetToken((n) => n + 1)}
                    aria-label="Reset 3D orientation"
                    className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Cue */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
