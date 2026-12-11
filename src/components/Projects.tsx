import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import {
  filterProjects,
  normalizeTechStackList,
  type ProjectFilterCategory,
} from '../utils/portfolioHelpers';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

interface ProjectsProps {
  reducedMotion: boolean;
}

const STAR_FIBERNET_STORAGE_KEY = 'mk_star_fibernet_stack_v1';

export default function Projects({ reducedMotion }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilterCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalPortalMode, setModalPortalMode] = useState<'customer' | 'admin'>('customer');
  const [customStacks, setCustomStacks] = useState<Record<string, string[]>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STAR_FIBERNET_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomStacks({ 'star-fibernet': parsed });
        }
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const visibleProjects = filterProjects(PROJECTS, filter);

  const getTechnologies = (project: ProjectItem) =>
    customStacks[project.id] ?? project.technologies;

  const handleSaveTechStack = (projectId: string, rawInput: string) => {
    const cleaned = normalizeTechStackList(rawInput);
    const next = cleaned.length > 0 ? cleaned : ['Stack Editable (Click Edit in Details)'];
    setCustomStacks((prev) => ({ ...prev, [projectId]: next }));
    if (projectId === 'star-fibernet') {
      try {
        window.localStorage.setItem(STAR_FIBERNET_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
    }
  };

  return (
    <section id="projects" className="relative z-10 border-t border-slate-800/70 bg-[#05070d] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
              Project Showcase
            </p>
            <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Things I&apos;ve Built.
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Turning concepts into functional digital experiences.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b101d] p-1"
          >
            {[
              { id: 'all' as const, label: 'All Projects' },
              { id: 'web' as const, label: 'Web Platforms' },
              { id: 'ai' as const, label: 'AI & Research' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              technologies={getTechnologies(project)}
              reducedMotion={reducedMotion}
              onSelect={(proj, portalMode = 'customer') => {
                setModalPortalMode(portalMode);
                setSelectedProject(proj);
              }}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        initialPortalMode={modalPortalMode}
        technologies={selectedProject ? getTechnologies(selectedProject) : []}
        onSaveTechStack={handleSaveTechStack}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
