import {
  aliveStreak,
  badgeProgress,
  dayAfter,
  EMPTY_FACTS,
  readEngageRules,
  reachedOn,
  revisionCounts,
  streakOf,
  STREAK_WAYS,
  DEFAULT_BADGES,
  DEFAULT_MILESTONES,
  type BadgeFacts,
  type BadgeRuleType,
  type EngageRules,
  type OrgId,
  type StreakDay,
  type StreakSummary,
  type StreakWay,
  familyOf,
} from "@parikshaa/core";
import { LearnCatalogStore, PracticeStore, practiceStaff, type BadgeRow, type BadgesTx, type LearnBadgesStore, type Learner, type PracticeSite, type StreakDayRow } from "@parikshaa/store";
import { LearnCatalog } from "./learn-catalog.js";
import type { LaneBase, LearnerStep } from "./learn-lane-base.js";
import { istDay, PracticeError } from "./practice.js";

/** How long a server keeps a site's badges and rules before reading them again. */
const CACHE_MS = 30_000;
/** The courses' items: read whole, so kept longer. One published since is looked at when the learner opens Achievements. */
const COURSES_MS = 5 * 60_000;
const SWEEP_BATCH = 200;
const SWEEP_MS = 5 * 60_000;

const TYPES_SOLVE: readonly BadgeRuleType[] = ["solved", "patterns", "potd"];
const TYPES_COURSE: readonly BadgeRuleType[] = ["course", "courses"];
const TYPES_OTHER: readonly BadgeRuleType[] = ["contests", "contest_rank", "rating", "experiences"];
export const TYPES_ALL: readonly BadgeRuleType[] = ["streak", ...TYPES_SOLVE, "lessons", ...TYPES_COURSE, ...TYPES_OTHER];

const staffKind = (d: Pick<StreakDayRow, "setBy">) => d.setBy !== null;
const rank = (way: StreakWay | null) => (way === null ? STREAK_WAYS.length : STREAK_WAYS.indexOf(way));

/** Days off a learner may still take: this month's own, then the ones milestones gave. */
export interface DaysOffLeft {
  readonly perMonth: number;
  readonly month: number;
  readonly extra: number;
}

/**
 * The one source of a learner's streak (TP2-PLAN §5): a stored day ledger and its summary (migration 0101), the milestones
 * a kept day reaches, and the badges what they did earns. `/home`, `/progress`, the reminder and the public profile read
 * the summary from here (`PrepService.useStreaks`, `PracticeService.useStreaks`).
 *
 * - A learner's past is worked out on first need by the rule before the ledger (any accepted answer or finished lesson,
 *   and days off), so nobody loses a streak; from then on §5.2's rule holds (`#wayOf`).
 * - Everything is safe to run twice and at once: one transaction per learner under their row's lock, every payment with
 *   a key, every award once.
 */
export class StreakEngine {
  readonly #base: LaneBase;
  readonly #store: LearnBadgesStore;
  readonly #practice: PracticeStore;
  readonly #catalog: LearnCatalog;
  readonly #seeded = new Set<string>();
  readonly #courses = new Map<string, { readonly at: number; readonly value: Promise<readonly ReadonlySet<string>[]> }>();
  readonly #cache = new Map<string, { readonly at: number; readonly value: Promise<{ readonly badges: readonly BadgeRow[]; readonly rules: EngageRules }> }>();

  constructor(base: LaneBase, store: LearnBadgesStore) {
    this.#base = base;
    this.#store = store;
    this.#practice = new PracticeStore(base.sql);
    this.#catalog = new LearnCatalog({ prep: base.prep, store: new LearnCatalogStore(base.sql) });
  }

