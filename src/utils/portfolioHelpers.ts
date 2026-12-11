export type ProjectFilterCategory = 'all' | 'web' | 'ai';

export interface ProjectFilterable {
  id: string;
  filterGroup: 'web' | 'ai';
}

export function filterProjects<T extends ProjectFilterable>(
  projects: readonly T[],
  category: ProjectFilterCategory
): T[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.filterGroup === category);
}

export function normalizeTechStackList(rawInput: string): string[] {
  const seen = new Set<string>();
  const items: string[] = [];

  for (const part of rawInput.split(',')) {
    const cleaned = part.trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push(cleaned);
  }

  return items;
}

export function parseInitialIntroPreference(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) return true;
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
