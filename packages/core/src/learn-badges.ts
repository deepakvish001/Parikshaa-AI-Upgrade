import type { ProblemFamily } from "./problem-families.js";
import { isTextLanguage, type TextLanguage } from "./text-language.js";
import { patternsOfTags, type PatternSetting } from "./learn-config.js";

/**
 * Streak, badges and rewards (TP2): the shapes and pure rules the API, the console and Learn share. Lane A's own file (migration 0101;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 */

// --- the streak -------------------------------------------------------------------------------------------------

/** practice, staff_counted: the day counts. day_off, staff_kept: it neither counts nor breaks. removed: as if missed. */
export const STREAK_DAY_KINDS = ["practice", "day_off", "staff_counted", "staff_kept", "removed"] as const;
export type StreakDayKind = (typeof STREAK_DAY_KINDS)[number];
/** The best thing done on a practised day. `history`: from before the ledger. Best first. */
export const STREAK_WAYS = ["solve", "revision", "quiz", "lab", "lesson", "history"] as const;
export type StreakWay = (typeof STREAK_WAYS)[number];

export interface StreakDay {
  readonly day: string;
  readonly kind: StreakDayKind;
}

export interface StreakSummary {
  /** The run ending on `lastKeptOn`; it is alive only while that is today or yesterday (`aliveStreak`). */
  readonly current: number;
  readonly longest: number;
  readonly lastKeptOn: string | null;
}

export const dayAfter = (day: string, days: number): string => new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

const counts = (kind: StreakDayKind) => kind === "practice" || kind === "staff_counted";

/** Every day's place in its run, oldest first: the one walk each reading below is made from. */
function* walk(days: readonly StreakDay[]): Generator<{ readonly day: string; readonly counted: boolean; readonly run: number }> {
  let run = 0;
  let last: string | null = null;
  for (const d of [...days].filter((x) => x.kind !== "removed").sort((a, b) => a.day.localeCompare(b.day))) {
    if (last === null || dayAfter(last, 1) !== d.day) run = 0;
    if (counts(d.kind)) run += 1;
    last = d.day;
    yield { day: d.day, counted: counts(d.kind), run };
  }
}

export function streakOf(days: readonly StreakDay[]): StreakSummary {
  let current = 0;
  let longest = 0;
  let lastKeptOn: string | null = null;
  for (const at of walk(days)) {
    current = at.run;
    longest = Math.max(longest, at.run);
    lastKeptOn = at.day;
  }
  return { current, longest, lastKeptOn };
}

/** The streak as shown on `today`: 0 once a day has gone by unkept. */
export const aliveStreak = (summary: Pick<StreakSummary, "current" | "lastKeptOn">, today: string): number =>
  summary.lastKeptOn !== null && summary.lastKeptOn >= dayAfter(today, -1) ? summary.current : 0;

/** The day a run first reached `length` days, or null. */
export function reachedOn(days: readonly StreakDay[], length: number): string | null {
  for (const at of walk(days)) if (at.counted && at.run >= length) return at.day;
  return null;
}

// --- what keeps a day, and how rewards are claimed ----------------------------------------------------------------

export interface EngageRules {
  /** A lesson finished for the first time keeps the day. */
  readonly lesson: boolean;
  /** A problem solved again after a week keeps the day (learn-revision.ts). */
  readonly revision: boolean;
  /** This many quiz questions answered right for the first time in one day keep it; 0: quizzes do not count. */
  readonly quizRight: number;
  /** This many activities of labs made right in one day, without our answer, keep it, and so does a lab finished; 0: labs do not count. */
  readonly labRight: number;
  /** A day off may be taken for yesterday, until midnight. */
  readonly lateDayOff: boolean;
  /** An account's age, in days, before it may claim an item. */
  readonly minAccountDays: number;
  /** Days an address is kept after the order is closed. */
  readonly addressKeepDays: number;
  /** The line above the rewards path; empty: Learn's own. */
  readonly rewardsNote: string;
}

export const DEFAULT_ENGAGE_RULES: EngageRules = { lesson: true, revision: true, quizRight: 5, labRight: 3, lateDayOff: true, minAccountDays: 14, addressKeepDays: 30, rewardsNote: "" };

const RULE_BOUNDS = { quizRight: [0, 50], labRight: [0, 30], minAccountDays: [0, 365], addressKeepDays: [7, 180] } as const;
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const whole = (value: unknown, min: number, max: number): value is number => typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;

