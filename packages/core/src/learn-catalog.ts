/**
 * Learn's catalog (TUF-PARITY-PLAN §4 TP1, migration 0099; docs/learn/launch/tp1/map-catalog.md §3): how a practice
 * site's Learn arranges its content. One tree, by kind:
 *
 * - `hub`: the Courses page; its roadmaps are its tabs.        - `roadmap` (under a hub): a timeline of steps.
 * - `step` (under a roadmap): a stop on the timeline; its cards are courses, sheets or small widgets.
 * - `course` / `sheet`: what a learner opens (course/<slug>, sheet/<slug>). Filled from a track (`source`) or by hand.
 * - `section` (under a course or a sheet) and `subsection` (under a sheet's section): a stage or a module of the
 *   track, or a hand-picked list of problems and lessons.
 *
 * Text is content: in English or Hinglish (`text_language`), with the other in `translations` (0079). UI words
 * (chips, "Stages", "Coming soon") stay in Learn's code, in English. A site with no catalog rows is served the
 * built-in launch catalog (learn-catalog-default.ts), exactly what Learn showed before.
 *
 * Pure and shared: the API checks and serves it, the console edits it, Learn reads it. The checks are the same
 * kind as learn-config.ts: `*Problems` names what is wrong in words the console shows, `normalize*` reads any stored
 * value without throwing.
 */
import { isTextLanguage, type TextLanguage } from "./text-language.js";

export const CATALOG_KINDS = ["hub", "roadmap", "step", "course", "sheet", "section", "subsection"] as const;
export type CatalogKind = (typeof CATALOG_KINDS)[number];

/** Which kind a node of each kind sits under (null: it stands alone). Migration 0099 checks the null half. */
export const CATALOG_PARENTS: { readonly [K in CatalogKind]: readonly (CatalogKind | null)[] } = {
  hub: [null],
  roadmap: ["hub"],
  step: ["roadmap"],
  course: [null],
  sheet: [null],
  section: ["course", "sheet"],
  subsection: ["section"],
};

/** The kinds in an address, so with a slug. */
export const SLUG_KINDS: readonly CatalogKind[] = ["hub", "roadmap", "course", "sheet"];
export const CATALOG_SLUG = /^[a-z0-9][a-z0-9-]{0,40}$/;

export const CODE_LANGS = ["cpp", "java", "python", "c", "javascript"] as const;
export type CatalogCodeLang = (typeof CODE_LANGS)[number];
/** A cover's colour: DESIGN-SYSTEM tokens only (tracks pen, language courses coin, DSA teal, CP ai). */
export const COVER_TONES = ["pen", "teal", "coin", "ai"] as const;
export type CoverTone = (typeof COVER_TONES)[number];
export const COVER_MOTIFS = ["grid", "dots", "lines", "waves"] as const;
export type CoverMotif = (typeof COVER_MOTIFS)[number];
export const CARD_BADGES = ["popular", "new"] as const;
export type CardBadge = (typeof CARD_BADGES)[number];
/** How a sheet opens: as the list, or one item at a time ("Focus mode"). */
export const SHEET_OPENINGS = ["list", "focus"] as const;
export type SheetOpening = (typeof SHEET_OPENINGS)[number];

export interface CatalogFaq {
  readonly q: string;
  readonly a: string;
}

export const CATALOG_LIMITS = {
  title: 160,
  subtitle: 400,
  body: 20_000,
  translations: 60_000,
  meta: 16_384,
  group: 40,
  label: 40,
  faq: 30,
  faqQuestion: 300,
  faqAnswer: 4_000,
  minutes: 100_000,
  levels: 3,
  levelLabel: 24,
  widgetTags: 12,
  links: 5,
  linkLabel: 60,
  href: 500,
  items: 500,
  cards: 12,
  order: 500,
} as const;

// --- meta, by kind ---------------------------------------------------------------------------------------------------

export interface HubMeta {
  /** A lucide icon name for its tab, or none. */
  readonly icon: string | null;
}
export type RoadmapMeta = Readonly<Record<string, never>>;
export interface StepMeta {
  /** Shown as optional on the timeline. */
  readonly optional: boolean;
  readonly badge: "plus" | null;
}

export interface CourseMeta {
  /** The chip it falls under on the Courses page: "track", "lang", "dsa", "cp" or staff's own word. */
  readonly group: string;
  /** Its code: a lesson or a problem opened in it shows only this language's code. Null: every language. */
  readonly codeLang: CatalogCodeLang | null;
  readonly tone: CoverTone;
  readonly motif: CoverMotif;
  /** The cover's corner text (Latin; upper case by CSS). */
  readonly label: string;
  readonly badge: CardBadge | null;
  /** Staff's hours over the computed ones (minutes). */
  readonly stats: { readonly minutes: number | null };
  /** What Aaj and the bare /course follow while a device has opened no course; one course at most. */
  readonly default: boolean;
  /** May a learner pin it to their dashboard. */
  readonly pinnable: boolean;
  /** Questions and answers under its About, in the node's own language (the other's in translations). */
  readonly faq: readonly CatalogFaq[];
}

