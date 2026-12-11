import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Layers, Mic2, Palette, Sparkles, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';

interface AchievementsProps {
  reducedMotion: boolean;
}

type AchievementFilter = 'all' | 'highlights' | 'workshops' | 'creative';

function getAchievementIcon(category: AchievementItem['category']) {
  switch (category) {
    case 'Award':
      return Trophy;
    case 'Leadership':
      return Users;
    case 'Workshop':
      return Layers;
    case 'Competition':
      return Mic2;
    case 'Creative':
      return Palette;
    default:
      return Award;
  }
}

export default function Achievements({ reducedMotion }: AchievementsProps) {
  const [filter, setFilter] = useState<AchievementFilter>('all');

  const filteredItems = ACHIEVEMENTS.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'highlights') return item.category === 'Award' || item.category === 'Leadership';
    if (filter === 'workshops') return item.category === 'Workshop';
    return item.category === 'Creative' || item.category === 'Competition';
  });

  return (
    <section
      id="achievements"
      className="relative z-10 border-t border-slate-800/70 bg-[#05070d] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
              Achievements &amp; Activities
            </p>
            <h2 className="font-display text-balance mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Beyond Technology.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              Co-curricular workshops, design awards, event coordination, and public speaking engagements alongside engineering studies.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter achievements and activities"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b101d] p-1"
          >
            {[
              { id: 'all' as const, label: 'All' },
              { id: 'highlights' as const, label: 'Awards & Leadership' },
              { id: 'workshops' as const, label: 'Workshops' },
              { id: 'creative' as const, label: 'Creative & Speech' },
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

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, idx) => {
            const Icon = getAchievementIcon(item.category);
            return (
              <motion.article
                key={item.title}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  item.category === 'Award'
                    ? 'border-cyan-500/40 bg-[#0b1222]'
                    : 'border-slate-800 bg-[#0b101d] hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#070b15] text-cyan-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-base font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-4 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                  {item.context}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
