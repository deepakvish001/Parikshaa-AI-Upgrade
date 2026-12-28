import { describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, LAUNCH_CATALOG, type OrgId } from "@parikshaa/core";
import type { CatalogItemBrief, LearnCatalogStore, PracticeSite, StoredCatalog, StoredCatalogNode } from "@parikshaa/store";
import { LearnCatalog, ONLINE_MS } from "./learn-catalog.js";
import type { PrepService } from "./prep.js";

/**
 * The catalog service over a stand-in store and prep (TP1 lane L1): the built-in catalog for a site with no rows and
 * its rows once it has any, a hand-picked sheet's numbers, and every public count through the site's floor.
 */

const ORG = "org-a" as OrgId;
const SITE: PracticeSite = { orgId: ORG, slug: "nit", title: "NIT", welcome: "", open: true };
const NOW = Date.parse("2026-10-05T04:00:00Z");

const node = (over: Partial<StoredCatalogNode> & Pick<StoredCatalogNode, "id" | "kind">): StoredCatalogNode => ({
  parentId: null,
  slug: null,
  position: 0,
  textLanguage: "en",
  title: over.id,
  subtitle: "",
  body: "",
  translations: {},
  meta: {},
  source: null,
  published: true,
  version: 1,
  updatedBy: "Ravi",
  updatedAt: new Date(NOW).toISOString(),
  ...over,
});

const BRIEFS: readonly CatalogItemBrief[] = [
  { kind: "problem", id: "p-1", slug: "two-sum", title: "Two sum", difficulty: "easy", estMinutes: 20, status: "done", languages: ["cpp"], quiz: 0, tags: ["s4", "two-pointers"], doneAt: "2026-12-10T20:00:00.000Z" },
  // An MCQ (no code languages): a quiz, never a problem (owner, 17 Dec 2026).
  { kind: "problem", id: "p-2", slug: "lru", title: "LRU cache", difficulty: "hard", estMinutes: 60, status: null, languages: [], quiz: 0, tags: [], doneAt: null },
  { kind: "lesson", id: "l-1", slug: "hashing", title: "Hashing", difficulty: null, estMinutes: 15, status: null, languages: [], quiz: 3, tags: [], doneAt: null },
];

/** A site whose rows are one hand-picked sheet (published) with a section and its items; a draft course. */
const SHEET: StoredCatalog = {
  nodes: [
    node({ id: "sh", kind: "sheet", slug: "interview", title: "Interview sheet", translations: { "hi-Latn": { title: "Interview ki sheet" } }, meta: { stats: { minutes: 600 } } }),
    node({ id: "sec", kind: "section", parentId: "sh", title: "Hashing" }),
    node({ id: "sub", kind: "subsection", parentId: "sec", title: "Maps" }),
  ],
  cards: [],
  items: [
    { nodeId: "sub", position: 0, problemId: "p-1", lessonId: null, tier: null, extras: {} },
    { nodeId: "sub", position: 1, problemId: null, lessonId: "l-1", tier: 2, extras: { links: [{ href: "https://example.com", label: "Read" }] } },
    { nodeId: "sub", position: 2, problemId: "p-2", lessonId: null, tier: null, extras: {} },
    { nodeId: "sub", position: 3, problemId: "p-gone", lessonId: null, tier: null, extras: {} },
  ],
};

function catalog(tree: StoredCatalog, options: { readonly rows?: boolean; readonly active?: number; readonly learners?: number } = {}) {
  const asked: { since?: Date; slugs?: unknown } = {};
  const store = {
    tree: async () => tree,
    hasRows: async () => options.rows ?? tree.nodes.length > 0,
    itemBriefs: async (_scope: unknown, ids: { problems: readonly string[]; lessons: readonly string[] }) => BRIEFS.filter((b) => (b.kind === "problem" ? ids.problems : ids.lessons).includes(b.id)),
    activeLearners: async (_org: OrgId, slugs: unknown, since: Date) => {
      asked.since = since;
      asked.slugs = slugs;
      return options.active ?? 0;
    },
    headline: async () => ({ learners: options.learners ?? 0, problems: 400, lessons: 12 }),
  } as unknown as LearnCatalogStore;
  const prep = {
    // No track published.
    trackReader: async () => ({ slugs: [], track: () => null }),
  } as unknown as PrepService;
  return { service: new LearnCatalog({ prep, store }), asked };
}