export interface SheetLevelSetting {
  readonly tier: 1 | 2 | 3;
  /** Learn's English word for it (never another platform's level names). */
  readonly label: string;
  /** The difficulties in it, unless an item says its own tier. */
  readonly difficulties: readonly ("easy" | "medium" | "hard")[];
}

export interface SheetMeta extends CourseMeta {
  readonly levels: readonly SheetLevelSetting[];
  readonly opening: SheetOpening;
}

export type SectionMeta = Readonly<Record<string, never>>;
export type SubsectionMeta = Readonly<Record<string, never>>;

export interface CatalogMetaByKind {
  readonly hub: HubMeta;
  readonly roadmap: RoadmapMeta;
  readonly step: StepMeta;
  readonly course: CourseMeta;
  readonly sheet: SheetMeta;
  readonly section: SectionMeta;
  readonly subsection: SubsectionMeta;
}

// --- source, by kind -------------------------------------------------------------------------------------------------

/** A course or a sheet filled from a track: its stages `from`-`to` (a sheet: every module of the track). */
export interface TrackSource {
  readonly type: "track";
  readonly track: string;
  readonly from: string | null;
  readonly to: string | null;
}
/** A section of a track-bound course is a stage; of a track-bound sheet, a curriculum module. */
export type SectionSource = { readonly stage: string } | { readonly module: string };
export type SubsectionSource = { readonly module: string };

export interface CatalogSourceByKind {
  readonly hub: null;
  readonly roadmap: null;
  readonly step: null;
  readonly course: TrackSource | null;
  readonly sheet: TrackSource | null;
  readonly section: SectionSource | null;
  readonly subsection: SubsectionSource | null;
}

// --- cards and items -------------------------------------------------------------------------------------------------

/** A step's card that is not a course or a sheet. */
export type CatalogWidget =
  | { readonly type: "topics"; readonly tags: readonly string[] }
  | { readonly type: "companies" }
  | { readonly type: "link"; readonly href: string; readonly label: string };

export interface CatalogLink {
  readonly href: string;
  readonly label: string;
}

/** A hand-picked item's resources: a video (played inside Learn only from learn-config `video.hosts`) and links. */
export interface CatalogItemExtras {
  readonly video: { readonly url: string } | null;
  readonly links: readonly CatalogLink[];
}

/** The other language of a node's text; keys only `en` and `hi-Latn`, never the node's own (0079). */
export interface CatalogTranslation {
  readonly title?: string;
  readonly subtitle?: string;
  readonly body?: string;
  readonly faq?: readonly CatalogFaq[];
}
export type CatalogTranslations = Partial<Readonly<Record<TextLanguage, CatalogTranslation>>>;

// --- learner views ---------------------------------------------------------------------------------------------------

/** A course's or a sheet's size: computed by the API (minutes may be staff's). */
export interface CatalogStats {
  readonly sections: number;
  readonly modules: number;
  readonly lessons: number;
  readonly problems: number;
  /** Lesson quiz questions (prep_lesson_quiz) and MCQ items. */
  readonly quizzes: number;
  readonly minutes: number;
}

interface CardBase {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly group: string;
  readonly codeLang: CatalogCodeLang | null;
  readonly tone: CoverTone;
  readonly motif: CoverMotif;
  readonly label: string;
  readonly badge: CardBadge | null;
  /** The track it is filled from, or null when filled by hand. */
  readonly track: string | null;
  readonly stats: CatalogStats;
  /** Signed in: the learner's done of total. Signed out: null. */
  readonly progress: { readonly done: number; readonly total: number } | null;
  /** Has something published in it; a course that is not live is not listed (today's `liveCourses`). */
  readonly live: boolean;
  /** The language its title was served in. */
  readonly textLanguage: TextLanguage;
  readonly textLanguages: readonly TextLanguage[];
}

export interface CourseCard extends CardBase {
  readonly kind: "course";
  /** Its first and last stage, for a track-bound course. */
  readonly from: string | null;
  readonly to: string | null;
  readonly default: boolean;
  readonly pinnable: boolean;
  /** Has chapters whose lesson is still to come with what each will teach (`CourseSection.toCome`): its page opens though nothing in it is published. Absent from a server before Dec 2026. */
  readonly outlined?: boolean;
}

export interface SheetCard extends CardBase {
  readonly kind: "sheet";
  readonly pinnable: boolean;
}

export interface CatalogRoadmapLink {
  readonly slug: string;
  readonly title: string;
}

export interface HubSummary {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly roadmaps: readonly CatalogRoadmapLink[];
}

