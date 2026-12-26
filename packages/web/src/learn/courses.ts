import type { CardBadge, CatalogStats, CourseCard, CourseDetail, CoverMotif, CoverTone } from "@parikshaa/core/browser";
import type { TrackItem, TrackView } from "../practice/client.ts";
import { isCodeLang, type CodeLang } from "./code-language.ts";
import type { FlagStore } from "./flag.ts";
import { LAUNCH_TRACK } from "./launch.ts";
import type { Tri } from "./screens.ts";

/**
 * Learn's courses, as the catalog has them (TP1 L2a; migration 0099, `GET /practice/<site>/catalog…`): each course
 * is a view of one track, a range of its curriculum's stages (the course's sections) in one code language. The
 * courses themselves, their order, their covers and which one is the default are the site's catalog (built in, or
 * the staff's own from the console), read through catalog.ts; nothing here lists them.
 *
 * What is here is the layout, pure: how a course lays a track's modules out in its stages (`courseOf`), the course a
 * device follows (`rememberCourse`, `pickCourse`), and where an item opens in a course (`itemPath`). A course is a
 * filter, so there is no content of its own, and progress is the items' own: a chapter done in one course is done in
 * every course that has it. A lesson or a problem opened in a course shows only that course's code (code-language.ts).
 */

export { forLanguage, inLanguageQuiz, type CodeLang } from "./code-language.ts";

/** The chip a course falls under on the Courses page: the catalog's `group` ("track", "lang", "dsa", "cp" or the staff's own). */
export type CourseKind = string;

/** One stage of a course, as its catalog section plans it: its id (S0…), its title, and the chapters it plans in the course's language, in order. */
export interface CourseStageDef {
  readonly id: string;
  readonly title: Tri;
  readonly chapters: readonly string[];
  /** The curriculum's modules in it, by slug. */
  readonly modules?: readonly string[];
  /** Its chapters whose lesson is still to come, by module, in order (the API's `toCome`). */
  readonly toCome?: readonly ModuleToCome[];
}

/** A chapter whose lesson is not published yet: what it will teach is at the address its lesson will have (LearnChapter.tsx). */
export interface ChapterToCome {
  readonly slug: string;
  readonly title: string;
}

export interface ModuleToCome {
  readonly slug: string;
  readonly title: string;
  readonly chapters: readonly ChapterToCome[];
}

export interface CourseDef {
  /** Its address, course/<id>. */
  readonly id: string;
  readonly track: string;
  /** The chip it falls under on the Courses page. */
  readonly kind: CourseKind;
  /** Its one code language, or null for every language. */
  readonly lang: CodeLang | null;
  /** Its first stage's id, and its last's (both in the course); null for a course filled by hand. */
  readonly from: string | null;
  readonly to: string | null;
  readonly title: Tri;
  /** The line under the course page's title. */
  readonly sub: Tri;
  /** The cover's colour and pattern (DESIGN-SYSTEM tokens only). */
  readonly tone: CoverTone;
  readonly motif: CoverMotif;
  /** The cover's corner text (Latin; upper case by CSS). */
  readonly label: string;
  readonly badge: CardBadge | null;
  /** The catalog's default course: the one Aaj follows before this device has opened one. */
  readonly default: boolean;
  /** Has something published in it (the API's `live`). */
  readonly live: boolean;
  /** Its size, as the API counts it; null for a course known only from the built-in catalog. */
  readonly stats: CatalogStats | null;
  /** The language its words were served in (content: `lang` on what shows them). */
  readonly textLanguage: string;
  /** Its stages, from the catalog's sections (empty until its page is read). */
  readonly stages: readonly CourseStageDef[];
  /** Chapters written in one code language: only in that language's courses. */
  readonly langOnly: Readonly<Record<string, CodeLang>>;
  /** Whether it spans every stage of its track: then a module that is no curriculum chapter shows in it, after the stages. */
  readonly everyStage: boolean;
}

/** The code languages a course page filters code by (code-language.ts); any other is every language. */
const codeLang = (lang: string | null | undefined): CodeLang | null => (isCodeLang(lang) ? lang : null);

