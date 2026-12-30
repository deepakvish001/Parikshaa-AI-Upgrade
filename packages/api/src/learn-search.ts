import {
  LAUNCH_CATALOG,
  SEARCH_TYPES,
  type BuiltInCatalog,
  type LearnConfig,
  type LearnScreenId,
  type OrgId,
  type SearchCompanyHit,
  type SearchCourseHit,
  type SearchGroup,
  type SearchLessonHit,
  type SearchProblemHit,
  type SearchQuery,
  type SearchResults,
  type SearchTopicHit,
  type SearchType,
  type TextLanguage,
  FAMILY_SCREEN,
} from "@parikshaa/core";
import type { Learner, LearnSearchStore, PracticeSite, SearchTitles, SearchWords } from "@parikshaa/store";
import { LearnSettings } from "./learn-settings.js";
import { istDay } from "./practice.js";
import { addDays } from "./prep-plan.js";

/**
 * Learn's global search (TUF-PARITY-PLAN §2 item 3; @parikshaa/core learn-search.ts): courses and sheets, lessons,
 * problems, topics and companies, grouped by type, in the learner's scope (published only), a type whose screen is
 * off never searched, titles in the reading language where they have one.
 *
 * Each type is one query (LearnSearchStore), ranked exact > prefix > words. Where each hit opens decides whether its
 * type is searched: a course, a sheet or a roadmap needs its screen on (`courses`, `sheet`, `roadmap`); a topic or a
 * company opens its page of problems filtered (`practice?topic=`, `?pattern=`, `?company=`; a topic of ML or web
 * problems, `ml?topic=`, `web?topic=`), so it needs that page on;
 * a lesson and a problem open everywhere Learn runs (launch mode included), so they are always searched. Only
 * published rows: a problem only in a contest is unpublished and never found; a premium lesson's title is found, its
 * body stays behind its lock when it opens.
 *
 * A site with no catalog rows is served the built-in launch catalog (learn-catalog.ts), so that is what its courses
 * are searched in.
 */

/** The screen a catalog hit opens on. */
const CATALOG_SCREEN: Readonly<Record<SearchCourseHit["kind"], LearnScreenId>> = { course: "courses", sheet: "sheet", roadmap: "roadmap" };
/** Said beside a topic that opens one of these pages: the same topic may be in DSA Problems too. */
const PAGE_NAME = { ml: "ML Problems", web: "Web Problems", fde: "FDE Problems", lld: "LLD Problems", hld: "HLD Problems" } as const;
/** How far back a company's reported problems are counted (as its card on the practice page). */
export const SEARCH_COMPANY_DAYS = 180;

export interface Reading {
  readonly textLang?: TextLanguage | undefined;
}

/**
 * A hit whose title is content (a course, a lesson, a problem) also says the language that title came in: the one
 * asked for where the row has it, else the row's own. Learn marks the title with it (`lang`). Additive to the core
 * shapes, which do not name it yet.
 */
export type Served<T> = T & { readonly textLanguage: TextLanguage };
export type ServedGroup =
  | { readonly type: "course"; readonly items: readonly Served<SearchCourseHit>[] }
  | { readonly type: "lesson"; readonly items: readonly Served<SearchLessonHit>[] }
  | { readonly type: "problem"; readonly items: readonly Served<SearchProblemHit>[] }
  | Extract<SearchGroup, { readonly type: "topic" | "company" }>;
/** SearchResults, each content hit saying its title's language. */
export interface ServedResults extends SearchResults {
  readonly groups: readonly ServedGroup[];
}

/** The title to show and the language it is in: `want`'s where the row has one, else the row's own. */
export function servedTitle(own: string, titles: SearchTitles, want: TextLanguage | undefined): { readonly title: string; readonly textLanguage: TextLanguage } {
  if (want !== undefined) {
    const asked = titles[want];
    if (asked !== undefined) return { title: asked, textLanguage: want };
  }
  const base = (Object.keys(titles) as TextLanguage[]).find((lang) => titles[lang as keyof SearchTitles] === own);
  return { title: own, textLanguage: base ?? "en" };
}