/** GET /practice/:site/catalog: the Courses page, its chips, Aaj's follow, and the shell's check of a course slug. */
export interface CatalogIndex {
  readonly hubs: readonly HubSummary[];
  readonly courses: readonly CourseCard[];
  readonly sheets: readonly SheetCard[];
  /** The default course's slug (meta.default), or null. */
  readonly default: string | null;
}

export type StepCard = CourseCard | SheetCard | { readonly kind: "widget"; readonly widget: CatalogWidget };

export interface StepView {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly optional: boolean;
  readonly badge: "plus" | null;
  readonly cards: readonly StepCard[];
}

/** The headline's real counts, each null below learn-config `socialProofFloor` (never made up). */
export interface CatalogCounts {
  readonly learners: number | null;
  readonly problems: number | null;
  readonly lessons: number | null;
}

/** GET /practice/:site/catalog/hubs/:hub?roadmap=: a hub's tabs and one roadmap's timeline. */
export interface HubView {
  readonly hub: { readonly slug: string; readonly title: string; readonly subtitle: string; readonly textLanguage: TextLanguage };
  readonly roadmaps: readonly CatalogRoadmapLink[];
  /** The roadmap asked for, else the hub's first; null when the hub has none. */
  readonly roadmap: { readonly slug: string; readonly title: string; readonly subtitle: string; readonly steps: readonly StepView[] } | null;
  readonly counts: CatalogCounts;
}

export interface CourseSection {
  readonly id: string;
  /** A track-bound course's stage id (S0...), else null. */
  readonly stage: string | null;
  readonly title: string;
  /** The curriculum's chapter slugs it plans, in order (a stage with nothing published still shows, "Coming soon"). */
  readonly plannedChapters: readonly string[];
  /** The curriculum's module slugs in it. */
  readonly modules: readonly string[];
  /** Its chapters whose lesson is not published yet and that have an outline, in English, under their modules, in order. Absent from a server before Dec 2026. */
  readonly toCome?: readonly { readonly slug: string; readonly title: string; readonly chapters: readonly { readonly slug: string; readonly title: string }[] }[];
}

/** A chapter to go to from another: its lesson, or its outline while it has none (`written` false); the address is the same. */
export interface ChapterStep {
  readonly slug: string;
  readonly title: string;
  readonly written: boolean;
}

/**
 * GET /practice/:site/catalog/chapters/:chapter: a chapter whose lesson is not published yet: what it will teach (in
 * English, inline Markdown) and its published problems. Not a lesson: nothing counts it, and nothing marks it done.
 */
export interface ChapterView {
  readonly slug: string;
  readonly title: string;
  readonly track: string;
  /** The course it is read in, when that course has it. */
  readonly course: string | null;
  readonly stage: string;
  readonly module: string;
  readonly about: string;
  readonly outcomes: readonly string[];
  readonly sections: readonly { readonly title: string; readonly detail: string; readonly points: readonly string[] }[];
  readonly examples: readonly { readonly title: string; readonly idea: string }[];
  readonly mistakes: readonly string[];
  readonly problems: readonly ChapterProblem[];
  readonly progress: { readonly done: number; readonly total: number };
  readonly prev: ChapterStep | null;
  readonly next: ChapterStep | null;
}

export type ChapterProblem = Pick<SheetItem, "kind" | "slug" | "title" | "difficulty" | "estMinutes" | "status" | "locked" | "languages">;

/** GET /practice/:site/catalog/courses/:slug. Items and standing still come from GET /tracks/:track. */
export interface CourseDetail extends CourseCard {
  readonly body: string;
  readonly faq: readonly CatalogFaq[];
  readonly sections: readonly CourseSection[];
  /** Chapters written in one code language: only in that language's courses (courses.ts LANGUAGE_CHAPTERS before TP1). */
  readonly langOnly: Readonly<Record<string, CatalogCodeLang>>;
}

export interface SheetItem {
  readonly kind: "problem" | "lesson";
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard" | null;
  readonly estMinutes: number;
  readonly status: "done" | "attempted" | null;
  readonly locked: boolean;
  /** A code problem's languages (`sql` for an SQL one); empty otherwise. */
  readonly languages: readonly string[];
  /** A lesson's quiz questions. */
  readonly quiz: number;
  /** What a problem is about, where its tags say: "Two pointers". */
  readonly topic?: string;
  /** The day (IST) the learner first solved it, or finished the lesson. */
  readonly doneOn?: string;
  /** Its level (`levels`): its own override, else its difficulty's; null for an item with neither (a lesson). */
  readonly tier: 1 | 2 | 3 | null;
  readonly extras: CatalogItemExtras;
}

export interface SheetLevelView {
  readonly tier: 1 | 2 | 3;
  readonly label: string;
  readonly done: number;
  readonly total: number;
}

export interface SheetSubsection {
  readonly id: string;
  readonly title: string;
  readonly done: number;
  readonly total: number;
  readonly items: readonly SheetItem[];
}

