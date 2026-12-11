import { motion } from 'motion/react';
import { ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactProps {
  reducedMotion: boolean;
}

export default function Contact({ reducedMotion }: ContactProps) {
  return (
    <section
      id="contact"
      className="relative z-10 border-t border-slate-800/70 bg-[#070b14] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
            Contact
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s Build Something Great.
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Have an opportunity, project idea, or collaboration in mind? Reach out directly through any of the channels below.
          </p>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0b101d] p-5 transition-colors hover:border-cyan-500/45"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070b15] text-cyan-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400">Email</p>
                <p className="truncate text-sm font-medium text-white">{PROFILE.contact.email}</p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          </a>

          <a
            href={`tel:${PROFILE.contact.phone}`}
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0b101d] p-5 transition-colors hover:border-cyan-500/45"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070b15] text-cyan-300">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400">Phone</p>
                <p className="font-mono-tabular text-sm font-medium text-white">
                  {PROFILE.contact.phone}
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0b101d] p-5 transition-colors hover:border-cyan-500/45"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070b15] text-blue-400">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400">LinkedIn</p>
                <p className="truncate text-sm font-medium text-white">
                  linkedin.com/in/mohankumar-t-434aa9287
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0b101d] p-5 transition-colors hover:border-cyan-500/45"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070b15] text-slate-200">
                <Github className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400">GitHub</p>
                <p className="truncate text-sm font-medium text-white">
                  github.com/mohankumarjob11-cmyk
                </p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