export function engageRuleProblems(input: unknown): readonly string[] {
  if (!isRecord(input)) return ["The rules are not an object"];
  const out: string[] = [];
  for (const key of ["lesson", "revision", "lateDayOff"] as const) if (typeof input[key] !== "boolean") out.push(`${key}: on or off`);
  for (const [key, [min, max]] of Object.entries(RULE_BOUNDS)) if (!whole(input[key], min, max)) out.push(`${key}: a whole number from ${min} to ${max}`);
  if (typeof input["rewardsNote"] !== "string" || input["rewardsNote"].length > 300) out.push("rewardsNote: at most 300 characters");
  return out;
}

/** A stored setting as whole rules: a key it lacks or has wrong is the default. */
export function readEngageRules(input: unknown): EngageRules {
  if (!isRecord(input)) return DEFAULT_ENGAGE_RULES;
  const out: Record<string, unknown> = { ...DEFAULT_ENGAGE_RULES };
  for (const key of Object.keys(DEFAULT_ENGAGE_RULES) as (keyof EngageRules)[]) if (engageRuleProblems({ ...DEFAULT_ENGAGE_RULES, [key]: input[key] }).length === 0) out[key] = input[key];
  return out as unknown as EngageRules;
}

// --- badges ----------------------------------------------------------------------------------------------------------

export const BADGE_CATEGORIES = ["consistency", "solving", "courses", "taking-part"] as const;
export type BadgeCategory = (typeof BADGE_CATEGORIES)[number];
export const BADGE_TONES = ["pen", "tick", "coin", "ink"] as const;
export type BadgeTone = (typeof BADGE_TONES)[number];
/** Our own drawings (brand badge.tsx has one glyph for each). */
export const BADGE_ARTS = ["sprout", "flame", "calendar", "anchor", "leaf", "sun", "tick", "stack", "mountain", "summit", "tools", "table", "page", "shelf", "flag", "clock", "steps", "graph", "pen", "star", "gift", "snow"] as const;
export type BadgeArt = (typeof BADGE_ARTS)[number];

export type BadgeRule =
  | { readonly type: "streak"; readonly days: number }
  | { readonly type: "solved"; readonly count: number; readonly difficulty?: "easy" | "medium" | "hard"; readonly subject?: "dsa" | "sql"; readonly tag?: string }
  | { readonly type: "patterns"; readonly patterns: number; readonly each: number }
  | { readonly type: "lessons"; readonly count: number }
  | { readonly type: "course"; readonly slug: string }
  | { readonly type: "courses"; readonly count: number }
  | { readonly type: "potd"; readonly count: number }
  | { readonly type: "contests"; readonly count: number }
  | { readonly type: "contest_rank"; readonly rank: number; readonly field: number }
  | { readonly type: "rating"; readonly rating: number }
  | { readonly type: "experiences"; readonly count: number }
  /** Staff give it, or a milestone does. */
  | { readonly type: "hand" };
export type BadgeRuleType = BadgeRule["type"];

const RULE_KEYS: { readonly [T in BadgeRuleType]: Readonly<Record<string, readonly [number, number]>> } = {
  streak: { days: [1, 3650] },
  solved: { count: [1, 10_000] },
  patterns: { patterns: [1, 40], each: [1, 500] },
  lessons: { count: [1, 10_000] },
  course: {},
  courses: { count: [1, 500] },
  potd: { count: [1, 3650] },
  contests: { count: [1, 1000] },
  contest_rank: { rank: [1, 1000], field: [1, 100_000] },
  rating: { rating: [1, 5000] },
  experiences: { count: [1, 1000] },
  hand: {},
};
export const BADGE_RULE_TYPES = Object.keys(RULE_KEYS) as readonly BadgeRuleType[];
const SLUG = /^[a-z0-9][a-z0-9-]{0,79}$/;

