import {
  CATALOG_SLUG,
  catalogMissingLanguages,
  catalogText,
  LAUNCH_CATALOG,
  readCatalogItemExtras,
  readCatalogMeta,
  readCatalogSource,
  readCatalogTranslations,
  readCatalogWidget,
  sheetTier,
  type BuiltInNode,
  type CatalogCodeLang,
  type CatalogIndex,
  type CatalogStats,
  type CourseCard,
  type CourseDetail,
  type CourseSection,
  type HubView,
  type OrgId,
  type SheetCard,
  type SheetItem,
  type SheetSection,
  type SheetView,
  type StaffCatalog,
  type StaffNode,
  type StepCard,
  type TextLanguage,
} from "@parikshaa/core";
import type { Learner, LearnCatalogStore, PracticeSite } from "@parikshaa/store";
import { practiceStaff } from "@parikshaa/store";
import { CURRICULA } from "./content/curricula.js";
import { PracticeError } from "./practice.js";
import type { ItemView, PrepService } from "./prep.js";

/**
 * Learn's catalog (TUF-PARITY-PLAN §4 TP1, migration 0099; @parikshaa/core learn-catalog.ts): the Courses page and its
 * hubs, roadmaps, courses and sheets, as a learner reads them, and the console's read of the tree.
 *
 * A course or a sheet filled from a track is laid out from that track's view (`PrepService.track`, the learner's
 * standing and Plus locks included), its modules placed in stages by their first lesson that is a curriculum chapter
 * (web courses.ts `courseModules`, the same rule), and its items those of its code language. Every number is counted
 * from what is published; a course with nothing published is not `live`, and Learn does not list it.
 *
 * Seam (S0b): every site is served the built-in launch catalog (learn-catalog-default.ts); the hub's public counts
 * are null and a sheet's `online` is null. Lane L1 serves an organisation's own rows once it has any, and writes them.
 */

/** A node as the service reads it: the built-in's or a row's. */
type Node = Pick<StaffNode, "id" | "kind" | "parentId" | "slug" | "position" | "textLanguage" | "title" | "subtitle" | "body" | "translations" | "meta" | "source" | "published">;

interface Tree {
  readonly nodes: readonly Node[];
  readonly cards: readonly { readonly stepId: string; readonly position: number; readonly targetId: string | null; readonly widget: unknown }[];
  readonly items: readonly { readonly nodeId: string; readonly position: number; readonly problemId: string | null; readonly lessonId: string | null; readonly tier: number | null; readonly extras: unknown }[];
  readonly langOnly: Readonly<Record<string, CatalogCodeLang>>;
}

type TrackView = Awaited<ReturnType<PrepService["track"]>>;
type Item = TrackView["modules"][number]["items"][number] & Pick<ItemView, "quiz">;

interface Reading {
  readonly textLang?: TextLanguage | undefined;
  /** A sheet's code language as the learner asks it (`?lang=`): a course keeps its own. */
  readonly codeLang?: CatalogCodeLang | undefined;
}

interface Stage {
  readonly id: string;
  readonly chapters: readonly string[];
  readonly modules: readonly string[];
}

const stagesOf = (track: string): readonly Stage[] =>
  (CURRICULA[track]?.stages ?? []).map((s) => ({ id: s.id, chapters: s.modules.flatMap((m) => m.chapters), modules: s.modules.map((m) => m.slug) }));

/** Whether a course in `lang` shows an item: a lesson always, a problem offered in `lang` or naming no language. */
const inLanguage = (item: Item, lang: CatalogCodeLang | null) => lang === null || item.kind === "lesson" || item.languages.length === 0 || item.languages.includes(lang);

/** A module's items in `lang`: its language's problems, and no chapter written in another language (its lesson and the problems after it). */
function itemsIn(items: readonly Item[], lang: CatalogCodeLang | null, langOnly: Tree["langOnly"]): readonly Item[] {
  if (lang === null) return items;
  const out: Item[] = [];
  let skipping = false;
  for (const item of items) {
    if (item.kind === "lesson") skipping = (langOnly[item.slug] ?? lang) !== lang;
    if (!skipping && inLanguage(item, lang)) out.push(item);
  }
  return out;
}

export interface PlacedModule {
  readonly title: string;
  /** Its stage's index in the curriculum; null when none of its lessons is a curriculum chapter. */
  readonly stage: number | null;
  readonly items: readonly Item[];
}

