import type { FastifyReply } from "fastify";
import { z } from "zod";
import { BADGE_ARTS, BADGE_CATEGORIES, BADGE_TONES, ORDER_STATES, STREAK_DAY_KINDS, STREAK_WAYS } from "@parikshaa/core";
import { EngageChanged } from "@parikshaa/store";
import type { LearnBadges } from "./learn-badges.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { LoginThrottle } from "./staff-auth.js";

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
/** A day the calendar has: 31 November is refused here, not by the database. */
const realDay = day.refine((d) => !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d, "Not a day of the calendar");
const id = z.string().min(1).max(80);
const reason = z.string().trim().min(10).max(300);
const textLang = z.object({ textLang: z.enum(["en", "hi-Latn"]).optional().describe("Words in this language where the item has them.") });
const art = z.enum(BADGE_ARTS);
const tone = z.enum(BADGE_TONES);
const itemKind = z.enum(["plus", "digital", "physical", "coupon"]);
const translations = z.object({ "hi-Latn": z.object({ title: z.string(), line: z.string() }).optional() });

const panel = z.object({
  today: day,
  current: z.number(),
  longest: z.number(),
  todayState: z.enum(["practised", "day_off", "missed", "open", "ahead", "before"]),
  week: z.array(z.object({ day, state: z.enum(["practised", "day_off", "missed", "open", "ahead", "before"]) })),
  dayOff: z.object({
    left: z.number().describe("This month's own and the extra ones."),
    extra: z.number().describe("Given by milestones; kept until used."),
    perMonth: z.number(),
    today: z.boolean().describe("Today can be taken off."),
    yesterday: z.object({ saves: z.number().describe("Days in the streak a day off for yesterday would save.") }).nullable(),
  }),
  next: z.object({ id: z.string(), days: z.number(), toGo: z.number(), title: z.string(), line: z.string(), coins: z.number(), daysOff: z.number() }).nullable(),
  fixed: z.object({ day, note: z.string() }).nullable().describe("The latest day our team corrected, in the last two weeks."),
  newBadges: z.array(z.object({ id: z.string(), title: z.string() })),
  reached: z.object({ id: z.string(), days: z.number(), coins: z.number(), daysOff: z.number() }).nullable().describe("A milestone reached today."),
  ways: z.object({ revision: z.boolean(), lesson: z.boolean(), quizRight: z.number(), labRight: z.number().describe("Activities of labs made right in a day; 0 where labs do not count, or are off.") }).describe("What keeps a day, beside solving a new problem."),
});

const learnerBadge = z.object({
  id: z.string(),
  title: z.string(),
  line: z.string(),
  art,
  tone,
  state: z.enum(["earned", "started", "open"]),
  have: z.number(),
  need: z.number(),
  unit: z.enum(["days", "problems", "patterns", "lessons", "steps", "courses", "contests", "rating", "experiences"]).nullable(),
  earnedAt: z.string().nullable(),
  reason: z.string().nullable(),
  isNew: z.boolean(),
});
const achievements = z.object({
  openClaims: z.number().describe("Claims and orders under way while rewards are off."),
  tabs: z.object({ rewards: z.boolean(), leaderboard: z.boolean() }),
  groups: z.array(z.object({ id: z.enum(BADGE_CATEGORIES), earned: z.number(), total: z.number(), badges: z.array(learnerBadge) })),
  textLanguages: z.array(z.enum(["en", "hi-Latn"])).readonly(),
});

const claim = z.object({
  id: z.string(),
  state: z.enum(ORDER_STATES),
  at: z.string(),
  reason: z.string().describe("Why it was not approved, or an item's own words (a coupon's code)."),
  courier: z.string().nullable(),
  tracking: z.string().nullable(),
  needsAddress: z.boolean(),
});
const rewards = z.object({
  open: z.boolean(),
  note: z.string(),
  streak: z.object({ current: z.number(), longest: z.number() }),
  opensAt: z.string().nullable().describe("When this account may claim an item, while it is too new."),
  verified: z.boolean(),
  milestones: z.array(
    z.object({
      id: z.string(),
      days: z.number(),
      title: z.string(),
      line: z.string(),
      coins: z.number(),
      daysOff: z.number(),
      badge: z.object({ title: z.string(), art, tone }).nullable(),
      item: z.object({ title: z.string(), kind: itemKind, available: z.boolean() }).nullable(),
      reachedOn: day.nullable(),
      before: z.boolean().describe("Passed before milestones began, so nothing was paid."),
      claimBy: day.nullable(),
      claim: claim.nullable(),
    }),
  ),
});