const langOnlyOf = (map: Readonly<Record<string, string>>): Readonly<Record<string, CodeLang>> =>
  Object.fromEntries(Object.entries(map).flatMap(([slug, lang]) => {
    const one = codeLang(lang);
    return one === null ? [] : [[slug, one] as const];
  }));

/** A course as the catalog's card has it; its stages come with its page (`courseFromDetail`). */
export function courseFromCard(card: CourseCard): CourseDef {
  return {
    id: card.slug,
    track: card.track ?? LAUNCH_TRACK,
    kind: card.group,
    lang: codeLang(card.codeLang),
    from: card.from,
    to: card.to,
    title: [card.title],
    sub: [card.subtitle],
    tone: card.tone,
    motif: card.motif,
    label: card.label,
    badge: card.badge,
    default: card.default,
    live: card.live,
    stats: card.stats,
    textLanguage: card.textLanguage,
    stages: [],
    langOnly: {},
    everyStage: false,
  };
}

/**
 * A course with its stages, from its page (`GET catalog/courses/<slug>`). `everyStage`: whether it spans its track's
 * every stage (catalog.ts tells from the other courses of the track).
 */
export function courseFromDetail(detail: CourseDetail, everyStage: boolean): CourseDef {
  return {
    ...courseFromCard(detail),
    stages: detail.sections.map((s, i) => ({ id: s.stage ?? String(i + 1), title: [s.title], chapters: s.plannedChapters, modules: s.modules, toCome: s.toCome ?? [] })),
    langOnly: langOnlyOf(detail.langOnly),
    everyStage,
  };
}

/**
 * What Aaj shows as its course on a site whose catalog has no course at all (LearnToday's last fallback): no stages,
 * nothing in it, so the page says the courses are on their way. Never a page's course otherwise.
 */
const NO_COURSE: CourseDef = {
  id: "",
  track: LAUNCH_TRACK,
  kind: "",
  lang: null,
  from: null,
  to: null,
  title: ["Courses"],
  sub: [""],
  tone: "pen",
  motif: "grid",
  label: "",
  badge: null,
  default: true,
  live: false,
  stats: null,
  textLanguage: "en",
  stages: [],
  langOnly: {},
  everyStage: false,
};

/**
 * Aaj's fallback course's id. The catalog names its default itself (`CatalogIndex.default`; course-parts.tsx
 * `useCourse` lists it for Aaj even before it is live), so this is only the site with no course at all.
 */
export const DEFAULT_COURSE: string = NO_COURSE.id;

/** Aaj's fallback (`DEFAULT_COURSE`); nothing else: courses are the catalog's (catalog.ts). */
export const courseById = (id: string | null): CourseDef | undefined => (id === NO_COURSE.id ? NO_COURSE : undefined);

/** Whether a course in `lang` shows an item: a lesson always, a problem when it is offered in `lang` (or names no language). */
export const inLanguage = (item: Pick<TrackItem, "kind" | "languages">, lang: CodeLang | null): boolean =>
  lang === null || item.kind === "lesson" || item.languages === undefined || item.languages.length === 0 || item.languages.includes(lang);

/* ---------------- the course, from the track ---------------- */

/** A chapter: its lesson and its problems. Without a lesson: one still to come (`toCome`), or problems a module has before any lesson. */
export interface Chapter {
  readonly lesson: TrackItem | null;
  readonly toCome: ChapterToCome | null;
  readonly problems: readonly TrackItem[];
  readonly done: number;
  readonly total: number;
}

export interface CourseModule {
  readonly title: string;
  readonly chapters: readonly Chapter[];
  readonly done: number;
  readonly total: number;
}

export interface CourseStage {
  readonly stage: CourseStageDef;
  readonly modules: readonly CourseModule[];
  readonly done: number;
  readonly total: number;
  /** How many of the stage's planned chapters have their lesson here. */
  readonly chapters: number;
  /** How many chapters the stage plans in the course's language. */
  readonly planned: number;
  /** Nothing at all yet (no lesson, no problem, not even what its chapters will teach), some of its lessons, or all of them. */
  readonly state: "soon" | "partial" | "full";
}