/**
 * The track's modules a course holds, in the curriculum's order (web courses.ts `courseModules`): a module is placed
 * by its first lesson that is a curriculum chapter; one outside [from, to] is left out; one that cannot be placed
 * shows only in a course of every stage (or one with no range); a module left with no item is left out.
 */
export function placeModules(view: TrackView | null, stages: readonly Stage[], range: readonly [number, number] | null, lang: CatalogCodeLang | null, langOnly: Tree["langOnly"]): readonly PlacedModule[] {
  const at = new Map(stages.flatMap((s, stage) => s.chapters.map((slug) => [slug, stage] as const)).map(([slug, stage], i) => [slug, { stage, at: i }]));
  const [from, to] = range ?? [0, Math.max(0, stages.length - 1)];
  const everyStage = range === null || (from === 0 && to === stages.length - 1);
  const placed: { module: PlacedModule; at: number; index: number }[] = [];
  const other: PlacedModule[] = [];
  (view?.modules ?? []).forEach((m, index) => {
    const place = (m.items as readonly Item[]).flatMap((item) => (item.kind === "lesson" ? (at.get(item.slug) ?? []) : []))[0];
    if (place === undefined ? !everyStage : place.stage < from || place.stage > to) return;
    const items = itemsIn(m.items as readonly Item[], lang, langOnly);
    if (items.length === 0) return;
    const module: PlacedModule = { title: m.title, stage: place?.stage ?? null, items };
    if (place === undefined) other.push(module);
    else placed.push({ module, at: place.at, index });
  });
  placed.sort((a, b) => a.at - b.at || a.index - b.index);
  return [...placed.map((p) => p.module), ...other];
}

const BUILT_IN: Tree = {
  nodes: LAUNCH_CATALOG.nodes,
  cards: LAUNCH_CATALOG.cards,
  items: [],
  langOnly: LAUNCH_CATALOG.langOnly,
};

export interface LearnCatalogOptions {
  readonly prep: PrepService;
  readonly store: LearnCatalogStore;
}

export class LearnCatalog {
  readonly #prep: PrepService;
  readonly #store: LearnCatalogStore;

  constructor(options: LearnCatalogOptions) {
    this.#prep = options.prep;
    this.#store = options.store;
  }

