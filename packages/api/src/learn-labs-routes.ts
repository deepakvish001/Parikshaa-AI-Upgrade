import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { LAB_LIMITS, LAB_METRICS, TEXT_LANGUAGES, type LabMetric } from "@parikshaa/core";
import { textLang } from "./content-view.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import type { LearnLabs } from "./learn-labs.js";
import * as S from "./schemas.js";
import { LoginThrottle } from "./staff-auth.js";

/** The answers' shapes: core lab.ts, which the web takes them from. */
const cell = z.object({ id: z.string().min(1).max(60), source: z.string().max(LAB_LIMITS.source), after: z.string().min(1).max(60).optional() });
const cells = z.array(cell).max(LAB_LIMITS.cells);
const words = z.object({ en: z.string(), hg: z.string() });
const card = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  textLanguage: z.enum(TEXT_LANGUAGES),
  subject: z.enum(["python", "sql", "numpy", "pandas", "charts", "statistics", "ml"]),
  level: z.enum(["L0", "L1", "L2", "L3", "L4"]),
  minutes: z.number().int(),
  activities: z.number().int(),
  track: z.string().nullable().describe("Its place in the catalogue (core LAB_TRACKS); null for one published before there were tracks."),
  skill: z.string().nullable().describe("What of its track it is there for."),
  done: z.number().int().nullable().describe("My activities that are right; null before I began, and signed out."),
  lastAt: z.string().nullable().describe("When I last worked in it; null before I began, and signed out."),
});
const metric = z.enum(Object.keys(LAB_METRICS) as [LabMetric, ...LabMetric[]]);
const step = z.object({
  id: z.string(),
  tries: z.number().int(),
  right: z.boolean(),
  helped: z.boolean().describe("Its answer was opened before mine was right."),
  hints: z.array(z.string()).readonly(),
  explain: z.string().nullable(),
  answer: z.object({ source: z.string().nullable(), number: z.number().nullable(), choice: z.number().int().nullable() }).nullable().describe("Null until mine is right, or I have opened it. Of a scored activity only once I opened it."),
  best: z.number().nullable().describe("My best score, on the second table, before I opened the answer."),
});
const table = z.object({ file: z.string(), rows: z.number().int(), bytes: z.number().int(), columns: z.array(z.object({ name: z.string(), what: z.string() })).readonly(), note: z.string() });
const page = card.extend({
  version: z.number().int(),
  learn: z.array(z.string()).readonly(),
  data: z.array(table).readonly(),
  parts: z.array(z.object({ id: z.string(), title: z.string(), line: z.string(), cells: z.array(z.union([z.object({ activity: z.string() }), z.object({ id: z.string(), source: z.string(), first: z.boolean().optional() })])).readonly() })).readonly(),
  list: z.array(z.object({ id: z.string(), part: z.string(), kind: z.enum(["variable", "number", "choice"]), title: z.string(), ask: z.string(), name: z.string().nullable(), starter: z.string(), options: z.array(z.string()).readonly(), hints: z.number().int(), score: z.object({ metric, bar: z.number() }).nullable().describe("What its guesses are scored by, and the score that is enough.") })).readonly(),
  work: z.object({ cells: z.array(cell).readonly(), saves: z.number().int(), steps: z.array(step).readonly(), finishedAt: z.string().nullable() }).nullable(),
});
const verdict = z.object({
  right: z.boolean(),
  say: words.nullable().describe("What is not right yet."),
  error: z.object({ cell: z.string(), line: z.number().int().nullable(), name: z.string(), text: z.string() }).nullable().describe("Where my cells stopped on the judge."),
  tables: z.object({ shown: z.boolean(), other: z.boolean().nullable() }).nullable().describe("For a variable: right on my table, and on a second one I am not shown."),
  score: z.object({ shown: z.number(), other: z.number().nullable() }).nullable().describe("The guesses' score on each table."),
  step,
  finished: z.boolean(),
});
const board = z.object({
  metric,
  bar: z.number(),
  people: z.number().int().nullable().describe("Learners past the bar; null until there are enough to tell of."),
  rows: z.array(z.object({ rank: z.number().int(), score: z.number(), you: z.boolean() })).readonly().describe("The best scores, without names."),
  middle: z.number().nullable().describe("Half of them did this well or better."),
  me: z.object({ score: z.number(), rank: z.number().int().nullable() }).nullable(),
});
const staffRow = z.object({
  slug: z.string(), title: z.string(), subject: z.string(), level: z.string(), minutes: z.number(), activities: z.number(), version: z.number(), published: z.boolean(), learners: z.number(), finished: z.number(),
});
const staffActivity = z.object({
  id: z.string(),
  title: z.string(),
  kind: z.enum(["variable", "number", "choice"]),
  tried: z.number().int().describe("Learners who checked it."),
  right: z.number().int(),
  hinted: z.number().int().describe("Learners who opened a hint."),
  helped: z.number().int().describe("Learners who opened our answer before theirs was right."),
  tries: z.number().nullable().describe("Checks a learner needed until it was right, on average."),
  stopped: z.number().int().describe("Learners who have not finished, and whose first activity still to do this is."),
});

