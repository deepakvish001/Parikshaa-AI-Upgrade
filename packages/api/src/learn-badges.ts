import { BADGE_CATEGORIES, badgeProblems, badgeProgress, dayAfter, engageLanguages, engageRuleProblems, engageText, readEngageRules, streakOf, whatsNewProblems, type BadgeCategory, type BadgeDraft, type EngageRules, type OrgId, type WhatsNewDraft, type WhatsNewSlide } from "@parikshaa/core";
import { LearnBadgesStore, type BadgeRow, type BadgesTx, type Learner, type PracticeSite, type StreakDayRow, type WhatsNewRow } from "@parikshaa/store";
import type { LaneBase, LaneService, LearnerStep } from "./learn-lane-base.js";
import { LearnRewards } from "./learn-rewards.js";
import { StreakEngine, TYPES_ALL } from "./learn-streak.js";
import { istDay, PracticeError } from "./practice.js";
import type { Actor } from "./staff-auth.js";

export type WeekState = "practised" | "day_off" | "missed" | "open" | "ahead" | "before";

/** "Ten in a row" → "ten-in-a-row". */
const idOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 34) || "badge";

const WINDOWS_CACHE_MS = 30_000;

/**
 * Streak, badges and rewards (TP2). Lane A's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-badges-routes.ts, its rows in store learn-badges-store.ts (migration 0101). The streak and what earns a badge are in
 * learn-streak.ts, milestones and claims in learn-rewards.ts.
 */