/** The next thing to do: the first lesson or problem, in the course's order, not done and not locked. */
export interface CourseNext {
  readonly item: TrackItem;
  readonly stage: CourseStage | null;
  readonly module: CourseModule;
  readonly chapter: Chapter;
}

export interface CourseView {
  /** The course this is, or null for the whole track in every language (no stages: every module is "more"). */
  readonly course: CourseDef | null;
  /** The course's own stages. */
  readonly stages: readonly CourseStage[];
  /** Modules none of whose lessons is one of the course's chapters, after the stages: only in a course of every stage. */
  readonly other: readonly CourseModule[];
  readonly done: number;
  readonly total: number;
  readonly lessons: number;
  readonly problems: number;
  readonly next: CourseNext | null;
}

/** A track module in a course: its stage (by index in the course; null when none of its lessons is one of the course's chapters) and the items the course shows. */
export interface PlacedModule {
  readonly title: string;
  /** The curriculum module it is, where the API says. */
  readonly slug: string | null;
  readonly stage: number | null;
  /** Its place among the course's chapters: its first one's. */
  readonly at: number;
  readonly items: readonly TrackItem[];
}

/** Every planned chapter's place in a course: its stage (by index) and its position in the whole course. */
export function chapterPlaces(stages: readonly CourseStageDef[]): ReadonlyMap<string, { readonly stage: number; readonly at: number }> {
  return new Map(stages.flatMap((s, stage) => s.chapters.map((slug) => [slug, { stage }] as const)).map(([slug, place], at) => [slug, { ...place, at }]));
}

const isDone = (item: TrackItem) => item.status === "done";
/** A code problem (an older server sends no languages: taken as one). An MCQ is a quiz, never a problem (owner, 17 Dec 2026). */
export const isCodeProblem = (item: Pick<TrackItem, "kind" | "languages">): boolean => item.kind === "problem" && (item.languages === undefined || item.languages.length > 0);
export const isQuiz = (item: Pick<TrackItem, "kind" | "languages">): boolean => item.kind === "problem" && !isCodeProblem(item);
/** What a done-of-total counts: lessons and code problems; an MCQ item shows, but does not count. The course's ring and a lesson's contents count alike. */
export const countsToward = (item: Pick<TrackItem, "kind" | "languages">): boolean => item.kind === "lesson" || isCodeProblem(item);
const count = (items: readonly TrackItem[]) => {
  const counted = items.filter(countsToward);
  return { done: counted.filter(isDone).length, total: counted.length };
};

/**
 * A module's items as chapters: each lesson starts one, and the problems after it are its own; a problem that says its
 * chapter (one whose lesson is not published) is that chapter's. The module's chapters still to come (`toCome`) are
 * among them, each where the course plans it (`places`), with its problems or none.
 */
export function chaptersOf(items: readonly TrackItem[], toCome: readonly ChapterToCome[] = [], places: ReadonlyMap<string, { readonly at: number }> = new Map()): readonly Chapter[] {
  const groups: { slug: string | null; lesson: TrackItem | null; problems: TrackItem[] }[] = [];
  for (const item of items) {
    if (item.kind === "lesson") {
      groups.push({ slug: item.slug, lesson: item, problems: [] });
      continue;
    }
    const own = item.chapter === undefined ? groups.at(-1) : groups.find((g) => g.slug === item.chapter);
    if (own === undefined) groups.push({ slug: item.chapter ?? null, lesson: null, problems: [item] });
    else own.problems.push(item);
  }
  for (const chapter of toCome) {
    if (groups.some((g) => g.slug === chapter.slug)) continue;
    const at = places.get(chapter.slug)?.at ?? Infinity;
    const after = groups.findIndex((g) => g.slug !== null && (places.get(g.slug)?.at ?? -1) > at);
    groups.splice(after < 0 ? groups.length : after, 0, { slug: chapter.slug, lesson: null, problems: [] });
  }
  return groups.map(({ slug, lesson, problems }) => ({
    lesson,
    problems,
    toCome: lesson === null ? (toCome.find((c) => c.slug === slug) ?? null) : null,
    ...count(lesson === null ? problems : [lesson, ...problems]),
  }));
}