export class LearnSearch {
  readonly #store: LearnSearchStore;
  readonly #settings: (orgId: OrgId) => Promise<LearnConfig>;
  readonly #catalog: BuiltInCatalog;
  readonly #now: () => number;

  constructor(options: {
    readonly store: LearnSearchStore;
    /** Learn's settings as the rest of the API reads them; absent, read through the store (cached as learn-settings.ts). */
    readonly settings?: (orgId: OrgId) => Promise<LearnConfig>;
    /** The catalog a site with no rows is served. */
    readonly catalog?: BuiltInCatalog;
    readonly now?: () => number;
  }) {
    this.#store = options.store;
    this.#now = options.now ?? (() => Date.now());
    const own = options.settings === undefined ? new LearnSettings({ store: options.store.settings, now: this.#now }) : null;
    this.#settings = options.settings ?? ((orgId) => own!.config(orgId));
    this.#catalog = options.catalog ?? LAUNCH_CATALOG;
  }

  /** The store lane L5b queries. */
  get store(): LearnSearchStore {
    return this.#store;
  }

  /** The types a site's settings let a search look in: those whose hits open on a screen that is on. */
  static typesOn(config: Pick<LearnConfig, "screens">): readonly SearchType[] {
    const on = (id: LearnScreenId) => config.screens.some((s) => s.id === id && s.state === "on");
    return SEARCH_TYPES.filter((type) =>
      type === "course" ? Object.values(CATALOG_SCREEN).some(on) : type === "topic" ? Object.values(FAMILY_SCREEN).some(on) : type === "company" ? on("practice") : true,
    );
  }

  async search(site: PracticeSite, learner: Learner | null, query: SearchQuery, reading: Reading = {}): Promise<ServedResults> {
    // ---- TP1 L5b ----
    const config = await this.#settings(site.orgId);
    const allowed = new Set(LearnSearch.typesOn(config));
    const types = query.types.filter((t) => allowed.has(t));
    const words: SearchWords = { text: query.text, like: query.like };
    const title = (own: string, titles: SearchTitles) => servedTitle(own, titles, reading.textLang);
    const screenOn = (id: LearnScreenId) => config.screens.some((s) => s.id === id && s.state === "on");
    const orgId = site.orgId;
    const limit = query.limit;

    const find: Record<SearchType, () => Promise<ServedGroup>> = {
      course: async () => {
        // A few more than asked: a kind whose screen is off is dropped after.
        const rows = (await this.#store.catalog(orgId, words, limit * 3)) ?? builtInMatches(this.#catalog, query.text, limit * 3);
        const items: Served<SearchCourseHit>[] = rows
          .filter((r) => screenOn(CATALOG_SCREEN[r.kind]))
          .slice(0, limit)
          .map((r) => ({ slug: r.slug, ...title(r.title, r.titles), kind: r.kind, path: `${r.kind}/${r.slug}` }));
        return { type: "course", items };
      },
      lesson: async () => {
        const items: Served<SearchLessonHit>[] = (await this.#store.lessons(orgId, words, limit)).map((r) => ({
          slug: r.slug,
          ...title(r.title, r.titles),
          minutes: r.estMinutes,
          path: `lessons/${r.slug}`,
        }));
        return { type: "lesson", items };
      },
      problem: async () => {
        const items: Served<SearchProblemHit>[] = (await this.#store.problems(orgId, learner?.id ?? null, words, limit)).map((r) => ({
          slug: r.slug,
          ...title(r.title, r.titles),
          difficulty: r.difficulty,
          kind: r.kind === "mcq" || r.kind === "numeric" ? r.kind : r.languages.includes("sql") ? "sql" : "code",
          status: learner === null ? null : r.status,
          path: `problems/${r.slug}`,
        }));
        return { type: "problem", items };
      },
      topic: async () => {
        const needle = query.text.toLowerCase();
        const patterns = config.patterns
          .filter((p) => screenOn("practice") && p.name.toLowerCase().includes(needle))
          .sort((a, b) => rankOf(b.name, needle) - rankOf(a.name, needle))
          .slice(0, limit);
        const [counted, tags] = await Promise.all([
          this.#store.patternsProblems(orgId, patterns.map((p) => p.words)),
          this.#store.tags(orgId, words, limit),
        ]);
        const seen = new Set<string>();
        const items: SearchTopicHit[] = [];
        // Staff's patterns first (an idea, over many tags), then the tags themselves; each name once, none empty.
        const ideas = patterns.map((p, i) => ({ name: p.name, problems: counted[i]!, path: `practice?pattern=${encodeURIComponent(p.name)}` }));
        for (const hit of [...ideas, ...tags.filter((t) => screenOn(FAMILY_SCREEN[t.family])).map((t) => ({ name: t.family === "dsa" ? t.tag : `${t.tag} · ${PAGE_NAME[t.family]}`, problems: t.problems, path: `${FAMILY_SCREEN[t.family]}?topic=${encodeURIComponent(t.tag)}` }))]) {
          const key = hit.name.toLowerCase();
          if (hit.problems === 0 || seen.has(key)) continue;
          seen.add(key);
          items.push(hit);
        }
        return { type: "topic", items: items.slice(0, limit) };
      },
      company: async () => {
        const since = addDays(istDay(this.#now()), -SEARCH_COMPANY_DAYS);
        const items: SearchCompanyHit[] = (await this.#store.companies(orgId, words, since, limit)).map((r) => ({
          slug: r.slug,
          name: r.name,
          problems: r.problems,
          path: `practice?company=${encodeURIComponent(r.slug)}`,
        }));
        return { type: "company", items };
      },
    };
    const groups = await Promise.all(types.map((t) => find[t]()));
    return { q: query.text, groups: groups.filter((g) => g.items.length > 0) };
    // ---- end L5b ----
  }
}

