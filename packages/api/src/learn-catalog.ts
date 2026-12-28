import { randomUUID } from "node:crypto";
import {
  isPlanGroup,
  CATALOG_AUDIT,
  CATALOG_LIMITS,
  CATALOG_PARENTS,
  CATALOG_PERMISSIONS,
  CATALOG_SLUG,
  catalogMissingLanguages,
  catalogNodeProblems,
  catalogText,
  LAUNCH_CATALOG,
  readCatalogItemExtras,
  readCatalogMeta,
  readCatalogSource,
  readCatalogTranslations,
  readCatalogWidget,
  sheetTier,
  SLUG_KINDS,
  socialProof,
  type BuiltInNode,
  type CatalogCounts,
  type CatalogItemExtras,
  type CatalogKind,
  type LearnConfig,
  type CatalogCodeLang,
  type CatalogIndex,
  type CatalogStats,
  type ChapterStep,
  topicToRead,
  type ChapterView,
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
import type { CatalogItemRow, CatalogNodeRow, Learner, LearnCatalogStore, PracticeSite, StoredCatalogNode } from "@parikshaa/store";
import { CatalogItemMissing, CatalogMoveCycle, CatalogNodeMissing, CatalogOrderWrong, CatalogSlugTaken, practiceLearner, practiceStaff } from "@parikshaa/store";
import { CURRICULA, type CurriculumModule } from "./content/curricula.js";
import { OUTLINES } from "./content/outlines.js";
import { istDay, PracticeError } from "./practice.js";
import type { ItemView, PrepService } from "./prep.js";
import { refusalOf, type Actor, type Permission, type Refusal } from "./staff-auth.js";

/**
 * Learn's catalog (TUF-PARITY-PLAN §4 TP1, migration 0099; @parikshaa/core learn-catalog.ts): the Courses page and its
 * hubs, roadmaps, courses and sheets, as a learner reads them, and the console's read of the tree.
 *
 * A course or a sheet filled from a track is laid out from that track's view (`PrepService.track`, the learner's
 * standing and Plus locks included), its modules placed in stages by their first lesson that is a curriculum chapter,
 * else as the curriculum's module of their title (web courses.ts `courseModules`, the same rule), and its items those
 * of its code language. Every number is counted from what is published; a course with nothing published is not `live`,
 * and Learn does not list it.
 *
 * A chapter whose lesson is not published yet has its outline (content/outlines.ts): its title with the course, what it
 * will teach on its own page (`chapter`), at the address its lesson will have. It is never a lesson: no item, no
 * number, no progress counts it. Only on a site that publishes the course's track: another has no such lesson coming.
 *
 * A site with no catalog rows is served the built-in launch catalog (learn-catalog-default.ts), exactly what Learn
 * showed before; once it has rows (the console's "Use the launch courses" copies the built-in one in), those, and only
 * what is published under published parents. A hand-filled course or sheet (no `source`) lists the items picked for
 * its sections and sub-sections. The hub's counts and a sheet's `online` are real, through the site's floor
 * (learn-config `socialProof`): null below it, never made up.
 *
 * The console's writes (map-catalog §3.4): `content:edit` makes and changes what learners do not see yet;
 * `content:publish` (two-step sign-in) publishes, and changes, reorders or moves anything they do; `content:delete`
 * deletes. Each write carries the version it read and goes to the audit log.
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
/** A request's track views by slug, and every published track's slug. */
type Tracks = ((slug: string) => Promise<TrackView | null>) & { readonly slugs: () => Promise<readonly string[]> };
type Item = TrackView["modules"][number]["items"][number] & Pick<ItemView, "quiz" | "chapter" | "topic" | "doneOn">;

/**
 * What Learn counts (owner, 17 Dec 2026): a lesson, and a code problem. An MCQ (or numeric) problem is a quiz: it
 * shows and can be done, but never counts as a problem, nor in a course's or a sheet's done-of-total.
 */
export const isCodeProblem = (i: { readonly kind: string; readonly languages: readonly string[] }): boolean => i.kind === "problem" && i.languages.length > 0;
export const countsToward = (i: { readonly kind: string; readonly languages: readonly string[] }): boolean => i.kind === "lesson" || isCodeProblem(i);
/** Done of total, as it counts everywhere a learner reads one. */
export function progressOf(items: readonly { readonly kind: string; readonly languages: readonly string[]; readonly status: string | null }[]): { readonly done: number; readonly total: number } {
  const counted = items.filter(countsToward);
  return { done: counted.filter((i) => i.status === "done").length, total: counted.length };
}

interface Reading {
  readonly textLang?: TextLanguage | undefined;
  /** A sheet's code language as the learner asks it (`?lang=`): a course keeps its own. */
  readonly codeLang?: CatalogCodeLang | undefined;
}

interface Stage {
  readonly id: string;
  readonly chapters: readonly string[];
  readonly modules: readonly CurriculumModule[];
}

const stagesOf = (track: string): readonly Stage[] =>
  (CURRICULA[track]?.stages ?? []).map((s) => ({ id: s.id, chapters: s.modules.flatMap((m) => m.chapters), modules: s.modules }));

/** Whether a course in `lang` has a chapter: not one written in another language. */
const chapterIn = (chapter: string, lang: CatalogCodeLang | null, langOnly: Tree["langOnly"]) => lang === null || (langOnly[chapter] ?? lang) === lang;

/** The chapters whose lesson the site has published, each with its item. */
const lessonsOf = (view: TrackView | null): ReadonlyMap<string, Item> =>
  new Map((view?.modules ?? []).flatMap((m) => (m.items as readonly Item[]).flatMap((i) => (i.kind === "lesson" ? [[i.slug, i] as const] : []))));

/** A chapter still to come, as the course lists it: with an outline, and no lesson published. */
const isToCome = (chapter: string, written: ReadonlyMap<string, Item>) => OUTLINES[chapter] !== undefined && !written.has(chapter);

/** Whether a course in `lang` shows an item: a lesson always, a problem offered in `lang` or naming no language. */
const inLanguage = (item: Item, lang: CatalogCodeLang | null) => lang === null || item.kind === "lesson" || item.languages.length === 0 || item.languages.includes(lang);

/** A module's items in `lang`: its language's problems, and no chapter written in another language (its lesson and its problems). */
function itemsIn(items: readonly Item[], lang: CatalogCodeLang | null, langOnly: Tree["langOnly"]): readonly Item[] {
  if (lang === null) return items;
  const out: Item[] = [];
  let skipping = false;
  for (const item of items) {
    const chapter = item.kind === "lesson" ? item.slug : item.chapter;
    if (chapter !== undefined) skipping = !chapterIn(chapter, lang, langOnly);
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
 * by its first lesson that is a curriculum chapter, else where the curriculum has it (`slug`); one outside [from, to] is left out; one that cannot be placed
 * shows only in a course of every stage (or one with no range); a module left with no item is left out.
 */
export function placeModules(view: TrackView | null, stages: readonly Stage[], range: readonly [number, number] | null, lang: CatalogCodeLang | null, langOnly: Tree["langOnly"]): readonly PlacedModule[] {
  const at = new Map(stages.flatMap((s, stage) => s.chapters.map((slug) => [slug, stage] as const)).map(([slug, stage], i) => [slug, { stage, at: i }]));
  const starts = new Map(stages.flatMap((s) => s.modules.map((m) => [m.slug, at.get(m.chapters[0] ?? "")] as const)));
  const [from, to] = range ?? [0, Math.max(0, stages.length - 1)];
  const everyStage = range === null || (from === 0 && to === stages.length - 1);
  const placed: { module: PlacedModule; at: number; index: number }[] = [];
  const other: PlacedModule[] = [];
  (view?.modules ?? []).forEach((m, index) => {
    const place = (m.items as readonly Item[]).flatMap((item) => (item.kind === "lesson" ? (at.get(item.slug) ?? []) : []))[0] ?? (m.slug === undefined ? undefined : starts.get(m.slug));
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

  /** The catalog a site's learners read: its rows once it has any, else the built-in one. */
  #tree(site: PracticeSite): Promise<Tree> {
    return this.#rows(site);
  }

  /** The track views a request needs (null: no such track published), each made once, all from one read of the site's tracks. */
  #tracks(site: PracticeSite, learner: Learner | null, reading: Reading): Tracks {
    let reader: ReturnType<PrepService["trackReader"]> | undefined;
    const read = () => (reader ??= this.#prep.trackReader(site, learner, reading.textLang === undefined ? {} : { textLang: reading.textLang }));
    const views = new Map<string, TrackView | null>();
    const view = async (slug: string): Promise<TrackView | null> => {
      const { track } = await read();
      if (!views.has(slug)) views.set(slug, track(slug));
      return views.get(slug)!;
    };
    return Object.assign(view, { slugs: async () => (await read()).slugs });
  }

  /**
   * The code language a course or a sheet shows its items in. A course: its own (null: every language). A sheet: the
   * one asked (`?lang=`), else its own, else the default course's, so a track's language variants (a C++ and a Java
   * exercise of one chapter, a chapter written for one language) are never both in it and its total can be finished.
   */
  #codeLang(node: Node, tree: Tree, reading: Reading): CatalogCodeLang | null {
    const own = readCatalogMeta("course", node.meta).codeLang;
    // A study plan is a list of its own, whatever its problems are written in.
    if (node.kind !== "sheet" || isPlanGroup(readCatalogMeta("course", node.meta).group)) return own;
    const fallback = tree.nodes.find((n) => n.published && n.kind === "course" && readCatalogMeta("course", n.meta).default);
    return reading.codeLang ?? own ?? (fallback === undefined ? null : readCatalogMeta("course", fallback.meta).codeLang);
  }

  /**
   * A course's or a sheet's modules and items: from its track, in its code language (`#codeLang`); or, filled by hand,
   * its sections' lists (`manual`), each list one module.
   */
  async #filled(node: Node, tree: Tree, track: Tracks, reading: Reading, site: PracticeSite, learner: Learner | null) {
    const source = readCatalogSource(node.kind as "course", node.source);
    const meta = readCatalogMeta("course", node.meta);
    if (source === null) {
      const manual = await this.#manual(node, tree, site, learner, track);
      const modules: PlacedModule[] = manual.flatMap((s) => s.lists.map((l) => ({ title: l.node.title, stage: null, items: l.items.map((i) => i.item) }))).filter((m) => m.items.length > 0);
      return { source, meta, stages: [] as readonly Stage[], range: null, modules: modules as readonly PlacedModule[], manual };
    }
    const stages = stagesOf(source.track);
    const index = (id: string | null) => (id === null ? -1 : stages.findIndex((s) => s.id === id));
    const range: readonly [number, number] | null = source.from === null || index(source.from) < 0 || index(source.to) < 0 ? null : [index(source.from), index(source.to)];
    const modules = placeModules(await track(source.track), stages, range, this.#codeLang(node, tree, reading), tree.langOnly);
    return { source, meta, stages, range, modules, manual: null };
  }

  async #card(node: Node, tree: Tree, track: Tracks, learner: Learner | null, reading: Reading, site: PracticeSite): Promise<CourseCard | SheetCard> {
    const { source, meta, modules, stages, range } = await this.#filled(node, tree, track, reading, site, learner);
    const items = modules.flatMap((m) => m.items);
    const sections = tree.nodes.filter((n) => n.parentId === node.id && n.kind === "section").length;
    const stats: CatalogStats = {
      sections,
      modules: modules.length,
      lessons: items.filter((i) => i.kind === "lesson").length,
      problems: items.filter(isCodeProblem).length,
      // A lesson's quiz questions, and an MCQ placed as an item of its own: both quizzes, neither a problem.
      quizzes: items.reduce((n, i) => n + (i.quiz ?? 0), 0) + items.filter((i) => i.kind === "problem" && !isCodeProblem(i)).length,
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
      progress: learner === null ? null : progressOf(items),
      live: items.length > 0,
      textLanguage: text.textLanguage,
      textLanguages: text.textLanguages,
      pinnable: meta.pinnable,
    };
    if (node.kind !== "course") return { ...base, kind: "sheet" };
    const view = source === null ? null : await track(source.track);
    const written = lessonsOf(view);
    const outlined = view !== null && stages.some((s, i) => (range === null || (i >= range[0] && i <= range[1])) && s.chapters.some((c) => isToCome(c, written) && chapterIn(c, meta.codeLang, tree.langOnly)));
    return { ...base, kind: "course", from: source?.from ?? null, to: source?.to ?? null, default: meta.default, outlined };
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
      Promise.all(ordered("course").map((n) => this.#card(n, tree, track, learner, reading, site) as Promise<CourseCard>)),
      Promise.all(ordered("sheet").map((n) => this.#card(n, tree, track, learner, reading, site) as Promise<SheetCard>)),
    ]);
    const hubs = ordered("hub").map((hub) => {
      const text = catalogText({ ...hub, translations: readCatalogTranslations(hub.translations, hub.textLanguage) }, reading.textLang ?? null);
      return { slug: hub.slug!, title: text.title, subtitle: text.subtitle, roadmaps: this.#roadmaps(tree, hub, reading) };
    });
    return { hubs, courses, sheets, default: courses.find((c) => c.default)?.slug ?? null };
  }

  /** What each published course and sheet asks of a visitor, item by item (`problem:<slug>`, `lesson:<slug>`): lessons Plus locks and quizzes left out, and one with nothing to do. */
  async contents(site: PracticeSite): Promise<readonly ReadonlySet<string>[]> {
    const tree = await this.#tree(site);
    const track = this.#tracks(site, null, {});
    const nodes = tree.nodes.filter((n) => n.published && n.parentId === null && (n.kind === "course" || n.kind === "sheet"));
    const all = await Promise.all(nodes.map((n) => this.#filled(n, tree, track, {}, site, null)));
    return all.map(({ modules }) => new Set(modules.flatMap((m) => m.items.filter((i) => countsToward(i) && !i.locked).map((i) => `${i.kind}:${i.slug}`)))).filter((items) => items.size > 0);
  }

  #roadmaps(tree: Tree, hub: Node, reading: Reading) {
    return tree.nodes
      .filter((n) => n.published && n.kind === "roadmap" && n.parentId === hub.id)
      .sort((a, b) => a.position - b.position)
      .map((r) => ({ slug: r.slug!, title: catalogText({ ...r, translations: readCatalogTranslations(r.translations, r.textLanguage) }, reading.textLang ?? null).title }));
  }

  /** GET /practice/:site/catalog/hubs/:hub?roadmap=: its tabs and one roadmap's timeline, and the headline's counts through the floor. */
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
                    if (target !== undefined && (target.kind === "course" || target.kind === "sheet")) cards.push(await this.#card(target, tree, track, learner, reading, site));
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
      counts: await this.#counts(site),
    };
  }

  /** GET /practice/:site/catalog/courses/:slug: its card, About, FAQ and sections with the chapters they plan. */
  async course(site: PracticeSite, slug: string, learner: Learner | null, reading: Reading = {}): Promise<CourseDetail> {
    const tree = await this.#tree(site);
    const node = this.#find(tree, "course", slug);
    const track = this.#tracks(site, learner, reading);
    const card = (await this.#card(node, tree, track, learner, reading, site)) as CourseCard;
    const meta = readCatalogMeta("course", node.meta);
    const source = readCatalogSource("course", node.source);
    const stages = source === null ? [] : stagesOf(source.track);
    const lang = meta.codeLang;
    const view = source === null ? null : await track(source.track);
    const written = lessonsOf(view);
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
          plannedChapters: (stage?.chapters ?? []).filter((c) => chapterIn(c, lang, tree.langOnly)),
          modules: (stage?.modules ?? []).map((m) => m.slug),
          toCome: (view === null ? [] : (stage?.modules ?? [])).flatMap((m) => {
            const chapters = m.chapters.filter((c) => isToCome(c, written) && chapterIn(c, lang, tree.langOnly)).map((slug) => ({ slug, title: OUTLINES[slug]!.title }));
            return chapters.length === 0 ? [] : [{ slug: m.slug, title: m.title_en ?? m.title, chapters }];
          }),
        };
      });
    const text = catalogText({ ...node, faq: meta.faq, translations: readCatalogTranslations(node.translations, node.textLanguage) }, reading.textLang ?? null);
    return { ...card, body: text.body, faq: text.faq, sections, langOnly: tree.langOnly };
  }

  /**
   * GET /practice/:site/catalog/chapters/:slug: a chapter whose lesson is not published yet: what it will teach, its
   * published problems with the learner's standing, and the chapters around it that can be opened. In a course (`course`),
   * the course's chapters and code language; else the whole curriculum's. Not found once its lesson is published: the
   * lesson has the same address.
   */
  async chapter(site: PracticeSite, slug: string, courseSlug: string | undefined, learner: Learner | null, reading: Reading = {}): Promise<ChapterView> {
    const missing = () => new PracticeError("not_found", "No such chapter");
    const outline = Object.hasOwn(OUTLINES, slug) ? OUTLINES[slug]! : undefined;
    const trackSlug = Object.keys(CURRICULA).find((id) => CURRICULA[id]!.stages.some((s) => s.modules.some((m) => m.chapters.includes(slug))));
    if (outline === undefined || trackSlug === undefined) throw missing();
    const tree = await this.#tree(site);
    const track = this.#tracks(site, learner, reading);
    const view = await track(trackSlug);
    const written = lessonsOf(view);
    if (view === null || written.has(slug)) throw missing();
    const stages = stagesOf(trackSlug);
    // A course that does not have the chapter (an old link, another track) is no course here.
    const node = courseSlug === undefined ? undefined : tree.nodes.find((n) => n.published && n.kind === "course" && n.slug === courseSlug);
    const source = node === undefined ? null : readCatalogSource("course", node.source);
    const index = (id: string | null) => stages.findIndex((s) => s.id === id);
    const lang = node === undefined ? null : readCatalogMeta("course", node.meta).codeLang;
    const chaptersIn = (list: readonly Stage[]) => list.flatMap((s) => s.chapters).filter((c) => chapterIn(c, lang, tree.langOnly));
    const own = source === null || source.track !== trackSlug ? [] : chaptersIn(source.from === null || index(source.from) < 0 || index(source.to) < 0 ? stages : stages.slice(index(source.from), index(source.to) + 1));
    const inCourse = own.includes(slug);
    const all = inCourse ? own : stages.flatMap((s) => s.chapters);
    const at = all.indexOf(slug);
    const step = (chapters: readonly string[]): ChapterStep | null => {
      const next = chapters.find((c) => written.has(c) || OUTLINES[c] !== undefined);
      return next === undefined ? null : { slug: next, title: written.get(next)?.title ?? OUTLINES[next]!.title, written: written.has(next) };
    };
    const stage = stages.find((s) => s.chapters.includes(slug))!;
    const module = stage.modules.find((m) => m.chapters.includes(slug))!;
    const problems = view.modules.flatMap((m) => m.items as readonly Item[]).filter((i) => i.chapter === slug && inLanguage(i, inCourse ? lang : null));
    return {
      slug,
      title: outline.title,
      track: trackSlug,
      course: inCourse ? courseSlug! : null,
      stage: stage.id,
      module: module.title_en ?? module.title,
      about: outline.about,
      outcomes: outline.outcomes,
      sections: outline.sections,
      examples: outline.examples,
      mistakes: outline.mistakes,
      problems: problems.map((i) => ({ kind: i.kind, slug: i.slug, title: i.title, difficulty: i.difficulty, estMinutes: i.estMinutes, status: i.status, locked: i.locked, languages: i.languages })),
      progress: progressOf(problems),
      prev: step(all.slice(0, at).reverse()),
      next: step(all.slice(at + 1)),
    };
  }

  /** How many code problems each of a curriculum's stages has here, in order: the home page's steps. Empty while its track is not published. */
  async stageCounts(site: PracticeSite, trackSlug: string): Promise<readonly { readonly id: string; readonly problems: number }[]> {
    const stages = stagesOf(trackSlug);
    const view = await this.#tracks(site, null, {})(trackSlug);
    if (view === null) return [];
    const problems = stages.map(() => 0);
    for (const m of placeModules(view, stages, null, null, {})) if (m.stage !== null) problems[m.stage]! += m.items.filter(isCodeProblem).length;
    return stages.map((s, i) => ({ id: s.id, problems: problems[i]! }));
  }

  /** GET /practice/:site/catalog/sheets/:slug: sections (stages) of sub-sections (modules) of items, levels, next. */
  async sheet(site: PracticeSite, slug: string, learner: Learner | null, reading: Reading = {}): Promise<SheetView> {
    const tree = await this.#tree(site);
    const node = this.#find(tree, "sheet", slug);
    const track = this.#tracks(site, learner, reading);
    const card = (await this.#card(node, tree, track, learner, reading, site)) as SheetCard;
    const meta = readCatalogMeta("sheet", node.meta);
    const { modules, stages, manual } = await this.#filled(node, tree, track, reading, site, learner);
    const itemOf = (i: Item, own: { readonly tier: 1 | 2 | 3 | null; readonly extras: CatalogItemExtras } = { tier: null, extras: readCatalogItemExtras(null) }): SheetItem => ({
      kind: i.kind,
      slug: i.slug,
      title: i.title,
      difficulty: i.difficulty,
      estMinutes: i.estMinutes,
      status: i.status,
      locked: i.locked,
      languages: i.languages,
      quiz: i.quiz ?? 0,
      ...(i.topic === undefined ? {} : { topic: i.topic }),
      ...(i.doneOn === undefined ? {} : { doneOn: i.doneOn }),
      tier: sheetTier({ tier: own.tier, difficulty: i.difficulty }, meta.levels),
      extras: own.extras,
    });
    const subsectionsOf = (list: readonly PlacedModule[], prefix: string) =>
      list.map((m, k) => {
        const items = m.items.map((i) => itemOf(i));
        return { id: `${prefix}-m${k + 1}`, title: m.title, ...progressOf(items), items };
      });
    const text = (n: Node) => catalogText({ ...n, translations: readCatalogTranslations(n.translations, n.textLanguage) }, reading.textLang ?? null);
    const sectionNodes = tree.nodes.filter((n) => n.published && n.kind === "section" && n.parentId === node.id).sort((a, b) => a.position - b.position);
    const sections: SheetSection[] = [];
    if (manual !== null) {
      for (const s of manual) {
        const subsections = s.lists
          .map((l) => {
            const items = l.items.map((i) => itemOf(i.item, i));
            return { id: l.node.id, title: text(l.node).title, ...progressOf(items), items };
          })
          .filter((l) => l.items.length > 0);
        if (subsections.length > 0) sections.push({ id: s.section.id, title: text(s.section).title, ...progressOf(subsections.flatMap((x) => x.items)), subsections });
      }
    } else {
      for (const s of sectionNodes) {
        const src = readCatalogSource("section", s.source);
        const index = src !== null && "stage" in src ? stages.findIndex((x) => x.id === src.stage) : -1;
        const subsections = subsectionsOf(index < 0 ? [] : modules.filter((m) => m.stage === index), s.id);
        if (subsections.length === 0) continue;
        sections.push({ id: s.id, title: text(s).title, ...progressOf(subsections.flatMap((x) => x.items)), subsections });
      }
      // Modules in no section's stage: one more section at the end.
      const shown = new Set(
        sectionNodes.flatMap((s) => {
          const src = readCatalogSource("section", s.source);
          return src !== null && "stage" in src ? [stages.findIndex((x) => x.id === src.stage)] : [];
        }),
      );
      const rest = subsectionsOf(modules.filter((m) => m.stage === null || !shown.has(m.stage)), `${node.id}-more`);
      // A track that is not staged (a study plan): each module is a section.
      if (stages.length === 0) sections.push(...rest.map((x) => ({ ...x, subsections: [x] })));
      else if (rest.length > 0) sections.push({ id: `${node.id}-more`, title: "More", ...progressOf(rest.flatMap((x) => x.items)), subsections: rest });
    }
    const items = sections.flatMap((s) => s.subsections.flatMap((x) => x.items));
    const next = learner === null ? undefined : items.find((i) => i.status !== "done" && !i.locked);
    const t = catalogText({ ...node, faq: meta.faq, translations: readCatalogTranslations(node.translations, node.textLanguage) }, reading.textLang ?? null);
    return {
      ...card,
      body: t.body,
      faq: t.faq,
      opening: meta.opening,
      // Every item with a tier (each problem; a lesson only by its own override): a level's count is what it lists.
      levels: meta.levels.map((l) => ({ tier: l.tier, label: l.label, ...progressOf(items.filter((i) => i.tier === l.tier)) })),
      sections,
      online: await this.#online(site, items),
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

  /**
   * What the catalog needs from the rest of the server (server.ts, lane L1's block): the site's Learn settings, for
   * the floor every public count goes through, and the audit log the console's writes go to. Unconnected (a test
   * that does not need them): counts stay null, nothing is audited.
   */
  connect(parts: CatalogParts): void {
    this.#parts = { ...this.#parts, ...parts };
  }

  #parts: CatalogParts = {};

  #now(): number {
    return this.#parts.now?.() ?? Date.now();
  }

  /** The site's rows a learner reaches; none at all: the built-in launch catalog. */
  async #rows(site: PracticeSite): Promise<Tree> {
    const stored = await this.#store.tree(practiceLearner(site.orgId, null));
    if (stored.nodes.length === 0 && !(await this.#store.hasRows(site.orgId))) return BUILT_IN;
    return {
      nodes: stored.nodes.map((n) => ({ ...n, kind: n.kind as Node["kind"], textLanguage: n.textLanguage as TextLanguage, translations: (n.translations ?? {}) as Node["translations"], meta: (n.meta ?? {}) as Node["meta"], source: (n.source ?? null) as Node["source"] })),
      cards: stored.cards,
      items: stored.items,
      langOnly: LAUNCH_CATALOG.langOnly,
    };
  }

  /**
   * A hand-filled course's or sheet's lists: each section's sub-sections, or the section itself when it has items of
   * its own and no sub-section, with their items as the learner sees them (a lesson Plus locks in every track that
   * holds it is locked here too).
   */
  async #manual(node: Node, tree: Tree, site: PracticeSite, learner: Learner | null, track: Tracks) {
    const ordered = (parent: string, kind: string) => tree.nodes.filter((n) => n.parentId === parent && n.kind === kind && n.published).sort((a, b) => a.position - b.position);
    const lists = ordered(node.id, "section").map((section) => {
      const subs = ordered(section.id, "subsection");
      return { section, lists: subs.length > 0 ? subs : [section] };
    });
    const ids = new Set(lists.flatMap((s) => s.lists.map((l) => l.id)));
    const rows = tree.items.filter((i) => ids.has(i.nodeId)).sort((a, b) => a.position - b.position);
    const briefs = await this.#store.itemBriefs(practiceLearner(site.orgId, learner?.id ?? null), {
      problems: rows.flatMap((r) => (r.problemId === null ? [] : [r.problemId])),
      lessons: rows.flatMap((r) => (r.lessonId === null ? [] : [r.lessonId])),
    });
    const byId = new Map(briefs.map((b) => [`${b.kind}:${b.id}`, b]));
    const locked = briefs.some((b) => b.kind === "lesson") ? await this.#lockedLessons(track) : new Set<string>();
    return lists.map(({ section, lists: subs }) => ({
      section,
      lists: subs.map((list) => ({
        node: list,
        items: rows
          .filter((r) => r.nodeId === list.id)
          .flatMap((r) => {
            const brief = byId.get(r.problemId === null ? `lesson:${r.lessonId}` : `problem:${r.problemId}`);
            if (brief === undefined) return [];
            const item: Item = { kind: brief.kind, slug: brief.slug, title: brief.title, difficulty: brief.difficulty, estMinutes: brief.estMinutes, status: brief.status, locked: brief.kind === "lesson" && locked.has(brief.slug), languages: [...brief.languages], quiz: brief.quiz, ...(topicToRead(brief) === undefined ? {} : { topic: topicToRead(brief)! }), ...(brief.doneAt === null ? {} : { doneOn: istDay(Date.parse(brief.doneAt)) }) };
            return [{ item, tier: (r.tier ?? null) as 1 | 2 | 3 | null, extras: readCatalogItemExtras(r.extras) }];
          }),
      })),
    }));
  }

  /** Lessons Plus locks for this learner: locked in every published track that holds them. */
  async #lockedLessons(track: Tracks): Promise<ReadonlySet<string>> {
    const free = new Set<string>();
    const locked = new Set<string>();
    for (const slug of await track.slugs()) {
      const view = await track(slug);
      for (const m of view?.modules ?? []) for (const i of m.items) if (i.kind === "lesson") (i.locked ? locked : free).add(i.slug);
    }
    return new Set([...locked].filter((slug) => !free.has(slug)));
  }

  /** A public count through the site's floor (null below it, or while the settings are not connected). */
  async #proof(site: PracticeSite, count: () => Promise<number>): Promise<number | null> {
    const settings = this.#parts.settings;
    if (settings === undefined) return null;
    const config = await settings(site.orgId);
    return socialProof(await count(), config);
  }

  /** The hub's headline counts: learners, published problems and lessons, each through the floor. */
  async #counts(site: PracticeSite): Promise<CatalogCounts> {
    const settings = this.#parts.settings;
    if (settings === undefined) return { learners: null, problems: null, lessons: null };
    const [config, raw] = await Promise.all([settings(site.orgId), this.#store.headline(site.orgId)]);
    return { learners: socialProof(raw.learners, config), problems: socialProof(raw.problems, config), lessons: socialProof(raw.lessons, config) };
  }

  /** Learners on a sheet's items in the last ONLINE_MS, through the floor. */
  #online(site: PracticeSite, items: readonly SheetItem[]): Promise<number | null> {
    const problemSlugs = items.filter((i) => i.kind === "problem").map((i) => i.slug);
    const lessonSlugs = items.filter((i) => i.kind === "lesson").map((i) => i.slug);
    return this.#proof(site, () => this.#store.activeLearners(site.orgId, { problemSlugs, lessonSlugs }, new Date(this.#now() - ONLINE_MS)));
  }

  // --- the console's writes -------------------------------------------------------------------------------------

  /** The permission a write needs (map-catalog §3.4), refused with its reason. */
  #allow(actor: Actor, permission: Permission): void {
    const refusal = refusalOf(actor, permission);
    if (refusal !== null) throw new CatalogRefused(refusal);
  }

  /**
   * A change to a node: `content:publish` once learners see it; a draft is an editor's, or a publisher's (a reviewer
   * has no `content:edit` of their own). Refused, a person who could publish once their second factor is on hears that.
   */
  #allowChange(actor: Actor, live: boolean): void {
    if (live) return this.#allow(actor, CATALOG_PERMISSIONS.editLive);
    const asEditor = refusalOf(actor, CATALOG_PERMISSIONS.editDraft);
    if (asEditor === null) return;
    const asPublisher = refusalOf(actor, CATALOG_PERMISSIONS.editLive);
    if (asPublisher === null) return;
    throw new CatalogRefused(asPublisher.error === "forbidden" ? asEditor : asPublisher);
  }

  async #audit(actor: Actor, action: (typeof CATALOG_AUDIT)[number], target: string, detail: Record<string, unknown>): Promise<void> {
    await this.#parts.audit?.(actor, action, target, detail);
  }

  async #node(orgId: OrgId, id: string): Promise<StoredCatalogNode> {
    const node = await this.#store.node(orgId, id);
    if (node === null) throw new PracticeError("not_found", "That part of the catalog is not there any more; reload it");
    return node;
  }

  /** The course or sheet a section or sub-section belongs to, from its parent; null for any other parent. */
  async #owner(orgId: OrgId, parent: StoredCatalogNode | null): Promise<StoredCatalogNode | null> {
    if (parent === null) return null;
    if (parent.kind === "course" || parent.kind === "sheet") return parent;
    if (parent.kind !== "section" || parent.parentId === null) return null;
    return this.#owner(orgId, await this.#store.node(orgId, parent.parentId));
  }

  /** A node a person saves, checked whole (every problem named in one 422), normalised as it is stored. */
  async #checked(orgId: OrgId, input: CatalogNodeInput, parent: StoredCatalogNode | null, self: string | null): Promise<CatalogNodeRow> {
    const problems = [...catalogNodeProblems(input, parent === null ? null : (parent.kind as CatalogKind))];
    const kind = input.kind;
    if (problems.length === 0) problems.push(...fillProblems(kind, readCatalogSource(kind, input.source), await this.#owner(orgId, parent)));
    if (problems.length === 0 && (kind === "course" || kind === "sheet") && readCatalogMeta(kind, input.meta).default) {
      const others = (await this.#store.tree(practiceStaff(orgId))).nodes.filter((n) => n.id !== self && (n.kind === "course" || n.kind === "sheet") && readCatalogMeta("course", n.meta).default);
      if (others.length > 0) problems.push(`meta.default: one course at most; ${others[0]!.slug} is the default now`);
    }
    if (problems.length > 0) throw new PracticeError("invalid", problems.join("; "));
    const textLanguage = input.textLanguage as TextLanguage;
    return {
      kind,
      parentId: input.parentId ?? null,
      slug: SLUG_KINDS.includes(kind) ? (input.slug ?? null) : null,
      textLanguage,
      title: input.title.trim(),
      subtitle: input.subtitle ?? "",
      body: input.body ?? "",
      translations: readCatalogTranslations(input.translations, textLanguage),
      meta: readCatalogMeta(kind, input.meta),
      source: readCatalogSource(kind, input.source),
    };
  }

  /**
   * POST /practice-admin/catalog/nodes: a new node, unpublished, last among its siblings. Never while the site still
   * has no rows: Learn would swap the launch catalog for this one node, so the console copies the launch one first.
   */
  async createNode(actor: Actor, input: CatalogNodeInput): Promise<StaffNode> {
    this.#allowChange(actor, false);
    if (!(await this.#store.hasRows(actor.orgId))) throw new PracticeError("not_configured", "Use the launch courses first: until the site has its own catalog, Learn shows the built-in one");
    const parent = input.parentId === undefined || input.parentId === null ? null : await this.#node(actor.orgId, input.parentId);
    const row = await this.#checked(actor.orgId, input, parent, null);
    const made = await this.#stored(() => this.#store.create(actor.orgId, randomUUID(), row, actor.name));
    await this.#audit(actor, "learn.catalog_node_created", made.id, { kind: made.kind, slug: made.slug, title: made.title });
    return staffNodeOf(made);
  }

  /** PUT /practice-admin/catalog/nodes/:id: its text, meta and source; a published node's are `content:publish`'s. */
  async saveNode(actor: Actor, id: string, input: CatalogNodeInput, version: number): Promise<StaffNode> {
    const node = await this.#node(actor.orgId, id);
    this.#allowChange(actor, node.published);
    if (input.kind !== node.kind) throw new PracticeError("invalid", `kind: a ${node.kind} stays a ${node.kind}`);
    if (input.parentId !== undefined && input.parentId !== node.parentId) throw new PracticeError("invalid", "parentId: move it instead");
    const parent = node.parentId === null ? null : await this.#node(actor.orgId, node.parentId);
    const row = await this.#checked(actor.orgId, { ...input, parentId: node.parentId }, parent, node.id);
    const saved = await this.#stored(() => this.#store.update(actor.orgId, id, row, version, actor.name));
    await this.#audit(actor, "learn.catalog_node_changed", id, { kind: saved.kind, slug: saved.slug, title: saved.title, version: saved.version, live: saved.published });
    return staffNodeOf(saved);
  }

  /** POST …/publish, …/unpublish: one node; its children stay as they are. */
  async publishNode(actor: Actor, id: string, published: boolean, version: number): Promise<StaffNode> {
    this.#allow(actor, CATALOG_PERMISSIONS.editLive);
    await this.#node(actor.orgId, id);
    const saved = await this.#stored(() => this.#store.setPublished(actor.orgId, id, published, version, actor.name));
    await this.#audit(actor, published ? "learn.catalog_node_published" : "learn.catalog_node_unpublished", id, { kind: saved.kind, slug: saved.slug, title: saved.title });
    return staffNodeOf(saved);
  }

  /** PUT …/nodes/:id/children: one drop's order; under a published parent `content:publish`'s. */
  async orderChildren(actor: Actor, id: string, order: readonly string[], version: number): Promise<StaffNode> {
    const parent = await this.#node(actor.orgId, id);
    this.#allowChange(actor, parent.published);
    const saved = await this.#stored(() => this.#store.reorder(actor.orgId, id, order, version, actor.name));
    await this.#audit(actor, "learn.catalog_node_reordered", id, { order });
    return staffNodeOf(saved);
  }

  /**
   * PUT /practice-admin/catalog/order: the hubs', courses' or sheets' own order (the Courses page's); `content:publish`
   * once one is published. `was` is the order the person read: a newer one is never overwritten (409 stale).
   */
  async orderRoots(actor: Actor, kind: "hub" | "course" | "sheet", order: readonly string[], was: readonly string[]): Promise<StaffCatalog> {
    const roots = (await this.#store.tree(practiceStaff(actor.orgId))).nodes.filter((n) => n.parentId === null && n.kind === kind);
    this.#allowChange(actor, roots.some((n) => n.published));
    await this.#stored(() => this.#store.reorderRoots(actor.orgId, kind, order, was));
    await this.#audit(actor, "learn.catalog_node_reordered", kind, { order });
    return this.staffTree(actor.orgId);
  }

  /** POST …/nodes/:id/move: under a parent that takes its kind; `content:publish` when it or either parent is published. */
  async moveNode(actor: Actor, id: string, parentId: string, position: number, version: number): Promise<StaffNode> {
    const node = await this.#node(actor.orgId, id);
    const from = node.parentId === null ? null : await this.#store.node(actor.orgId, node.parentId);
    const to = await this.#node(actor.orgId, parentId);
    this.#allowChange(actor, node.published || from?.published === true || to.published);
    const kind = node.kind as CatalogKind;
    if (!CATALOG_PARENTS[kind].includes(to.kind as CatalogKind)) {
      const allowed = CATALOG_PARENTS[kind].filter((k) => k !== null);
      throw new PracticeError("invalid", allowed.length === 0 ? `parentId: a ${kind} stands alone` : `parentId: a ${kind} goes under a ${allowed.join(" or ")}`);
    }
    const saved = await this.#stored(() => this.#store.move(actor.orgId, id, parentId, position, version, actor.name));
    await this.#audit(actor, "learn.catalog_node_reordered", id, { parentId, position });
    return staffNodeOf(saved);
  }

  /** PUT …/steps/:id/cards: a step's cards, whole; each a course or a sheet, or a widget. */
  async setCards(actor: Actor, stepId: string, cards: readonly ({ readonly targetId: string } | { readonly widget: unknown })[]): Promise<StaffCatalog["cards"]> {
    const step = await this.#node(actor.orgId, stepId);
    this.#allowChange(actor, step.published);
    if (step.kind !== "step") throw new PracticeError("invalid", "Only a roadmap's step has cards");
    if (cards.length > CATALOG_LIMITS.cards) throw new PracticeError("invalid", `cards: at most ${CATALOG_LIMITS.cards}`);
    const nodes = new Map((await this.#store.tree(practiceStaff(actor.orgId))).nodes.map((n) => [n.id, n]));
    const problems: string[] = [];
    const checked = cards.map((card, i) => {
      if ("targetId" in card) {
        const target = nodes.get(card.targetId);
        if (target === undefined || (target.kind !== "course" && target.kind !== "sheet")) problems.push(`cards[${i}]: a course or a sheet of this site`);
        return { targetId: card.targetId };
      }
      const found: string[] = [];
      const widget = readCatalogWidget(card.widget, found);
      problems.push(...found.map((p) => `cards[${i}].${p}`));
      return { widget: widget ?? {} };
    });
    if (problems.length > 0) throw new PracticeError("invalid", problems.join("; "));
    const saved = await this.#stored(() => this.#store.setCards(actor.orgId, stepId, checked));
    await this.#audit(actor, "learn.catalog_node_changed", stepId, { cards: saved.length });
    return saved.map((c) => ({ ...c, widget: c.widget === null ? null : readCatalogWidget(c.widget) }));
  }

  /** PUT …/nodes/:id/items: a hand-filled section's or sub-section's items, whole (at most 500). */
  async setItems(actor: Actor, nodeId: string, items: readonly CatalogItemInput[]): Promise<StaffCatalog["items"]> {
    const node = await this.#node(actor.orgId, nodeId);
    this.#allowChange(actor, node.published);
    if (node.kind !== "section" && node.kind !== "subsection") throw new PracticeError("invalid", "Only a section or a sub-section holds items");
    if (node.source !== null) throw new PracticeError("invalid", "This section is filled from its track; make it hand-picked (no stage) to pick its items");
    const owner = await this.#owner(actor.orgId, node.parentId === null ? null : await this.#store.node(actor.orgId, node.parentId));
    if (owner === null || owner.source !== null) throw new PracticeError("invalid", "Its sheet is filled from a track, so Learn would not show items picked here; make the sheet hand-picked first");
    if (items.length > CATALOG_LIMITS.items) throw new PracticeError("invalid", `items: at most ${CATALOG_LIMITS.items}`);
    const problems: string[] = [];
    const rows: CatalogItemRow[] = items.map((item, i) => {
      if ((item.problemId === undefined) === (item.lessonId === undefined)) problems.push(`items[${i}]: a problem or a lesson`);
      const found: string[] = [];
      const extras = readCatalogItemExtras(item.extras, found);
      problems.push(...found.map((p) => `items[${i}].${p}`));
      return { problemId: item.problemId ?? null, lessonId: item.lessonId ?? null, tier: item.tier ?? null, extras };
    });
    if (problems.length > 0) throw new PracticeError("invalid", problems.join("; "));
    const saved = await this.#stored(() => this.#store.setItems(actor.orgId, nodeId, rows));
    await this.#audit(actor, "learn.catalog_node_changed", nodeId, { items: saved.length });
    return saved.map((i) => ({ ...i, tier: (i.tier ?? null) as 1 | 2 | 3 | null, extras: readCatalogItemExtras(i.extras) }));
  }

  /** DELETE …/nodes/:id: it and everything under it. */
  async deleteNode(actor: Actor, id: string): Promise<void> {
    this.#allow(actor, CATALOG_PERMISSIONS.delete);
    const node = await this.#node(actor.orgId, id);
    await this.#store.delete(actor.orgId, id);
    await this.#audit(actor, "learn.catalog_node_deleted", id, { kind: node.kind, slug: node.slug, title: node.title });
  }

  /** POST /practice-admin/catalog/seed: the launch catalog copied into the site's rows (what Learn showed, published); idempotent. */
  async seed(actor: Actor): Promise<StaffCatalog> {
    this.#allow(actor, CATALOG_PERMISSIONS.editLive);
    const made = await this.#store.seed(actor.orgId, { nodes: LAUNCH_CATALOG.nodes, cards: LAUNCH_CATALOG.cards }, actor.name);
    await this.#audit(actor, "learn.catalog_seeded", LAUNCH_CATALOG.template, { nodes: made.length });
    return this.staffTree(actor.orgId);
  }

  /** A store write, its refusals as the API's errors (a stale version stays CatalogNodeChanged: the route's 409 `stale`). */
  async #stored<T>(write: () => Promise<T>): Promise<T> {
    try {
      return await write();
    } catch (error) {
      if (error instanceof CatalogSlugTaken) throw new PracticeError("slug_taken", error.message);
      if (error instanceof CatalogNodeMissing) throw new PracticeError("not_found", error.message);
      if (error instanceof CatalogMoveCycle || error instanceof CatalogOrderWrong || error instanceof CatalogItemMissing) throw new PracticeError("invalid", error.message);
      throw error;
    }
  }
  // ---- end L1 ----
}

const missingOf = (nodes: readonly StaffNode[]) => Object.fromEntries(nodes.flatMap((n) => (catalogMissingLanguages(n).length === 0 ? [] : [[n.id, catalogMissingLanguages(n)]])));

/** How long ago a learner's last step still counts them as on a sheet ("online"). */
export const ONLINE_MS = 15 * 60_000;

/** What the catalog is connected to (`LearnCatalog.connect`). */
export interface CatalogParts {
  readonly settings?: (orgId: OrgId) => Promise<LearnConfig>;
  readonly audit?: (actor: Actor, action: string, target: string, detail: Record<string, unknown>) => Promise<void>;
  readonly now?: () => number;
}

/** A write this person may not make, with why (a route answers 403 with it). */
/**
 * What Learn can show, refused otherwise so nothing published silently disappears: a course is filled from a track
 * (Learn lays out a course's sections from stages only; a hand-picked list is a sheet); no section or sub-section is
 * filled from a curriculum module (nothing in Learn reads it yet); and under a hand-picked sheet its sections are
 * hand-picked too (a stage there is never read). A section with no stage under a track-bound course or sheet is let
 * through: it is a draft on its way to a stage.
 */
export function fillProblems(kind: CatalogKind, source: unknown, owner: Pick<StoredCatalogNode, "kind" | "source"> | null): readonly string[] {
  const src = source as Record<string, unknown> | null;
  if (kind === "course" && src === null) return ["source: a course is filled from a track; for problems and lessons picked by hand, make a sheet"];
  if ((kind === "section" || kind === "subsection") && src !== null && "module" in src) return ["source: a curriculum module does not fill a section in Learn yet; use a stage, or pick by hand"];
  if ((kind === "section" || kind === "subsection") && src !== null && owner !== null && owner.source === null) return [`source: this ${owner.kind} is picked by hand, so its sections are too`];
  return [];
}

export class CatalogRefused extends Error {
  constructor(readonly refusal: Refusal) {
    super(refusal.message);
  }
}

/** A node as the console sends it (the route's schema; the service checks the rest). */
export interface CatalogNodeInput {
  readonly kind: CatalogKind;
  readonly parentId?: string | null | undefined;
  readonly slug?: string | null | undefined;
  readonly textLanguage: string;
  readonly title: string;
  readonly subtitle?: string | undefined;
  readonly body?: string | undefined;
  readonly translations?: unknown;
  readonly meta?: unknown;
  readonly source?: unknown;
}

export interface CatalogItemInput {
  readonly problemId?: string | undefined;
  readonly lessonId?: string | undefined;
  readonly tier?: 1 | 2 | 3 | null | undefined;
  readonly extras?: unknown;
}

const staffNodeOf = (n: StoredCatalogNode): StaffNode => ({
  ...n,
  kind: n.kind as CatalogKind,
  textLanguage: n.textLanguage as TextLanguage,
  translations: readCatalogTranslations(n.translations, n.textLanguage as TextLanguage),
  meta: (n.meta ?? {}) as Record<string, unknown>,
  source: (n.source ?? null) as Record<string, unknown> | null,
});
