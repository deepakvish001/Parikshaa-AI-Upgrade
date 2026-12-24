import { engageText, milestoneProblems, dayAfter, type EngageRules, type Milestone, type MilestoneDraft, type OrderState } from "@parikshaa/core";
import type { BadgesTx, Learner, LearnBadgesStore, OrderView, PracticeSite, RewardItemDraft, RewardOrder } from "@parikshaa/store";
import type { LaneBase } from "./learn-lane-base.js";
import type { StreakEngine } from "./learn-streak.js";
import { istDay, PracticeError } from "./practice.js";
import type { Actor } from "./staff-auth.js";

const DAY = 86_400_000;
/** How long staff may still correct a sent order's tracking number. */
const TRACKING_DAYS = 14;
const PAGE = 50;

export interface ClaimView {
  readonly id: string;
  readonly state: OrderState;
  readonly at: string;
  readonly reason: string;
  readonly courier: string | null;
  readonly tracking: string | null;
  readonly needsAddress: boolean;
}

/** A cursor's time, as `queue` writes it. */
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

/**
 * Milestones and what they give (TP2-PLAN §7). Coins, a day off and a badge come by themselves when the streak reaches the day
 * (learn-streak.ts); an item is claimed, checked by staff, given an address if it is posted, and sent, on the coin store's own
 * orders (`prep_store_orders`). Each move names the state it leaves, so two people at once cannot both win.
 */
export class LearnRewards {
  readonly #base: LaneBase;
  readonly #store: LearnBadgesStore;
  readonly #streak: StreakEngine;

  constructor(base: LaneBase, store: LearnBadgesStore, streak: StreakEngine) {
    this.#base = base;
    this.#store = store;
    this.#streak = streak;
  }
  #at = () => new Date(this.#base.now());

  // --- the learner ---------------------------------------------------------------------------------------------------