/** What is wrong with a badge's rule, in words the console shows; empty when it is right. */
export function badgeRuleProblems(rule: unknown): readonly string[] {
  if (!isRecord(rule) || typeof rule["type"] !== "string" || !Object.hasOwn(RULE_KEYS, rule["type"])) return ["rule: choose how the badge is earned"];
  const type = rule["type"] as BadgeRuleType;
  const out: string[] = [];
  const known = new Set(["type", ...Object.keys(RULE_KEYS[type])]);
  for (const [key, [min, max]] of Object.entries(RULE_KEYS[type])) if (!whole(rule[key], min, max)) out.push(`rule.${key}: a whole number from ${min} to ${max}`);
  if (type === "solved") {
    for (const key of ["difficulty", "subject", "tag"]) known.add(key);
    if (rule["difficulty"] !== undefined && !["easy", "medium", "hard"].includes(rule["difficulty"] as string)) out.push("rule.difficulty: easy, medium or hard");
    if (rule["subject"] !== undefined && !["dsa", "sql"].includes(rule["subject"] as string)) out.push("rule.subject: dsa or sql");
    if (rule["tag"] !== undefined && !(typeof rule["tag"] === "string" && SLUG.test(rule["tag"]))) out.push("rule.tag: a tag's slug");
  }
  if (type === "course") {
    known.add("slug");
    if (!(typeof rule["slug"] === "string" && SLUG.test(rule["slug"]))) out.push("rule.slug: the course's address");
  }
  for (const key of Object.keys(rule)) if (!known.has(key)) out.push(`rule.${key}: not part of this rule`);
  return out;
}

export interface EngageWords {
  readonly title: string;
  readonly line: string;
}
/** English is the item's own; Hinglish may be added. */
export type EngageTranslations = { readonly "hi-Latn"?: EngageWords };

export interface BadgeDraft extends EngageWords {
  readonly category: BadgeCategory;
  readonly rule: BadgeRule;
  readonly translations: EngageTranslations;
  readonly art: BadgeArt;
  readonly tone: BadgeTone;
  readonly enabled: boolean;
}
export interface Badge extends BadgeDraft {
  readonly id: string;
  readonly builtin: boolean;
  readonly position: number;
  readonly version: number;
}

export const ENGAGE_LIMITS = { title: 60, line: 200, badges: 200, milestones: 60, slideTitle: 80, slideBody: 400, windows: 30, windowName: 80 } as const;
const words = (value: unknown, max: number, min = 1) => typeof value === "string" && value === value.trim() && value.length >= min && value.length <= max;

function wordProblems(input: Record<string, unknown>, lineMin: number): string[] {
  const out: string[] = [];
  if (!words(input["title"], ENGAGE_LIMITS.title)) out.push(`title: 1 to ${ENGAGE_LIMITS.title} characters`);
  if (!words(input["line"], ENGAGE_LIMITS.line, lineMin)) out.push(`line: ${lineMin} to ${ENGAGE_LIMITS.line} characters`);
  const translations = input["translations"];
  if (!isRecord(translations) || Object.keys(translations).some((k) => k !== "hi-Latn")) out.push("translations: Hinglish only");
  else if (translations["hi-Latn"] !== undefined) {
    const hg = translations["hi-Latn"];
    if (!isRecord(hg) || !words(hg["title"], ENGAGE_LIMITS.title) || !words(hg["line"], ENGAGE_LIMITS.line, lineMin) || Object.keys(hg).length !== 2) out.push("Hinglish: a title and a line, or neither");
  }
  return out;
}

export function badgeProblems(input: unknown): readonly string[] {
  if (!isRecord(input)) return ["The badge is not an object"];
  const out = [...wordProblems(input, 1), ...badgeRuleProblems(input["rule"])];
  if (!(BADGE_CATEGORIES as readonly unknown[]).includes(input["category"])) out.push("category: choose a group");
  if (!(BADGE_ARTS as readonly unknown[]).includes(input["art"])) out.push("art: choose a drawing");
  if (!(BADGE_TONES as readonly unknown[]).includes(input["tone"])) out.push("tone: choose an ink");
  if (typeof input["enabled"] !== "boolean") out.push("enabled: on or off");
  return out;
}

/** An item's words in the reading language, or its English. */
export const engageText = (item: EngageWords & { readonly translations: EngageTranslations }, lang?: string): EngageWords => {
  const own = isTextLanguage(lang) && lang === "hi-Latn" ? item.translations["hi-Latn"] : undefined;
  return own ?? { title: item.title, line: item.line };
};
export const engageLanguages = (items: readonly { readonly translations: EngageTranslations }[]): readonly TextLanguage[] =>
  items.some((i) => i.translations["hi-Latn"] !== undefined) ? ["en", "hi-Latn"] : ["en"];

