import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { TEXT_LANGUAGES } from "@parikshaa/core";
import { embedsQuery, sendVisual, textLang, VISUAL_DOC_LIMIT, visualDocSchema, wantsEmbeds } from "./content-view.js";
import { LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import type { LearnStageTests } from "./learn-stage-tests.js";
import { problemView, runBody, submission, submitBody, verdict } from "./practice-routes.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import { LoginThrottle } from "./staff-auth.js";

/** The answers' shapes: core learn-stage-tests.ts, which the web takes them from. */
const lang = z.enum(TEXT_LANGUAGES);
const kind = z.enum(["test", "contest"]).describe("`contest`: a practice contest, open at any time and no part of a stage's own tests.");
const difficulty = z.enum(["easy", "medium", "hard"]);
const outcome = z.object({ attemptId: z.string(), solved: z.number().int(), total: z.number().int(), passed: z.boolean(), finishedAt: z.string() });
const running = z.object({ attemptId: z.string(), testId: z.string(), kind, title: z.string(), startedAt: z.string(), endsAt: z.string(), now: z.string().describe("The server's clock when it answered: count by it.") });
const byStage = z
  .array(
    z.object({
      stage: z.string().nullable().describe("The curriculum's stage (S0); null for a course without stages."),
      title: z.string().nullable(),
      track: z.string(),
      stageTests: z
        .array(
          z.object({
            id: z.string(),
            kind,
            title: z.string(),
            textLanguage: lang,
            afterModule: z.string(),
            minutes: z.number().int(),
            problems: z.number().int().describe("Problems in the set the next start gives."),
            passPercent: z.number().int(),
            need: z.number().int().describe("Problems to solve of those to pass."),
            sets: z.number().int().describe("With one, every try has the same problems."),
            attempts: z.number().int().describe("Attempts of mine that are over."),
            passed: z.boolean().describe("Passed in any of them."),
            best: outcome.nullable(),
            last: outcome.nullable(),
          }),
        )
        .readonly(),
    }),
  )
  .readonly();
const list = z.object({
  stages: byStage.describe("The stage tests."),
  contests: byStage.describe("The practice contests, by the stage they are for."),
  running: running.nullable().describe("My attempt under way, of any test."),
});
const attempt = z.object({
  id: z.string(),
  testId: z.string(),
  kind,
  title: z.string(),
  textLanguage: lang,
  stage: z.string().nullable(),
  track: z.string(),
  state: z.enum(["running", "over"]),
  startedAt: z.string(),
  endsAt: z.string(),
  now: z.string().describe("The server's clock when it answered: count by it."),
  minutes: z.number().int(),
  passPercent: z.number().int(),
  need: z.number().int(),
  set: z.number().int().describe("Which of the test's sets it is, from 1: 1 is the first try's."),
  sets: z.number().int().describe("How many it has now: with one, a new try has these same problems."),
  problems: z
    .array(
      z.object({
        slug: z.string(),
        title: z.string(),
        difficulty,
        kind: z.enum(["mcq", "short", "numeric", "code"]),
        status: z.enum(["solved", "attempted"]).nullable(),
        tries: z.number().int(),
        verdict: z.string().nullable().describe("My newest judged submission's; null for none."),
        solvedAfter: z.number().int().nullable().describe("Seconds from the start to its first accepted submission."),
        checking: z.boolean().describe("A submission of mine came in in time and has no verdict yet: it still counts, so a result may change. Read again."),
      }),
    )
    .readonly(),
  result: z
    .object({
      solved: z.number().int(),
      total: z.number().int(),
      passed: z.boolean(),
      finishedAt: z.string(),
      endedBy: z.enum(["learner", "clock"]),
      usedSeconds: z.number().int(),
      repair: z
        .array(
          z.object({
            lesson: z.object({ slug: z.string(), title: z.string() }).nullable(),
            module: z.string(),
            problems: z.array(z.object({ slug: z.string(), title: z.string(), difficulty, status: z.enum(["attempted"]).nullable() })).readonly().describe("At most three I have not solved."),
          }),
        )
        .readonly()
        .describe("At most three chapters to go over again, from what the wrong problems are related to; empty after a test's pass. A contest names them for whatever was not solved."),
    })
    .nullable()
    .describe("Null while it runs."),
});
const stageTestSubmission = submission.omit({ inContest: true });

const attemptAt = laneSite.extend({ id: z.string().min(1).max(64) });
const problemAt = attemptAt.extend({ problem: z.string().min(1).max(80) });
const reading = z.object({ textLang: textLang.optional() });
const refusals = { ...laneRefusals, 503: S.errorResponse } as const;

/**
 * Stage tests: the learner's routes under `/practice/:site/stage-tests`. Every one answers 404 `off` while the site has
 * them off (`stageTests`), so no page finds one. A problem is asked for by the attempt it is in; what is not the
 * learner's own attempt, or not of its set, is not found.
 */
export function registerLearnStageTestsRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnStageTests): void {
  const guards = laneGuards(deps);
  const { base } = deps;
  /** Starting and ending: 20 in ten minutes for one learner. */
  const starts = new LoginThrottle({ limit: 20, windowMs: 10 * 60_000, now: base.now });
  const visualDocs = new RateLimiter(VISUAL_DOC_LIMIT);
  const mine = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");
  const limited = async (reply: FastifyReply, learnerId: string): Promise<boolean> => {
    if (!starts.blocked("stage-test", learnerId)) {
      starts.failed("stage-test", learnerId);
      return true;
    }
    await reply.code(429).header("retry-after", "600").send({ error: "too_many_requests", message: "Too many tries. Wait a few minutes and try again" });
    return false;
  };
  const on = async (orgId: Parameters<typeof base.settings>[0], reply: FastifyReply): Promise<boolean> => {
    if ((await base.settings(orgId)).features.stageTests) return true;
    await reply.code(404).send({ error: "off", message: "This is not open on this site" });
    return false;
  };
  /** The site and the learner, with the tests on; else the refusal is sent. */
  const learnerOf = async (request: FastifyRequest, reply: FastifyReply) => {
    const who = await guards.signedIn(request, reply);
    return who !== null && (await on(who.site.orgId, reply)) ? who : null;
  };

  routes.get(
    "/practice/:site/stage-tests",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The timed tests at the end of each stage, and the practice contests",
        description: "Each by stage, in the course's order; the contests in a list of their own (`contests`). Signed in: my best and last attempt at each, and my attempt under way. 404 `off` while the site has them off, as every route below.",
        security: LANE_OPEN,
        params: laneSite,
        querystring: reading,
        response: { 200: list, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await on(site.orgId, reply))) return;
      return mine(reply).send(await lane.list(site, await guards.visitor(site, request), request.query.textLang));
    },
  );

  routes.post(
    "/practice/:site/stage-tests/:id/start",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Start a stage test or a practice contest",
        description:
          "The clock starts here, on the server. The first try's problems, then with each new start the next set's, round and round (one with a single set gives the same again). One attempt at a time: started again, or from two tabs at once, it answers the one under way (200, of whichever test it is), else 201.",
        security: LANE_LEARNER,
        params: laneSite.extend({ id: z.string().min(1).max(80) }),
        querystring: reading,
        response: { 200: attempt, 201: attempt, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null || !(await limited(reply, who.learner.id))) return;
      const started = await lane.start(who.site, who.learner, request.params.id, request.query.textLang);
      return mine(reply).code(started.fresh ? 201 : 200).send(started.attempt);
    },
  );

  routes.get(
    "/practice/:site/stage-tests/attempts/:id",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "My attempt: its problems and clock, and its result once it is over",
        description: "It is over when its time ends or I end it. The result has what to go over again when it was not passed.",
        security: LANE_LEARNER,
        params: attemptAt,
        querystring: reading,
        response: { 200: attempt, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.attempt(who.site, who.learner, request.params.id, request.query.textLang));
    },
  );

  routes.post(
    "/practice/:site/stage-tests/attempts/:id/finish",
    {
      schema: { tags: LANE_PRACTICE, summary: "End my attempt now", description: "Ending it again, or after its time, changes nothing.", security: LANE_LEARNER, params: attemptAt, querystring: reading, response: { 200: attempt, ...refusals } },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null || !(await limited(reply, who.learner.id))) return;
      return mine(reply).send(await lane.finish(who.site, who.learner, request.params.id, request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/stage-tests/attempts/:id/problems/:problem",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "A problem of my attempt",
        description:
          "The practice problem's view. While the test runs: no editorial, hints, tags, companies, similar problems or other help. Once it is over: with its editorial, solved or not. 404 for a problem of another set or another learner's attempt; 409 `test_running` for one of an earlier attempt that is in my test under way.",
        security: LANE_LEARNER,
        params: problemAt,
        querystring: reading.extend({ embeds: embedsQuery }),
        response: { 200: problemView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.problem(who.site, who.learner, request.params.id, request.params.problem, { textLang: request.query.textLang, embeds: wantsEmbeds(request.query.embeds) }));
    },
  );

  routes.get(
    "/practice/:site/stage-tests/attempts/:id/problems/:problem/visuals/:visual",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Its scene, or a dry run of its editorial: the player's doc",
        description: "The statement's `scene` at any time; the editorial's once the attempt is over (403 `editorial_locked` before). `ETag` is the doc's hash (`If-None-Match` → 304). 120 a minute from one address.",
        security: LANE_LEARNER,
        params: problemAt.extend({ visual: z.string().regex(/^[a-z0-9-]{1,40}$/) }),
        response: { 200: visualDocSchema, 304: z.null().describe("Not modified: the copy whose ETag was sent is this one."), ...refusals },
      },
    },
    async (request, reply) => {
      const allowed = visualDocs.take(request.ip);
      if (!allowed.ok) return reply.code(429).header("retry-after", String(allowed.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${allowed.retryAfterSeconds}s` });
      const who = await learnerOf(request, reply);
      if (who === null) return;
      const { id, problem, visual } = request.params;
      return sendVisual(reply, await lane.visual(who.site, who.learner, id, problem, visual, request.headers["if-none-match"]));
    },
  );

  routes.get(
    "/practice/:site/stage-tests/attempts/:id/problems/:problem/submissions",
    {
      schema: { tags: LANE_PRACTICE, summary: "My submissions of it in this attempt, newest first", security: LANE_LEARNER, params: problemAt, response: { 200: z.object({ submissions: z.array(stageTestSubmission).readonly() }), ...refusals } },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send({ submissions: await lane.submissions(who.site, who.learner, request.params.id, request.params.problem) });
    },
  );

  routes.post(
    "/practice/:site/stage-tests/attempts/:id/problems/:problem/run",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Run code on the examples, or on input of my own",
        description: "As a practice problem's Run, at its rate, while the attempt runs: 409 `test_over` after. Nothing is recorded.",
        security: LANE_LEARNER,
        params: problemAt,
        body: runBody.omit({ contest: true }),
        response: { 200: S.runResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      const { language, source, input } = request.body;
      return reply.send(await lane.run(who.site, who.learner, request.params.id, request.params.problem, { language, source }, input));
    },
  );

  routes.post(
    "/practice/:site/stage-tests/attempts/:id/problems/:problem/submit",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Submit an answer in my attempt",
        description:
          "Judged as a practice submission. It counts when it reached the server before the attempt ended, however long the judge took; one that came after is refused, 409 `test_over`. Turned away by the judge (503), it is kept: it is judged when the attempt is read again, or at once when the same answer is sent again, also after the end. It pays no coins, and is in no list of practice submissions.",
        security: LANE_LEARNER,
        params: problemAt,
        body: submitBody.omit({ contest: true }),
        response: { 200: verdict, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      const { answer, language } = request.body;
      return reply.send(await lane.submit(who.site, who.learner, request.params.id, request.params.problem, answer, language ?? null));
    },
  );
}