export interface SheetSection {
  readonly id: string;
  readonly title: string;
  readonly done: number;
  readonly total: number;
  /** A one-level section has one sub-section with its own id and title (the module itself). */
  readonly subsections: readonly SheetSubsection[];
}

/** GET /practice/:site/catalog/sheets/:slug. */
export interface SheetView extends SheetCard {
  readonly body: string;
  readonly faq: readonly CatalogFaq[];
  readonly opening: SheetOpening;
  readonly levels: readonly SheetLevelView[];
  readonly sections: readonly SheetSection[];
  /** Learners on it in the last minutes, null below the floor or while not counted (never made up). */
  readonly online: number | null;
  /** The learner's next item, or null (signed out, or all done). */
  readonly next: { readonly kind: "problem" | "lesson"; readonly slug: string; readonly title: string } | null;
}

// --- staff -----------------------------------------------------------------------------------------------------------

/** A node as staff read and write it (the row, with its version). */
export interface StaffNode {
  readonly id: string;
  readonly kind: CatalogKind;
  readonly parentId: string | null;
  readonly slug: string | null;
  readonly position: number;
  readonly textLanguage: TextLanguage;
  readonly title: string;
  readonly subtitle: string;
  readonly body: string;
  readonly translations: CatalogTranslations;
  readonly meta: Readonly<Record<string, unknown>>;
  readonly source: Readonly<Record<string, unknown>> | null;
  readonly published: boolean;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}

export interface StaffCard {
  readonly stepId: string;
  readonly position: number;
  readonly targetId: string | null;
  readonly widget: CatalogWidget | null;
}

export interface StaffItem {
  readonly nodeId: string;
  readonly position: number;
  readonly problemId: string | null;
  readonly lessonId: string | null;
  readonly tier: 1 | 2 | 3 | null;
  readonly extras: CatalogItemExtras;
}

/** GET /practice-admin/catalog: the whole tree, and per node the content languages it still lacks (Hinglish only). */
export interface StaffCatalog {
  readonly nodes: readonly StaffNode[];
  readonly cards: readonly StaffCard[];
  readonly items: readonly StaffItem[];
  readonly missing: Readonly<Record<string, readonly TextLanguage[]>>;
  /** True while the site has no rows and Learn serves the built-in launch catalog. */
  readonly builtIn: boolean;
}

/** What a person writes when they make or change a node. */
export interface CatalogNodeDraft {
  readonly kind: CatalogKind;
  readonly parentId: string | null;
  readonly slug: string | null;
  readonly textLanguage: TextLanguage;
  readonly title: string;
  readonly subtitle: string;
  readonly body: string;
  readonly translations: CatalogTranslations;
  readonly meta: Readonly<Record<string, unknown>>;
  readonly source: Readonly<Record<string, unknown>> | null;
}

/**
 * Who may do what in the console (map-catalog §3.4; existing roles only). Publish-level writes ask for two-step
 * sign-in (staff-auth NEEDS_TWO_FACTOR); every catalog page refuses API keys.
 */
export const CATALOG_PERMISSIONS = {
  read: "content:read",
  /** Make or change an unpublished node, its cards and items; reorder inside an unpublished parent. */
  editDraft: "content:edit",
  /** Publish or unpublish; change a published node; reorder, move or change anything under a published parent; seed. */
  editLive: "content:publish",
  delete: "content:delete",
} as const;

/** The audit actions of the console's catalog pages. */
export const CATALOG_AUDIT = ["learn.catalog_node_created", "learn.catalog_node_changed", "learn.catalog_node_published", "learn.catalog_node_unpublished", "learn.catalog_node_deleted", "learn.catalog_node_reordered", "learn.catalog_seeded"] as const;

// --- checks ----------------------------------------------------------------------------------------------------------

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const oneOf = <T extends string>(list: readonly T[], value: unknown): value is T => typeof value === "string" && (list as readonly string[]).includes(value);
const text = (value: unknown, max: number, min = 1): string | null => (typeof value === "string" && value.trim().length >= min && value.length <= max ? value : null);
const STAGE = /^S\d{1,2}$/;
const MODULE = /^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/;
const TAG = /^[a-z0-9][a-z0-9-]{0,39}$/;
const C = CATALOG_LIMITS;

/** An https link, or a Learn address (`practice?topic=dp`, `course/cpp`). Never another scheme. */
export function catalogHrefOk(href: unknown): href is string {
  if (typeof href !== "string" || href.length === 0 || href.length > C.href) return false;
  if (/^[a-z][a-z0-9-]*(\/[a-z0-9][a-z0-9-]*)*(\?[a-zA-Z0-9=&_.+-]*)?$/.test(href)) return true;
  try {
    const u = new URL(href);
    return u.protocol === "https:" && u.username === "" && u.password === "";
  } catch {
    return false;
  }
}

