import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import * as browser from "./browser.js";
import { LAUNCH_CATALOG } from "./learn-catalog-default.js";
import {
  CATALOG_PARENTS,
  type CatalogKind,
  catalogHrefOk,
  catalogMissingLanguages,
  catalogNodeProblems,
  catalogText,
  codeLangOfSlug,
  DEFAULT_COURSE_META,
  readCatalogItemExtras,
  readCatalogMeta,
  readCatalogSource,
  readCatalogTranslations,
  readCatalogWidget,
  sheetTier,
} from "./learn-catalog.js";

const ROOT = join(__dirname, "../../..");
const curriculum = JSON.parse(readFileSync(join(ROOT, "docs/content/curriculum/dsa-cp.json"), "utf8")) as {
  readonly id: string;
  readonly levels: readonly { readonly id: string; readonly title: string; readonly modules: readonly { readonly chapters: readonly { readonly slug: string }[] }[] }[];
};
const DEVANAGARI = /[ऀ-ॿ]/;

const draft = (n: object) => ({ kind: "course", parentId: null, slug: "cpp", textLanguage: "en", title: "C++ from zero", subtitle: "", body: "", translations: {}, meta: { codeLang: "cpp" }, source: null, ...n });

describe("Learn's catalog: a node's checks", () => {
  it("puts each kind under the kind it belongs to, with a slug where the address needs one", () => {
    expect(catalogNodeProblems(draft({}), null)).toEqual([]);
    expect(catalogNodeProblems(draft({}), "hub")).toEqual(["parentId: a course stands alone"]);
    expect(catalogNodeProblems(draft({ kind: "section", slug: null, meta: {} }), "course")).toEqual([]);
    expect(catalogNodeProblems(draft({ kind: "section", slug: null, meta: {} }), "sheet")).toEqual([]);
    expect(catalogNodeProblems(draft({ kind: "subsection", slug: null, meta: {} }), "course")).toEqual(["parentId: a subsection goes under a section"]);
    expect(catalogNodeProblems(draft({ kind: "step", slug: "x", meta: {} }), "roadmap")).toEqual(["slug: a step has none"]);
    expect(catalogNodeProblems(draft({ slug: "Not A Slug", meta: {} }), null)).toEqual(["slug: a-z, 0-9 and -, at most 41 characters"]);
    expect(catalogNodeProblems(draft({ kind: "chapter" }), null)).toEqual(["kind: hub, roadmap, step, course, sheet, section, subsection"]);
    expect(catalogNodeProblems(null, null)).toEqual(["The node is not an object"]);
    for (const kind of Object.keys(CATALOG_PARENTS) as CatalogKind[]) expect(CATALOG_PARENTS[kind].length).toBeGreaterThan(0);
  });

  it("holds the text to its lengths and its translations to the other of English and Hinglish", () => {
    expect(catalogNodeProblems(draft({ title: "" }), null)).toEqual(["title: 1 to 160 characters"]);
    expect(catalogNodeProblems(draft({ body: "x".repeat(20_001) }), null)).toEqual(["body: at most 20000 characters"]);
    expect(catalogNodeProblems(draft({ textLanguage: "hi" }), null)).toContain("textLanguage: en or hi-Latn");
    expect(catalogNodeProblems(draft({ translations: { hi: { title: "x" } } }), null)).toEqual(["translations.hi: only en or hi-Latn"]);
    expect(catalogNodeProblems(draft({ translations: { en: { title: "x" } } }), null)).toEqual(["translations.en: the node's own language"]);
    expect(catalogNodeProblems(draft({ translations: { "hi-Latn": { title: "C++ shuru se", faq: [{ q: "Kitna time?", a: "" }] } } }), null)).toEqual(["translations.hi-Latn.faq[0].a: 1 to 4000 characters"]);
    expect(readCatalogTranslations({ "hi-Latn": { title: "C++ shuru se", subtitle: "" } }, "en")).toEqual({ "hi-Latn": { title: "C++ shuru se", subtitle: "" } });
  });

  it("reads a course's meta, keeping what is right and naming what is not", () => {
    expect(readCatalogMeta("course", {})).toEqual(DEFAULT_COURSE_META);
    const problems: string[] = [];
    const meta = readCatalogMeta("course", { group: "dsa", codeLang: "rust", tone: "red", motif: "dots", badge: "hot", stats: { minutes: 0 }, default: "yes", faq: [{ q: "Q", a: "A" }] }, problems);
    expect(meta).toMatchObject({ group: "dsa", codeLang: null, tone: "pen", motif: "dots", badge: null, stats: { minutes: null }, default: false, faq: [{ q: "Q", a: "A" }] });
    expect(problems).toEqual([
      "meta.codeLang: cpp, java, python, c, javascript or none",
      "meta.tone: pen, teal, coin, ai",
      "meta.badge: popular, new or none",
      "meta.stats.minutes: a whole number from 1 to 100000, or none",
      "meta.default: yes or no",
    ]);
    // Learn picks a course's code from its address before the catalog loads: the two agree.
    expect(catalogNodeProblems(draft({ slug: "dsa-java", meta: { codeLang: "cpp" } }), null)).toEqual(["meta.codeLang: java, as the slug ends in it"]);
    expect(codeLangOfSlug("track-cpp")).toBe("cpp");
    expect(codeLangOfSlug("java")).toBe("java");
    expect(codeLangOfSlug("dsa-cp")).toBeNull();
    expect(["learn-c", "learn-python", "c"].map(codeLangOfSlug)).toEqual(["c", "python", null]);
  });

  it("reads a sheet's levels: tiers 1 to 3 once each, a difficulty in one level, our own words", () => {
    const sheet = readCatalogMeta("sheet", {});
    expect(sheet.levels.map((l) => l.label)).toEqual(["Warm-up", "Steady", "Stretch"]);
    expect(sheet.opening).toBe("list");
    const problems: string[] = [];
    readCatalogMeta("sheet", { levels: [{ tier: 1, label: "A", difficulties: ["easy"] }, { tier: 1, label: "B", difficulties: ["easy"] }], opening: "zen" }, problems);
    expect(problems).toEqual(["meta.opening: list or focus", "meta.levels: tier 1 is listed twice", "meta.levels: easy is in two levels"]);
    expect(sheetTier({ tier: null, difficulty: "hard" }, sheet.levels)).toBe(3);
    expect(sheetTier({ tier: 1, difficulty: "hard" }, sheet.levels)).toBe(1);
    expect(sheetTier({ tier: null, difficulty: null }, sheet.levels)).toBeNull();
    expect(sheetTier({ tier: 2, difficulty: null }, sheet.levels)).toBe(2);
    expect(sheetTier({ tier: null, difficulty: "hard" }, [{ tier: 1, label: "All easy", difficulties: ["easy"] }])).toBeNull();
  });

  it("reads a source by kind: a track and a stage range, a stage or a module, or none", () => {
    expect(readCatalogSource("course", { type: "track", track: "dsa-cp", from: "S4", to: "S8" })).toEqual({ type: "track", track: "dsa-cp", from: "S4", to: "S8" });
    expect(readCatalogSource("sheet", { type: "track", track: "dsa-cp" })).toEqual({ type: "track", track: "dsa-cp", from: null, to: null });
    expect(readCatalogSource("course", null)).toBeNull();
    const problems: string[] = [];
    expect(readCatalogSource("course", { type: "track", track: "dsa-cp", from: "S8", to: "S4" }, problems)).toBeNull();
    expect(readCatalogSource("course", { type: "track", track: "dsa-cp", from: "S4" }, problems)).toBeNull();
    expect(readCatalogSource("section", { stage: "S4" })).toEqual({ stage: "S4" });
    expect(readCatalogSource("section", { module: "s4-prefix" })).toEqual({ module: "s4-prefix" });
    expect(readCatalogSource("step", { stage: "S4" }, problems)).toBeNull();
    expect(problems).toEqual(["source: from comes before to", "source: from and to together, or neither", "source: a step has none"]);
  });

  it("reads widgets, item extras and links: https or a Learn address, never another scheme", () => {
    expect(readCatalogWidget({ type: "topics", tags: ["dp", "dp", "graphs"] })).toEqual({ type: "topics", tags: ["dp", "graphs"] });
    expect(readCatalogWidget({ type: "companies" })).toEqual({ type: "companies" });
    expect(readCatalogWidget({ type: "link", href: "practice?topic=dp", label: "DP problems" })).toEqual({ type: "link", href: "practice?topic=dp", label: "DP problems" });
    const problems: string[] = [];
    expect(readCatalogWidget({ type: "link", href: "javascript:alert(1)", label: "x" }, problems)).toBeNull();
    expect(readCatalogWidget({ type: "poll" }, problems)).toBeNull();
    expect(problems).toEqual(["widget.href: an https link or a Learn address", "widget.type: topics, companies or link"]);
    expect(readCatalogItemExtras({ video: { url: "https://www.youtube-nocookie.com/embed/x" }, links: [{ href: "https://example.com/a", label: "Notes" }] })).toEqual({
      video: { url: "https://www.youtube-nocookie.com/embed/x" },
      links: [{ href: "https://example.com/a", label: "Notes" }],
    });
    const bad: string[] = [];
    readCatalogItemExtras({ video: { url: "http://x.example" }, links: Array.from({ length: 6 }, () => ({ href: "https://a.example", label: "a" })) }, bad);
    expect(bad).toEqual(["extras.video.url: an https link", "extras.links: at most 5"]);
    for (const href of ["https://example.com", "course/track-cpp", "practice?topic=dp"]) expect(catalogHrefOk(href), href).toBe(true);
    for (const href of ["http://example.com", "data:text/html,x", "//evil.example", "https://user:pw@example.com", ""]) expect(catalogHrefOk(href), href).toBe(false);
  });

  it("serves a node's text in the reading language where it has it, and flags a missing Hinglish", () => {
    const node = { textLanguage: "en" as const, title: "DSA in C++", subtitle: "Arrays to DP", body: "About", translations: { "hi-Latn": { title: "DSA, C++ me" } } };
    expect(catalogText(node, "hi-Latn")).toEqual({ title: "DSA, C++ me", subtitle: "Arrays to DP", body: "About", faq: [], textLanguage: "hi-Latn", textLanguages: ["en", "hi-Latn"] });
    expect(catalogText(node, "en").title).toBe("DSA in C++");
    expect(catalogText(node, null).textLanguage).toBe("en");
    expect(catalogText({ ...node, translations: {} }, "hi-Latn").textLanguage).toBe("en");
    expect(catalogMissingLanguages(node)).toEqual([]);
    expect(catalogMissingLanguages({ ...node, translations: {} })).toEqual(["hi-Latn"]);
    expect(catalogMissingLanguages({ textLanguage: "hi-Latn", title: "x", translations: {} })).toEqual([]);
  });
});

