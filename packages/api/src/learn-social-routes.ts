import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { BOARD_PERIODS, leaderboardShows, MODERATION_VIEWS, MUTE_DAYS, POST_LIMITS, POST_SORTS, RATING_BANDS, REPORT_REASONS, SOCIAL_LIMITS } from "@parikshaa/core";
import type { LearnSocial } from "./learn-social.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { socialRefusals } from "./learn-social-error.js";
import type { Actor } from "./staff-auth.js";

const id = z.string().min(1).max(64);
const cursor = z.string().min(1).max(300).optional();
const search = z.string().max(80).optional();
const reasonGiven = z.string().trim().min(10).max(300).describe("Why, in words the learner may read.");

// --- the leaderboard -----------------------------------------------------------------------------------------------------
const boardPage = z.object({
  period: z.enum(BOARD_PERIODS),
  from: z.string(),
  to: z.string(),
  open: z.boolean().describe("False while fewer learners than the site's smallest group have joined: no names then."),
  rows: z.array(z.object({ rank: z.number(), name: z.string(), points: z.number(), days: z.number(), you: z.boolean() })).readonly(),
  page: z.number(),
  pages: z.number(),
  me: z.object({
    joined: z.boolean(),
    name: z.string().nullable(),
    points: z.number().nullable(),
    days: z.number().nullable(),
    rank: z.number().nullable(),
    pastEnd: z.boolean().describe("They have points, and their place is past the last one worked out (1,000)."),
    hiddenReason: z.string().nullable(),
    ageLocked: z.boolean(),
    renameFrom: z.string().nullable().describe("When the name may change again; null: now. After leaving: until then they may join only under the name they had."),
    ratingShown: z.boolean().describe("They agreed that others here see their contest rating."),
  projectsShown: z.boolean().describe("I agreed that the projects' boards name me."),
  }),
  noticeVersion: z.number(),
});
const ratingRow = z.object({ rank: z.number(), name: z.string(), rating: z.number(), title: z.string(), change: z.number().describe("What their last rated contest did to it."), contests: z.number(), you: z.boolean() });
const ratingBoard = z.object({
  open: z.boolean().describe("False while fewer learners than the site's smallest group are on it: no names then."),
  people: z.number(),
  top: z.array(ratingRow).readonly(),
  rows: z.array(ratingRow).readonly(),
  found: z.number(),
  page: z.number(),
  pages: z.number(),
  titles: z.array(z.object({ name: z.string(), from: z.number(), learners: z.number() })).readonly(),
  me: z.object({
    joined: z.boolean(),
    shown: z.boolean(),
    rating: z.number().nullable(),
    title: z.string(),
    contests: z.number(),
    rank: z.number().nullable(),
    page: z.number().nullable().describe("The page of the whole list my row is on."),
    from: z.number(),
    next: z.object({ name: z.string(), from: z.number(), toGo: z.number() }).nullable(),
  }),
});
const joinBody = z.object({ name: z.string().min(1).max(120), adult: z.literal(true).describe("I am 18 or older."), noticeVersion: z.number().int().min(1) });
const memberRow = z.object({
  learnerId: z.string(),
  name: z.string(),
  learner: z.string(),
  points: z.number(),
  joinedAt: z.string(),
  state: z.enum(["shown", "hidden", "under_18", "left"]),
  hiddenBy: z.string().nullable(),
  hiddenReason: z.string().nullable(),
  renameAsked: z.boolean(),
});