function faqProblems(value: unknown, at: string, problems: string[]): readonly CatalogFaq[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > C.faq) {
    problems.push(`${at}: at most ${C.faq} questions`);
    return [];
  }
  const out: CatalogFaq[] = [];
  for (const [i, f] of value.entries()) {
    const q = isRecord(f) ? text(f["q"], C.faqQuestion) : null;
    const a = isRecord(f) ? text(f["a"], C.faqAnswer) : null;
    if (q === null) problems.push(`${at}[${i}].q: 1 to ${C.faqQuestion} characters`);
    if (a === null) problems.push(`${at}[${i}].a: 1 to ${C.faqAnswer} characters`);
    if (q !== null && a !== null) out.push({ q, a });
  }
  return out;
}

const DEFAULT_LEVELS: readonly SheetLevelSetting[] = [
  { tier: 1, label: "Warm-up", difficulties: ["easy"] },
  { tier: 2, label: "Steady", difficulties: ["medium"] },
  { tier: 3, label: "Stretch", difficulties: ["hard"] },
];

export const DEFAULT_COURSE_META: CourseMeta = { group: "track", codeLang: null, tone: "pen", motif: "grid", label: "", badge: null, stats: { minutes: null }, default: false, pinnable: true, faq: [] };
export const DEFAULT_SHEET_META: SheetMeta = { ...DEFAULT_COURSE_META, group: "sheet", levels: DEFAULT_LEVELS, opening: "list" };

function courseMeta(meta: Record<string, unknown>, problems: string[]): CourseMeta {
  const d = DEFAULT_COURSE_META;
  const group = text(meta["group"], C.group);
  if (meta["group"] !== undefined && group === null) problems.push(`meta.group: 1 to ${C.group} characters`);
  const codeLang = meta["codeLang"] ?? null;
  if (codeLang !== null && !oneOf(CODE_LANGS, codeLang)) problems.push(`meta.codeLang: ${CODE_LANGS.join(", ")} or none`);
  if (meta["tone"] !== undefined && !oneOf(COVER_TONES, meta["tone"])) problems.push(`meta.tone: ${COVER_TONES.join(", ")}`);
  if (meta["motif"] !== undefined && !oneOf(COVER_MOTIFS, meta["motif"])) problems.push(`meta.motif: ${COVER_MOTIFS.join(", ")}`);
  const label = text(meta["label"], C.label, 0);
  if (meta["label"] !== undefined && label === null) problems.push(`meta.label: at most ${C.label} characters`);
  const badge = meta["badge"] ?? null;
  if (badge !== null && !oneOf(CARD_BADGES, badge)) problems.push(`meta.badge: ${CARD_BADGES.join(", ")} or none`);
  const stats = isRecord(meta["stats"]) ? meta["stats"] : {};
  const minutes = stats["minutes"] ?? null;
  if (minutes !== null && !(typeof minutes === "number" && Number.isInteger(minutes) && minutes >= 1 && minutes <= C.minutes)) problems.push(`meta.stats.minutes: a whole number from 1 to ${C.minutes}, or none`);
  for (const key of ["default", "pinnable"] as const) if (meta[key] !== undefined && typeof meta[key] !== "boolean") problems.push(`meta.${key}: yes or no`);
  const faq = faqProblems(meta["faq"], "meta.faq", problems);
  return {
    group: group ?? d.group,
    codeLang: oneOf(CODE_LANGS, codeLang) ? codeLang : null,
    tone: oneOf(COVER_TONES, meta["tone"]) ? meta["tone"] : d.tone,
    motif: oneOf(COVER_MOTIFS, meta["motif"]) ? meta["motif"] : d.motif,
    label: label ?? d.label,
    badge: oneOf(CARD_BADGES, badge) ? badge : null,
    stats: { minutes: typeof minutes === "number" && Number.isInteger(minutes) && minutes >= 1 && minutes <= C.minutes ? minutes : null },
    default: typeof meta["default"] === "boolean" ? meta["default"] : d.default,
    pinnable: typeof meta["pinnable"] === "boolean" ? meta["pinnable"] : d.pinnable,
    faq,
  };
}

