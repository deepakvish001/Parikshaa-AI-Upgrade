import type { FastifyReply } from "fastify";
import { z } from "zod";
import { CONTEST_KINDS, RANK_COINS_MAX, RANK_COINS_MAX_PLACES } from "@parikshaa/core";
import { ContestSettingsChanged } from "@parikshaa/store";
import { contestStaff, type StaffGate } from "./contest-access.js";
import { embedsQuery, mediaListSchema, sendVisual, VISUAL_DOC_LIMIT, visualDocSchema, visualListSchema, wantsEmbeds } from "./content-view.js";
import type { LearnContests } from "./learn-contests.js";
import { RateLimiter } from "./rate-limit.js";
import { errorResponse } from "./schemas.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { can, LoginThrottle } from "./staff-auth.js";

const kind = z.enum(CONTEST_KINDS);
const id = z.string().min(1).max(80);
const slug = z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/);
const when = z.enum(["upcoming", "live", "past"]);
const textLang = z.enum(["en", "hi-Latn"]);
const at = z.string();
const contestAt = laneSite.extend({ kind, slug });
const editorialAt = contestAt.extend({ letter: z.string().regex(/^[A-Z]$/) });

const ratingPoint = z.object({ kind, slug: z.string(), title: z.string(), rank: z.number(), field: z.number().describe("How many were rated in it."), before: z.number(), after: z.number(), at });
const band = z.object({ from: z.number(), name: z.string() });
const rating = z.object({
  rating: z.number().nullable().describe("Null until a first rated contest."),
  title: z.string(),
  best: z.number().nullable(),
  contests: z.number(),
  topThree: z.number(),
  next: z.object({ name: z.string(), from: z.number(), toGo: z.number() }).nullable(),
  bands: z.array(band),
  history: z.array(ratingPoint).describe("Oldest first."),
});

const underWay = z.object({ id: z.string(), kind, slug: z.string(), title: z.string(), startedAt: at, endsAt: at });
const listed = z.object({
  kind,
  slug: z.string(),
  title: z.string(),
  when,
  startsAt: at,
  endsAt: at,
  problems: z.number(),
  people: z.number().nullable().describe("Registered (a proctored one) or taking part (a practice one), through the site's floor: null below it."),
  preset: z.string().nullable().describe("A proctored contest's level."),
  rated: z.boolean(),
  invited: z.boolean(),
  resultsOut: z.boolean(),
  mine: z.enum(["registered", "disqualified", "took"]).nullable(),
  entered: z.boolean().describe("I went in (a proctored one) or submitted in it (a practice one)."),
  result: z.object({ rank: z.number(), field: z.number(), change: z.number() }).nullable().describe("My own, once it is rated and the rating is on."),
  after: z.object({ released: z.boolean(), practice: z.boolean().describe("Its practice page opens.") }),
});
const list = z.object({ title: z.string(), lede: z.string(), contests: z.array(listed), runs: z.array(underWay) });

const run = z.object({
  id: z.string(),
  startedAt: at,
  endsAt: at,
  finishedAt: at.nullable(),
  scoring: z.enum(["icpc", "ioi"]),
  solved: z.number(),
  of: z.number(),
  penalty: z.number(),
  points: z.number(),
  place: z.object({ rank: z.number(), of: z.number() }).nullable().describe("Once it is over: the place it would have had on the contest's own board, and among how many."),
  problems: z.array(z.object({ letter: z.string(), minute: z.number().nullable(), wrong: z.number() })),
});
const after = z.object({
  kind,
  slug: z.string(),
  title: z.string(),
  startsAt: at,
  endsAt: at,
  minutes: z.number(),
  released: z.boolean(),
  people: z.number().nullable(),
  took: z.boolean(),
  problems: z.array(
    z.object({
      letter: z.string(),
      points: z.number(),
      title: z.string().nullable(),
      slug: z.string().nullable().describe("Its practice page; null while it is not open."),
      difficulty: z.enum(["easy", "medium", "hard"]).nullable(),
      editorial: z.boolean(),
      status: z.enum(["solved", "attempted"]).nullable(),
      inContest: z.boolean().describe("I solved it in the contest itself."),
    }),
  ),
  runs: z.object({ closed: z.enum(["results", "staff", "problems"]).nullable().describe("Why no run can start: results not out, closed by our team, or not every problem is open."), mine: z.array(run) }),
});