const slide = z.object({ title: z.string(), body: z.string(), art });
const whatsNew = z.object({
  id: z.string(),
  name: z.string(),
  slides: z.array(slide).readonly(),
  audience: z.enum(["all", "signed_in"]),
  startsAt: z.string().nullable(),
  endsAt: z.string().nullable(),
  enabled: z.boolean(),
  version: z.number(),
  updatedBy: z.string(),
  updatedAt: z.string(),
});

const staffBadge = z.object({
  id: z.string(),
  builtin: z.boolean(),
  category: z.enum(BADGE_CATEGORIES),
  position: z.number(),
  rule: z.object({ type: z.string() }).passthrough(),
  title: z.string(),
  line: z.string(),
  translations,
  art,
  tone,
  enabled: z.boolean(),
  version: z.number(),
});
const rules = z.object({ lesson: z.boolean(), revision: z.boolean(), quizRight: z.number(), labRight: z.number(), lateDayOff: z.boolean(), minAccountDays: z.number(), addressKeepDays: z.number(), rewardsNote: z.string() });
const milestone = z.object({
  id: z.string(),
  builtin: z.boolean(),
  days: z.number(),
  title: z.string(),
  line: z.string(),
  translations,
  coins: z.number(),
  daysOff: z.number(),
  badgeId: z.string().nullable(),
  itemId: z.string().nullable(),
  claimDays: z.number().nullable(),
  enabled: z.boolean(),
  version: z.number(),
});
const rewardItem = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  kind: itemKind,
  plusDays: z.number(),
  couponPercent: z.number(),
  stock: z.number().nullable(),
  translations,
  version: z.number(),
  milestoneOnly: z.boolean().describe("Given only by a milestone: no price, never on sale. The others are the coin store's."),
});
const itemBody = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).default(""),
  kind: itemKind,
  plusDays: z.number().int().min(0).max(400).default(0),
  couponPercent: z.number().int().min(0).max(90).default(0),
  stock: z.number().int().min(0).max(1_000_000).nullable(),
  translations: z.object({ "hi-Latn": z.object({ title: z.string().trim().min(1).max(120), line: z.string().trim().max(2000) }).optional() }).strict().default({}),
  version: z.number().int().min(0).default(0).describe("The version it was read at; 0 for a new one."),
});

const order = z.object({
  id: z.string(),
  learnerId: z.string(),
  title: z.string(),
  kind: itemKind,
  priceCoins: z.number(),
  source: z.enum(["coins", "milestone"]),
  milestoneId: z.string().nullable(),
  state: z.enum(ORDER_STATES),
  hasAddress: z.boolean(),
  note: z.string(),
  courier: z.string().nullable(),
  tracking: z.string().nullable(),
  createdAt: z.string(),
  approvedAt: z.string().nullable(),
  approvedBy: z.string().nullable(),
  closedAt: z.string().nullable(),
  closedBy: z.string().nullable(),
});
const shortOrder = z.object({ id: z.string(), title: z.string(), state: z.enum(ORDER_STATES), source: z.enum(["coins", "milestone"]), createdAt: z.string() });

/** A whole object checked by the service (core learn-badges.ts), so a wrong one is a 422 with every problem named. */
const whole = <T extends string>(key: T) => z.object({ [key]: z.unknown(), version: z.number().int().min(0).default(0).describe("The version it was read at; 0 for a new one.") } as Record<T, z.ZodUnknown> & { version: z.ZodDefault<z.ZodNumber> });

/**
 * Streak, badges and rewards (TP2): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane A's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches.
 */