function sheetLevels(value: unknown, problems: string[]): readonly SheetLevelSetting[] {
  if (value === undefined) return DEFAULT_LEVELS;
  if (!Array.isArray(value) || value.length === 0 || value.length > C.levels) {
    problems.push(`meta.levels: 1 to ${C.levels} levels`);
    return DEFAULT_LEVELS;
  }
  const out: SheetLevelSetting[] = [];
  const tiers = new Set<number>();
  const seen = new Set<string>();
  for (const [i, level] of value.entries()) {
    const before = problems.length;
    const tier = isRecord(level) ? level["tier"] : null;
    if (tier !== 1 && tier !== 2 && tier !== 3) problems.push(`meta.levels[${i}].tier: 1, 2 or 3`);
    else if (tiers.has(tier)) problems.push(`meta.levels: tier ${tier} is listed twice`);
    const label = isRecord(level) ? text(level["label"], C.levelLabel) : null;
    if (label === null) problems.push(`meta.levels[${i}].label: 1 to ${C.levelLabel} characters`);
    const diffs = isRecord(level) ? level["difficulties"] : null;
    if (!Array.isArray(diffs) || !diffs.every((d) => oneOf(["easy", "medium", "hard"] as const, d))) problems.push(`meta.levels[${i}].difficulties: easy, medium, hard`);
    else for (const d of diffs) {
      if (seen.has(d)) problems.push(`meta.levels: ${d} is in two levels`);
      seen.add(d);
    }
    if (typeof tier === "number") tiers.add(tier);
    if (problems.length === before) out.push({ tier: tier as 1 | 2 | 3, label: label!, difficulties: [...(diffs as ("easy" | "medium" | "hard")[])] });
  }
  return out.length === value.length ? out.sort((a, b) => a.tier - b.tier) : DEFAULT_LEVELS;
}

/** A node's meta for its kind, read: what is right is kept, the rest is the default; `problems` names what is wrong. */
export function readCatalogMeta<K extends CatalogKind>(kind: K, input: unknown, problems: string[] = []): CatalogMetaByKind[K] {
  const meta = isRecord(input) ? input : {};
  if (input !== undefined && input !== null && !isRecord(input)) problems.push("meta: an object");
  switch (kind) {
    case "hub": {
      const icon = meta["icon"] ?? null;
      if (icon !== null && !(typeof icon === "string" && /^[a-z][a-z0-9-]{0,39}$/.test(icon))) problems.push("meta.icon: an icon name, or none");
      return { icon: typeof icon === "string" && /^[a-z][a-z0-9-]{0,39}$/.test(icon) ? icon : null } as CatalogMetaByKind[K];
    }
    case "step": {
      if (meta["optional"] !== undefined && typeof meta["optional"] !== "boolean") problems.push("meta.optional: yes or no");
      const badge = meta["badge"] ?? null;
      if (badge !== null && badge !== "plus") problems.push("meta.badge: plus or none");
      return { optional: meta["optional"] === true, badge: badge === "plus" ? "plus" : null } as CatalogMetaByKind[K];
    }
    case "course":
      return courseMeta(meta, problems) as CatalogMetaByKind[K];
    case "sheet": {
      const base = courseMeta({ group: DEFAULT_SHEET_META.group, ...meta }, problems);
      if (meta["opening"] !== undefined && !oneOf(SHEET_OPENINGS, meta["opening"])) problems.push(`meta.opening: ${SHEET_OPENINGS.join(" or ")}`);
      return { ...base, levels: sheetLevels(meta["levels"], problems), opening: oneOf(SHEET_OPENINGS, meta["opening"]) ? meta["opening"] : "list" } as CatalogMetaByKind[K];
    }
    default:
      return {} as CatalogMetaByKind[K];
  }
}

/** A node's source for its kind, read (null: filled by hand); `problems` names what is wrong. */
export function readCatalogSource<K extends CatalogKind>(kind: K, input: unknown, problems: string[] = []): CatalogSourceByKind[K] {
  if (input === null || input === undefined) return null as CatalogSourceByKind[K];
  if (!isRecord(input)) {
    problems.push("source: an object, or none");
    return null as CatalogSourceByKind[K];
  }
  switch (kind) {
    case "course":
    case "sheet": {
      const track = typeof input["track"] === "string" && CATALOG_SLUG.test(input["track"]) ? input["track"] : null;
      const from = input["from"] ?? null;
      const to = input["to"] ?? null;
      const before = problems.length;
      if (input["type"] !== "track") problems.push("source.type: track");
      if (track === null) problems.push("source.track: a track's slug");
      for (const [key, v] of [["from", from], ["to", to]] as const) if (v !== null && !(typeof v === "string" && STAGE.test(v))) problems.push(`source.${key}: a stage such as S4, or none`);
      if ((from === null) !== (to === null)) problems.push("source: from and to together, or neither");
      if (typeof from === "string" && typeof to === "string" && STAGE.test(from) && STAGE.test(to) && Number(from.slice(1)) > Number(to.slice(1))) problems.push("source: from comes before to");
      if (problems.length > before) return null as CatalogSourceByKind[K];
      return { type: "track", track: track!, from: from as string | null, to: to as string | null } as CatalogSourceByKind[K];
    }
    case "section": {
      if (typeof input["stage"] === "string" && STAGE.test(input["stage"])) return { stage: input["stage"] } as CatalogSourceByKind[K];
      if (typeof input["module"] === "string" && MODULE.test(input["module"])) return { module: input["module"] } as CatalogSourceByKind[K];
      problems.push("source: a stage such as S4 or a curriculum module, or none");
      return null as CatalogSourceByKind[K];
    }
    case "subsection": {
      if (typeof input["module"] === "string" && MODULE.test(input["module"])) return { module: input["module"] } as CatalogSourceByKind[K];
      problems.push("source: a curriculum module, or none");
      return null as CatalogSourceByKind[K];
    }
    default:
      problems.push(`source: a ${kind} has none`);
      return null as CatalogSourceByKind[K];
  }
}