const labAt = laneSite.extend({ lab: z.string().min(1).max(80) });
const activityAt = labAt.extend({ activity: z.string().min(1).max(40) });
const reading = z.object({ textLang: textLang.optional() });
const refusals = { ...laneRefusals, 503: S.errorResponse } as const;

/** Labs: the learner's routes under `/practice/:site/labs`, and staff's list. Every learner's route answers 403 `off` unless the site's screen Labs is on. */
export function registerLearnLabsRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnLabs): void {
  const guards = laneGuards(deps);
  const { base } = deps;
  /** Hints, answers, and the checks that need no judge: 200 in ten minutes for one learner. A variable's are held to Submit's rate besides. */
  const acts = new LoginThrottle({ limit: 200, windowMs: 10 * 60_000, now: base.now });
  /** Saves: a page sends one every few seconds while the learner types. */
  const saves = new LoginThrottle({ limit: 400, windowMs: 10 * 60_000, now: base.now });
  const mine = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");
  const siteOf = async (request: FastifyRequest, reply: FastifyReply) => {
    const site = await guards.site(request);
    return (await guards.screen(site.orgId, "labs", reply)) ? site : null;
  };
  const actorOf = async (request: FastifyRequest, reply: FastifyReply, throttle = acts) => {
    const who = await guards.signedIn(request, reply);
    if (who === null || !(await guards.screen(who.site.orgId, "labs", reply))) return null;
    if (throttle.blocked("lab", who.learner.id)) {
      await reply.code(429).header("retry-after", "600").send({ error: "too_many_requests", message: "Too many tries. Wait a few minutes and try again" });
      return null;
    }
    throttle.failed("lab", who.learner.id);
    return who;
  };
  const schema = <R extends object>(summary: string, description: string, response: R) => ({ tags: LANE_PRACTICE, summary, description, security: LANE_LEARNER, response: { ...response, ...refusals } });

  routes.get(
    "/practice/:site/labs",
    { schema: { ...schema("The labs", "Real tables with activities on them, done in a notebook in my browser. Signed in: how far I am in each. 403 `off` unless the site's screen Labs is on, as every route below.", { 200: z.object({ labs: z.array(card).readonly() }) }), security: LANE_OPEN, params: laneSite, querystring: reading } },
    async (request, reply) => {
      const site = await siteOf(request, reply);
      if (site === null) return;
      return mine(reply).send(await lane.list(site, await guards.visitor(site, request), request.query.textLang));
    },
  );
  routes.get(
    "/practice/:site/lab-tables",
    { schema: { ...schema("The labs' tables", "Each table of the labs on the list: its columns, its size, where it comes from. Its file is at `/labs/:lab/files/:file`.", { 200: z.object({ tables: z.array(table.extend({ lab: z.string(), title: z.string(), textLanguage: card.shape.textLanguage, subject: card.shape.subject, version: z.number().int() })).readonly() }) }), security: LANE_OPEN, params: laneSite, querystring: reading } },
    async (request, reply) => {
      const site = await siteOf(request, reply);
      if (site === null) return;
      return mine(reply).send(await lane.tables(site, request.query.textLang));
    },
  );
  routes.get(
    "/practice/:site/lab-at-hand",
    { schema: { ...schema("The lab to go on with", "The one I last worked in and have not finished, in the last 14 days; null when there is none.", { 200: z.object({ lab: card.nullable() }) }), params: laneSite, querystring: reading } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.screen(who.site.orgId, "labs", reply))) return;
      return mine(reply).send(await lane.atHand(who.site, who.learner, request.query.textLang));
    },
  );
  routes.get(
    "/practice/:site/labs/:lab",
    { schema: { ...schema("A lab", "Its notebook, its activities and my work in it. Our answers are told of only as they open.", { 200: page }), security: LANE_OPEN, params: labAt, querystring: reading } },
    async (request, reply) => {
      const site = await siteOf(request, reply);
      if (site === null) return;
      return mine(reply).send(await lane.page(site, await guards.visitor(site, request), request.params.lab, request.query.textLang));
    },
  );
  routes.get(
    "/practice/:site/labs/:lab/board",
    { schema: { ...schema("How everyone did", "Of a lab whose guesses are scored: the best scores past the bar, without names, and where mine stands. 404 where nothing is scored.", { 200: board }), params: labAt } },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.board(who.site, who.learner, request.params.lab));
    },
  );
  routes.get(
    "/practice/:site/labs/:lab/files/:file",
    { schema: { ...schema("A lab's table", "As its notebook reads it. With the lab's `v` it is kept for a year: another version has another address.", { 200: z.string() }), security: LANE_OPEN, params: labAt.extend({ file: z.string().min(1).max(60) }), querystring: z.object({ v: z.coerce.number().int().optional() }) } },
    async (request, reply) => {
      const site = await siteOf(request, reply);
      if (site === null) return;
      const { text, version } = await lane.file(site, request.params.lab, request.params.file);
      return reply
        .header("cache-control", request.query.v === version ? "public, max-age=31536000, immutable" : "no-store")
        .header("x-content-type-options", "nosniff")
        .type("text/plain; charset=utf-8")
        .send(text);
    },
  );
  routes.put(
    "/practice/:site/labs/:lab/cells",
    { bodyLimit: 1024 * 1024, schema: { ...schema("Save my cells", "As I type.", { 200: z.object({ saves: z.number().int() }) }), params: labAt, body: z.object({ cells, saves: z.number().int().min(0).describe("The work's `saves` as this page last read it, 0 before there is any: 409 `changed_elsewhere` when another page has saved since.") }) } },
    async (request, reply) => {
      const who = await actorOf(request, reply, saves);
      if (who === null) return;
      return mine(reply).send(await lane.save(who.site, who.learner, request.params.lab, request.body));
    },
  );
  routes.post(
    "/practice/:site/labs/:lab/activities/:activity/check",
    {
      bodyLimit: 1024 * 1024,
      schema: {
        ...schema("Check an activity", "A variable: `cells`, my notebook, whose cells down to this activity's run on the judge, on my table and on a second one. A number: `number`. A choice: `choice`, from 0. Each check until it is right is counted.", { 200: verdict }),
        params: activityAt,
        querystring: reading,
        body: z.object({ cells: cells.optional(), number: z.number().optional(), choice: z.number().int().min(0).max(10).optional() }),
      },
    },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.check(who.site, who.learner, request.params.lab, request.params.activity, request.body, request.query.textLang));
    },
  );
  routes.post(
    "/practice/:site/labs/:lab/activities/:activity/hint",
    { schema: { ...schema("Open a hint", "The first, second or third, and those before it.", { 200: step }), params: activityAt, querystring: reading, body: z.object({ hint: z.number().int().min(1).max(LAB_LIMITS.hints) }) } },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.hint(who.site, who.learner, request.params.lab, request.params.activity, request.body.hint, request.query.textLang));
    },
  );
  routes.post(
    "/practice/:site/labs/:lab/activities/:activity/answer",
    { schema: { ...schema("Open our answer", "After the last hint, or once mine is right; 409 `not_yet` before. Opened first, the activity is marked as done with help.", { 200: step }), params: activityAt, querystring: reading } },
    async (request, reply) => {
      const who = await actorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.answer(who.site, who.learner, request.params.lab, request.params.activity, request.query.textLang));
    },
  );

  // --- staff ---------------------------------------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/labs",
    { schema: { tags: LANE_ADMIN, summary: "The site's labs, and how they are used", security: LANE_STAFF, response: { 200: z.object({ labs: z.array(staffRow).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ labs: await lane.staffList(actor.orgId) });
    },
  );
  routes.get(
    "/practice-admin/labs/:lab",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Where learners stop in a lab",
        description: "How learners fare in each of its activities, in their order. Numbers only: no learner is named.",
        security: LANE_STAFF,
        params: z.object({ lab: z.string().min(1).max(80) }),
        response: { 200: z.object({ activities: z.array(staffActivity).readonly() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ activities: await lane.staffActivities(actor.orgId, request.params.lab) });
    },
  );
  routes.put(
    "/practice-admin/labs/:lab",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Put a lab on learners' list, or take it off",
        description: "The learners' work in one taken off stays. A new version published later leaves it as it is.",
        security: LANE_STAFF,
        params: z.object({ lab: z.string().min(1).max(80) }),
        body: z.object({ published: z.boolean() }),
        response: { 200: z.object({ labs: z.array(staffRow).readonly() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:publish");
      if (actor === null) return;
      const { published } = request.body;
      await lane.publish(actor.orgId, request.params.lab, published);
      await base.service.recordAudit(actor, published ? "learn.lab_shown" : "learn.lab_hidden", request.params.lab);
      return reply.send({ labs: await lane.staffList(actor.orgId) });
    },
  );
}
