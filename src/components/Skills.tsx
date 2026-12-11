import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  Bot,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  Layers,
  Server,
  Smartphone,
  Terminal,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

interface SkillsProps {
  reducedMotion: boolean;
}

type SkillFilter = 'all' | SkillCategory['id'];

function getSkillIcon(name: string) {
  switch (name) {
    case 'Python':
      return Terminal;
    case 'Java':
      return Cpu;
    case 'SQL':
      return Database;
    case 'HTML':
      return FileCode2;
    case 'CSS':
      return Layers;
    case 'React.js':
      return Globe;
    case 'Node.js':
      return Server;
    case 'Express.js':
      return Workflow;
    case 'Android Studio':
      return Smartphone;
    case 'Power BI':
      return BarChart3;
    case 'XML':
      return Code2;
    case 'MongoDB':
      return Database;
    case 'Generative AI':
      return Bot;
    default:
      return Code2;
  }
}

function SkillCard({
  name,
  role,
  categoryTitle,
  reducedMotion,
}: {
  name: string;
  role: string;
  categoryTitle: string;
  reducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = getSkillIcon(name);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group relative flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b101d] p-5 transition-colors hover:border-cyan-500/45"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-[#0f172a] text-cyan-300 transition-colors group-hover:border-cyan-500/40 group-hover:text-cyan-200">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-[11px] font-medium text-slate-500">{categoryTitle}</span>
      </div>

      <div className="mt-5">
        <h3 className="font-display text-lg font-semibold text-white">{name}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">{role}</p>
      </div>
    </div>
  );
}

export default function Skills({ reducedMotion }: SkillsProps) {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="relative z-10 border-t border-slate-800/70 bg-[#05070d] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
              Technical Skills
            </p>
            <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My Technical Arsenal.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              Core programming languages, web frameworks, backend runtimes, and platforms applied across projects and internships.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b101d] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeFilter === 'all'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              All Skills
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeFilter === category.id
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-12">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-3 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-xl font-semibold text-white">
                  {category.title}
                </h3>
                <p className="text-xs text-slate-400">{category.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.items.map((skill) => (
                  <SkillCard
                    key={skill.name}
                    name={skill.name}
                    role={skill.role}
                    categoryTitle={category.title}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