/** A node's other-language text, read; `problems` names what is wrong. Never its own language (0079). */
export function readCatalogTranslations(input: unknown, own: TextLanguage, problems: string[] = []): CatalogTranslations {
  if (input === undefined || input === null) return {};
  if (!isRecord(input)) {
    problems.push("translations: an object");
    return {};
  }
  const out: Partial<Record<TextLanguage, CatalogTranslation>> = {};
  for (const [lang, value] of Object.entries(input)) {
    if (!isTextLanguage(lang)) {
      problems.push(`translations.${lang}: only en or hi-Latn`);
      continue;
    }
    if (lang === own) {
      problems.push(`translations.${lang}: the node's own language`);
      continue;
    }
    if (!isRecord(value)) {
      problems.push(`translations.${lang}: an object`);
      continue;
    }
    const t: { title?: string; subtitle?: string; body?: string; faq?: readonly CatalogFaq[] } = {};
    for (const [key, max] of [["title", C.title], ["subtitle", C.subtitle], ["body", C.body]] as const) {
      if (value[key] === undefined) continue;
      const v = text(value[key], max, key === "title" ? 1 : 0);
      if (v === null) problems.push(`translations.${lang}.${key}: at most ${max} characters`);
      else t[key] = v;
    }
    if (value["faq"] !== undefined) t.faq = faqProblems(value["faq"], `translations.${lang}.faq`, problems);
    out[lang] = t;
  }
  if (JSON.stringify(out).length > C.translations) problems.push(`translations: at most ${C.translations} characters in all`);
  return out;
}

/** A step's widget, read, or null with a problem named. */
export function readCatalogWidget(input: unknown, problems: string[] = []): CatalogWidget | null {
  if (!isRecord(input)) {
    problems.push("widget: an object");
    return null;
  }
  switch (input["type"]) {
    case "companies":
      return { type: "companies" };
    case "topics": {
      const tags = input["tags"];
      if (!Array.isArray(tags) || tags.length === 0 || tags.length > C.widgetTags || !tags.every((t) => typeof t === "string" && TAG.test(t))) {
        problems.push(`widget.tags: 1 to ${C.widgetTags} tag words`);
        return null;
      }
      return { type: "topics", tags: [...new Set(tags as string[])] };
    }
    case "link": {
      const label = text(input["label"], C.linkLabel);
      const href = catalogHrefOk(input["href"]) ? input["href"] : null;
      if (label === null) problems.push(`widget.label: 1 to ${C.linkLabel} characters`);
      if (href === null) problems.push("widget.href: an https link or a Learn address");
      return label !== null && href !== null ? { type: "link", href, label } : null;
    }
    default:
      problems.push("widget.type: topics, companies or link");
      return null;
  }
}

/** A hand-picked item's resources, read; `problems` names what is wrong. Whether a video plays inside Learn is learn-config's. */
export function readCatalogItemExtras(input: unknown, problems: string[] = []): CatalogItemExtras {
  if (input === undefined || input === null) return { video: null, links: [] };
  if (!isRecord(input)) {
    problems.push("extras: an object");
    return { video: null, links: [] };
  }
  let video: CatalogItemExtras["video"] = null;
  const v = input["video"] ?? null;
  if (v !== null) {
    const url = isRecord(v) ? v["url"] : null;
    if (typeof url === "string" && url.startsWith("https://") && catalogHrefOk(url)) video = { url };
    else problems.push("extras.video.url: an https link");
  }
  const links: CatalogLink[] = [];
  const raw = input["links"] ?? [];
  if (!Array.isArray(raw) || raw.length > C.links) problems.push(`extras.links: at most ${C.links}`);
  else
    for (const [i, l] of raw.entries()) {
      const href = isRecord(l) && catalogHrefOk(l["href"]) ? (l["href"] as string) : null;
      const label = isRecord(l) ? text(l["label"], C.linkLabel) : null;
      if (href === null || label === null) problems.push(`extras.links[${i}]: an https link or a Learn address, and 1 to ${C.linkLabel} characters`);
      else links.push({ href, label });
    }
  return { video, links };
}

/**
 * What is wrong with a node a person saves, given its parent's kind (null: no parent); empty when it is right.
 * The store checks slug uniqueness and the parent's existence.
 */
