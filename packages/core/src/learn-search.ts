/**
 * Learn's global search (TUF-PARITY-PLAN §2 item 3, TP1; docs/learn/launch/tp1/map-problem.md §3): one box (Ctrl/⌘+K)
 * over courses and sheets, lessons, problems, topics and companies, results grouped by type. `GET
 * /practice/:site/search?q=&types=&limit=`; a type whose screen is off in learn-config is never searched.
 *
 * Pure and shared: the API reads the query through `normalizeSearchQuery` and answers in these shapes; Learn shows them.
 */

export const SEARCH_TYPES = ["course", "lesson", "problem", "topic", "company"] as const;
export type SearchType = (typeof SEARCH_TYPES)[number];

export const SEARCH_LIMITS = { query: 80, perType: { min: 1, max: 20, default: 8 } } as const;

export interface SearchCourseHit {
  readonly slug: string;
  readonly title: string;
  readonly kind: "course" | "sheet" | "roadmap";
  /** A Learn address: `course/<slug>`, `sheet/<slug>`, `roadmap/<slug>`. */
  readonly path: string;
}
export interface SearchLessonHit {
  readonly slug: string;
  readonly title: string;
  readonly minutes: number;
  readonly path: string;
}
export interface SearchProblemHit {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly kind: "code" | "sql" | "mcq" | "numeric";
  /** Signed in: the learner's standing. */
  readonly status: "solved" | "attempted" | null;
  readonly path: string;
}
export interface SearchTopicHit {
  readonly name: string;
  readonly problems: number;
  readonly path: string;
}
export interface SearchCompanyHit {
  readonly slug: string;
  readonly name: string;
  readonly problems: number;
  readonly path: string;
}

export type SearchGroup =
  | { readonly type: "course"; readonly items: readonly SearchCourseHit[] }
  | { readonly type: "lesson"; readonly items: readonly SearchLessonHit[] }
  | { readonly type: "problem"; readonly items: readonly SearchProblemHit[] }
  | { readonly type: "topic"; readonly items: readonly SearchTopicHit[] }
  | { readonly type: "company"; readonly items: readonly SearchCompanyHit[] };

/** The answer: the query as read, and a group per type that found something, in SEARCH_TYPES order. */
export interface SearchResults {
  readonly q: string;
  readonly groups: readonly SearchGroup[];
}

export interface SearchQuery {
  /** The words as typed, trimmed and with runs of space made one. */
  readonly text: string;
  /** For `ILIKE '%' || $1 || '%' ESCAPE '\'`: `%`, `_` and `\` escaped. */
  readonly like: string;
  readonly types: readonly SearchType[];
  readonly limit: number;
}

/** `%`, `_` and `\` escaped for a LIKE pattern with ESCAPE '\'. */
export const escapeLike = (text: string): string => text.replace(/[\\%_]/g, (c) => `\\${c}`);

/**
 * A search request read, or null when there is nothing to search: 1-80 characters after trimming (control
 * characters dropped), the types asked for in SEARCH_TYPES order (none or unknown: all), a limit per type 1-20.
 */
export function normalizeSearchQuery(q: unknown, types?: unknown, limit?: unknown): SearchQuery | null {
  if (typeof q !== "string") return null;
  const text = q.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < 1 || text.length > SEARCH_LIMITS.query) return null;
  const asked = typeof types === "string" ? types.split(",").map((t) => t.trim()) : Array.isArray(types) ? types : [];
  const known = SEARCH_TYPES.filter((t) => asked.includes(t));
  const n = typeof limit === "string" ? Number(limit) : limit;
  const { min, max } = SEARCH_LIMITS.perType;
  const perType = typeof n === "number" && Number.isInteger(n) ? Math.min(max, Math.max(min, n)) : SEARCH_LIMITS.perType.default;
  return { text, like: escapeLike(text), types: known.length > 0 ? known : SEARCH_TYPES, limit: perType };
}
