import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { ALL_SECTION_ITEMS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#05070d] py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              MOHANKUMAR T
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Designed with creativity. Built with technology.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            {ALL_SECTION_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Mohankumar T. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mohankumar T GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0b101d] text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mohankumar T LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0b101d] text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              aria-label="Email Mohankumar T"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0b101d] text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0b101d] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
