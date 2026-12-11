import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, MapPin } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceProps {
  reducedMotion: boolean;
}

export default function Experience({ reducedMotion }: ExperienceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-timeline-item', {
        opacity: 0,
        y: 26,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-10 border-t border-slate-800/70 bg-[#070b14] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
            Internship Experience
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Learning Through Experience.
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Practical industry training across backend Node.js engineering, native Android app development, Python data science, and modern AI tooling.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-cyan-500/60 via-blue-500/40 to-slate-800 md:left-1/2 md:-translate-x-px"
          />

          <div className="space-y-8">
            {INTERNSHIPS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.index}
                  className={`exp-timeline-item relative flex flex-col md:flex-row ${
                    isEven ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/50 bg-[#070b14] font-mono-tabular text-xs font-semibold text-cyan-300 md:left-1/2"
                  >
                    {item.index}
                  </div>

                  {/* Card Container */}
                  <div
                    className={`ml-12 w-auto md:ml-0 md:w-[calc(50%-2.25rem)] ${
                      isEven ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <article className="rounded-2xl border border-slate-800 bg-[#0b101d] p-6 transition-colors hover:border-cyan-500/40">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                        <span className="font-medium text-cyan-300">
                          {item.index}. {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </div>

                      <h3 className="font-display mt-2.5 flex items-center gap-2 text-xl font-semibold text-white">
                        <Briefcase className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                        <span>{item.role}</span>
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {item.focus}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                        {item.technologies.map((tech, techIdx) => (
                          <span key={tech} className="inline-flex items-center gap-3">
                            {techIdx > 0 && (
                              <span className="text-slate-600" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <span className="font-medium text-slate-200">{tech}</span>
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