  /** The catalog a site's learners read. Seam: the built-in one for every site (lane L1: the site's rows once it has any). */
  async #tree(_site: PracticeSite): Promise<Tree> {
    return BUILT_IN;
  }

  /** The track views a request needs, each read once (null: no such track published). */
  #tracks(site: PracticeSite, learner: Learner | null, reading: Reading) {
    const views = new Map<string, Promise<TrackView | null>>();
    return (slug: string): Promise<TrackView | null> => {
      let view = views.get(slug);
      if (view === undefined) {
        view = this.#prep.track(site, slug, learner, reading.textLang === undefined ? {} : { textLang: reading.textLang }).catch((error: unknown) => {
          if (error instanceof PracticeError && error.code === "not_found") return null;
          throw error;
        });
        views.set(slug, view);
      }
      return view;
    };
  }

  /**
   * The code language a course or a sheet shows its items in. A course: its own (null: every language). A sheet: the
   * one asked (`?lang=`), else its own, else the default course's, so a track's language variants (a C++ and a Java
   * exercise of one chapter, a chapter written for one language) are never both in it and its total can be finished.
   */
  #codeLang(node: Node, tree: Tree, reading: Reading): CatalogCodeLang | null {
    const own = readCatalogMeta("course", node.meta).codeLang;
    if (node.kind !== "sheet") return own;
    const fallback = tree.nodes.find((n) => n.published && n.kind === "course" && readCatalogMeta("course", n.meta).default);
    return reading.codeLang ?? own ?? (fallback === undefined ? null : readCatalogMeta("course", fallback.meta).codeLang);
  }

  /** A course's or a sheet's modules and items, from its track, in its code language (`#codeLang`). */
  async #filled(node: Node, tree: Tree, track: (slug: string) => Promise<TrackView | null>, reading: Reading) {
    const source = readCatalogSource(node.kind as "course", node.source);
    const meta = readCatalogMeta("course", node.meta);
    if (source === null) return { source, meta, stages: [] as readonly Stage[], range: null, modules: [] as readonly PlacedModule[] };
    const stages = stagesOf(source.track);
    const index = (id: string | null) => (id === null ? -1 : stages.findIndex((s) => s.id === id));
    const range: readonly [number, number] | null = source.from === null || index(source.from) < 0 || index(source.to) < 0 ? null : [index(source.from), index(source.to)];
    const modules = placeModules(await track(source.track), stages, range, this.#codeLang(node, tree, reading), tree.langOnly);
    return { source, meta, stages, range, modules };
  }

  async #card(node: Node, tree: Tree, track: (slug: string) => Promise<TrackView | null>, learner: Learner | null, reading: Reading): Promise<CourseCard | SheetCard> {
    const { source, meta, modules } = await this.#filled(node, tree, track, reading);
    const items = modules.flatMap((m) => m.items);
    const sections = tree.nodes.filter((n) => n.parentId === node.id && n.kind === "section").length;
    const stats: CatalogStats = {
      sections,
      modules: modules.length,
      lessons: items.filter((i) => i.kind === "lesson").length,
      problems: items.filter((i) => i.kind === "problem").length,
      quizzes: items.reduce((n, i) => n + (i.quiz ?? 0), 0),
      minutes: meta.stats.minutes ?? items.reduce((n, i) => n + i.estMinutes, 0),
    };
    const text = catalogText({ ...node, translations: readCatalogTranslations(node.translations, node.textLanguage) }, reading.textLang ?? null);
    const base = {
      slug: node.slug!,
      title: text.title,
      subtitle: text.subtitle,
      group: meta.group,
      codeLang: this.#codeLang(node, tree, reading),
      tone: meta.tone,
      motif: meta.motif,
      label: meta.label,
      badge: meta.badge,
      track: source?.track ?? null,
      stats,
      progress: learner === null ? null : { done: items.filter((i) => i.status === "done").length, total: items.length },
      live: items.length > 0,
      textLanguage: text.textLanguage,
      textLanguages: text.textLanguages,
      pinnable: meta.pinnable,
    };
    return node.kind === "course" ? { ...base, kind: "course", from: source?.from ?? null, to: source?.to ?? null, default: meta.default } : { ...base, kind: "sheet" };
  }

  #find(tree: Tree, kind: string, slug: string): Node {
    const node = CATALOG_SLUG.test(slug) ? tree.nodes.find((n) => n.kind === kind && n.slug === slug && n.published) : undefined;
    if (node === undefined) throw new PracticeError("not_found", `No such ${kind}`);
    return node;
  }

  /** GET /practice/:site/catalog: hubs, every course and sheet (live or not: Learn lists the live ones), the default. */
  async index(site: PracticeSite, learner: Learner | null, reading: Reading = {}): Promise<CatalogIndex> {
    const tree = await this.#tree(site);
    const track = this.#tracks(site, learner, reading);
    const published = tree.nodes.filter((n) => n.published);
    const ordered = (kind: string) => published.filter((n) => n.kind === kind && n.parentId === null).sort((a, b) => a.position - b.position);
    const [courses, sheets] = await Promise.all([
      Promise.all(ordered("course").map((n) => this.#card(n, tree, track, learner, reading) as Promise<CourseCard>)),
      Promise.all(ordered("sheet").map((n) => this.#card(n, tree, track, learner, reading) as Promise<SheetCard>)),
    ]);
    const hubs = ordered("hub").map((hub) => {
      const text = catalogText({ ...hub, translations: readCatalogTranslations(hub.translations, hub.textLanguage) }, reading.textLang ?? null);
      return { slug: hub.slug!, title: text.title, subtitle: text.subtitle, roadmaps: this.#roadmaps(tree, hub, reading) };
    });
    return { hubs, courses, sheets, default: courses.find((c) => c.default)?.slug ?? null };
  }

  #roadmaps(tree: Tree, hub: Node, reading: Reading) {
    return tree.nodes
      .filter((n) => n.published && n.kind === "roadmap" && n.parentId === hub.id)
      .sort((a, b) => a.position - b.position)
      .map((r) => ({ slug: r.slug!, title: catalogText({ ...r, translations: readCatalogTranslations(r.translations, r.textLanguage) }, reading.textLang ?? null).title }));
  }

  /** GET /practice/:site/catalog/hubs/:hub?roadmap=: its tabs and one roadmap's timeline. Counts: null (seam; lane L1/L5a count them through the floor). */
  async hub(site: PracticeSite, slug: string, roadmapSlug: string | undefined, learner: Learner | null, reading: Reading = {}): Promise<HubView> {
    const tree = await this.#tree(site);
    const hub = this.#find(tree, "hub", slug);
    const track = this.#tracks(site, learner, reading);
    const roadmaps = this.#roadmaps(tree, hub, reading);
    const chosen = tree.nodes.find((n) => n.published && n.kind === "roadmap" && n.parentId === hub.id && n.slug === (roadmapSlug ?? roadmaps[0]?.slug));
    if (roadmapSlug !== undefined && chosen === undefined) throw new PracticeError("not_found", "No such roadmap");
    const text = (n: Node) => catalogText({ ...n, translations: readCatalogTranslations(n.translations, n.textLanguage) }, reading.textLang ?? null);
    const byId = new Map(tree.nodes.filter((n) => n.published).map((n) => [n.id, n]));
    const steps =
      chosen === undefined
        ? []
        : await Promise.all(
            tree.nodes
              .filter((n) => n.published && n.kind === "step" && n.parentId === chosen.id)
              .sort((a, b) => a.position - b.position)
              .map(async (step) => {
                const meta = readCatalogMeta("step", step.meta);
                const cards: StepCard[] = [];
                for (const card of tree.cards.filter((c) => c.stepId === step.id).sort((a, b) => a.position - b.position)) {
                  if (card.targetId !== null) {
                    const target = byId.get(card.targetId);
                    if (target !== undefined && (target.kind === "course" || target.kind === "sheet")) cards.push(await this.#card(target, tree, track, learner, reading));
                  } else {
                    const widget = readCatalogWidget(card.widget);
                    if (widget !== null) cards.push({ kind: "widget", widget });
                  }
                }
                const t = text(step);
                return { id: step.id, title: t.title, subtitle: t.subtitle, optional: meta.optional, badge: meta.badge, cards };
              }),
          );
    const h = text(hub);
    return {
      hub: { slug: hub.slug!, title: h.title, subtitle: h.subtitle, textLanguage: h.textLanguage },
      roadmaps,
      roadmap: chosen === undefined ? null : { slug: chosen.slug!, title: text(chosen).title, subtitle: text(chosen).subtitle, steps },
      counts: { learners: null, problems: null, lessons: null },
    };
  }

  /** GET /practice/:site/catalog/courses/:slug: its card, About, FAQ and sections with the chapters they plan. */
  async course(site: PracticeSite, slug: string, learner: Learner | null, reading: Reading = {}): Promise<CourseDetail> {
    const tree = await this.#tree(site);
    const node = this.#find(tree, "course", slug);
    const track = this.#tracks(site, learner, reading);
    const card = (await this.#card(node, tree, track, learner, reading)) as CourseCard;
    const meta = readCatalogMeta("course", node.meta);
    const source = readCatalogSource("course", node.source);
    const stages = source === null ? [] : stagesOf(source.track);
    const lang = meta.codeLang;
    const sections: CourseSection[] = tree.nodes
      .filter((n) => n.published && n.kind === "section" && n.parentId === node.id)
      .sort((a, b) => a.position - b.position)
      .map((s) => {
        const src = readCatalogSource("section", s.source);
        const stage = src !== null && "stage" in src ? stages.find((x) => x.id === src.stage) : undefined;
        return {
          id: s.id,
          stage: stage?.id ?? null,
          title: catalogText({ ...s, translations: readCatalogTranslations(s.translations, s.textLanguage) }, reading.textLang ?? null).title,
          plannedChapters: (stage?.chapters ?? []).filter((c) => lang === null || (tree.langOnly[c] ?? lang) === lang),
          modules: stage?.modules ?? [],
        };
      });
    const text = catalogText({ ...node, faq: meta.faq, translations: readCatalogTranslations(node.translations, node.textLanguage) }, reading.textLang ?? null);
    return { ...card, body: text.body, faq: text.faq, sections, langOnly: tree.langOnly };
  }

  /** GET /practice/:site/catalog/sheets/:slug: sections (stages) of sub-sections (modules) of items, levels, next. */
  async sheet(site: PracticeSite, slug: string, learner: Learner | null, reading: Reading = {}): Promise<SheetView> {
    const tree = await this.#tree(site);
    const node = this.#find(tree, "sheet", slug);
    const track = this.#tracks(site, learner, reading);
    const card = (await this.#card(node, tree, track, learner, reading)) as SheetCard;
    const meta = readCatalogMeta("sheet", node.meta);
    const { modules, stages } = await this.#filled(node, tree, track, reading);
    const itemOf = (i: Item): SheetItem => ({
      kind: i.kind,
      slug: i.slug,
      title: i.title,
      difficulty: i.difficulty,
      estMinutes: i.estMinutes,
      status: i.status,
      locked: i.locked,
      languages: i.languages,
      quiz: i.quiz ?? 0,
      tier: sheetTier({ tier: null, difficulty: i.difficulty }, meta.levels),
      extras: readCatalogItemExtras(null),
    });
    const tally = (items: readonly { status: string | null }[]) => ({ done: items.filter((i) => i.status === "done").length, total: items.length });
    const subsectionsOf = (list: readonly PlacedModule[], prefix: string) =>
      list.map((m, k) => {
        const items = m.items.map(itemOf);
        return { id: `${prefix}-m${k + 1}`, title: m.title, ...tally(items), items };
      });
    const text = (n: Node) => catalogText({ ...n, translations: readCatalogTranslations(n.translations, n.textLanguage) }, reading.textLang ?? null);
    const sectionNodes = tree.nodes.filter((n) => n.published && n.kind === "section" && n.parentId === node.id).sort((a, b) => a.position - b.position);
    const sections: SheetSection[] = [];
    for (const s of sectionNodes) {
      const src = readCatalogSource("section", s.source);
      const index = src !== null && "stage" in src ? stages.findIndex((x) => x.id === src.stage) : -1;
      const subsections = subsectionsOf(index < 0 ? [] : modules.filter((m) => m.stage === index), s.id);
      if (subsections.length === 0) continue;
      sections.push({ id: s.id, title: text(s).title, ...tally(subsections.flatMap((x) => x.items)), subsections });
    }
    // Modules in no section's stage: one more section at the end.
    const shown = new Set(sectionNodes.flatMap((s) => {
      const src = readCatalogSource("section", s.source);
      return src !== null && "stage" in src ? [stages.findIndex((x) => x.id === src.stage)] : [];
    }));
    const rest = subsectionsOf(modules.filter((m) => m.stage === null || !shown.has(m.stage)), `${node.id}-more`);
    if (rest.length > 0) sections.push({ id: `${node.id}-more`, title: "More", ...tally(rest.flatMap((x) => x.items)), subsections: rest });
    const items = sections.flatMap((s) => s.subsections.flatMap((x) => x.items));
    const next = learner === null ? undefined : items.find((i) => i.status !== "done" && !i.locked);
    const t = catalogText({ ...node, faq: meta.faq, translations: readCatalogTranslations(node.translations, node.textLanguage) }, reading.textLang ?? null);
    return {
      ...card,
      body: t.body,
      faq: t.faq,
      opening: meta.opening,
      // Every item with a tier (each problem; a lesson only by its own override): a level's count is what it lists.
      levels: meta.levels.map((l) => ({ tier: l.tier, label: l.label, ...tally(items.filter((i) => i.tier === l.tier)) })),
      sections,
      online: null,
      next: next === undefined ? null : { kind: next.kind, slug: next.slug, title: next.title },
    };
  }

  /**
   * GET /practice-admin/catalog: the whole tree, with each node's missing content language. A site with no rows
   * gets the built-in catalog (`builtIn`, version 0: the console offers to copy it).
   */
  async staffTree(orgId: OrgId): Promise<StaffCatalog> {
    const stored = await this.#store.tree(practiceStaff(orgId));
    if (stored.nodes.length === 0) {
      const nodes = LAUNCH_CATALOG.nodes.map((n: BuiltInNode): StaffNode => ({ ...n, version: 0, updatedBy: "built-in", updatedAt: new Date(0).toISOString() }));
      return { nodes, cards: LAUNCH_CATALOG.cards, items: [], missing: missingOf(nodes), builtIn: true };
    }
    const nodes = stored.nodes.map(
      (n): StaffNode => ({
        ...n,
        kind: n.kind as StaffNode["kind"],
        textLanguage: n.textLanguage as TextLanguage,
        translations: readCatalogTranslations(n.translations, n.textLanguage as TextLanguage),
        meta: (n.meta ?? {}) as Record<string, unknown>,
        source: (n.source ?? null) as Record<string, unknown> | null,
      }),
    );
    return {
      nodes,
      cards: stored.cards.map((c) => ({ ...c, widget: c.widget === null ? null : readCatalogWidget(c.widget) })),
      items: stored.items.map((i) => ({ ...i, tier: (i.tier ?? null) as 1 | 2 | 3 | null, extras: readCatalogItemExtras(i.extras) })),
      missing: missingOf(nodes),
      builtIn: false,
    };
  }

  // ---- TP1 L1 ----
  // ---- end L1 ----
}

const missingOf = (nodes: readonly StaffNode[]) => Object.fromEntries(nodes.flatMap((n) => (catalogMissingLanguages(n).length === 0 ? [] : [[n.id, catalogMissingLanguages(n)]])));