  today(): string {
    return istDay(this.#base.now());
  }
  #at(): Date {
    return new Date(this.#base.now());
  }

  /** The built-in badges and milestones, for a site that does not have them yet. */
  async seed(orgId: OrgId): Promise<void> {
    if (this.#seeded.has(orgId)) return;
    await this.#store.run(orgId, (t) => t.addDefaults(DEFAULT_BADGES, DEFAULT_MILESTONES));
    this.#seeded.add(orgId);
  }

  #site(orgId: OrgId) {
    const hit = this.#cache.get(orgId);
    if (hit !== undefined && this.#base.now() - hit.at < CACHE_MS) return hit.value;
    const value = this.seed(orgId).then(() => this.#store.run(orgId, async (t) => ({ badges: await t.badges(), rules: readEngageRules((await t.rules())?.rules) })));
    this.#cache.set(orgId, { at: this.#base.now(), value });
    value.catch(() => this.forget(orgId));
    return value;
  }
  badges = async (orgId: OrgId): Promise<readonly BadgeRow[]> => (await this.#site(orgId)).badges;
  rules = async (orgId: OrgId): Promise<EngageRules> => (await this.#site(orgId)).rules;
  /** After staff save: read again at once on this server, within CACHE_MS on another. */
  forget(orgId: OrgId): void {
    this.#cache.delete(orgId);
  }

  // --- reading ------------------------------------------------------------------------------------------------------

  async summary(orgId: OrgId, learnerId: string): Promise<StreakSummary> {
    const had = await this.#store.run(orgId, (t) => t.streak(learnerId));
    return had ?? (await this.ensure(orgId, learnerId));
  }

  /** The streak as every page shows it. */
  async shown(orgId: OrgId, learnerId: string): Promise<{ readonly current: number; readonly longest: number; readonly keptToday: boolean }> {
    const s = await this.summary(orgId, learnerId);
    return { current: aliveStreak(s, this.today()), longest: s.longest, keptToday: s.lastKeptOn === this.today() };
  }

  /** The days off that can be taken for a day (today when none is named): its own month's, then the extra ones. */
  async daysOffLeft(orgId: OrgId, learnerId: string, day = this.today()): Promise<DaysOffLeft> {
    const { freezesPerMonth } = await this.#base.settings(orgId);
    return this.#store.run(orgId, (t) => this.#left(t, learnerId, day, freezesPerMonth));
  }

  async #left(t: BadgesTx, learnerId: string, day: string, perMonth: number): Promise<DaysOffLeft> {
    const { inMonth, extraLeft } = await t.daysOff(learnerId, day.slice(0, 7));
    return { perMonth, month: Math.max(0, perMonth - inMonth), extra: extraLeft };
  }

  // --- what keeps a day ------------------------------------------------------------------------------------------------

  /** The best thing the learner did on a day that keeps it, from what is stored (TP2-PLAN §5.2); null when nothing does. */
  async #wayOf(orgId: OrgId, learnerId: string, day: string): Promise<StreakWay | null> {
    const rules = await this.rules(orgId);
    const { accepted, lessons, projects, labs } = await this.#store.run(orgId, (t) => t.work(learnerId, day));
    // A whole project is more than a problem.
    if (projects > 0) return "solve";
    // A code problem is told from a quiz question by its brief, never by its whole question.
    const code = new Set((await this.#practice.problemBriefsByIds(practiceStaff(orgId), accepted.map((a) => a.problemId))).filter((p) => p.kind === "code").map((p) => p.id));
    const onDay = (at: string) => istDay(Date.parse(at)) === day;
    let quiz = 0;
    let revision = false;
    for (const { problemId, times } of accepted) {
      const first = onDay(times[0]!);
      if (!code.has(problemId)) quiz += first ? 1 : 0;
      else if (first) return "solve";
      else revision ||= times.some((at, i) => onDay(at) && revisionCounts(times.slice(0, i), at));
    }
    if (revision && rules.revision) return "revision";
    if (rules.quizRight > 0 && quiz >= rules.quizRight) return "quiz";
    if (rules.labRight > 0 && (labs.right >= rules.labRight || labs.finished)) return "lab";
    return lessons > 0 && rules.lesson ? "lesson" : null;
  }

  /** The learner's ledger, worked out from their past when there is none yet. */
  async ensure(orgId: OrgId, learnerId: string): Promise<StreakSummary> {
    const today = this.today();
    const way = await this.#wayOf(orgId, learnerId, today);
    const { labRight } = await this.rules(orgId);
    const made = await this.#store.run(orgId, async (t) => {
      const learner = await t.lock(learnerId);
      if (learner === null) return { summary: streakOf([]), fresh: false };
      const had = await t.streak(learnerId);
      if (had !== null) return { summary: had, fresh: false };
      const at = this.#at();
      const history = await t.history(learnerId, labRight);
      // Someone who starts today is held to today's rule; one with a past keeps today by the rule they knew.
      const past = history.some((h) => h.day < today);
      await t.addPast(
        learnerId,
        history
          .filter((h) => h.day <= today && (!h.practised || past || way !== null))
          .map((h) => (h.practised ? { day: h.day, kind: "practice" as const, way: h.day === today && way !== null ? way : ("history" as const) } : { day: h.day, kind: "day_off" as const, way: null })),
        at,
      );
      const days = await t.days(learnerId);
      await t.saveStreak(learnerId, streakOf(days), at);
      // What they had passed before today pays nothing now (built-in ones only: one staff made may still be reached).
      const before = days.filter((d) => d.day < today);
      const { longest } = streakOf(before);
      for (const m of await t.milestones()) if (m.builtin && longest >= m.days) await t.reach(learnerId, m, reachedOn(before, m.days) ?? today, "history", at);
      return { summary: await this.#settle(t, learnerId, today), fresh: true };
    });
    if (made.fresh) {
      const course = await this.#finishedCourse(orgId, learnerId, null);
      await this.checkBadges(orgId, learnerId, course ? TYPES_ALL : TYPES_ALL.filter((type) => !TYPES_COURSE.includes(type)), { ensured: true });
    }
    return made.summary;
  }

  /** The summary written again from the days, and the milestones it now reaches paid: in the transaction that changed a day. */
  async #settle(t: BadgesTx, learnerId: string, today: string): Promise<StreakSummary> {
    const at = this.#at();
    const summary = streakOf(await t.days(learnerId));
    await t.saveStreak(learnerId, summary, at);
    const current = aliveStreak(summary, today);
    if (current >= 2) {
      const reached = new Set((await t.reached(learnerId)).map((r) => r.milestoneId));
      for (const m of await t.milestones()) {
        if (!m.enabled || m.days > current || reached.has(m.id) || !(await t.reach(learnerId, m, today, "streak", at))) continue;
        await t.pay(learnerId, "milestone", m.coins, `milestone:${m.id}`, at);
        if (m.badgeId !== null) await t.award(learnerId, m.badgeId, "milestone", at.toISOString(), at);
      }
    }
    return summary;
  }

  /** Keeps a day if what is stored of it does; true when the day is newly kept. */
  async keep(orgId: OrgId, learnerId: string, day: string): Promise<boolean> {
    const [streak, held] = await this.#store.run(orgId, async (t) => [await t.streak(learnerId), (await t.days(learnerId, day)).find((d) => d.day === day)] as const);
    // `ensure` reads the whole past, this day included.
    if (streak === null) {
      await this.ensure(orgId, learnerId);
      return this.#store.run(orgId, async (t) => (await t.days(learnerId, day)).some((d) => d.day === day && d.kind === "practice"));
    }
    if (held !== undefined && (staffKind(held) || held.way === "solve")) return false;
    const way = await this.#wayOf(orgId, learnerId, day);
    if (way === null || (held?.kind === "practice" && rank(way) >= rank(held.way))) return false;
    return this.#store.run(orgId, async (t) => {
      if ((await t.lock(learnerId)) === null) return false;
      const now = (await t.days(learnerId, day)).find((d) => d.day === day);
      if (now !== undefined && (staffKind(now) || (now.kind === "practice" && rank(way) >= rank(now.way)))) return false;
      await t.putDay(learnerId, { day, kind: "practice", way, note: null, setBy: null }, this.#at());
      if (now?.kind === "practice") return false;
      await this.#settle(t, learnerId, this.today());
      return true;
    });
  }

  /** Writes a day off an older server took without the ledger; true when the day was missing. */
  async #keepDayOff(orgId: OrgId, learnerId: string, day: string): Promise<boolean> {
    if ((await this.#store.run(orgId, (t) => t.streak(learnerId))) === null) {
      await this.ensure(orgId, learnerId);
      return true;
    }
    return this.#store.run(orgId, async (t) => {
      if ((await t.lock(learnerId)) === null || (await t.days(learnerId, day)).some((d) => d.day === day) || !(await t.tookDayOff(learnerId, day))) return false;
      await t.putDay(learnerId, { day, kind: "day_off", way: null, note: null, setBy: null }, this.#at());
      await this.#settle(t, learnerId, this.today());
      return true;
    });
  }

  /**
   * Whether the learner has finished everything a visitor sees in some course or sheet (one with `itemId` in it, when
   * given): only then is their own progress in every course, which is dear, worth reading.
   */
  async #finishedCourse(orgId: OrgId, learnerId: string, itemId: string | null): Promise<boolean> {
    if (!(await this.badges(orgId)).some((b) => b.enabled && TYPES_COURSE.includes(b.rule.type))) return false;
    const done = await this.#store.run(orgId, (t) => t.done(learnerId));
    if (done.size === 0) return false;
    const item = itemId === null ? null : [...done].find(([, id]) => id === itemId)?.[0];
    if (item === undefined) return false;
    return (await this.#courseItems(orgId)).some((items) => items.size <= done.size && (item === null || items.has(item)) && [...items].every((x) => done.has(x)));
  }

  #courseItems(orgId: OrgId): Promise<readonly ReadonlySet<string>[]> {
    const hit = this.#courses.get(orgId);
    if (hit !== undefined && this.#base.now() - hit.at < COURSES_MS) return hit.value;
    const value = this.#practice.siteOf(orgId).then((site) => (site === null ? [] : this.#catalog.contents(site)));
    this.#courses.set(orgId, { at: this.#base.now(), value });
    value.catch(() => this.#courses.delete(orgId));
    return value;
  }

  /** What a learner finished (the seam's hook): the day it was stored on, then what it may have earned. */
  async onStep(step: LearnerStep): Promise<void> {
    const { orgId } = step.site;
    const learnerId = step.learner.id;
    const at = await this.#store.run(orgId, (t) => t.stepAt(learnerId, step.kind, step.refId));
    if (at === null) return;
    const kept = await this.keep(orgId, learnerId, istDay(Date.parse(at)));
    const types = new Set<BadgeRuleType>(kept ? ["streak"] : []);
    if (step.first && step.kind === "lesson") types.add("lessons");
    if (step.first && step.question === "code") {
      types.add("solved").add("patterns");
      if (step.potd === true) types.add("potd");
    }
    if (step.first && (step.kind === "lesson" || step.question === "code") && (await this.#finishedCourse(orgId, learnerId, step.refId))) for (const type of TYPES_COURSE) types.add(type);
    if (types.size > 0) await this.checkBadges(orgId, learnerId, [...types], { site: step.site, learner: step.learner });
  }

  // --- a day off, and staff's corrections -------------------------------------------------------------------------------

  /** A day off for today, or (until midnight) for yesterday when that saves a streak. */
  async takeDayOff(orgId: OrgId, learnerId: string, which: "today" | "yesterday"): Promise<{ readonly day: string; readonly left: number }> {
    await this.summary(orgId, learnerId);
    const [{ freezesPerMonth }, rules] = await Promise.all([this.#base.settings(orgId), this.rules(orgId)]);
    const today = this.today();
    const day = which === "today" ? today : dayAfter(today, -1);
    return this.#store.run(orgId, async (t) => {
      if ((await t.lock(learnerId)) === null) throw new PracticeError("not_found", "No such account");
      const days = await t.days(learnerId, dayAfter(day, -1));
      const held = days.find((d) => d.day === day);
      const had = await this.#left(t, learnerId, day, freezesPerMonth);
      if (held?.kind === "day_off") return { day, left: had.month + had.extra };
      if (held !== undefined && held.kind !== "removed") throw new PracticeError("limit_reached", which === "today" ? "Today already counts, so it needs no day off" : "Yesterday is already kept");
      if (which === "yesterday" && (!rules.lateDayOff || held !== undefined || !days.some((d) => d.day === dayAfter(day, -1) && d.kind !== "removed"))) throw new PracticeError("limit_reached", "There is no streak to save with a day off for yesterday");
      if (had.month + had.extra <= 0) throw new PracticeError("limit_reached", freezesPerMonth === 0 ? "This site gives no days off" : `A month has ${freezesPerMonth} days off; ${day.slice(0, 7) === today.slice(0, 7) ? "this" : "last"} month's are taken`);
      if (held !== undefined) throw new PracticeError("limit_reached", "Our team took this day out of your streak");
      await t.takeDayOff(learnerId, day, had.month <= 0);
      await t.putDay(learnerId, { day, kind: "day_off", way: null, note: null, setBy: null }, this.#at());
      await this.#settle(t, learnerId, today);
      return { day, left: had.month + had.extra - 1 };
    });
  }

  /** Staff count a day, keep it without counting, take it out, or put back what the learner did. Before and after, for the audit log. */
  async correct(orgId: OrgId, learnerId: string, day: string, to: "count" | "keep" | "remove" | "restore", by: string, note: string) {
    const today = this.today();
    if (day >= today || day < dayAfter(today, -400)) throw new PracticeError("invalid", "Choose a day before today, in the last 400 days");
    await this.summary(orgId, learnerId);
    const way = to === "restore" ? await this.#wayOf(orgId, learnerId, day) : null;
    const { labRight } = await this.rules(orgId);
    const changed = await this.#store.run(orgId, async (t) => {
      if ((await t.lock(learnerId)) === null) throw new PracticeError("not_found", "No such learner");
      const at = this.#at();
      const was = await t.streak(learnerId);
      const held = (await t.days(learnerId, day)).find((d) => d.day === day);
      if (to === "restore") {
        if (held === undefined || !staffKind(held)) throw new PracticeError("invalid", "Our team has not changed that day");
        const history = (await t.history(learnerId, labRight)).find((h) => h.day === day);
        const old = was !== null && day <= istDay(Date.parse(was.backfilledAt));
        const kept = way ?? (old && history?.practised === true ? "history" : null);
        if (kept !== null) await t.putDay(learnerId, { day, kind: "practice", way: kept, note: null, setBy: null }, at);
        else if (history?.practised === false) await t.putDay(learnerId, { day, kind: "day_off", way: null, note: null, setBy: null }, at);
        else await t.dropDay(learnerId, day);
      } else await t.putDay(learnerId, { day, kind: ({ count: "staff_counted", keep: "staff_kept", remove: "removed" } as const)[to], way: null, note, setBy: by }, at);
      const after = await this.#settle(t, learnerId, today);
      return { before: held?.kind ?? "none", streakBefore: was === null ? 0 : aliveStreak(was, today), streakAfter: aliveStreak(after, today), longest: after.longest };
    });
    await this.checkBadges(orgId, learnerId, ["streak"]);
    return changed;
  }

  // --- badges ---------------------------------------------------------------------------------------------------------------

  /** What the learner has done, for these types of rule only; the rest is left empty. */
  async facts(orgId: OrgId, learnerId: string, types: ReadonlySet<BadgeRuleType>, who?: { readonly site: PracticeSite; readonly learner: Learner }): Promise<BadgeFacts> {
    const has = (list: readonly BadgeRuleType[]) => list.some((x) => types.has(x));
    const { solves, ...rest } = await this.#store.run(orgId, async (t) => {
      const streakDays: readonly StreakDay[] = has(["streak"]) ? await t.days(learnerId) : [];
      return {
        streakDays,
        longest: has(["streak"]) ? ((await t.streak(learnerId))?.longest ?? 0) : 0,
        solves: has(["solved", "patterns"]) ? await t.firstSolves(learnerId) : [],
        lessons: has(["lessons"]) ? await t.lessonTimes(learnerId) : [],
        potd: has(["potd"]) ? await t.potdTimes(learnerId) : [],
        contests: has(["contests", "contest_rank", "rating"]) ? await t.contestFacts(learnerId) : [],
        experiences: has(["experiences"]) ? await t.experienceTimes(learnerId) : [],
      };
    });
    const briefs = new Map(solves.length === 0 ? [] : (await this.#practice.problemBriefsByIds(practiceStaff(orgId), solves.map((s) => s.problemId))).map((p) => [p.id, p]));
    const solved = solves.flatMap((s) => {
      const p = briefs.get(s.problemId);
      return p === undefined || p.kind !== "code" ? [] : [{ difficulty: p.difficulty, sql: p.languages.includes("sql"), family: familyOf(p.slug), tags: p.tags, at: s.at }];
    });
    let courses: BadgeFacts["courses"] = [];
    if (has(TYPES_COURSE)) {
      const at = who ?? (await this.#who(orgId, learnerId));
      if (at !== null) {
        const index = await this.#catalog.index(at.site, at.learner);
        courses = [...index.courses, ...index.sheets].map((c) => ({ slug: c.slug, done: c.progress?.done ?? 0, total: c.progress?.total ?? 0 }));
      }
    }
    return { ...EMPTY_FACTS, ...rest, solved, courses };
  }

  async #who(orgId: OrgId, learnerId: string): Promise<{ readonly site: PracticeSite; readonly learner: Learner } | null> {
    const [site, learner] = await Promise.all([this.#practice.siteOf(orgId), this.#practice.learnerById(orgId, learnerId)]);
    return site === null || learner === null ? null : { site, learner };
  }

  /**
   * Awards what the learner has earned of these types and does not hold: reads what they did only when some badge could
   * still be earned by it. `ensured`: their past was just worked out, so what they earned before today is not news.
   */
  async checkBadges(orgId: OrgId, learnerId: string, types: readonly BadgeRuleType[], options: { readonly ensured?: boolean; readonly site?: PracticeSite; readonly learner?: Learner } = {}): Promise<readonly string[]> {
    const wanted = new Set(types);
    const candidates = (await this.badges(orgId)).filter((b) => b.enabled && wanted.has(b.rule.type));
    if (candidates.length === 0) return [];
    // Taken back by staff: not earned again by the rule.
    const held = new Set((await this.#store.run(orgId, (t) => t.awards(learnerId))).map((a) => a.badgeId));
    const open = candidates.filter((b) => !held.has(b.id));
    if (open.length === 0) return [];
    const who = options.site !== undefined && options.learner !== undefined ? { site: options.site, learner: options.learner } : undefined;
    const [facts, { patterns }] = await Promise.all([this.facts(orgId, learnerId, new Set(open.map((b) => b.rule.type)), who), this.#base.settings(orgId)]);
    const now = this.#at();
    const today = this.today();
    const earned = open.flatMap((b) => {
      const p = badgeProgress(b.rule, facts, patterns);
      if (!p.earned) return [];
      const old = options.ensured === true && (p.at === null || istDay(Date.parse(p.at)) < today);
      return [{ id: b.id, at: p.at ?? now.toISOString(), source: old ? ("history" as const) : ("rule" as const) }];
    });
    if (earned.length === 0) return [];
    return this.#store.run(orgId, async (t) => {
      if ((await t.lock(learnerId)) === null) return [];
      const out: string[] = [];
      for (const e of earned) if (await t.award(learnerId, e.id, e.source, e.at, now)) out.push(e.id);
      return out;
    });
  }

  // --- the sweep ---------------------------------------------------------------------------------------------------------------

  /** Work out who nobody has yet, repair days a failure missed, check changed badges, contests and experiences. */
  async sweep(orgId: OrgId, until: number = Date.now() + SWEEP_MS): Promise<void> {
    await this.seed(orgId);
    const { labRight } = await this.rules(orgId);
    const inTime = () => Date.now() < until;
    for (let after = ""; inTime(); ) {
      const ids = await this.#store.run(orgId, (t) => t.withoutStreak(after, SWEEP_BATCH));
      for (const id of ids) {
        if (!inTime()) break;
        try {
          await this.ensure(orgId, id);
        } catch (error) {
          // One learner who cannot be worked out does not keep the rest waiting; the next hour tries again.
          this.#base.warn(`Learn badges: a learner's past was not worked out (${error instanceof Error ? error.name : typeof error})`);
        }
      }
      if (ids.length < SWEEP_BATCH) break;
      after = ids.at(-1)!;
    }
    for (const m of await this.#store.run(orgId, (t) => t.missedDays(dayAfter(this.today(), -2), labRight))) {
      if (!inTime()) return;
      if (await this.keep(orgId, m.learnerId, m.day)) await this.checkBadges(orgId, m.learnerId, ["streak", ...TYPES_SOLVE, "lessons"]);
    }
    for (const m of await this.#store.run(orgId, (t) => t.missedDaysOff(dayAfter(this.today(), -2)))) {
      if (!inTime()) return;
      if (await this.#keepDayOff(orgId, m.learnerId, m.day)) await this.checkBadges(orgId, m.learnerId, ["streak"]);
    }
    for (const id of await this.#store.run(orgId, (t) => t.recentOthers(new Date(this.#base.now() - 3 * 86_400_000)))) if (inTime()) await this.checkBadges(orgId, id, TYPES_OTHER);
    this.forget(orgId);
    const changed = (await this.badges(orgId)).filter((b) => b.sweptVersion < b.version);
    const types = [...new Set(changed.filter((b) => b.enabled && b.rule.type !== "hand").map((b) => b.rule.type))];
    if (types.length > 0) {
      let cursor = "";
      for (;;) {
        const ids = await this.#store.run(orgId, (t) => t.learnersAfter(cursor, SWEEP_BATCH));
        for (const id of ids) {
          // Not finished: the badge stays unswept, and the next hour goes on past those who already hold it.
          if (!inTime()) return;
          await this.checkBadges(orgId, id, types);
        }
        if (ids.length < SWEEP_BATCH) break;
        cursor = ids.at(-1)!;
      }
    }
    if (changed.length > 0) await this.#store.run(orgId, async (t) => { for (const b of changed) await t.badgeSwept(b.id, b.version); });
  }

  /** `learn-streak-cli repair`: every day since `from` worked out again, days off taken included; a day staff set is kept. */
  async repair(orgId: OrgId, from: string): Promise<number> {
    let n = 0;
    const { labRight } = await this.rules(orgId);
    for (const m of await this.#store.run(orgId, (t) => t.missedDays(from, labRight, 1_000_000))) if (await this.keep(orgId, m.learnerId, m.day)) n += 1;
    for (const m of await this.#store.run(orgId, (t) => t.missedDaysOff(from, 1_000_000))) if (await this.#keepDayOff(orgId, m.learnerId, m.day)) n += 1;
    return n;
  }
}