/** Exact 4, prefix 2, anywhere 1, else 0 (lower case on both sides). */
function rankOf(text: string, needle: string): number {
  const t = text.toLowerCase();
  return t === needle ? 4 : t.startsWith(needle) ? 2 : t.includes(needle) ? 1 : 0;
}

/** The built-in catalog's published courses, sheets and roadmaps whose title (either language) holds the words, best first. */
function builtInMatches(catalog: BuiltInCatalog, text: string, limit: number) {
  const needle = text.toLowerCase();
  const words = needle.split(" ").filter((w) => w.length > 0);
  const out: { slug: string; kind: SearchCourseHit["kind"]; title: string; titles: SearchTitles; rank: number; position: number }[] = [];
  for (const node of catalog.nodes) {
    const slug = node.slug;
    if (!node.published || typeof slug !== "string" || (node.kind !== "course" && node.kind !== "sheet" && node.kind !== "roadmap")) continue;
    const titles: Partial<Record<TextLanguage, string>> = { [node.textLanguage]: node.title };
    for (const [lang, t] of Object.entries(node.translations ?? {})) if (typeof t?.title === "string" && t.title.length > 0) titles[lang as TextLanguage] = t.title;
    const all = Object.values(titles).map((t) => t.toLowerCase());
    const rank = Math.max(...all.map((t) => rankOf(t, needle)), all.some((t) => words.every((w) => t.split(/[^a-z0-9]+/).includes(w))) ? 1 : 0);
    if (rank > 0) out.push({ slug, kind: node.kind, title: node.title, titles, rank, position: node.position });
  }
  return out.sort((a, b) => b.rank - a.rank || a.position - b.position).slice(0, limit);
}
