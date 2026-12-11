import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisualPreview, StarFibernetShowcase } from './ProjectVisuals';

interface ProjectCardProps {
  project: ProjectItem;
  technologies: string[];
  reducedMotion: boolean;
  onSelect: (project: ProjectItem, initialPortalMode?: 'customer' | 'admin') => void;
}

export default function ProjectCard({
  project,
  technologies,
  reducedMotion,
  onSelect,
}: ProjectCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [starPortalMode, setStarPortalMode] = useState<'customer' | 'admin'>('customer');

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  if (project.featured) {
    return (
      <article
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="col-span-full overflow-hidden rounded-2xl border border-cyan-500/35 bg-[#0b101d] p-6 transition-colors hover:border-cyan-400/60 sm:p-8"
      >
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-mono-tabular font-semibold text-cyan-300">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-cyan-200">{project.statusLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                    Customer Portal
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                    {project.highlights.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>

                {project.adminHighlights && (
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                      Admin Portal
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                      {project.adminHighlights.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                {technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span className="font-medium text-slate-200">{tech}</span>
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelect(project, starPortalMode)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-300 whitespace-nowrap shrink-0"
                >
                  <span>View Details &amp; Dual Portals</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Dual-Portal Visual Showcase */}
          <div className="lg:col-span-7">
            <StarFibernetShowcase
              portalMode={starPortalMode}
              onPortalModeChange={setStarPortalMode}
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b101d] p-6 transition-colors hover:border-cyan-500/45"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-mono-tabular font-semibold text-cyan-300">{project.index}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          {project.publication && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-indigo-300">{project.publication}</span>
            </>
          )}
        </div>

        <h3 className="font-display text-balance mt-2.5 text-xl font-bold tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{project.description}</p>

        <div className="mt-5 h-60">
          <ProjectVisualPreview project={project} />
        </div>
      </div>

      <div className="mt-5 border-t border-slate-800/80 pt-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
          {technologies.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2.5">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span className="font-medium text-slate-200">{tech}</span>
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-500/40 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-500/40 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