/** What a learner has done, as the rules count it. A part a rule does not need may be left out of the read (then empty). Times are ISO, oldest first. */
export interface BadgeFacts {
  readonly longest: number;
  /** The day the longest-needed run was reached: `reachedOn`. */
  readonly streakDays: readonly StreakDay[];
  /** Code problems only, by the time first solved. */
  readonly solved: readonly { readonly difficulty: "easy" | "medium" | "hard"; readonly sql: boolean; /** Its page (problem-families.ts); left out: DSA's. */ readonly family?: ProblemFamily; readonly tags: readonly string[]; readonly at: string }[];
  readonly lessons: readonly string[];
  readonly courses: readonly { readonly slug: string; readonly done: number; readonly total: number }[];
  readonly potd: readonly string[];
  readonly contests: readonly { readonly rank: number; readonly field: number; readonly rating: number; readonly at: string }[];
  readonly experiences: readonly string[];
}
export const EMPTY_FACTS: BadgeFacts = { longest: 0, streakDays: [], solved: [], lessons: [], courses: [], potd: [], contests: [], experiences: [] };

export type BadgeUnit = "days" | "problems" | "patterns" | "lessons" | "steps" | "courses" | "contests" | "rating" | "experiences";
export interface BadgeProgress {
  readonly have: number;
  readonly need: number;
  /** Null where there is nothing to count toward (a rank, a badge given by hand). */
  readonly unit: BadgeUnit | null;
  readonly earned: boolean;
  /** When it was earned, where the facts say. */
  readonly at: string | null;
}

const slugOf = (tag: string) =>
  tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function badgeProgress(rule: BadgeRule, facts: BadgeFacts, patterns: readonly PatternSetting[]): BadgeProgress {
  const times = (at: readonly string[], need: number, unit: BadgeUnit): BadgeProgress => ({ have: Math.min(at.length, need), need, unit, earned: at.length >= need, at: at[need - 1] ?? null });
  switch (rule.type) {
    case "streak": {
      const day = facts.longest >= rule.days ? reachedOn(facts.streakDays, rule.days) : null;
      return { have: Math.min(facts.longest, rule.days), need: rule.days, unit: "days", earned: facts.longest >= rule.days, at: day === null ? null : `${day}T06:30:00.000Z` };
    }
    case "solved":
      return times(
        facts.solved
          .filter((s) => (rule.difficulty === undefined || s.difficulty === rule.difficulty) && (rule.subject === undefined || (rule.subject === "sql" ? s.sql : !s.sql && (s.family ?? "dsa") === "dsa")) && (rule.tag === undefined || s.tags.some((t) => slugOf(t) === rule.tag)))
          .map((s) => s.at),
        rule.count,
        "problems",
      );
    case "patterns": {
      const by = new Map<string, number>();
      const full: string[] = [];
      for (const s of facts.solved) {
        for (const name of patternsOfTags(s.tags, patterns)) {
          by.set(name, (by.get(name) ?? 0) + 1);
          if (by.get(name) === rule.each) full.push(s.at);
        }
      }
      return times(full, rule.patterns, "patterns");
    }
    case "lessons":
      return times(facts.lessons, rule.count, "lessons");
    case "course": {
      const course = facts.courses.find((c) => c.slug === rule.slug);
      const need = Math.max(1, course?.total ?? 1);
      const have = Math.min(course?.done ?? 0, need);
      return { have, need, unit: "steps", earned: course !== undefined && course.total > 0 && have >= need, at: null };
    }
    case "courses": {
      const have = facts.courses.filter((c) => c.total > 0 && c.done >= c.total).length;
      return { have: Math.min(have, rule.count), need: rule.count, unit: "courses", earned: have >= rule.count, at: null };
    }
    case "potd":
      return times(facts.potd, rule.count, "days");
    case "contests":
      return times(facts.contests.map((c) => c.at), rule.count, "contests");
    case "contest_rank": {
      const hit = facts.contests.find((c) => c.rank <= rule.rank && c.field >= rule.field);
      return { have: hit === undefined ? 0 : 1, need: 1, unit: null, earned: hit !== undefined, at: hit?.at ?? null };
    }
    case "rating": {
      const best = Math.max(0, ...facts.contests.map((c) => c.rating));
      const hit = facts.contests.find((c) => c.rating >= rule.rating);
      return { have: Math.min(best, rule.rating), need: rule.rating, unit: "rating", earned: hit !== undefined, at: hit?.at ?? null };
    }
    case "experiences":
      return times(facts.experiences, rule.count, "experiences");
    case "hand":
      return { have: 0, need: 1, unit: null, earned: false, at: null };
  }
}

// --- milestones --------------------------------------------------------------------------------------------------------

