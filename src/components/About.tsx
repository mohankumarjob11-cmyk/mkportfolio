import { motion } from 'motion/react';
import { Compass, GraduationCap, Languages, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData';

interface AboutProps {
  reducedMotion: boolean;
}

export default function About({ reducedMotion }: AboutProps) {
  return (
    <section id="about" className="relative z-10 border-t border-slate-800/70 bg-[#070b14] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Profile Identity Card & Academic/Interest Snapshot */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b101d] p-6 sm:p-8">
              <div>
                {/* Profile Portrait Card */}
                <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-800/90 bg-[radial-gradient(circle_at_30%_25%,rgba(6,182,212,0.18),rgba(59,130,246,0.08)_45%,#060913_85%)] px-6 py-7">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 180"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
                  >
                    <defs>
                      <pattern id="about-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke="rgba(148,163,184,0.22)"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>
                    <rect width="240" height="180" fill="url(#about-grid)" />
                  </svg>

                  <div className="relative w-40 overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#0c1324] shadow-[0_0_32px_rgba(6,182,212,0.18)] sm:w-44 aspect-[3/4]">
                    <img
                      src={PROFILE.profileImage}
                      alt={`${PROFILE.name} portrait`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <p className="relative mt-4 font-display text-base font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="relative mt-0.5 text-xs text-slate-400">
                    B.E. Computer Science &amp; Engineering
                  </p>
                </div>

                {/* Location & Academic Anchor */}
                <div className="mt-6 space-y-3 text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>Vidyaa Vikas College of Engineering and Technology, Tiruchengode · CGPA 8.32</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Languages className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>Tamil, English (Read / Write / Speak)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Areas of Interest
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-cyan-200">
                  {PROFILE.areasOfInterest.map((area, idx) => (
                    <span key={area} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="text-slate-600" aria-hidden="true">·</span>}
                      <span>{area}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Bio, Career Objective & Factual Highlights */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
                About Me
              </p>
              <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Beyond The Code.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
                {PROFILE.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Career Objective */}
              <div className="mt-8 rounded-xl border border-slate-800 bg-[#0b101d] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Career Objective</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {PROFILE.careerObjective}
                </p>
              </div>
            </div>

            {/* Factual Resume Highlights (Strictly Verified Numbers) */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ABOUT_HIGHLIGHTS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-800 bg-[#0b101d] p-4"
                >
                  <p className="font-mono-tabular text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
