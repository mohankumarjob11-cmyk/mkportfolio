import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

interface EducationProps {
  reducedMotion: boolean;
}

export default function Education({ reducedMotion }: EducationProps) {
  return (
    <section
      id="education"
      className="relative z-10 border-t border-slate-800/70 bg-[#070b14] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
            Education
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            My Academic Journey.
          </h2>
        </div>

        <div className="relative mt-12 space-y-6 border-l border-slate-800 pl-6 sm:pl-8">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.degree}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-slate-800 bg-[#0b101d] p-6 transition-colors hover:border-cyan-500/40"
            >
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border border-cyan-400 bg-[#070b14] sm:-left-[41px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2 text-cyan-300">
                    <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                      {item.degree}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-300">
                    {item.institution}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                </div>

                <div className="shrink-0 rounded-xl border border-slate-800 bg-[#070b15] px-4 py-2.5 text-left sm:text-right">
                  <p className="text-[11px] font-medium text-slate-400 uppercase">
                    {item.scoreLabel}
                  </p>
                  <p className="font-mono-tabular text-xl font-bold text-cyan-300">
                    {item.scoreValue}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