// --- discussion ------------------------------------------------------------------------------------------------------------
const kind = z.enum(["problem", "lesson"]);
const post = z.object({
  id: z.string(),
  author: z.object({ name: z.string(), username: z.string().nullable(), team: z.boolean() }),
  mine: z.boolean(),
  body: z.string().nullable().describe("Null when it is locked, or not shown (`state`)."),
  state: z.enum(["up", "deleted", "hidden", "held", "gone"]),
  hiddenReason: z.string().nullable(),
  spoiler: z.boolean(),
  locked: z.boolean().describe("A solution: solve the problem, or try it three times, to read it."),
  likes: z.number(),
  liked: z.boolean(),
  createdAt: z.string(),
  editedAt: z.string().nullable(),
  canEdit: z.boolean(),
});
const thread = post.extend({ replies: z.array(post).readonly(), moreReplies: z.number(), news: z.boolean().optional().describe("I wrote in it, and others have replied since I read it.") });
const cannotPost = z.object({ why: z.enum(["read_only", "email_not_verified", "muted"]), until: z.string().optional(), reason: z.string().optional() }).nullable();
const discussionPage = z.object({ houseRules: z.string(), username: z.string().nullable(), cannotPost, total: z.number(), threads: z.array(thread).readonly(), next: z.string().nullable() });
const threadPage = z.object({ kind, slug: z.string(), title: z.string(), thread });
const text = z.string().min(1).max(POST_LIMITS.max * 2);
const postBody = z.object({
  body: text,
  spoiler: z.boolean().describe("It gives away a solution."),
  parentId: id.nullable().default(null).describe("The thread it answers; null starts one."),
  clientKey: z.string().min(8).max(64).describe("The sender's own key for one press of Post: sent again, it gives the first post back."),
  asProfile: z.boolean().default(false).describe("Name me by my username. Kept only while my profile is public."),
});

// --- moderation ----------------------------------------------------------------------------------------------------------------
const moderated = z.object({
  id: z.string(),
  kind,
  slug: z.string(),
  title: z.string(),
  threadId: z.string(),
  isReply: z.boolean(),
  author: z.object({ learnerId: z.string().nullable(), name: z.string(), team: z.boolean() }),
  body: z.string(),
  state: z.enum(["up", "deleted", "hidden", "held"]),
  spoiler: z.boolean(),
  hiddenBy: z.string().nullable(),
  hiddenReason: z.string().nullable(),
  likes: z.number(),
  replies: z.number(),
  createdAt: z.string(),
  editedAt: z.string().nullable(),
  reports: z.array(z.object({ reason: z.enum(REPORT_REASONS), note: z.string(), at: z.string(), open: z.boolean() })).readonly(),
});
const mute = z.object({ id: z.string(), learnerId: z.string(), name: z.string(), reason: z.string(), startsAt: z.string(), endsAt: z.string(), by: z.string() });
const settings = z.object({
  minMembers: z.number().int().min(SOCIAL_LIMITS.minMembers.min).max(SOCIAL_LIMITS.minMembers.max).describe("The leaderboard names nobody while fewer have joined."),
  readOnly: z.boolean().describe("Threads are shown and nobody may write."),
  houseRules: z.string().max(SOCIAL_LIMITS.houseRules),
});
const storedSettings = settings.extend({ version: z.number(), updatedBy: z.string().nullable(), updatedAt: z.string().nullable() });

/**
 * Leaderboard and discussion (TP2): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane B's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. Everything of a learner's is theirs alone to keep:
 * `private, no-store`. Staff need `community:moderate`: a person, signed in with two steps.
 */
