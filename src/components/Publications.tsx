import { motion } from 'motion/react';
import { BookOpen, FileText } from 'lucide-react';
import { PUBLICATIONS } from '../data/portfolioData';

interface PublicationsProps {
  reducedMotion: boolean;
}

export default function Publications({ reducedMotion }: PublicationsProps) {
  return (
    <section
      id="publications"
      className="relative z-10 border-t border-slate-800/70 bg-[#070b14] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
            Publications
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Research &amp; Publications.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PUBLICATIONS.map((pub, idx) => (
            <motion.article
              key={pub.index}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b101d] p-6 transition-colors hover:border-indigo-400/50 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono-tabular font-semibold text-indigo-300">
                    Paper {pub.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{pub.venueType}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-cyan-300">{pub.venue}</span>
                </div>

                <h3 className="font-display mt-3 text-lg font-semibold leading-snug text-white sm:text-xl">
                  {pub.title}
                </h3>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2 text-slate-300">
                  {pub.venueType === 'Conference' ? (
                    <BookOpen className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  ) : (
                    <FileText className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  )}
                  <span>{pub.venue}</span>
                </span>

                <div className="font-mono-tabular flex flex-wrap items-center gap-2">
                  {pub.date && <span>{pub.date}</span>}
                  {pub.date && pub.journalNumber && <span aria-hidden="true">·</span>}
                  {pub.journalNumber && <span>Journal No: {pub.journalNumber}</span>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