export const chapterItems = (chapter: Chapter): readonly TrackItem[] => (chapter.lesson === null ? chapter.problems : [chapter.lesson, ...chapter.problems]);

/** The items a course in `lang` shows: its language's problems, and no chapter written in another language (its lesson and its problems). */
export function itemsIn(items: readonly TrackItem[], lang: CodeLang | null, langOnly: Readonly<Record<string, CodeLang>> = {}): readonly TrackItem[] {
  if (lang === null) return items;
  const out: TrackItem[] = [];
  let skipping = false;
  for (const item of items) {
    const chapter = item.kind === "lesson" ? item.slug : item.chapter;
    if (chapter !== undefined) skipping = (langOnly[chapter] ?? lang) !== lang;
    if (!skipping && inLanguage(item, lang)) out.push(item);
  }
  return out;
}

/**
 * The track's modules a course holds, in its stages' order. A module is placed by its first lesson that is one of
 * the course's planned chapters, else (none written yet) as the curriculum's module it is; one that cannot be placed only shows in a course of every stage (`everyStage`), or
 * with no course. Its items are those of the course's language; a module left with none is left out.
 */
export function courseModules(view: TrackView | null, course: CourseDef | null): readonly PlacedModule[] {
  const places = chapterPlaces(course?.stages ?? []);
  const everyStage = course === null || course.everyStage;
  const lang = course?.lang ?? null;
  /** Where a module with no lesson yet stands: at the first of its chapters, else at the end of its stage. */
  const curriculumPlace = (slug: string | undefined, items: readonly TrackItem[]) => {
    const stage = slug === undefined ? -1 : (course?.stages ?? []).findIndex((s) => s.modules?.includes(slug));
    if (stage < 0) return undefined;
    const { chapters, toCome } = course!.stages[stage]!;
    const own = [...items.map((i) => i.chapter ?? ""), ...(toCome?.find((m) => m.slug === slug)?.chapters ?? []).map((c) => c.slug)].flatMap((c) => places.get(c)?.at ?? []);
    return { stage, at: own.length > 0 ? Math.min(...own) : (places.get(chapters.at(-1) ?? "")?.at ?? 0) };
  };
  const placed: { module: PlacedModule; at: number; index: number }[] = [];
  const other: PlacedModule[] = [];
  (view?.modules ?? []).forEach((m, index) => {
    const place = m.items.flatMap((item) => (item.kind === "lesson" ? (places.get(item.slug) ?? []) : []))[0] ?? curriculumPlace(m.slug, m.items);
    if (place === undefined && !everyStage) return;
    const items = itemsIn(m.items, lang, course?.langOnly);
    if (items.length === 0) return;
    const module: PlacedModule = { title: m.title, slug: m.slug ?? null, stage: place?.stage ?? null, at: place?.at ?? Infinity, items };
    if (place === undefined) other.push(module);
    else placed.push({ module, at: place.at, index });
  });
  placed.sort((a, b) => a.at - b.at || a.index - b.index);
  return [...placed.map((p) => p.module), ...other];
}

/**
 * A course laid out in its stages: each stage's modules with their chapters, those whose lesson is still to come among
 * them. Every number counts what is published only. With no track (not published yet), every stage is coming soon. With no course,
 * the whole track in every language, every module under "more".
 */