describe("LearnCatalog", () => {
  it("serves the built-in catalog to a site with no rows, and a site's rows once it has any (none published: none)", async () => {
    const empty = catalog({ nodes: [], cards: [], items: [] }, { rows: false }).service;
    const index = await empty.index(SITE, null);
    expect(index.courses.map((c) => c.slug)).toEqual(LAUNCH_CATALOG.nodes.filter((n) => n.kind === "course").map((n) => n.slug));
    expect(index.default).toBe("track-cpp");
    const drafts = catalog({ nodes: [], cards: [], items: [] }, { rows: true }).service;
    expect(await drafts.index(SITE, null)).toEqual({ hubs: [], courses: [], sheets: [], default: null });
    const own = catalog(SHEET).service;
    expect((await own.index(SITE, null)).sheets.map((s) => s.slug)).toEqual(["interview"]);
  });

  it("lays out a hand-picked sheet: lists, tiers by level or override, resources, and its numbers", async () => {
    const view = await catalog(SHEET).service.sheet(SITE, "interview", null);
    expect(view).toMatchObject({ track: null, live: true, codeLang: null, progress: null, next: null });
    // The missing problem is left out; minutes are staff's. The MCQ lru is a quiz (the lesson's 3 and itself), not a problem.
    expect(view.stats).toEqual({ sections: 1, modules: 1, lessons: 1, problems: 1, quizzes: 4, minutes: 600 });
    expect(view.sections).toHaveLength(1);
    expect(view.sections[0]).toMatchObject({ done: 1, total: 2 });
    const sub = view.sections[0]!.subsections[0]!;
    // Done of total: the lesson and the code problem; the MCQ shows, but does not count.
    expect(sub).toMatchObject({ id: "sub", title: "Maps", done: 1, total: 2 });
    expect(sub.items.map((i) => i.slug)).toEqual(["two-sum", "hashing", "lru"]);
    // Tiers: easy's level, the lesson's own override, hard's level.
    expect(sub.items.map((i) => [i.slug, i.tier, i.status])).toEqual([["two-sum", 1, "done"], ["hashing", 2, null], ["lru", 3, null]]);
    // What each is about, from its tags, and the day (IST) it was done: 20:00 UTC is the next day here.
    expect(sub.items.map((i) => [i.slug, i.topic, i.doneOn])).toEqual([["two-sum", "Two pointers", "2026-12-11"], ["hashing", undefined, undefined], ["lru", undefined, undefined]]);
    expect(sub.items[1]!.extras).toEqual({ video: null, links: [{ href: "https://example.com", label: "Read" }] });
    expect(view.levels.map((l) => [l.label, l.done, l.total])).toEqual([["Warm-up", 1, 1], ["Steady", 0, 1], ["Stretch", 0, 0]]);
  });

  it("lays a study plan out by its track's modules, in order, whatever its problems are written in", async () => {
    const item = (slug: string, languages: readonly string[], status: "done" | null = null) => ({ kind: "problem", slug, title: slug, difficulty: "easy", estMinutes: 10, status, locked: false, languages });
    const plan = { modules: [{ title: "Queries", items: [item("first-query", ["sql"], "done")] }, { title: "Scripts", items: [item("first-pipe", ["bash"]), item("any-language", ["cpp", "java"])] }] };
    const store = { tree: async () => ({ nodes: [], cards: [], items: [] }), hasRows: async () => false, activeLearners: async () => 0, headline: async () => ({ learners: 0, problems: 0, lessons: 0 }) } as unknown as LearnCatalogStore;
    const prep = { trackReader: async () => ({ slugs: ["plan-sql-50"], track: (slug: string) => (slug === "plan-sql-50" ? plan : null) }) } as unknown as PrepService;
    const view = await new LearnCatalog({ prep, store }).sheet(SITE, "sql-50", null);
    expect(view).toMatchObject({ slug: "sql-50", group: "plan-sql", codeLang: null, live: true, stats: { modules: 2, problems: 3, minutes: 30 } });
    expect(view.sections.map((s) => [s.title, s.done, s.total, s.subsections.length, s.subsections[0]!.title])).toEqual([["Queries", 1, 1, 1, "Queries"], ["Scripts", 0, 2, 1, "Scripts"]]);
    expect(new Set(view.sections.map((s) => s.id)).size).toBe(2);
  });

  it("serves a node's Hinglish where it has it", async () => {
    const view = await catalog(SHEET).service.sheet(SITE, "interview", null, { textLang: "hi-Latn" });
    expect(view).toMatchObject({ title: "Interview ki sheet", textLanguage: "hi-Latn", textLanguages: ["en", "hi-Latn"] });
    expect((await catalog(SHEET).service.sheet(SITE, "interview", null)).title).toBe("Interview sheet");
  });

  it("counts learners on a sheet lately and the hub's headline through the floor: null below it, or unconnected", async () => {
    const settings = async () => ({ ...DEFAULT_LEARN_CONFIG, socialProofFloor: 50 });
    const busy = catalog(SHEET, { active: 60 });
    busy.service.connect({ settings, now: () => NOW });
    expect((await busy.service.sheet(SITE, "interview", null)).online).toBe(60);
    expect(busy.asked).toEqual({ since: new Date(NOW - ONLINE_MS), slugs: { problemSlugs: ["two-sum", "lru"], lessonSlugs: ["hashing"] } });
    const quiet = catalog(SHEET, { active: 49 });
    quiet.service.connect({ settings });
    expect((await quiet.service.sheet(SITE, "interview", null)).online).toBeNull();
    expect((await catalog(SHEET, { active: 60 }).service.sheet(SITE, "interview", null)).online).toBeNull();
    const hub = catalog({ nodes: [], cards: [], items: [] }, { rows: false, learners: 75 });
    hub.service.connect({ settings });
    expect((await hub.service.hub(SITE, "learn", undefined, null)).counts).toEqual({ learners: 75, problems: 400, lessons: null });
  });
});