export class LearnBadges implements LaneService {
  readonly name = "badges";
  readonly base: LaneBase;
  readonly store: LearnBadgesStore;
  readonly streak: StreakEngine;
  readonly rewards: LearnRewards;
  readonly #windows = new Map<string, { readonly at: number; readonly value: Promise<readonly WhatsNewRow[]> }>();

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnBadgesStore(base.sql);
    this.streak = new StreakEngine(base, this.store);
    this.rewards = new LearnRewards(base, this.store, this.streak);
    base.prep.useStreaks(this.streak);
    const shown = (orgId: OrgId, learnerId: string) => this.streak.shown(orgId, learnerId);
    base.practice.useStreaks(shown);
    base.community.useStreaks(shown);
  }

  onStep = (step: LearnerStep): Promise<void> => this.streak.onStep(step);

  /** Hourly, in every server process: each part is safe beside another's, and one site's failure does not stop the next. */
  sweep = async (): Promise<void> => {
    for (const orgId of await this.store.sites()) {
      try {
        await this.rewards.sweep(orgId, await this.streak.rules(orgId));
        await this.store.run(orgId, async (t) => {
          for (const id of await t.erasedWithRows()) await t.forget(id);
        });
        // Off: only what privacy needs above is done (docs/OPERATIONS.md).
        if (process.env["ENGAGE_WORKER"] !== "off") await this.streak.sweep(orgId);
      } catch (error) {
        this.base.warn(`Learn badges: a site's sweep failed (${error instanceof Error ? error.name : typeof error})`);
      }
    }
  };

  // --- the learner ---------------------------------------------------------------------------------------------------

  /** The flame and its panel. Reads only: no check-in coin, no plan change. */
  async panel(site: PracticeSite, learner: Learner, textLang?: string) {
    const { orgId } = site;
    const today = this.streak.today();
    const shown = await this.streak.shown(orgId, learner.id);
    const [rules, left, badges, { screens }] = await Promise.all([this.streak.rules(orgId), this.streak.daysOffLeft(orgId, learner.id), this.streak.badges(orgId), this.base.settings(orgId)]);
    const labs = screens.some((s) => s.id === "labs" && s.state === "on");
    // Monday first.
    const monday = dayAfter(today, -((new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7));
    const { days, awards, reached, milestones } = await this.store.run(orgId, async (t) => ({
      days: new Map((await t.days(learner.id, dayAfter(today, -14))).map((d) => [d.day, d])),
      awards: await t.awards(learner.id),
      reached: await t.reached(learner.id),
      milestones: await t.milestones(),
    }));
    const state = (day: string): WeekState => {
      const d = days.get(day);
      if (day > today) return "ahead";
      if (d !== undefined && (d.kind === "practice" || d.kind === "staff_counted")) return "practised";
      if (d !== undefined && d.kind !== "removed") return "day_off";
      return day === today ? "open" : day < istDay(Date.parse(learner.createdAt)) ? "before" : "missed";
    };
    const yesterday = dayAfter(today, -1);
    const held = days.get(yesterday);
    const beforeThat = days.get(dayAfter(yesterday, -1));
    const canSave = rules.lateDayOff && held === undefined && beforeThat !== undefined && beforeThat.kind !== "removed" && (await this.streak.daysOffLeft(orgId, learner.id, yesterday).then((l) => l.month + l.extra > 0)); // of yesterday's month, as takeDayOff counts
    const saves = canSave ? streakOf((await this.store.run(orgId, (t) => t.days(learner.id))).filter((d) => d.day < yesterday)).current : 0;
    const passed = new Set(reached.map((r) => r.milestoneId));
    const next = milestones.find((m) => m.enabled && !passed.has(m.id) && m.days > shown.current);
    const latest = reached.filter((r) => r.source === "streak").sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
    const latestMilestone = latest === undefined ? undefined : milestones.find((m) => m.id === latest.milestoneId);
    const fixed = [...days.values()].filter((d) => d.setBy !== null).at(-1);
    const by = new Map(badges.map((b) => [b.id, b]));
    return {
      today,
      ...shown,
      todayState: state(today),
      week: Array.from({ length: 7 }, (_, i) => ({ day: dayAfter(monday, i), state: state(dayAfter(monday, i)) })),
      dayOff: { left: left.month + left.extra, extra: left.extra, perMonth: left.perMonth, today: state(today) === "open" && left.month + left.extra > 0, yesterday: saves > 0 ? { saves } : null },
      next: next === undefined ? null : { id: next.id, days: next.days, toGo: next.days - shown.current, ...engageText(next, textLang), coins: next.coins, daysOff: next.daysOff },
      fixed: fixed === undefined ? null : { day: fixed.day, note: fixed.note ?? "" },
      newBadges: awards.filter((a) => a.seenAt === null && a.revokedAt === null && by.has(a.badgeId)).map((a) => ({ id: a.badgeId, title: engageText(by.get(a.badgeId)!, textLang).title })),
      reached: latest === undefined || latestMilestone === undefined || latest.reachedOn !== today ? null : { id: latest.milestoneId, days: latestMilestone.days, coins: latest.coinsPaid, daysOff: latest.daysOffPaid },
      ways: { revision: rules.revision, lesson: rules.lesson, quizRight: rules.quizRight, labRight: labs ? rules.labRight : 0 },
    };
  }

  /** Every badge in its group, with the learner's own standing: what a rule finds earned here is awarded first. */
  async achievements(site: PracticeSite, learner: Learner, textLang?: string) {
    const { orgId } = site;
    await this.streak.summary(orgId, learner.id);
    const { patterns, features } = await this.base.settings(orgId);
    const catalogue = await this.streak.badges(orgId);
    const facts = await this.streak.facts(orgId, learner.id, new Set(TYPES_ALL.filter((type) => catalogue.some((b) => b.enabled && b.rule.type === type))), { site, learner });
    const progress = new Map(catalogue.map((b) => [b.id, badgeProgress(b.rule, facts, patterns)]));
    const read = () => this.store.run(orgId, async (t) => ({ awards: await t.awards(learner.id), orders: await t.ordersOf(learner.id) }));
    let { awards, orders } = await read();
    const all = new Set(awards.map((a) => a.badgeId));
    const missed = [...new Set(catalogue.filter((b) => b.enabled && !all.has(b.id) && progress.get(b.id)!.earned).map((b) => b.rule.type))];
    if (missed.length > 0) {
      await this.streak.checkBadges(orgId, learner.id, missed, { site, learner });
      ({ awards, orders } = await read());
    }
    const held = new Map(awards.filter((a) => a.revokedAt === null).map((a) => [a.badgeId, a]));
    // One switched off stays with whoever holds it; one given by hand shows only to them.
    const shown = catalogue.filter((b) => held.has(b.id) || (b.enabled && b.rule.type !== "hand"));
    const groups = BADGE_CATEGORIES.map((id) => {
      const badges = shown
        .filter((b) => b.category === id)
        .map((b) => {
          const award = held.get(b.id);
          const p = progress.get(b.id)!;
          return {
            id: b.id,
            ...engageText(b, textLang),
            art: b.art,
            tone: b.tone,
            state: award !== undefined ? ("earned" as const) : p.have > 0 ? ("started" as const) : ("open" as const),
            have: award !== undefined ? p.need : p.have,
            need: p.need,
            unit: p.unit,
            earnedAt: award?.earnedAt ?? null,
            reason: award?.reason ?? null,
            isNew: award !== undefined && award.seenAt === null,
          };
        });
      return { id, earned: badges.filter((b) => b.state === "earned").length, total: badges.length, badges };
    }).filter((g) => g.total > 0);
    return {
      openClaims: features.rewards ? 0 : orders.filter((o) => o.state === "checking" || o.state === "approved").length,
      tabs: { rewards: features.rewards, leaderboard: features.leaderboard },
      groups,
      textLanguages: engageLanguages(shown),
    };
  }

  /**
   * The badge the learner is nearest to, of those they have begun, for home. Without the streak's (the next milestone
   * says that) and the courses' (reading every course is dear, and home shows them already).
   */
  async nearest(site: PracticeSite, learner: Learner, textLang?: string) {
    const { orgId } = site;
    const held = new Set((await this.store.run(orgId, (t) => t.awards(learner.id))).map((a) => a.badgeId));
    const open = (await this.streak.badges(orgId)).filter((b) => b.enabled && !held.has(b.id) && !["streak", "course", "courses", "hand"].includes(b.rule.type));
    if (open.length === 0) return null;
    const [{ patterns }, facts] = await Promise.all([this.base.settings(orgId), this.streak.facts(orgId, learner.id, new Set(open.map((b) => b.rule.type)))]);
    const [first] = open
      .map((b) => ({ b, p: badgeProgress(b.rule, facts, patterns) }))
      .filter(({ p }) => !p.earned && p.have > 0)
      .sort((x, y) => y.p.have / y.p.need - x.p.have / x.p.need || x.p.need - y.p.need);
    return first === undefined ? null : { id: first.b.id, ...engageText(first.b, textLang), art: first.b.art, tone: first.b.tone, have: first.p.have, need: first.p.need, unit: first.p.unit };
  }

  /** The badges a learner holds, newest first: for another page of theirs (the profile). Whether anyone else may see them is that page's to check. */
  async earned(orgId: OrgId, learnerId: string, textLang?: string) {
    const [badges, awards] = [new Map((await this.streak.badges(orgId)).map((b) => [b.id, b])), await this.store.run(orgId, (t) => t.awards(learnerId))];
    return awards
      .flatMap((a) => {
        const b = badges.get(a.badgeId);
        // `writeUps`: how many published write-ups earn it, null for any other badge. An anonymous one counts too, so a page others see must check.
        return b === undefined || a.revokedAt !== null ? [] : [{ id: b.id, ...engageText(b, textLang), art: b.art, tone: b.tone, earnedAt: a.earnedAt, writeUps: b.rule.type === "experiences" ? b.rule.count : null }];
      })
      .reverse();
  }

  seen = (site: PracticeSite, learner: Learner, ids: readonly string[]): Promise<void> => this.store.run(site.orgId, (t) => t.seen(learner.id, ids, new Date(this.base.now())));

  // --- "What's new" -----------------------------------------------------------------------------------------------------

  /** The newest window this visitor has not closed, or null. */
  async window(site: PracticeSite, learner: Learner | null): Promise<{ readonly id: string; readonly slides: readonly WhatsNewSlide[] } | null> {
    const now = this.base.now();
    const live = (await this.#live(site.orgId)).filter(
      (w) => w.enabled && (w.audience === "all" || learner !== null) && (w.startsAt === null || Date.parse(w.startsAt) <= now) && (w.endsAt === null || Date.parse(w.endsAt) > now),
    );
    if (live.length === 0) return null;
    const closed = learner === null ? new Set<string>() : await this.store.run(site.orgId, (t) => t.windowsSeen(learner.id));
    const [first] = live.filter((w) => !closed.has(w.id)).sort((a, b) => (b.startsAt ?? b.createdAt).localeCompare(a.startsAt ?? a.createdAt));
    return first === undefined ? null : { id: first.id, slides: first.slides };
  }

  #live(orgId: OrgId): Promise<readonly WhatsNewRow[]> {
    const hit = this.#windows.get(orgId);
    if (hit !== undefined && this.base.now() - hit.at < WINDOWS_CACHE_MS) return hit.value;
    const value = this.store.run(orgId, (t) => t.windows());
    this.#windows.set(orgId, { at: this.base.now(), value });
    value.catch(() => this.#windows.delete(orgId));
    return value;
  }

  async windowSeen(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    if (!(await this.store.run(site.orgId, (t) => t.windowSeen(learner.id, id)))) throw new PracticeError("not_found", "No such window");
  }

  windows = (actor: Actor): Promise<readonly WhatsNewRow[]> => this.store.run(actor.orgId, (t) => t.windows());

  async saveWindow(actor: Actor, id: string | null, input: unknown, version: number): Promise<WhatsNewRow> {
    checked(whatsNewProblems(input));
    const { name, slides, audience, startsAt, endsAt, enabled } = input as WhatsNewDraft;
    const draft: WhatsNewDraft = { name, slides: slides.map(({ title, body, art }) => ({ title, body, art })), audience, startsAt: moment(startsAt), endsAt: moment(endsAt), enabled };
    const saved = await this.store.run(actor.orgId, async (t) => {
      if (id !== null) return t.saveWindow(id, draft, actor.name, version);
      if ((await t.windows()).length >= 30) throw new PracticeError("limit_reached", "At most 30 windows; delete an old one first");
      return t.addWindow(draft, actor.name);
    });
    if (saved === null) throw new PracticeError("not_found", "No such window");
    this.#windows.delete(actor.orgId);
    await this.base.service.recordAudit(actor, id === null ? "learn.whats_new_created" : "learn.whats_new_saved", saved.id, { name: saved.name, pages: saved.slides.length, audience, enabled, startsAt, endsAt });
    return saved;
  }

  async removeWindow(actor: Actor, id: string): Promise<void> {
    if (!(await this.store.run(actor.orgId, (t) => t.removeWindow(id)))) throw new PracticeError("not_found", "No such window");
    this.#windows.delete(actor.orgId);
    await this.base.service.recordAudit(actor, "learn.whats_new_deleted", id, {});
  }

  // --- staff: badges and rules --------------------------------------------------------------------------------------------

  async staffBadges(actor: Actor) {
    await this.streak.seed(actor.orgId);
    return this.store.run(actor.orgId, async (t) => {
      const holders = await t.holders();
      const rules = await t.rules();
      return { badges: (await t.badges()).map((b) => ({ ...b, holders: holders.get(b.id) ?? 0 })), rules: readEngageRules(rules?.rules), rulesVersion: rules?.version ?? 0 };
    });
  }

  async saveBadge(actor: Actor, id: string | null, input: unknown, version: number): Promise<BadgeRow> {
    checked(badgeProblems(input));
    const { category, rule, title, line, translations, art, tone, enabled } = input as BadgeDraft;
    await this.streak.seed(actor.orgId);
    const draft: BadgeDraft = { category, rule, title, line, translations, art, tone, enabled };
    const saved = await this.store.run(actor.orgId, async (t) => {
      if (id !== null) return t.saveBadge(id, draft, actor.name, version);
      const all = await t.badges();
      if (all.length >= 200) throw new PracticeError("limit_reached", "A site has at most 200 badges");
      let next = idOf(title);
      for (let n = 2; all.some((b) => b.id === next); n += 1) next = `${idOf(title)}-${n}`;
      const made = await t.addBadge(next, draft, actor.name);
      if (made === null) throw new PracticeError("slug_taken", "Someone added one at the same moment; try again");
      return made;
    });
    if (saved === null) throw new PracticeError("not_found", "No such badge");
    this.streak.forget(actor.orgId);
    await this.base.service.recordAudit(actor, id === null ? "learn.badge_created" : "learn.badge_saved", saved.id, { title, category, rule, enabled });
    return saved;
  }

  async orderBadges(actor: Actor, category: BadgeCategory, ids: readonly string[]): Promise<void> {
    await this.store.run(actor.orgId, async (t) => {
      const have = (await t.badges()).filter((b) => b.category === category).map((b) => b.id);
      if (new Set(ids).size !== ids.length || have.length !== ids.length || have.some((x) => !ids.includes(x))) throw new PracticeError("limit_reached", "The group changed since you opened it. Reload and order it again");
      await t.orderBadges(ids);
    });
    this.streak.forget(actor.orgId);
    await this.base.service.recordAudit(actor, "learn.badges_ordered", category, {});
  }

  async saveRules(actor: Actor, input: unknown, version: number): Promise<{ readonly rules: EngageRules; readonly rulesVersion: number }> {
    const before = await this.streak.rules(actor.orgId);
    // A console from before the labs' rule says nothing of it: what is set stays.
    const whole = { labRight: before.labRight, ...(input as object) };
    checked(engageRuleProblems(whole));
    const rules = readEngageRules(whole);
    const rulesVersion = await this.store.run(actor.orgId, (t) => t.saveRules(rules, actor.name, version));
    this.streak.forget(actor.orgId);
    await this.base.service.recordAudit(actor, "learn.streak_rules_saved", "streak", { before, after: rules });
    return { rules, rulesVersion };
  }

  // --- staff: one learner ----------------------------------------------------------------------------------------------------

  /** A learner by email, or by the start of their name: enough to open one, never the site's whole list. */
  async find(actor: Actor, q: string) {
    return this.store.run(actor.orgId, (t) => t.findLearners(q, 20));
  }

  async learner(actor: Actor, learnerId: string) {
    await this.streak.summary(actor.orgId, learnerId);
    const today = this.streak.today();
    const badges = new Map((await this.streak.badges(actor.orgId)).map((b) => [b.id, b]));
    return this.store.run(actor.orgId, async (t) => {
      const who = await this.#open(t, learnerId);
      const streak = await t.streak(learnerId);
      const days = new Map((await t.days(learnerId, dayAfter(today, -59))).map((d) => [d.day, d]));
      const milestones = new Map((await t.milestones()).map((m) => [m.id, m]));
      return {
        learner: { id: learnerId, name: who.name, email: who.email, joinedAt: who.createdAt },
        streak: { current: streak !== null && streak.lastKeptOn !== null && streak.lastKeptOn >= dayAfter(today, -1) ? streak.current : 0, longest: streak?.longest ?? 0 },
        today,
        days: Array.from({ length: 60 }, (_, i) => dayAfter(today, i - 59)).map((day): StreakDayRow | { readonly day: string; readonly kind: "none"; readonly way: null; readonly note: null; readonly setBy: null } => days.get(day) ?? { day, kind: "none", way: null, note: null, setBy: null }),
        badges: (await t.awards(learnerId)).map((a) => ({ ...a, title: badges.get(a.badgeId)?.title ?? a.badgeId })),
        milestones: (await t.reached(learnerId)).map((r) => ({ ...r, days: milestones.get(r.milestoneId)?.days ?? 0, title: milestones.get(r.milestoneId)?.title ?? r.milestoneId })).sort((a, b) => a.days - b.days),
        orders: (await t.ordersOf(learnerId)).map(({ id, title, state, source, createdAt }) => ({ id, title, state, source, createdAt })),
      };
    });
  }

  async #open(t: BadgesTx, learnerId: string) {
    const who = await t.lock(learnerId);
    if (who === null) throw new PracticeError("not_found", "No such learner");
    return who;
  }
  /** Nobody corrects a streak or gives a badge to a learner account of their own. */
  async #others(actor: Actor, learnerId: string): Promise<void> {
    const who = await this.store.run(actor.orgId, (t) => this.#open(t, learnerId));
    if (actor.kind === "user" && who.email.toLowerCase() === actor.email.toLowerCase()) throw new PracticeError("limit_reached", "This is your own learner account: someone else must do that");
  }

  async correctDay(actor: Actor, learnerId: string, day: string, to: "count" | "keep" | "remove" | "restore", reason: string): Promise<void> {
    await this.#others(actor, learnerId);
    const changed = await this.streak.correct(actor.orgId, learnerId, day, to, actor.name, reason);
    await this.base.service.recordAudit(actor, "learn.streak_day_set", learnerId, { day, to, reason, ...changed });
  }

  async giveBadge(actor: Actor, learnerId: string, badgeId: string, reason: string): Promise<void> {
    await this.#others(actor, learnerId);
    await this.streak.seed(actor.orgId);
    await this.store.run(actor.orgId, async (t) => {
      await this.#open(t, learnerId);
      if (!(await t.badges()).some((b) => b.id === badgeId)) throw new PracticeError("not_found", "No such badge");
      if (!(await t.give(learnerId, badgeId, actor.name, reason, new Date(this.base.now())))) throw new PracticeError("limit_reached", "They have this badge already");
    });
    await this.base.service.recordAudit(actor, "learn.badge_given", learnerId, { badge: badgeId, reason });
  }

  async takeBadgeBack(actor: Actor, learnerId: string, badgeId: string, reason: string): Promise<void> {
    await this.store.run(actor.orgId, async (t) => {
      await this.#open(t, learnerId);
      if (!(await t.takeBack(learnerId, badgeId, actor.name, reason, new Date(this.base.now())))) throw new PracticeError("not_found", "They do not have this badge");
    });
    await this.base.service.recordAudit(actor, "learn.badge_taken_back", learnerId, { badge: badgeId, reason });
  }
}

const moment = (at: string | null) => (at === null ? null : new Date(at).toISOString());

function checked(problems: readonly string[]): void {
  if (problems.length > 0) throw new PracticeError("invalid", problems.join("; "));
}