export function registerLearnSocialRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnSocial): void {
  const guard = laneGuards(deps);
  const { board, discussion } = lane;
  const PRIVATE = "private, no-store";

  /** The learner, while the feature is on. */
  const learner = async (request: FastifyRequest, reply: FastifyReply, feature: "leaderboard" | "discussion") => {
    void reply.header("cache-control", PRIVATE);
    const site = await guard.site(request);
    if (!(await guard.feature(site.orgId, feature, reply))) return null;
    return guard.signedIn(request, reply);
  };

  // --- the leaderboard ---------------------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/board",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The leaderboard of a period, and my own place",
        description: "Only learners who joined, under the name they chose. 25 places a page.",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: z.object({ period: z.enum(BOARD_PERIODS).default("week"), page: z.coerce.number().int().min(1).max(1000).default(1) }),
        response: { 200: boardPage, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await learner(request, reply, "leaderboard");
      if (who === null) return;
      const page = await socialRefusals(reply, () => board.page(who.site, who.learner, request.query.period, request.query.page));
      return page === null ? undefined : reply.send(page);
    },
  );

  routes.get(
    "/practice/:site/board/rating",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The leaderboard by contest rating, and my own place",
        description: "Only learners who joined the leaderboard and agreed that others see their contest rating, under the name they chose. 25 places a page. Open while contest ratings are on.",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: z.object({ page: z.coerce.number().int().min(1).max(1000).default(1), q: search, title: z.enum(RATING_BANDS.map((b) => b.name) as [string, ...string[]]).optional() }),
        response: { 200: ratingBoard, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await learner(request, reply, "leaderboard");
      if (who === null || !(await guard.feature(who.site.orgId, "contestRating", reply))) return;
      const page = await socialRefusals(reply, () => board.rating(who.site, who.learner, request.query));
      return page === null ? undefined : reply.send(page);
    },
  );

  routes.put(
    "/practice/:site/board/me",
    { schema: { tags: LANE_PRACTICE, summary: "Join the leaderboard, or change my name on it", security: LANE_LEARNER, params: laneSite, body: joinBody, response: { 200: boardPage, ...laneRefusals } } },
    async (request, reply) => {
      const who = await learner(request, reply, "leaderboard");
      if (who === null) return;
      const page = await socialRefusals(reply, async () => {
        await board.join(who.site, who.learner, request.body);
        return board.page(who.site, who.learner, "week", 1);
      });
      return page === null ? undefined : reply.send(page);
    },
  );

  routes.delete(
    "/practice/:site/board/me",
    { schema: { tags: LANE_PRACTICE, summary: "Leave the leaderboard: my name and points are deleted", description: "Open while the leaderboard is off too.", security: LANE_LEARNER, params: laneSite, response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null) return;
      await board.leave(who.site.orgId, who.learner.id);
      return reply.code(204).send(null);
    },
  );

  // --- discussion ----------------------------------------------------------------------------------------------------------

  const pageParams = laneSite.extend({ kind, slug: z.string().min(1).max(80) });
  const postParams = laneSite.extend({ id });

  routes.get(
    "/practice/:site/discussion/:kind/:slug",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The discussion of a code problem or a lesson",
        description: "20 threads a page, each with its first two replies. 403 `contest_running` while a contest that includes the problem runs.",
        security: LANE_LEARNER,
        params: pageParams,
        querystring: z.object({ sort: z.enum(POST_SORTS).default("new"), cursor }),
        response: { 200: discussionPage, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await learner(request, reply, "discussion");
      if (who === null) return;
      const page = await socialRefusals(reply, () => discussion.list(who.site, who.learner, request.params.kind, request.params.slug, request.query));
      return page === null ? undefined : reply.send(page);
    },
  );

  routes.post(
    "/practice/:site/discussion/:kind/:slug",
    { schema: { tags: LANE_PRACTICE, summary: "Start a thread, or reply in one", security: LANE_LEARNER, params: pageParams, body: postBody, response: { 201: post, ...laneRefusals } } },
    async (request, reply) => {
      const who = await learner(request, reply, "discussion");
      if (who === null) return;
      const made = await socialRefusals(reply, () => discussion.post(who.site, who.learner, request.params.kind, request.params.slug, request.body));
      return made === null ? undefined : reply.code(201).send(made);
    },
  );

  routes.get(
    "/practice/:site/discussion-posts/:id",
    { schema: { tags: LANE_PRACTICE, summary: "The thread a post is in, with every reply", security: LANE_LEARNER, params: postParams, response: { 200: threadPage, ...laneRefusals } } },
    async (request, reply) => {
      const who = await learner(request, reply, "discussion");
      if (who === null) return;
      const found = await socialRefusals(reply, () => discussion.thread(who.site, who.learner, request.params.id));
      return found === null ? undefined : reply.send(found);
    },
  );

  routes.patch(
    "/practice/:site/discussion-posts/:id",
    { schema: { tags: LANE_PRACTICE, summary: "Change my post, until someone reports it", security: LANE_LEARNER, params: postParams, body: z.object({ body: text, spoiler: z.boolean(), unname: z.boolean().default(false).describe("Take my username off it.") }), response: { 200: post, ...laneRefusals } } },
    async (request, reply) => {
      const who = await learner(request, reply, "discussion");
      if (who === null) return;
      const made = await socialRefusals(reply, () => discussion.edit(who.site, who.learner, request.params.id, request.body));
      return made === null ? undefined : reply.send(made);
    },
  );

  routes.delete(
    "/practice/:site/discussion-posts/:id",
    { schema: { tags: LANE_PRACTICE, summary: "Delete my post", description: "Open whatever else is closed.", security: LANE_LEARNER, params: postParams, response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null) return;
      const done = await socialRefusals(reply, async () => {
        await discussion.remove(who.site.orgId, who.learner, request.params.id);
        return true;
      });
      return done === null ? undefined : reply.code(204).send(null);
    },
  );

  routes.put(
    "/practice/:site/discussion-posts/:id/like",
    { schema: { tags: LANE_PRACTICE, summary: "Like a post, or take that back", security: LANE_LEARNER, params: postParams, body: z.object({ on: z.boolean() }), response: { 200: z.object({ likes: z.number(), liked: z.boolean() }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await learner(request, reply, "discussion");
      if (who === null) return;
      const done = await socialRefusals(reply, () => discussion.like(who.site, who.learner, request.params.id, request.body.on));
      return done === null ? undefined : reply.send(done);
    },
  );

  routes.post(
    "/practice/:site/discussion-posts/:id/report",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Report a post to the moderators",
        description: "Three reports, or one for personal details, hide it until a moderator decides.",
        security: LANE_LEARNER,
        params: postParams,
        body: z.object({ reason: z.enum(REPORT_REASONS), note: z.string().max(300).default("") }),
        response: { 202: z.object({ ok: z.literal(true) }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await learner(request, reply, "discussion");
      if (who === null) return;
      const done = await socialRefusals(reply, async () => {
        await discussion.report(who.site, who.learner, request.params.id, request.body.reason, request.body.note);
        return true;
      });
      return done === null ? undefined : reply.code(202).send({ ok: true });
    },
  );

  // --- staff ---------------------------------------------------------------------------------------------------------------

  const moderator = async (request: FastifyRequest, reply: FastifyReply): Promise<Extract<Actor, { kind: "user" }> | null> => {
    void reply.header("cache-control", PRIVATE);
    const actor = await deps.staff(request, reply, "community:moderate");
    if (actor === null) return null;
    if (actor.kind === "user") return actor;
    await reply.code(403).send({ error: "forbidden", message: "Moderation is done by people, not API keys" });
    return null;
  };
  const audit = (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => lane.base.service.recordAudit(actor, action, target, detail);

  routes.get(
    "/practice-admin/social/settings",
    { schema: { tags: LANE_ADMIN, summary: "The leaderboard's and the discussion's settings", security: LANE_STAFF, response: { 200: storedSettings.extend({ leaderboardOn: z.boolean(), pageOn: z.boolean().describe("Whether learners can open the leaderboard's page: its screen is on too."), discussionOn: z.boolean(), site: z.string().nullable().describe("The site's address, for links to its pages.") }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const [stored, config, site] = await Promise.all([lane.staffSettings(actor.orgId), lane.base.settings(actor.orgId), lane.base.practice.siteFor(actor.orgId)]);
      return reply.send({ ...stored, leaderboardOn: config.features.leaderboard, pageOn: leaderboardShows(config), discussionOn: config.features.discussion, site: site?.slug ?? null });
    },
  );

  routes.put(
    "/practice-admin/social/settings",
    { schema: { tags: LANE_ADMIN, summary: "Save the leaderboard's and the discussion's settings", security: LANE_STAFF, body: settings.extend({ version: z.number().int().min(0) }), response: { 200: storedSettings, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const { version, ...input } = request.body;
      const saved = await socialRefusals(reply, () => lane.saveSettings(actor.orgId, input, version, actor.name));
      if (saved === null) return;
      if (saved.changed.length > 0) await audit(actor, "learn.social_saved", "social", { changed: saved.changed });
      return reply.send(saved.settings);
    },
  );

  routes.get(
    "/practice-admin/board/members",
    { schema: { tags: LANE_ADMIN, summary: "Learners on the leaderboard, by board name", security: LANE_STAFF, querystring: z.object({ q: search, cursor }), response: { 200: z.object({ members: z.array(memberRow).readonly(), next: z.string().nullable() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      return reply.send(await board.members(actor.orgId, request.query.q, request.query.cursor));
    },
  );

  const memberParams = z.object({ learner: id });
  const onMember = (action: "hide" | "show" | "rename", summary: string) =>
    routes.post(
      `/practice-admin/board/members/:learner/${action}`,
      { schema: { tags: LANE_ADMIN, summary, security: LANE_STAFF, params: memberParams, body: action === "hide" ? z.object({ reason: reasonGiven }) : z.object({}).nullish(), response: { 200: z.object({ ok: z.literal(true) }), ...laneRefusals } } },
      async (request, reply) => {
        const actor = await moderator(request, reply);
        if (actor === null) return;
        const { learner: who } = request.params;
        const reason = (request.body as { reason?: string } | undefined)?.reason;
        const done = await socialRefusals(reply, async () => {
          if (action === "rename") await board.askRename(actor.orgId, who);
          else await board.hide(actor.orgId, who, reason === undefined ? null : { by: actor.name, reason });
          return true;
        });
        if (done === null) return;
        await audit(actor, { hide: "learn.board_hidden", show: "learn.board_shown", rename: "learn.board_rename_asked" }[action], who, reason === undefined ? undefined : { reason });
        return reply.send({ ok: true as const });
      },
    );
  onMember("hide", "Hide a learner from the leaderboard");
  onMember("show", "Show a hidden learner on the leaderboard again");
  onMember("rename", "Ask a learner for another name: they may change it at once");

  routes.get(
    "/practice-admin/discussion",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Posts to moderate: reported, held, or all",
        description: "Reported: personal details first, then the most reports, then the oldest. All: newest first, 50 a page.",
        security: LANE_STAFF,
        querystring: z.object({ view: z.enum(MODERATION_VIEWS).default("reported"), q: search, cursor }),
        response: { 200: z.object({ posts: z.array(moderated).readonly(), next: z.string().nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const page = await socialRefusals(reply, () => discussion.queue(actor.orgId, request.query.view, request.query));
      return page === null ? undefined : reply.send(page);
    },
  );

  const waiting = z.object({ open: z.number(), oldestAt: z.string().nullable() });
  routes.get(
    "/practice-admin/discussion/summary",
    { schema: { tags: LANE_ADMIN, summary: "What waits for a moderator, and since when", description: "Reported posts (`open`, `oldestAt`; `held` of them all), reported interview write-ups, and success stories nobody has read.", security: LANE_STAFF, response: { 200: z.object({ on: z.boolean().describe("Whether the discussion is on."), open: z.number(), held: z.number(), oldestAt: z.string().nullable(), writeUps: waiting, stories: waiting }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const [summary, config] = await Promise.all([discussion.summary(actor.orgId), lane.base.settings(actor.orgId)]);
      return reply.send({ on: config.features.discussion, ...summary });
    },
  );

  const adminPost = z.object({ id });
  routes.get(
    "/practice-admin/discussion/posts/:id",
    { schema: { tags: LANE_ADMIN, summary: "A post with its thread and its author's mutes", security: LANE_STAFF, params: adminPost, response: { 200: z.object({ post: moderated, thread: z.array(moderated).readonly(), mutes: z.array(mute).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const about = await socialRefusals(reply, () => discussion.about(actor.orgId, request.params.id));
      return about === null ? undefined : reply.send(about);
    },
  );

  const decision = <B extends z.ZodType>(path: string, summary: string, body: B, action: string, of: (body: z.infer<B>) => Parameters<typeof discussion.decide>[3], detail?: (body: z.infer<B>) => Record<string, unknown>) =>
    routes.post(
      `/practice-admin/discussion/posts/:id/${path}`,
      { schema: { tags: LANE_ADMIN, summary, security: LANE_STAFF, params: adminPost, body, response: { 200: moderated, ...laneRefusals } } },
      async (request, reply) => {
        const actor = await moderator(request, reply);
        if (actor === null) return;
        const given = request.body as z.infer<B>;
        const done = await socialRefusals(reply, () => discussion.decide(actor.orgId, request.params.id, actor.name, of(given)));
        if (done === null) return;
        await audit(actor, action, request.params.id, detail?.(given));
        return reply.send(done);
      },
    );
  const nothing = z.object({}).nullish();
  decision("keep", "Keep a post: closes its reports and lifts a hold", nothing, "learn.post_kept", () => ({ kind: "keep" }));
  decision("hide", "Hide a post, with a reason its author reads", z.object({ reason: reasonGiven }), "learn.post_hidden", ({ reason }) => ({ kind: "hide", reason }), ({ reason }) => ({ reason }));
  decision("show", "Show a hidden post again", nothing, "learn.post_shown", () => ({ kind: "show" }));
  decision("spoiler", "Mark a post as a solution, or not", z.object({ on: z.boolean() }), "learn.post_spoiler", ({ on }) => ({ kind: "spoiler", on }), ({ on }) => ({ on }));

  routes.post(
    "/practice-admin/discussion/posts/:id/reply",
    { schema: { tags: LANE_ADMIN, summary: "Reply in a post's thread as the site's team", security: LANE_STAFF, params: adminPost, body: z.object({ body: text, spoiler: z.boolean().default(false) }), response: { 201: z.object({ id: z.string() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const made = await socialRefusals(reply, () => discussion.reply(actor.orgId, actor, request.params.id, request.body));
      if (made === null) return;
      await audit(actor, "learn.post_replied", request.params.id, { reply: made });
      return reply.code(201).send({ id: made });
    },
  );

  routes.get(
    "/practice-admin/discussion/mutes",
    { schema: { tags: LANE_ADMIN, summary: "Learners who may not post now", security: LANE_STAFF, response: { 200: z.object({ mutes: z.array(mute).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      return reply.send({ mutes: await discussion.mutes(actor.orgId) });
    },
  );

  routes.post(
    "/practice-admin/discussion/mutes",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Stop a learner from posting for some days",
        security: LANE_STAFF,
        body: z.object({ learnerId: id, days: z.union([z.literal(MUTE_DAYS[0]), z.literal(MUTE_DAYS[1]), z.literal(MUTE_DAYS[2])]), reason: reasonGiven }),
        response: { 201: z.object({ id: z.string() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const made = await socialRefusals(reply, () => discussion.mute(actor.orgId, actor.name, request.body));
      if (made === null) return;
      await audit(actor, "learn.learner_muted", request.body.learnerId, { days: request.body.days, reason: request.body.reason });
      return reply.code(201).send({ id: made });
    },
  );

  routes.post(
    "/practice-admin/discussion/mutes/:id/lift",
    { schema: { tags: LANE_ADMIN, summary: "Let a muted learner post again", security: LANE_STAFF, params: adminPost, response: { 200: z.object({ ok: z.literal(true) }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const who = await socialRefusals(reply, () => discussion.lift(actor.orgId, request.params.id, actor.name));
      if (who === null) return;
      await audit(actor, "learn.learner_unmuted", who);
      return reply.send({ ok: true as const });
    },
  );
}