export function registerLearnBadgesRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnBadges): void {
  const guards = laneGuards(deps);
  const { staff } = deps;
  /** Claims and addresses: 20 in ten minutes for one learner. */
  const claims = new LoginThrottle({ limit: 20, windowMs: 10 * 60_000, now: deps.base.now });
  const mine = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");
  /** A save from an old copy: 409 `stale`. */
  const saving = async <T>(reply: FastifyReply, save: () => Promise<T>): Promise<T | null> => {
    try {
      return await save();
    } catch (error) {
      if (!(error instanceof EngageChanged)) throw error;
      await reply.code(409).send({ error: "stale", message: error.message });
      return null;
    }
  };

  // --- the learner -------------------------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/streak",
    { schema: { tags: LANE_PRACTICE, summary: "My streak: this week, days off, the next milestone", description: "Reads only: no check-in coin. 403 `off` while neither the streak panel nor Achievements is on.", security: LANE_LEARNER, params: laneSite, querystring: textLang, response: { 200: panel, ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null) return;
      const config = await deps.base.settings(who.site.orgId);
      const on = config.features.streakPanel || config.screens.some((s) => s.id === "achievements" && s.state === "on");
      if (!on && !(await guards.feature(who.site.orgId, "streakPanel", reply))) return;
      return mine(reply).send(await lane.panel(who.site, who.learner, request.query.textLang));
    },
  );

  /** Achievements' reads: the screen on, or (rewards off) a claim under way. */
  routes.get(
    "/practice/:site/achievements",
    { schema: { tags: LANE_PRACTICE, summary: "My badges, by group, earned and to come", security: LANE_LEARNER, params: laneSite, querystring: textLang, response: { 200: achievements, ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.screen(who.site.orgId, "achievements", reply))) return;
      return mine(reply).send(await lane.achievements(who.site, who.learner, request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/achievements/next",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The badge I am nearest to",
        description: "Of those begun; none of the streak's or the courses'.",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: textLang,
        response: { 200: z.object({ badge: learnerBadge.pick({ id: true, title: true, line: true, art: true, tone: true, have: true, need: true, unit: true }).nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.screen(who.site.orgId, "achievements", reply))) return;
      return mine(reply).send({ badge: await lane.nearest(who.site, who.learner, request.query.textLang) });
    },
  );

  routes.post(
    "/practice/:site/achievements/seen",
    { schema: { tags: LANE_PRACTICE, summary: "Badges I have seen: no longer new", security: LANE_LEARNER, params: laneSite, body: z.object({ ids: z.array(id).max(200) }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null) return;
      await lane.seen(who.site, who.learner, request.body.ids);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice/:site/rewards",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The streak path: milestones, what each gives, my claims",
        description: "While rewards are off, only my claims under way (`open` false).",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: textLang,
        response: { 200: rewards, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null) return;
      const { rewards: open } = (await deps.base.settings(who.site.orgId)).features;
      return mine(reply).send(await lane.rewards.view(who.site, who.learner, open, request.query.textLang));
    },
  );

  const limited = async (reply: FastifyReply, learnerId: string): Promise<boolean> => {
    if (!claims.blocked("reward", learnerId)) {
      claims.failed("reward", learnerId);
      return true;
    }
    await reply.code(429).header("retry-after", "600").send({ error: "too_many_requests", message: "Too many tries. Wait a few minutes and try again" });
    return false;
  };

  routes.post(
    "/practice/:site/rewards/:milestone/claim",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Claim a milestone's item",
        description: "Once per milestone, for a confirmed email and an account old enough. Staff check it, then ask for an address if it is posted. An item that gives itself (Plus, a coupon) is given at once.",
        security: LANE_LEARNER,
        params: laneSite.extend({ milestone: id }),
        response: { 201: claim, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.feature(who.site.orgId, "rewards", reply)) || !(await limited(reply, who.learner.id))) return;
      return reply.code(201).send(await lane.rewards.claim(who.site, who.learner, request.params.milestone));
    },
  );

  routes.put(
    "/practice/:site/rewards/claims/:id/address",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Where to send an approved claim",
        description: "Only once approved and until it is sent. Never sent back; deleted some days after the parcel goes (Learn's rewards rules).",
        security: LANE_LEARNER,
        params: laneSite.extend({ id }),
        body: z.object({
          name: z.string().trim().min(2).max(80),
          lines: z.string().trim().min(5).max(300),
          city: z.string().trim().min(2).max(60),
          state: z.string().trim().min(2).max(60),
          pin: z.string().regex(/^[1-9]\d{5}$/, "A PIN code has six digits"),
          phone: z
            .string()
            .trim()
            .regex(/^(\+?[0-9][0-9 -]{7,15})?$/, "A phone number, or nothing")
            .optional(),
          agrees: z.literal(true).describe("18 or older, or a parent or guardian agrees to the delivery."),
        }),
        response: { 200: claim, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await limited(reply, who.learner.id))) return;
      return mine(reply).send(await lane.rewards.setAddress(who.site, who.learner, request.params.id, request.body));
    },
  );

  routes.delete(
    "/practice/:site/rewards/claims/:id",
    { schema: { tags: LANE_PRACTICE, summary: "Take a claim or an order back, before it is sent", description: "What was paid in coins, and the stock, go back once. 409 when it was sent or closed first.", security: LANE_LEARNER, params: laneSite.extend({ id }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null) return;
      await lane.rewards.takeBack(who.site, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice/:site/whats-new",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The What's new window to show now, if any",
        description: "Open. Signed in: without the ones this learner closed. Signed out: Learn keeps what was closed on the device.",
        security: LANE_OPEN,
        params: laneSite,
        response: { 200: z.object({ window: z.object({ id: z.string(), slides: z.array(slide).readonly() }).nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await guards.feature(site.orgId, "whatsNew", reply))) return;
      return mine(reply).header("vary", "authorization").send({ window: await lane.window(site, await guards.visitor(site, request)) });
    },
  );

  routes.post(
    "/practice/:site/whats-new/:id/seen",
    { schema: { tags: LANE_PRACTICE, summary: "Close a What's new window, for me, on every device", security: LANE_LEARNER, params: laneSite.extend({ id }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null) return;
      await lane.windowSeen(who.site, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );

  // --- staff: badges, rules, one learner -----------------------------------------------------------------------------------

  const E = "/practice-admin/engagement";
  const byId = z.object({ id });
  const learnerParams = z.object({ learner: id });

  routes.get(`${E}/badges`, { schema: { tags: LANE_ADMIN, summary: "The badge catalogue and the streak's rules", description: "`engage:manage`.", security: LANE_STAFF, response: { 200: z.object({ badges: z.array(staffBadge.extend({ holders: z.number() })), rules, rulesVersion: z.number() }), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    return reply.send(await lane.staffBadges(actor));
  });

  routes.post(`${E}/badges`, { schema: { tags: LANE_ADMIN, summary: "Add a badge", description: "`engage:manage`. Learners who already meet its rule get it within the hour. Audit logged.", security: LANE_STAFF, body: whole("badge"), response: { 201: staffBadge, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    return reply.code(201).send(await lane.saveBadge(actor, null, request.body.badge, 0));
  });

  routes.put(`${E}/badges/:id`, { schema: { tags: LANE_ADMIN, summary: "Change a badge", description: "`engage:manage`. Whoever holds it keeps it, whatever the rule becomes. 409 `stale` when someone saved since. Audit logged.", security: LANE_STAFF, params: byId, body: whole("badge"), response: { 200: staffBadge, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    const saved = await saving(reply, () => lane.saveBadge(actor, request.params.id, request.body.badge, request.body.version));
    if (saved !== null) return reply.send(saved);
  });

  routes.put(`${E}/badge-order`, { schema: { tags: LANE_ADMIN, summary: "Order a group's badges", description: "`engage:manage`. Audit logged.", security: LANE_STAFF, body: z.object({ category: z.enum(BADGE_CATEGORIES), ids: z.array(id).max(200) }), response: { 204: z.null(), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    await lane.orderBadges(actor, request.body.category, request.body.ids);
    return reply.code(204).send(null);
  });

  routes.put(`${E}/rules`, { schema: { tags: LANE_ADMIN, summary: "What keeps a day, and how rewards are claimed", description: "`engage:manage`. Holds from now on; days kept before stay. Audit logged.", security: LANE_STAFF, body: whole("rules"), response: { 200: z.object({ rules, rulesVersion: z.number() }), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    const saved = await saving(reply, () => lane.saveRules(actor, request.body.rules, request.body.version));
    if (saved !== null) return reply.send(saved);
  });

  routes.get(`${E}/learners`, { schema: { tags: LANE_ADMIN, summary: "Find a learner by email or name", description: "`engage:manage`. At most 20.", security: LANE_STAFF, querystring: z.object({ q: z.string().trim().min(2).max(120) }), response: { 200: z.object({ learners: z.array(z.object({ id: z.string(), name: z.string(), email: z.string() })).readonly() }), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    return reply.send({ learners: await lane.find(actor, request.query.q) });
  });

  routes.get(
    `${E}/learners/:learner`,
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "One learner's streak, badges, milestones and orders",
        description: "`engage:manage`. The last 60 days; an order's state only, never its address.",
        security: LANE_STAFF,
        params: learnerParams,
        response: {
          200: z.object({
            learner: z.object({ id: z.string(), name: z.string(), email: z.string(), joinedAt: z.string() }),
            streak: z.object({ current: z.number(), longest: z.number() }),
            today: day,
            days: z.array(z.object({ day, kind: z.enum([...STREAK_DAY_KINDS, "none"]), way: z.enum(STREAK_WAYS).nullable(), note: z.string().nullable(), setBy: z.string().nullable() })),
            badges: z.array(z.object({ badgeId: z.string(), title: z.string(), earnedAt: z.string(), source: z.enum(["rule", "history", "milestone", "staff"]), givenBy: z.string().nullable(), reason: z.string().nullable(), revokedAt: z.string().nullable(), revokeReason: z.string().nullable() })),
            milestones: z.array(z.object({ milestoneId: z.string(), title: z.string(), days: z.number(), reachedOn: day, source: z.enum(["streak", "history"]), coinsPaid: z.number(), daysOffPaid: z.number() })),
            orders: z.array(shortOrder),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "engage:manage");
      if (actor === null) return;
      return mine(reply).send(await lane.learner(actor, request.params.learner));
    },
  );

  routes.post(
    `${E}/learners/:learner/streak-day`,
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Correct one day of a learner's streak",
        description: "`engage:manage`. count: the day counts. keep: it neither counts nor breaks. remove: as if missed. restore: what the learner did themselves. A day before today, in the last 400. The reason is shown to the learner. May reach a milestone, which pays; never takes one back. Audit logged.",
        security: LANE_STAFF,
        params: learnerParams,
        body: z.object({ day: realDay, to: z.enum(["count", "keep", "remove", "restore"]), reason }),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "engage:manage");
      if (actor === null) return;
      await lane.correctDay(actor, request.params.learner, request.body.day, request.body.to, request.body.reason);
      return reply.code(204).send(null);
    },
  );

  routes.post(`${E}/learners/:learner/badges`, { schema: { tags: LANE_ADMIN, summary: "Give a badge", description: "`engage:manage`. The reason is shown to the learner. Audit logged.", security: LANE_STAFF, params: learnerParams, body: z.object({ badgeId: id, reason }), response: { 204: z.null(), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    await lane.giveBadge(actor, request.params.learner, request.body.badgeId, request.body.reason);
    return reply.code(204).send(null);
  });

  routes.post(`${E}/learners/:learner/badges/:badge/take-back`, { schema: { tags: LANE_ADMIN, summary: "Take a badge back", description: "`engage:manage`. The rule does not give it again; staff may. Audit logged.", security: LANE_STAFF, params: learnerParams.extend({ badge: id }), body: z.object({ reason }), response: { 204: z.null(), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    await lane.takeBadgeBack(actor, request.params.learner, request.params.badge, request.body.reason);
    return reply.code(204).send(null);
  });

  // --- staff: milestones and items --------------------------------------------------------------------------------------------

  routes.get(`${E}/milestones`, { schema: { tags: LANE_ADMIN, summary: "Milestones, and the items they may give", description: "`engage:manage`.", security: LANE_STAFF, response: { 200: z.object({ milestones: z.array(milestone.extend({ reached: z.number().describe("Learners who reached it by a streak.") })), items: z.array(rewardItem) }), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    return reply.send(await lane.rewards.staffMilestones(actor));
  });

  routes.get(`${E}/milestones/estimate`, { schema: { tags: LANE_ADMIN, summary: "How many learners have a streak this long now", description: "`engage:manage`.", security: LANE_STAFF, querystring: z.object({ days: z.coerce.number().int().min(2).max(3650) }), response: { 200: z.object({ learners: z.number() }), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    return reply.send({ learners: await lane.rewards.estimate(actor, request.query.days) });
  });

  routes.post(`${E}/milestones`, { schema: { tags: LANE_ADMIN, summary: "Add a milestone", description: "`engage:manage`. A learner whose streak is already that long reaches it on their next kept day. Audit logged.", security: LANE_STAFF, body: whole("milestone"), response: { 201: milestone, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    return reply.code(201).send(await lane.rewards.saveMilestone(actor, null, request.body.milestone, 0));
  });

  routes.put(`${E}/milestones/:id`, { schema: { tags: LANE_ADMIN, summary: "Change a milestone", description: "`engage:manage`. Once a learner has reached it by a streak, its days and item stay and the time to claim may only get longer. 409 `stale` when someone saved since. Audit logged.", security: LANE_STAFF, params: byId, body: whole("milestone"), response: { 200: milestone, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    const saved = await saving(reply, () => lane.rewards.saveMilestone(actor, request.params.id, request.body.milestone, request.body.version));
    if (saved !== null) return reply.send(saved);
  });

  routes.post(`${E}/items`, { schema: { tags: LANE_ADMIN, summary: "Add an item only a milestone gives", description: "`engage:manage`. Audit logged.", security: LANE_STAFF, body: itemBody, response: { 201: rewardItem, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    const { version: _, ...draft } = request.body;
    return reply.code(201).send(await lane.rewards.saveItem(actor, null, draft, 0));
  });

  routes.put(`${E}/items/:id`, { schema: { tags: LANE_ADMIN, summary: "Change an item only a milestone gives", description: "`engage:manage`. The coin store's own items are changed there. Audit logged.", security: LANE_STAFF, params: byId, body: itemBody, response: { 200: rewardItem, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "engage:manage");
    if (actor === null) return;
    const { version, ...draft } = request.body;
    const saved = await saving(reply, () => lane.rewards.saveItem(actor, request.params.id, draft, version));
    if (saved !== null) return reply.send(saved);
  });

  // --- staff: orders --------------------------------------------------------------------------------------------------------------

  const O = "/practice-admin/orders";

  routes.get(
    O,
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Reward and coin store orders: to check, to send, sent, closed",
        description: "`rewards:fulfil`. 50 a page, without addresses.",
        security: LANE_STAFF,
        querystring: z.object({ view: z.enum(["check", "send", "sent", "closed"]).default("check"), source: z.enum(["coins", "milestone"]).optional(), cursor: z.string().max(200).optional() }),
        response: { 200: z.object({ orders: z.array(order.extend({ learnerName: z.string() })).readonly(), counts: z.object({ check: z.number(), send: z.number() }), next: z.string().nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "rewards:fulfil");
      if (actor === null) return;
      return mine(reply).send(await lane.rewards.queue(actor, request.query.view, request.query.source ?? null, request.query.cursor));
    },
  );

  routes.get(
    `${O}/:id`,
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "One order, with how the streak was kept",
        description: "`rewards:fulfil`. Whether there is an address, not the address.",
        security: LANE_STAFF,
        params: byId,
        response: {
          200: z.object({
            order,
            learner: z.object({ name: z.string(), joinedAt: z.string(), verified: z.boolean() }).nullable(),
            streak: z.object({ current: z.number(), longest: z.number(), lastKeptOn: day.nullable() }),
            ways: z.record(z.string(), z.number()).describe("Days in the last 400 rows by what kept them."),
            otherOrders: z.array(shortOrder),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "rewards:fulfil");
      if (actor === null) return;
      return mine(reply).send(await lane.rewards.detail(actor, request.params.id));
    },
  );

  routes.post(`${O}/:id/address`, { schema: { tags: LANE_ADMIN, summary: "Open an order's address", description: "`rewards:fulfil`. Each opening is audit logged, without the address.", security: LANE_STAFF, params: byId, response: { 200: z.object({ address: z.string() }), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "rewards:fulfil");
    if (actor === null) return;
    return mine(reply).send({ address: await lane.rewards.address(actor, request.params.id) });
  });

  const parcel = z.object({ courier: z.string().trim().min(1).max(80).nullable().default(null), tracking: z.string().trim().min(1).max(120).nullable().default(null) });
  const moves = {
    approve: { summary: "Approve a claim", body: z.object({}).nullish(), run: (actor, orderId) => lane.rewards.approve(actor, orderId) },
    refuse: { summary: "Refuse a claim, or cancel a purchase", body: z.object({ reason }), run: (actor, orderId, body) => lane.rewards.refuse(actor, orderId, (body as { reason: string }).reason) },
    sent: { summary: "Mark an order sent", body: parcel, run: (actor, orderId, body) => lane.rewards.sent(actor, orderId, (body as z.infer<typeof parcel>).courier, (body as z.infer<typeof parcel>).tracking) },
    tracking: { summary: "Correct a sent order's tracking number, for 14 days", body: parcel, run: (actor, orderId, body) => lane.rewards.track(actor, orderId, (body as z.infer<typeof parcel>).courier, (body as z.infer<typeof parcel>).tracking) },
    reopen: { summary: "Check a refused claim again", body: z.object({}).nullish(), run: (actor, orderId) => lane.rewards.reopen(actor, orderId) },
  } satisfies Record<string, { summary: string; body: z.ZodType; run: (actor: NonNullable<Awaited<ReturnType<typeof staff>>>, id: string, body: unknown) => Promise<z.infer<typeof order>> }>;
  for (const [name, move] of Object.entries(moves)) {
    routes.post(
      `${O}/:id/${name}`,
      { schema: { tags: LANE_ADMIN, summary: move.summary, description: "`rewards:fulfil`. 409 when someone moved it first. Stock and coins go back once when it is refused. Audit logged.", security: LANE_STAFF, params: byId, body: move.body, response: { 200: order, ...laneRefusals } } },
      async (request, reply) => {
        const actor = await staff(request, reply, "rewards:fulfil");
        if (actor === null) return;
        return mine(reply).send(await move.run(actor, request.params.id, request.body));
      },
    );
  }

  // --- staff: "What's new" --------------------------------------------------------------------------------------------------------

  const W = "/practice-admin/whats-new";
  routes.get(W, { schema: { tags: LANE_ADMIN, summary: "The What's new windows, newest saved first", description: "`exam:read`.", security: LANE_STAFF, response: { 200: z.object({ windows: z.array(whatsNew).readonly() }), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "exam:read");
    if (actor === null) return;
    return reply.send({ windows: await lane.windows(actor) });
  });
  routes.post(W, { schema: { tags: LANE_ADMIN, summary: "Write a What's new window", description: "`exam:write`. 1 to 3 pages, in English. Shown once to each learner. Audit logged.", security: LANE_STAFF, body: whole("window"), response: { 201: whatsNew, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "exam:write");
    if (actor === null) return;
    return reply.code(201).send(await lane.saveWindow(actor, null, request.body.window, 0));
  });
  routes.put(`${W}/:id`, { schema: { tags: LANE_ADMIN, summary: "Change a What's new window", description: "`exam:write`. Who closed it does not see it again. 409 `stale` when someone saved since. Audit logged.", security: LANE_STAFF, params: byId, body: whole("window"), response: { 200: whatsNew, ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "exam:write");
    if (actor === null) return;
    const saved = await saving(reply, () => lane.saveWindow(actor, request.params.id, request.body.window, request.body.version));
    if (saved !== null) return reply.send(saved);
  });
  routes.delete(`${W}/:id`, { schema: { tags: LANE_ADMIN, summary: "Delete a What's new window", description: "`exam:write`. Audit logged.", security: LANE_STAFF, params: byId, response: { 204: z.null(), ...laneRefusals } } }, async (request, reply) => {
    const actor = await staff(request, reply, "exam:write");
    if (actor === null) return;
    await lane.removeWindow(actor, request.params.id);
    return reply.code(204).send(null);
  });
}