export function courseOf(view: TrackView | null, course: CourseDef | null = null): CourseView {
  const places = chapterPlaces(course?.stages ?? []);
  const placed = courseModules(view, course).map((m) => {
    const toCome = m.stage === null ? undefined : course?.stages[m.stage]?.toCome?.find((x) => x.slug === m.slug);
    return { placed: m, module: { title: m.title, chapters: chaptersOf(m.items, toCome?.chapters, places), ...count(m.items) } as CourseModule };
  });
  const stages = (course?.stages ?? []).map((stage, i): CourseStage => {
    const here = placed.filter((p) => p.placed.stage === i);
    // The modules of which nothing is published yet, by what their chapters will teach.
    const bare = (stage.toCome ?? [])
      .filter((m) => !here.some((p) => p.placed.slug === m.slug))
      .map((m) => ({ at: places.get(m.chapters[0]?.slug ?? "")?.at ?? Infinity, module: { title: m.title, chapters: chaptersOf([], m.chapters, places), done: 0, total: 0 } as CourseModule }));
    const modules = [...here.map((p) => ({ at: p.placed.at, module: p.module })), ...bare].sort((a, b) => a.at - b.at).map((p) => p.module);
    const chapters = new Set(here.flatMap((p) => p.placed.items.filter((item) => item.kind === "lesson" && places.get(item.slug)?.stage === i).map((item) => item.slug))).size;
    const planned = stage.chapters.length;
    const done = modules.reduce((n, m) => n + m.done, 0);
    const total = modules.reduce((n, m) => n + m.total, 0);
    return { stage, modules, done, total, chapters, planned, state: modules.length === 0 ? "soon" : chapters < planned ? "partial" : "full" };
  });
  const other = placed.filter((p) => p.placed.stage === null).map((p) => p.module);
  const firstIn = (stage: CourseStage | null, modules: readonly CourseModule[]): CourseNext | null => {
    for (const module of modules) {
      for (const chapter of module.chapters) {
        const item = chapterItems(chapter).find((x) => !isDone(x) && !x.locked);
        if (item !== undefined) return { item, stage, module, chapter };
      }
    }
    return null;
  };
  let next: CourseNext | null = null;
  for (const stage of stages) {
    next = firstIn(stage, stage.modules);
    if (next !== null) break;
  }
  next ??= firstIn(null, other);
  const all = [...stages.flatMap((s) => s.modules), ...other].flatMap((m) => m.chapters.flatMap(chapterItems));
  return {
    course,
    stages,
    other,
    ...count(all),
    lessons: all.filter((x) => x.kind === "lesson").length,
    problems: all.filter(isCodeProblem).length,
    next,
  };
}

/** A module's place in its course: its stage (none in a course of a track of its own, or past the stages), and its key. */
export interface PlacedInCourse {
  readonly module: CourseModule;
  readonly stage: CourseStage | null;
  readonly key: string;
}

/** A module's key: its first chapter, which stays put when its title turns to the other reading language (tracker row 142q). */
const moduleKey = (module: CourseModule, i: number): string => `${i}-${module.chapters[0]?.lesson?.slug ?? module.chapters[0]?.toCome?.slug ?? module.chapters[0]?.problems[0]?.slug ?? ""}`;

/** The modules a course's page lists, in order. */
export const modulesOf = (view: CourseView): readonly PlacedInCourse[] =>
  [...view.stages.flatMap((stage) => stage.modules.map((module) => ({ module, stage }))), ...view.other.map((module) => ({ module, stage: null }))].map((p, i) => ({ ...p, key: moduleKey(p.module, i) }));

/** Where this tab keeps the module last opened in a course, so coming back from a lesson shows the same one. */
export const moduleKeyOf = (site: string, course: string): string => `parikshaa.learn.${site}.module.${course}`;

/** This tab's own memory; where a browser has none, a choice is kept for the page only. */
export const tabStore = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // Kept for this page only.
    }
  },
};

/** A title's own name and what follows its colon ("Two pointers: O(n) with two fingers"). */
export function twoParts(title: string): readonly [string, string] {
  const at = title.indexOf(": ");
  return at < 0 ? [title, ""] : [title.slice(0, at), title.slice(at + 2)];
}

/** A chapter's place among the modules a course lists: its module, and the two numbers its colour comes from (chapter-art.tsx). Null for one the course does not have. */
export function chapterSpot(view: CourseView, slug: string): { readonly module: CourseModule; readonly moduleAt: number; readonly at: number } | null {
  for (const [moduleAt, { module }] of modulesOf(view).entries()) {
    const at = module.chapters.filter((c) => c.lesson !== null || c.toCome !== null).findIndex((c) => (c.lesson ?? c.toCome)!.slug === slug);
    if (at >= 0) return { module, moduleAt, at };
  }
  return null;
}

