// Pure, testable filtering + sorting over a static collection. Powers search + facet chips + sort
// on large collection pages. "listed" preserves source-file order so curation in the data file
// survives. Unit-test this (it has no UI deps).

export type SortKey = "listed" | "newest" | "oldest" | "title";

export interface FilterState {
  query: string;
  /** A facet value (e.g. an expertise area or tag), or "" for all. */
  facet: string;
  /** A decade like "2020" or "" for all. */
  decade: string;
  sort: SortKey;
}

export const DEFAULT_FILTER: FilterState = { query: "", facet: "", decade: "", sort: "listed" };

interface Filterable {
  title: string;
  year?: number;
  /** Faceting dimension — areas, tags, etc. */
  areas?: string[];
}

export function availableDecades(items: Filterable[]): string[] {
  const set = new Set<string>();
  for (const it of items) if (it.year) set.add(`${Math.floor(it.year / 10) * 10}`);
  return [...set].sort((a, b) => Number(b) - Number(a));
}

export function filterAndSort<T extends Filterable>(
  items: T[],
  state: FilterState,
  searchText: (item: T) => string,
): T[] {
  const q = state.query.trim().toLowerCase();
  const filtered = items.filter((it) => {
    if (state.facet && !(it.areas ?? []).includes(state.facet)) return false;
    if (state.decade && (!it.year || `${Math.floor(it.year / 10) * 10}` !== state.decade)) return false;
    if (q && !`${it.title} ${searchText(it)}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (state.sort) {
      case "newest": return (b.year ?? 0) - (a.year ?? 0);
      case "oldest": return (a.year ?? 0) - (b.year ?? 0);
      case "title": return a.title.localeCompare(b.title);
      case "listed":
      default: return 0; // preserve source order
    }
  });
  return sorted;
}