const settings = z.object({
  title: z.string(),
  lede: z.string(),
  autoRate: z.boolean(),
  minField: z.number(),
  rankCoins: z.array(z.number()).readonly(),
  version: z.number(),
  updatedBy: z.string().nullable(),
  updatedAt: at.nullable(),
});
const staffContest = z.object({
  kind,
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  startsAt: at,
  endsAt: at,
  state: z.string(),
  rated: z.boolean(),
  releasedAt: at.nullable(),
  releasedBy: z.string().nullable(),
  runsOpen: z.boolean(),
  ratedAt: at.nullable(),
  ratedField: z.number().nullable(),
  ratingHeld: z.boolean(),
  problems: z.object({ total: z.number(), inBank: z.number(), shown: z.number(), withEditorial: z.number(), noEditorial: z.array(z.string()) }),
});
const overview = z.object({
  settings,
  features: z.object({ rating: z.boolean(), runs: z.boolean(), oneList: z.boolean() }),
  spread: z.array(z.object({ from: z.number(), learners: z.number() })).readonly().describe("How many learners' ratings are in each hundred: counts, no names."),
  contests: z.array(staffContest),
});

/**
 * Contests, the rest (TP6): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane F's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches.
 */
export function registerLearnContestsRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnContests): void {
  const guards = laneGuards(deps);
  const { base, staff } = deps;
  /** Starting and ending runs: 20 in ten minutes for one learner. */
  const starts = new LoginThrottle({ limit: 20, windowMs: 10 * 60_000, now: base.now });
  const visualDocs = new RateLimiter(VISUAL_DOC_LIMIT);
  const mine = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");
  const limited = async (reply: FastifyReply, learnerId: string): Promise<boolean> => {
    if (!starts.blocked("contest-run", learnerId)) {
      starts.failed("contest-run", learnerId);
      return true;
    }
    await reply.code(429).header("retry-after", "600").send({ error: "too_many_requests", message: "Too many tries. Wait a few minutes and try again" });
    return false;
  };

  // --- the learner -------------------------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/contest-list",
    { schema: { tags: LANE_PRACTICE, summary: "Every contest in one list: proctored and practice", description: "Live first, then upcoming, then past. Signed in: my own standing in each and my run under way.", security: LANE_OPEN, params: laneSite, response: { 200: list, ...laneRefusals } } },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await guards.feature(site.orgId, "contestOneList", reply))) return;
      return mine(reply).send(await lane.list(site, await guards.visitor(site, request)));
    },
  );

  routes.get(
    "/practice/:site/contest-rating",
    { schema: { tags: LANE_PRACTICE, summary: "My contest rating and every contest that moved it", description: "Mine alone: nobody else's rating is served.", security: LANE_LEARNER, params: laneSite, response: { 200: rating, ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.feature(who.site.orgId, "contestRating", reply))) return;
      return mine(reply).send(await lane.rating(who.site, who.learner));
    },
  );

  routes.get(
    "/practice/:site/contest-after/:kind/:slug",
    { schema: { tags: LANE_PRACTICE, summary: "A past contest: its problems, editorials and my runs of it", description: "409 `not_over` until it ends. A problem's page shows once staff released it.", security: LANE_OPEN, params: contestAt, response: { 200: after, ...laneRefusals } } },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await guards.feature(site.orgId, "contestVirtual", reply))) return;
      return mine(reply).send(await lane.after(site, await guards.visitor(site, request), request.params.kind, request.params.slug));
    },
  );

  routes.get(
    "/practice/:site/contest-after/:kind/:slug/editorials/:letter",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "A released problem's editorial",
        description: "Open to everyone once staff released the contest's problems; 409 `run_open` during my own run of it.",
        security: LANE_OPEN,
        params: editorialAt,
        querystring: z.object({ textLang: textLang.optional(), embeds: embedsQuery }),
        response: {
          200: z.object({
            letter: z.string(),
            slug: z.string(),
            title: z.string(),
            editorial: z.string().describe("Markdown. Its markers as `embeds` says."),
            visuals: visualListSchema.describe("With `embeds=1`: its dry runs and other visuals, each a doc at …/visuals/<key>."),
            media: mediaListSchema.describe("With `embeds=1`: its pictures. One staff hid is not listed: its marker is its alt text."),
            textLanguage: textLang,
            textLanguages: z.array(textLang).readonly(),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await guards.feature(site.orgId, "contestVirtual", reply))) return;
      const { kind: k, slug: s, letter } = request.params;
      return mine(reply).send(await lane.editorial(site, await guards.visitor(site, request), k, s, letter, request.query.textLang, wantsEmbeds(request.query.embeds)));
    },
  );

  routes.get(
    "/practice/:site/contest-after/:kind/:slug/editorials/:letter/visuals/:visual",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "A dry run of a released editorial: the player's doc",
        description: "Behind the editorial's own rules. 404 for a visual staff took down. `ETag` is the doc's hash (`If-None-Match` → 304). 120 a minute from one address.",
        security: LANE_OPEN,
        params: editorialAt.extend({ visual: z.string().regex(/^[a-z0-9-]{1,40}$/) }),
        response: { 200: visualDocSchema, 304: z.null().describe("Not modified: the copy whose ETag was sent is this one."), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const allowed = visualDocs.take(request.ip);
      if (!allowed.ok) return reply.code(429).header("retry-after", String(allowed.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${allowed.retryAfterSeconds}s` });
      const site = await guards.site(request);
      if (!(await guards.feature(site.orgId, "contestVirtual", reply))) return;
      const { kind: k, slug: s, letter, visual } = request.params;
      return sendVisual(reply, await lane.editorialVisual(site, await guards.visitor(site, request), k, s, letter, visual, request.headers["if-none-match"]));
    },
  );

  routes.post(
    "/practice/:site/contest-after/:kind/:slug/runs",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Take a past contest against its clock",
        description: "One run at a time (409 `run_open`). What I submit on its problems' practice pages until the clock ends counts. It changes no rating.",
        security: LANE_LEARNER,
        params: contestAt,
        response: { 201: after, ...laneRefusals, 409: errorResponse.extend({ run: underWay.optional().describe("With `run_open`: the run that is under way.") }) },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.feature(who.site.orgId, "contestVirtual", reply)) || !(await limited(reply, who.learner.id))) return;
      return reply.code(201).send(await lane.startRun(who.site, who.learner, request.params.kind, request.params.slug));
    },
  );

  routes.get(
    "/practice/:site/contest-runs",
    { schema: { tags: LANE_PRACTICE, summary: "My run under way: none, or one", security: LANE_LEARNER, params: laneSite, response: { 200: z.object({ runs: z.array(underWay) }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.feature(who.site.orgId, "contestVirtual", reply))) return;
      return mine(reply).send({ runs: await lane.runsUnderWay(who.site, who.learner) });
    },
  );

  routes.post(
    "/practice/:site/contest-runs/:id/finish",
    { schema: { tags: LANE_PRACTICE, summary: "End my run now", description: "Ending it again changes nothing.", security: LANE_LEARNER, params: laneSite.extend({ id }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await limited(reply, who.learner.id))) return;
      await lane.finishRun(who.site, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );

  // --- staff -------------------------------------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/contest-learn",
    { schema: { tags: LANE_ADMIN, summary: "Contests in Learn: settings, the rating's spread, and what is open after each contest", security: LANE_STAFF, response: { 200: overview, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await lane.overview(actor.orgId));
    },
  );

  routes.put(
    "/practice-admin/contest-learn/settings",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Save the contests' heading, rating rules and coins",
        description: "409 `stale` when someone saved since `version`. Changing `rankCoins` takes `org:manage` too.",
        security: LANE_STAFF,
        body: z.object({
          title: z.string().trim().min(1).max(60),
          lede: z.string().trim().max(240),
          autoRate: z.boolean(),
          minField: z.number().int().min(2).max(1000),
          rankCoins: z.array(z.number().int().min(1).max(RANK_COINS_MAX)).max(RANK_COINS_MAX_PLACES),
          version: z.number().int().min(0),
        }),
        response: { 200: settings, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const { version, ...draft } = request.body;
      // Coins buy Plus and coupons, so what the first places are paid is set by whoever sets the site's other coins.
      if (JSON.stringify(draft.rankCoins) !== JSON.stringify((await lane.store.settings(actor.orgId)).rankCoins) && !can(actor, "org:manage")) {
        return reply.code(403).send({ error: "forbidden", message: "The coins for the first places are the owner's to change. Save the rest without them" });
      }
      try {
        const saved = await lane.saveSettings(actor.orgId, draft, version, actor.name);
        await base.service.recordAudit(actor, "contest.learn_settings_saved", actor.orgId, { autoRate: saved.autoRate, minField: saved.minField, rankCoins: saved.rankCoins.join(", ") });
        return reply.send(saved);
      } catch (error) {
        if (!(error instanceof ContestSettingsChanged)) throw error;
        return reply.code(409).send({ error: "stale", message: error.message });
      }
    },
  );

  const staffAt = z.object({ kind, id });
  routes.post(
    "/practice-admin/contest-learn/:kind/:id/release",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Release a past contest's problems and editorials",
        description: "Shows its problems in practice, to everyone. 409 `in_other_contest` while a contest still to come has one of them. Releasing again shows any hidden since.",
        security: LANE_STAFF,
        params: staffAt,
        response: { 200: z.object({ shown: z.number().describe("Hidden until now."), problems: z.number() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const done = await lane.release(actor.orgId, request.params.kind, request.params.id, actor.name);
      await base.service.recordAudit(actor, "contest.problems_released", request.params.id, { kind: request.params.kind, ...done });
      return reply.send(done);
    },
  );

  routes.put(
    "/practice-admin/contest-learn/:kind/:id/runs",
    { schema: { tags: LANE_ADMIN, summary: "Open or close taking a past contest again", security: LANE_STAFF, params: staffAt, body: z.object({ open: z.boolean() }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      await lane.setRuns(actor.orgId, request.params.kind, request.params.id, request.body.open);
      await base.service.recordAudit(actor, "contest.runs_changed", request.params.id, { kind: request.params.kind, open: request.body.open });
      return reply.code(204).send(null);
    },
  );

  const proctoredAt = z.object({ id });
  // A proctored contest's records: for people who may see contests, never an API key (contest-access.ts).
  const contestPeople = contestStaff(staff as StaffGate);
  routes.get(
    "/practice-admin/contest-ratings/:id",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "A rated contest's changes, by place",
        security: LANE_STAFF,
        params: proctoredAt,
        response: { 200: z.object({ changes: z.array(z.object({ name: z.string(), rank: z.number(), before: z.number(), after: z.number() })).readonly() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await contestPeople(request, reply, "contest:read");
      if (actor === null) return;
      return mine(reply).send({ changes: await lane.changes(actor.orgId, request.params.id) });
    },
  );

  routes.post(
    "/practice-admin/contest-ratings/:id/rate",
    { schema: { tags: LANE_ADMIN, summary: "Rate a published contest now", description: "Also one that was taken back. Coins are paid once a learner and contest, whatever is rated again.", security: LANE_STAFF, params: proctoredAt, response: { 200: z.object({ field: z.number() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await contestPeople(request, reply, "content:publish");
      if (actor === null) return;
      const done = await lane.rateNow(actor.orgId, request.params.id);
      await base.service.recordAudit(actor, "contest.rated", request.params.id, done);
      return reply.send(done);
    },
  );

  routes.post(
    "/practice-admin/contest-ratings/:id/undo",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Take a contest's rating back, and hold it",
        description: "The latest rated contest only (409 `later_rated`). Coins already paid stay.",
        security: LANE_STAFF,
        params: proctoredAt,
        response: { 200: z.object({ learners: z.number() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await contestPeople(request, reply, "content:publish");
      if (actor === null) return;
      const done = await lane.undoRating(actor.orgId, request.params.id);
      await base.service.recordAudit(actor, "contest.rating_undone", request.params.id, done);
      return reply.send(done);
    },
  );
}