/** The track as a course holds it (its modules, in its order, with its items), for a lesson's contents and neighbours. */
export function courseTrack(view: TrackView, course: CourseDef): TrackView {
  const modules = courseModules(view, course).map((m) => ({ title: m.title, items: m.items, done: count(m.items).done }));
  const items = count(modules.flatMap((m) => m.items));
  return { ...view, modules, items: items.total, done: items.done };
}

export interface LiveCourse {
  readonly course: CourseDef;
  readonly view: CourseView;
}

/** A track's view with the catalog's courses of it (course-parts.tsx `useCourse`): what Aaj lays out. */
export interface CoursesTrackView extends TrackView {
  readonly courses?: readonly CourseDef[];
}

/** The courses with something published (the catalog's `live`), in the catalog's order, each laid out on the track: what Aaj picks from. */
export function liveCourses(view: CoursesTrackView | null): readonly LiveCourse[] {
  if (view === null) return [];
  return (view.courses ?? []).filter((course) => course.live).map((course) => ({ course, view: courseOf(view, course) }));
}

/** Where an item opens in a course: a lesson in Learn's reader with the track and the course, a problem in its workspace with the course. */
export function itemPath(item: Pick<TrackItem, "kind" | "slug">, courseId: string | null, track: string = LAUNCH_TRACK): string {
  const slug = encodeURIComponent(item.slug);
  const inCourse = courseId === null ? "" : `course=${encodeURIComponent(courseId)}`;
  return item.kind === "lesson" ? `lessons/${slug}?track=${encodeURIComponent(track)}${inCourse === "" ? "" : `&${inCourse}`}` : `problems/${slug}${inCourse === "" ? "" : `?${inCourse}`}`;
}

/** Where a chapter opens in a course: its lesson's address, which shows what it will teach until the lesson is published. */
export const chapterPath = (slug: string, courseId: string | null, track?: string): string => itemPath({ kind: "lesson", slug }, courseId, track);

/** The stage at hand when nothing is left to do or to start: the last with something published in it, else the first that shows anything. */
export const lastStage = (view: CourseView): CourseStage | null => [...view.stages].reverse().find((s) => s.total > 0) ?? view.stages.find((s) => s.state !== "soon") ?? null;

/* ---------------- the course this device follows ---------------- */

/** Where this device keeps the course it last opened on a site. */
export const courseKey = (site: string): string => `parikshaa.learn.${site}.course`;

/** What a course's slug may be (the catalog's, core CATALOG_SLUG). */
const SLUG = /^[a-z0-9][a-z0-9-]{0,40}$/;

export function rememberCourse(store: FlagStore | null, site: string, id: string): void {
  try {
    store?.setItem(courseKey(site), id);
  } catch {
    // Kept for this page only.
  }
}

/** The course this device last opened on the site, if what is kept could be one (the catalog decides whether it still is: `pickCourse`). */
export function rememberedCourse(store: FlagStore | null, site: string): string | null {
  try {
    const id = store?.getItem(courseKey(site)) ?? null;
    return id !== null && SLUG.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** The course Aaj follows: the one last opened here if it is live, else the catalog's default if live, else the first live one. */
export function pickCourse(remembered: string | null, live: readonly CourseDef[]): CourseDef | null {
  return live.find((c) => c.id === remembered) ?? live.find((c) => c.default) ?? live[0] ?? null;
}

/** The course this device follows: the one it remembers when live, else the default, else the first live, else any. */
export function followedCard(courses: readonly CourseCard[], remembered: string | null): CourseCard | null {
  const live = courses.filter((c) => c.live);
  return live.find((c) => c.slug === remembered) ?? live.find((c) => c.default) ?? live[0] ?? courses.find((c) => c.default) ?? courses[0] ?? null;
}