export interface MilestoneDraft extends EngageWords {
  readonly days: number;
  readonly translations: EngageTranslations;
  readonly coins: number;
  /** Days off added to the month's own, kept until used. */
  readonly daysOff: number;
  readonly badgeId: string | null;
  readonly itemId: string | null;
  readonly claimDays: number | null;
  readonly enabled: boolean;
}
export interface Milestone extends MilestoneDraft {
  readonly id: string;
  readonly builtin: boolean;
  readonly version: number;
}

export function milestoneProblems(input: unknown): readonly string[] {
  if (!isRecord(input)) return ["The milestone is not an object"];
  const out = wordProblems(input, 0);
  if (!whole(input["days"], 2, 3650)) out.push("days: a whole number from 2 to 3650");
  if (!whole(input["coins"], 0, 100_000)) out.push("coins: a whole number from 0 to 100000");
  if (!whole(input["daysOff"], 0, 10)) out.push("daysOff: a whole number from 0 to 10");
  for (const key of ["badgeId", "itemId"] as const) if (input[key] !== null && !(typeof input[key] === "string" && input[key].length > 0 && input[key].length <= 80)) out.push(`${key}: one of the site's, or none`);
  if (input["claimDays"] !== null && !whole(input["claimDays"], 1, 365)) out.push("claimDays: 1 to 365, or no end");
  if (input["claimDays"] !== null && input["itemId"] === null) out.push("claimDays: only with an item");
  if (input["coins"] === 0 && input["daysOff"] === 0 && input["badgeId"] === null && input["itemId"] === null) out.push("reward: coins, a day off, a badge or an item");
  if (typeof input["enabled"] !== "boolean") out.push("enabled: on or off");
  return out;
}

// --- "What's new" --------------------------------------------------------------------------------------------------------

export interface WhatsNewSlide {
  readonly title: string;
  readonly body: string;
  readonly art: BadgeArt;
}
export interface WhatsNewDraft {
  readonly name: string;
  readonly slides: readonly WhatsNewSlide[];
  readonly audience: "all" | "signed_in";
  readonly startsAt: string | null;
  readonly endsAt: string | null;
  readonly enabled: boolean;
}

/** A moment with its offset, as `toISOString` writes it: `Date.parse` also takes "1", which no database does. */
const MOMENT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,6})?)?(Z|[+-]\d{2}:\d{2})$/;

export function whatsNewProblems(input: unknown): readonly string[] {
  if (!isRecord(input)) return ["The window is not an object"];
  const out: string[] = [];
  if (!words(input["name"], ENGAGE_LIMITS.windowName)) out.push(`name: 1 to ${ENGAGE_LIMITS.windowName} characters`);
  const slides = input["slides"];
  if (!Array.isArray(slides) || slides.length < 1 || slides.length > 3) out.push("slides: 1 to 3 pages");
  else
    slides.forEach((s: unknown, i) => {
      if (!isRecord(s) || !words(s["title"], ENGAGE_LIMITS.slideTitle)) out.push(`page ${i + 1}: a title of 1 to ${ENGAGE_LIMITS.slideTitle} characters`);
      if (!isRecord(s) || !words(s["body"], ENGAGE_LIMITS.slideBody)) out.push(`page ${i + 1}: words of 1 to ${ENGAGE_LIMITS.slideBody} characters`);
      if (!isRecord(s) || !(BADGE_ARTS as readonly unknown[]).includes(s["art"])) out.push(`page ${i + 1}: choose a drawing`);
    });
  if (input["audience"] !== "all" && input["audience"] !== "signed_in") out.push("audience: everyone, or signed-in learners");
  const time = (key: "startsAt" | "endsAt") => {
    const v = input[key];
    if (v !== null && !(typeof v === "string" && MOMENT.test(v) && !Number.isNaN(Date.parse(v)))) out.push(`${key}: a time, or none`);
    return typeof v === "string" ? Date.parse(v) : null;
  };
  const from = time("startsAt");
  const to = time("endsAt");
  if (from !== null && to !== null && to <= from) out.push("endsAt: after the start");
  if (typeof input["enabled"] !== "boolean") out.push("enabled: on or off");
  return out;
}

// --- orders ---------------------------------------------------------------------------------------------------------------

/** An order as staff and learners see it: worked out from its row. */
export const ORDER_STATES = ["checking", "approved", "sent", "taken_back", "refused"] as const;
export type OrderState = (typeof ORDER_STATES)[number];