export function catalogNodeProblems(input: unknown, parentKind: CatalogKind | null): readonly string[] {
  if (!isRecord(input)) return ["The node is not an object"];
  const problems: string[] = [];
  const kind = input["kind"];
  if (!oneOf(CATALOG_KINDS, kind)) return [`kind: ${CATALOG_KINDS.join(", ")}`];
  if (!CATALOG_PARENTS[kind].includes(parentKind)) {
    const allowed = CATALOG_PARENTS[kind];
    problems.push(allowed.includes(null) ? `parentId: a ${kind} stands alone` : `parentId: a ${kind} goes under a ${allowed.join(" or ")}`);
  }
  const slug = input["slug"] ?? null;
  if (SLUG_KINDS.includes(kind)) {
    if (!(typeof slug === "string" && CATALOG_SLUG.test(slug))) problems.push("slug: a-z, 0-9 and -, at most 41 characters");
  } else if (slug !== null) problems.push(`slug: a ${kind} has none`);
  const lang = input["textLanguage"];
  if (!isTextLanguage(lang)) problems.push("textLanguage: en or hi-Latn");
  if (text(input["title"], C.title) === null) problems.push(`title: 1 to ${C.title} characters`);
  if (input["subtitle"] !== undefined && text(input["subtitle"], C.subtitle, 0) === null) problems.push(`subtitle: at most ${C.subtitle} characters`);
  if (input["body"] !== undefined && text(input["body"], C.body, 0) === null) problems.push(`body: at most ${C.body} characters`);
  readCatalogTranslations(input["translations"], isTextLanguage(lang) ? lang : "en", problems);
  const meta = readCatalogMeta(kind, input["meta"], problems);
  // Learn picks a course's code from its address before the catalog loads (launch.ts): the two must agree.
  if ((kind === "course" || kind === "sheet") && typeof slug === "string") {
    const bySlug = codeLangOfSlug(slug);
    const codeLang = (meta as CourseMeta).codeLang;
    if (bySlug !== null && codeLang !== bySlug) problems.push(`meta.codeLang: ${bySlug}, as the slug ends in it`);
  }
  if (JSON.stringify(input["meta"] ?? {}).length > C.meta) problems.push(`meta: at most ${C.meta} characters`);
  readCatalogSource(kind, input["source"], problems);
  return problems;
}

/** The content languages a node still lacks (Hinglish only, content only: the console's "missing" flag). */
export function catalogMissingLanguages(node: Pick<StaffNode, "textLanguage" | "translations" | "title">): readonly TextLanguage[] {
  if (node.textLanguage === "hi-Latn") return [];
  const hg = node.translations["hi-Latn"];
  return hg?.title !== undefined && hg.title.trim() !== "" ? [] : ["hi-Latn"];
}

/**
 * A node's text in a reading language: the overlay where it has one, its own text otherwise; and the language
 * served. Missing parts of an overlay fall back to the own text.
 */
export function catalogText(
  node: Pick<StaffNode, "textLanguage" | "title" | "subtitle" | "body" | "translations"> & { readonly faq?: readonly CatalogFaq[] },
  reading: TextLanguage | null,
): { readonly title: string; readonly subtitle: string; readonly body: string; readonly faq: readonly CatalogFaq[]; readonly textLanguage: TextLanguage; readonly textLanguages: readonly TextLanguage[] } {
  const languages = [node.textLanguage, ...(Object.keys(node.translations) as TextLanguage[]).filter((l) => l !== node.textLanguage && node.translations[l]?.title)];
  const overlay = reading !== null && reading !== node.textLanguage ? node.translations[reading] : undefined;
  if (overlay?.title === undefined || reading === null) return { title: node.title, subtitle: node.subtitle, body: node.body, faq: node.faq ?? [], textLanguage: node.textLanguage, textLanguages: languages };
  return {
    title: overlay.title,
    subtitle: overlay.subtitle ?? node.subtitle,
    body: overlay.body ?? node.body,
    faq: overlay.faq ?? node.faq ?? [],
    textLanguage: reading,
    textLanguages: languages,
  };
}

/**
 * A sheet item's tier: its own, else the level its difficulty is in. Null for an item with no tier of its own and no
 * difficulty in any level (a lesson): it is under no level, and no level counts it.
 */
export function sheetTier(item: { readonly tier: 1 | 2 | 3 | null; readonly difficulty: "easy" | "medium" | "hard" | null }, levels: readonly SheetLevelSetting[]): 1 | 2 | 3 | null {
  if (item.tier !== null) return item.tier;
  const level = item.difficulty === null ? undefined : levels.find((l) => l.difficulties.includes(item.difficulty!));
  return level?.tier ?? null;
}

/** A track-bound course's or sheet's code language from its slug, when the catalog has not loaded (launch.ts `langOfCourse`). */
export function codeLangOfSlug(slug: string): CatalogCodeLang | null {
  const m = /(?:^|-)(cpp|java|python|javascript)$|-(c)$/.exec(slug);
  return m === null ? null : ((m[1] ?? m[2]) as CatalogCodeLang);
}
