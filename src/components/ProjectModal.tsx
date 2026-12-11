import { useEffect, useState } from 'react';
import { Check, Edit3, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisualPreview, StarFibernetShowcase } from './ProjectVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialPortalMode?: 'customer' | 'admin';
  technologies: string[];
  onSaveTechStack: (projectId: string, rawInput: string) => void;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  initialPortalMode = 'customer',
  technologies,
  onSaveTechStack,
  onClose,
}: ProjectModalProps) {
  const [portalMode, setPortalMode] = useState<'customer' | 'admin'>(initialPortalMode);
  const [editingStack, setEditingStack] = useState(false);
  const [stackDraft, setStackDraft] = useState('');

  useEffect(() => {
    setPortalMode(initialPortalMode);
    setEditingStack(false);
    setStackDraft(technologies.join(', '));
  }, [project, initialPortalMode, technologies]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const handleSaveStack = () => {
    onSaveTechStack(project.id, stackDraft);
    setEditingStack(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0b101d] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="font-mono-tabular font-semibold text-cyan-300">
                Project {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              {project.statusLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-cyan-200">{project.statusLabel}</span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl"
            >
              {project.fullTitle ?? project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.description}
        </p>

        {/* Interactive Visual Showcase */}
        <div className="mt-6">
          {project.visualType === 'star-fibernet' ? (
            <StarFibernetShowcase
              portalMode={portalMode}
              onPortalModeChange={setPortalMode}
              interactive
            />
          ) : (
            <ProjectVisualPreview project={project} interactive />
          )}
        </div>

        {/* Key Capabilities */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#070b15] p-5">
            <h4 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              {project.adminHighlights ? 'Customer Portal Capabilities' : 'Key Capabilities'}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {project.highlights.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>

          {project.adminHighlights ? (
            <div className="rounded-xl border border-slate-800 bg-[#070b15] p-5">
              <h4 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                Admin Portal Capabilities
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {project.adminHighlights.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-800 bg-[#070b15] p-5">
              <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Technologies &amp; Context
              </h4>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-200">
                {technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    {idx > 0 && <span className="text-slate-600" aria-hidden="true">·</span>}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
              {project.publication && (
                <p className="mt-4 text-xs text-indigo-300">
                  Publication Venue: {project.publication}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Editable Stack Section for Star Fibernet */}
        {project.stackEditable && (
          <div className="mt-6 rounded-xl border border-slate-800 bg-[#070b15] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Verified Technology Stack (Editable)
                </h4>
                <p className="mt-1 text-xs text-slate-400">
                  Technology tags remain editable until verified for your Star Fibernet repository.
                </p>
              </div>
              {!editingStack && (
                <button
                  type="button"
                  onClick={() => setEditingStack(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Stack</span>
                </button>
              )}
            </div>

            {editingStack ? (
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  aria-label="Edit verified technology stack"
                  value={stackDraft}
                  onChange={(e) => setStackDraft(e.target.value)}
                  placeholder="e.g. React.js, Node.js, Express.js, MongoDB"
                  className="flex-1 rounded-lg border border-slate-700 bg-[#0b101d] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveStack}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save Stack</span>
                </button>
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-cyan-200">
                {technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    {idx > 0 && <span className="text-slate-600" aria-hidden="true">·</span>}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Real Links Only */}
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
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
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:border-cyan-400/50"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
