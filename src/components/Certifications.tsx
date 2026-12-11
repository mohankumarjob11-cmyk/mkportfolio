import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

interface CertificationsProps {
  reducedMotion: boolean;
}

export default function Certifications({ reducedMotion }: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="relative z-10 border-t border-slate-800/70 bg-[#05070d] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
            Certifications
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Knowledge &amp; Certifications.
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Verified technical courses and foundational credentials completed across cloud AI, backend REST APIs, mobile engineering, and full-stack web development.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b101d] p-6 transition-colors hover:border-cyan-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-cyan-300">{cert.issuer}</span>
                  <span>{cert.domain}</span>
                </div>

                <h3 className="font-display mt-3 text-base font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                <Award className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Issued by {cert.issuer}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