  #claim(o: RewardOrder): ClaimView {
    return { id: o.id, state: o.state, at: o.closedAt ?? o.approvedAt ?? o.createdAt, reason: o.note, courier: o.courier, tracking: o.tracking, needsAddress: o.kind === "physical" && o.state === "approved" && !o.hasAddress };
  }

  /** `open`: the rewards feature is on. Off, only a learner's claims under way are shown, so an approved parcel can still get its address. */
  async view(site: PracticeSite, learner: Learner, open: boolean, textLang?: string) {
    const { orgId } = site;
    const [streak, rules] = [await this.#streak.shown(orgId, learner.id), await this.#streak.rules(orgId)];
    const data = await this.#store.run(orgId, async (t) => ({ milestones: await t.milestones(), reached: await t.reached(learner.id), orders: await t.ordersOf(learner.id, "milestone"), items: await t.items() }));
    const badges = new Map((await this.#streak.badges(orgId)).map((b) => [b.id, b]));
    const reached = new Map(data.reached.map((r) => [r.milestoneId, r]));
    const items = new Map(data.items.map((i) => [i.id, i]));
    const opensAt = new Date(Date.parse(learner.createdAt) + rules.minAccountDays * DAY).toISOString();
    const milestones = data.milestones
      .map((m) => ({ m, r: reached.get(m.id), order: data.orders.find((o) => o.milestoneId === m.id && o.state !== "taken_back") }))
      .filter(({ m, r, order }) => (open ? m.enabled || r?.source === "streak" : order !== undefined && ["checking", "approved"].includes(order.state)));
    return {
      open,
      note: rules.rewardsNote,
      streak,
      opensAt: Date.parse(opensAt) > this.#base.now() ? opensAt : null,
      verified: learner.emailVerified,
      milestones: milestones.map(({ m, r, order }) => {
        const words = engageText(m, textLang);
        const item = m.itemId === null ? undefined : items.get(m.itemId);
        const badge = m.badgeId === null ? undefined : badges.get(m.badgeId);
        return {
          id: m.id,
          days: m.days,
          ...words,
          coins: r?.source === "streak" ? r.coinsPaid : m.coins,
          daysOff: r?.source === "streak" ? r.daysOffPaid : m.daysOff,
          badge: badge === undefined ? null : { title: engageText(badge, textLang).title, art: badge.art, tone: badge.tone },
          item: item === undefined ? null : { title: (textLang === "hi-Latn" ? item.translations["hi-Latn"]?.title : undefined) ?? item.title, kind: item.kind, available: item.stock === null || item.stock > 0 },
          reachedOn: r?.reachedOn ?? null,
          /** Passed before milestones began: nothing was paid for it. */
          before: r?.source === "history",
          claimBy: this.#claimBy(m, r),
          claim: order === undefined ? null : this.#claim(order),
        };
      }),
    };
  }

  #claimBy(m: Milestone, r: { readonly reachedOn: string; readonly source: string } | undefined): string | null {
    return m.itemId === null || m.claimDays === null || r === undefined || r.source !== "streak" ? null : dayAfter(r.reachedOn, m.claimDays);
  }

  async claim(site: PracticeSite, learner: Learner, milestoneId: string): Promise<ClaimView> {
    const rules = await this.#streak.rules(site.orgId);
    return this.#store.run(site.orgId, async (t) => {
      const who = await t.lock(learner.id);
      if (who === null) throw new PracticeError("not_found", "No such account");
      if (!who.verified) throw new PracticeError("email_not_verified", "Confirm your email address first");
      if (Date.parse(who.createdAt) + rules.minAccountDays * DAY > this.#base.now()) throw new PracticeError("too_new", `Rewards open to an account after ${rules.minAccountDays} days`);
      const m = (await t.milestones()).find((x) => x.id === milestoneId);
      const r = (await t.reached(learner.id)).find((x) => x.milestoneId === milestoneId);
      if (m === undefined || m.itemId === null || r === undefined || r.source !== "streak") throw new PracticeError("not_found", "There is nothing to claim here yet");
      const by = this.#claimBy(m, r);
      if (by !== null && this.#streak.today() > by) throw new PracticeError("limit_reached", "The time to claim this is over");
      const made = await t.claim(learner.id, m.id, m.itemId, this.#at());
      if (made === "sold_out") throw new PracticeError("sold_out", "None of these are left right now");
      if (made === "claimed") throw new PracticeError("limit_reached", "You have claimed this already");
      return this.#claim(made);
    });
  }

  async setAddress(site: PracticeSite, learner: Learner, id: string, a: { readonly name: string; readonly lines: string; readonly city: string; readonly state: string; readonly pin: string; readonly phone?: string | undefined }): Promise<ClaimView> {
    const text = [a.name, a.lines, `${a.city}, ${a.state} ${a.pin}`, ...(a.phone === undefined || a.phone === "" ? [] : [`Phone ${a.phone}`])].join("\n");
    return this.#store.run(site.orgId, async (t) => {
      const order = await t.order(id, learner.id);
      if (order === null || order.source !== "milestone") throw new PracticeError("not_found", "No such claim");
      if (order.kind !== "physical") throw new PracticeError("invalid", "This is not posted, so it needs no address");
      if (!(await t.setAddress(id, learner.id, text))) throw new PracticeError("limit_reached", order.state === "checking" ? "We ask for an address once the claim is approved" : "This claim is closed");
      return this.#claim((await t.order(id))!);
    });
  }

  /** A claim, or an order bought with coins, before it is sent: the stock and the coins paid go back once. */
  async takeBack(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    await this.#store.run(site.orgId, async (t) => {
      // The learner's lock first, as every step on their coins takes it: a purchase of the same item waits, and neither waits for the other.
      await t.lock(learner.id);
      if ((await t.order(id, learner.id)) === null) throw new PracticeError("not_found", "No such claim or order");
      if (!(await t.cancel(id, { learnerId: learner.id }, this.#at()))) throw new PracticeError("limit_reached", "This was sent or closed already");
    });
  }

  // --- staff: the queue ------------------------------------------------------------------------------------------------

  async queue(actor: Actor, view: OrderView, source: "coins" | "milestone" | null, cursor: string | undefined) {
    let after: { at: string; id: string } | null = null;
    if (cursor !== undefined) {
      const [at, id] = cursor.split("~");
      if (at === undefined || id === undefined || !ISO.test(at) || Number.isNaN(Date.parse(at))) throw new PracticeError("invalid", "Not a page of this list");
      after = { at: new Date(at).toISOString(), id };
    }
    return this.#store.run(actor.orgId, async (t) => {
      const rows = await t.queue(view, source, after, PAGE + 1);
      const page = rows.slice(0, PAGE);
      const last = page.at(-1);
      return { orders: page, counts: await t.queueCounts(), next: rows.length > PAGE && last !== undefined ? `${last.createdAt}~${last.id}` : null };
    });
  }

  async #order(t: BadgesTx, id: string): Promise<RewardOrder> {
    const order = await t.order(id);
    if (order === null) throw new PracticeError("not_found", "No such order");
    return order;
  }

  /** What staff check before they approve: how the streak was kept, not what the learner wrote or was asked. */
  async detail(actor: Actor, id: string) {
    return this.#store.run(actor.orgId, async (t) => {
      const order = await this.#order(t, id);
      const [learner, days, streak, orders] = [await t.lock(order.learnerId), await t.days(order.learnerId), await t.streak(order.learnerId), await t.ordersOf(order.learnerId)];
      const recent = days.slice(-400);
      const ways: Record<string, number> = {};
      for (const d of recent) {
        const key = d.kind === "practice" ? (d.way ?? "history") : d.kind;
        ways[key] = (ways[key] ?? 0) + 1;
      }
      return {
        order,
        learner: learner === null ? null : { name: learner.name, joinedAt: learner.createdAt, verified: learner.verified },
        streak: { current: streak?.current ?? 0, longest: streak?.longest ?? 0, lastKeptOn: streak?.lastKeptOn ?? null },
        ways,
        otherOrders: orders.filter((o) => o.id !== id).map(({ id: other, title, state, source, createdAt }) => ({ id: other, title, state, source, createdAt })),
      };
    });
  }

  async address(actor: Actor, id: string): Promise<string> {
    const address = await this.#store.run(actor.orgId, (t) => t.address(id));
    if (address === null) throw new PracticeError("not_found", "No such order");
    await this.#base.service.recordAudit(actor, "learn.order_address_viewed", id, {});
    return address;
  }

  async #move(actor: Actor, id: string, action: string, detail: Record<string, unknown>, step: (t: BadgesTx, order: RewardOrder) => Promise<boolean>): Promise<RewardOrder> {
    const after = await this.#store.run(actor.orgId, async (t) => {
      const order = await this.#order(t, id);
      const learner = await t.lock(order.learnerId);
      if (learner === null && action !== "learn.order_refused") throw new PracticeError("limit_reached", "This account was deleted, so nothing more is sent to it");
      // Nobody decides on an order of their own learner account.
      const own = actor.kind === "user" ? actor.email : null;
      if (own !== null && learner !== null && learner.email.toLowerCase() === own.toLowerCase()) throw new PracticeError("limit_reached", "This order is from your own account: someone else must decide on it");
      if (!(await step(t, order))) throw new PracticeError("limit_reached", "Someone changed this order since you opened it. Reload to see it");
      return this.#order(t, id);
    });
    await this.#base.service.recordAudit(actor, action, id, detail);
    return after;
  }

  approve = (actor: Actor, id: string) => this.#move(actor, id, "learn.order_approved", {}, (t) => t.approve(id, actor.name, this.#at()));
  refuse = (actor: Actor, id: string, reason: string) => this.#move(actor, id, "learn.order_refused", { reason }, (t) => t.cancel(id, { by: actor.name, reason }, this.#at()));
  /** The courier and the number find an address again, so the audit log only says that they were given. */
  sent = (actor: Actor, id: string, courier: string | null, tracking: string | null) =>
    this.#move(actor, id, "learn.order_sent", { tracked: tracking !== null }, async (t, order) => {
      if (order.kind === "physical" && !order.hasAddress) throw new PracticeError("limit_reached", "Waiting for the learner's address");
      return t.sent(id, actor.name, courier, tracking, this.#at());
    });
  track = (actor: Actor, id: string, courier: string | null, tracking: string | null) => this.#move(actor, id, "learn.order_tracking_changed", {}, (t) => t.setTracking(id, courier, tracking, new Date(this.#base.now() - TRACKING_DAYS * DAY)));
  reopen = (actor: Actor, id: string) =>
    this.#move(actor, id, "learn.order_reopened", {}, async (t) => {
      const done = await t.reopen(id);
      if (done === "sold_out") throw new PracticeError("sold_out", "None of these are left right now");
      return done === "done";
    });

  // --- staff: milestones and items ---------------------------------------------------------------------------------------

  async staffMilestones(actor: Actor) {
    await this.#streak.seed(actor.orgId);
    return this.#store.run(actor.orgId, async (t) => {
      const counts = await t.reachedCounts();
      return { milestones: (await t.milestones()).map((m) => ({ ...m, reached: counts.get(m.id) ?? 0 })), items: (await t.items()).map((i) => ({ ...i, milestoneOnly: i.priceCoins === 0 })) };
    });
  }

  /** About how many learners would reach it now. */
  estimate = (actor: Actor, days: number): Promise<number> => this.#store.run(actor.orgId, (t) => t.estimate(days, dayAfter(istDay(this.#base.now()), -1)));

  async saveMilestone(actor: Actor, id: string | null, input: unknown, version: number): Promise<Milestone> {
    const problems = milestoneProblems(input);
    if (problems.length > 0) throw new PracticeError("invalid", problems.join("; "));
    const { days, title, line, translations, coins, daysOff, badgeId, itemId, claimDays, enabled } = input as MilestoneDraft;
    const draft: MilestoneDraft = { days, title, line, translations, coins, daysOff, badgeId, itemId, claimDays, enabled };
    await this.#streak.seed(actor.orgId);
    const { saved, before } = await this.#store.run(actor.orgId, async (t) => {
      if (badgeId !== null && !(await t.badges()).some((b) => b.id === badgeId)) throw new PracticeError("invalid", "badgeId: no such badge");
      if (itemId !== null && !(await t.items()).some((i) => i.id === itemId)) throw new PracticeError("invalid", "itemId: no such item");
      if (id === null) {
        const all = await t.milestones();
        if (all.length >= 60) throw new PracticeError("limit_reached", "A site has at most 60 milestones");
        let next = `streak-${days}`;
        for (let n = 2; all.some((m) => m.id === next); n += 1) next = `streak-${days}-${n}`;
        const made = await t.addMilestone(next, draft, actor.name);
        if (made === null) throw new PracticeError("slug_taken", "Someone added one at the same moment; try again");
        return { saved: made, before: null };
      }
      const was = await t.milestoneForSave(id, version);
      if (was === null) throw new PracticeError("not_found", "No such milestone");
      if (((await t.reachedCounts()).get(id) ?? 0) > 0) {
        if (was.days !== days || was.itemId !== itemId) throw new PracticeError("limit_reached", "Learners have reached this milestone, so its days and its item stay. Add a second milestone instead");
        if (was.itemId !== null && claimDays !== null && (was.claimDays === null || claimDays < was.claimDays)) throw new PracticeError("limit_reached", "Learners have reached this milestone, so the time to claim may only get longer");
      }
      return { saved: await t.saveMilestone(id, draft, actor.name), before: was };
    });
    await this.#base.service.recordAudit(actor, before === null ? "learn.milestone_created" : "learn.milestone_saved", saved.id, {
      days: saved.days,
      coins: saved.coins,
      daysOff: saved.daysOff,
      badge: saved.badgeId,
      item: saved.itemId,
      enabled: saved.enabled,
      ...(before === null ? {} : { was: { days: before.days, coins: before.coins, daysOff: before.daysOff, badge: before.badgeId, item: before.itemId, enabled: before.enabled } }),
    });
    return saved;
  }

  async saveItem(actor: Actor, id: string | null, draft: RewardItemDraft, version: number) {
    if ((draft.kind === "plus") !== draft.plusDays > 0) throw new PracticeError("invalid", "Days of Plus go with a Plus item, and only with one");
    if ((draft.kind === "coupon") !== draft.couponPercent > 0) throw new PracticeError("invalid", "A percentage goes with a coupon, and only with one");
    const saved = await this.#store.run(actor.orgId, (t) => t.saveItem(id, draft, version));
    if (saved === null) throw new PracticeError("not_found", "No such item");
    await this.#base.service.recordAudit(actor, id === null ? "learn.reward_item_created" : "learn.reward_item_saved", saved.id, { kind: saved.kind, stock: saved.stock });
    return { ...saved, milestoneOnly: true };
  }

  async sweep(orgId: PracticeSite["orgId"], rules: EngageRules): Promise<void> {
    await this.#store.run(orgId, (t) => t.blankAddresses(new Date(this.#base.now() - rules.addressKeepDays * DAY)));
  }
}
