import { useEffect, useState, type MouseEvent } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { ALL_SECTION_ITEMS, PROFILE, TOP_NAV_ITEMS } from '../data/portfolioData';
import { downloadVerifiedPdf } from '../utils/resumeDownload';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleResumeDownload = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    void downloadVerifiedPdf(PROFILE.resumePath, PROFILE.resumeDownloadName);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-slate-800 bg-[#05070d]'
            : 'border-b border-transparent bg-[#05070d]/90'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            className="font-display shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-white transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            Mohankumar T
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {TOP_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
                    isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              onClick={handleResumeDownload}
              className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Right-Edge Section Rail for all 8 sections */}
      <nav
        aria-label="Section index"
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {ALL_SECTION_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <span
                className={`text-[11px] font-medium transition-opacity duration-150 ${
                  isActive
                    ? 'text-cyan-300 opacity-100'
                    : 'text-slate-400 opacity-0 group-hover:opacity-100'
                }`}
              >
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-5 bg-cyan-400'
                    : 'w-2 bg-slate-700 group-hover:w-3.5 group-hover:bg-slate-400'
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 top-16 z-30 flex flex-col justify-between overflow-y-auto border-t border-slate-800 bg-[#05070d] px-6 py-8 md:hidden"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav aria-label="Mobile section links" className="flex flex-col gap-2">
            {ALL_SECTION_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300'
                      : 'text-slate-200 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-cyan-400">Current</span>}
                </a>
              );
            })}
          </nav>

          <div className="mt-8 border-t border-slate-800 pt-6">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              onClick={handleResumeDownload}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