describe("the built-in launch catalog (learn-catalog-default.ts)", () => {
  const nodes = LAUNCH_CATALOG.nodes;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const courses = nodes.filter((n) => n.kind === "course");

  it("is what scripts/learn-launch-course.mjs makes from the curriculum (run it again after a change)", async () => {
    const script = (await import(new URL("../../../scripts/learn-launch-course.mjs", import.meta.url).href)) as { launchCatalogSource: (c: unknown) => string };
    expect(readFileSync(join(__dirname, "learn-catalog-default.ts"), "utf8")).toBe(script.launchCatalogSource(curriculum));
    expect(browser.LAUNCH_CATALOG).toBe(LAUNCH_CATALOG);
  });

  it("has the eight launch courses with today's ids as slugs, their code and their stage ranges, then the tracks of their own, and one default", () => {
    expect(courses.map((c) => [c.slug, (c.meta as { group: string }).group, (c.meta as { codeLang: string }).codeLang, (c.source as { from: string }).from, (c.source as { to: string }).to])).toEqual([
      ["track-cpp", "track", "cpp", "S0", "S13"],
      ["track-java", "track", "java", "S0", "S13"],
      ["cpp", "lang", "cpp", "S0", "S3"],
      ["java", "lang", "java", "S0", "S3"],
      ["dsa-cpp", "dsa", "cpp", "S4", "S8"],
      ["dsa-java", "dsa", "java", "S4", "S8"],
      ["cp-cpp", "cp", "cpp", "S9", "S13"],
      ["cp-java", "cp", "java", "S9", "S13"],
      ["learn-c", "lang", "c", null, null],
      ["learn-cpp", "lang", "cpp", null, null],
      ["learn-java", "lang", "java", null, null],
      ["learn-python", "lang", "python", null, null],
      ["learn-javascript", "lang", "javascript", null, null],
      ["interview-patterns", "dsa", null, null, null],
      ["interview-classics", "dsa", null, null, null],
      ["sql", "sql", null, null, null],
      ["maths-for-cp", "maths", null, null, null],
      ["learn-numpy", "data", "python", null, null],
      ["learn-pandas", "data", "python", null, null],
      ["concurrency", "systems", null, null, null],
      ["learn-shell", "systems", null, null, null],
      ...Array.from({ length: 15 }, (_, i) => [`ml-m${i}`, "ml", "python", null, null]),
    ]);
    expect(courses.filter((c) => (c.meta as { default: boolean }).default).map((c) => c.slug)).toEqual(["track-cpp"]);
    // The patterns course is a study plan's track: it only reuses problems (learn-plans.ts).
    for (const c of courses) expect((c.source as { track: string }).track).toBe((c.source as { from: string | null }).from !== null ? "dsa-cp" : c.slug === "interview-patterns" ? "plan-interview-patterns" : c.slug);
  });

  it("has Machine Learning and AI as one path of fifteen parts, in the tracks' order with their titles, and no line with a count", () => {
    const { tracks } = JSON.parse(readFileSync(join(ROOT, "docs/content/curriculum/language-tracks.json"), "utf8")) as { readonly tracks: readonly { readonly slug: string; readonly family?: string; readonly title: string; readonly title_hg: string }[] };
    const parts = courses.filter((c) => (c.meta as { group: string }).group === "ml").sort((a, b) => a.position - b.position);
    expect(parts.map((c) => [c.slug, c.title, c.translations["hi-Latn"]?.title])).toEqual(tracks.filter((t) => t.family === "ml").map((t) => [t.slug, t.title, t.title_hg]));
    expect(parts.map((c) => (c.meta as { label: string }).label)).toEqual(parts.map((_, i) => `ML · ${i + 1}`));
    for (const c of parts) {
      expect(c.subtitle, c.slug!).not.toMatch(/\d+ (problems|questions)/);
      expect(c.translations["hi-Latn"]?.subtitle, c.slug!).not.toMatch(/\d+ sawaal/);
    }
  });

  it("gives each course a section per stage of its range, titled in English with the curriculum's Hinglish", () => {
    const stages = curriculum.levels.map((l) => l.id);
    for (const c of courses) {
      const source = c.source as { from: string; to: string };
      if (source.from === null) continue;
      const sections = nodes.filter((n) => n.parentId === c.id).sort((a, b) => a.position - b.position);
      expect(sections.map((s) => (s.source as { stage: string }).stage), c.slug!).toEqual(stages.slice(stages.indexOf(source.from), stages.indexOf(source.to) + 1));
      for (const s of sections) expect(s.translations["hi-Latn"]?.title).toBe(curriculum.levels.find((l) => l.id === (s.source as { stage: string }).stage)!.title);
    }
    expect(nodes.filter((n) => n.kind === "section")).toHaveLength(14 + 14 + 4 + 4 + 5 + 5 + 5 + 5 + 14);
    const sheet = nodes.find((n) => n.kind === "sheet")!;
    expect(nodes.filter((n) => n.parentId === sheet.id).map((s) => (s.source as { stage: string }).stage)).toEqual(stages);
  });

  it("is a right tree: every node passes the checks under its parent, slugs are unique per kind, cards point at courses and sheets", () => {
    for (const n of nodes) {
      const parent = n.parentId === null ? null : byId.get(n.parentId);
      expect(parent, n.id).not.toBeUndefined();
      expect(catalogNodeProblems(n, parent?.kind ?? null), n.id).toEqual([]);
      expect(n.published).toBe(true);
      expect(n.id.length).toBeLessThanOrEqual(64);
    }
    const slugs = nodes.filter((n) => n.slug !== null).map((n) => `${n.kind}:${n.slug}`);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(nodes.map((n) => n.id)).size).toBe(nodes.length);
    for (const card of LAUNCH_CATALOG.cards) {
      expect(byId.get(card.stepId)?.kind).toBe("step");
      expect(["course", "sheet"]).toContain(byId.get(card.targetId!)?.kind);
    }
    expect(nodes.find((n) => n.kind === "sheet")).toMatchObject({ slug: "dsa-cp", source: { type: "track", track: "dsa-cp", from: null, to: null } });
    expect(nodes.find((n) => n.kind === "hub")?.slug).toBe("learn");
    expect(nodes.find((n) => n.kind === "roadmap")?.slug).toBe("dsa-cp");
  });

  it("is in English and Hinglish only, never Devanagari, and names its language-only chapters from the curriculum", () => {
    expect(DEVANAGARI.test(JSON.stringify(LAUNCH_CATALOG))).toBe(false);
    for (const n of nodes) {
      expect(n.textLanguage).toBe("en");
      expect(catalogMissingLanguages({ ...n, translations: n.translations }), n.id).toEqual([]);
    }
    const chapters = new Set(curriculum.levels.flatMap((l) => l.modules.flatMap((m) => m.chapters.map((c) => c.slug))));
    expect(Object.keys(LAUNCH_CATALOG.langOnly).sort()).toEqual(["cpp-for-java-learners", "cpp-interview-deep-dive", "java-for-cpp-learners", "java-interview-deep-dive"]);
    for (const slug of Object.keys(LAUNCH_CATALOG.langOnly)) expect(chapters.has(slug), slug).toBe(true);
  });
});
