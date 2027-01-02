import { z } from "zod";
import { CODE_QUESTION_KINDS, PROOF_CAUSES } from "@parikshaa/core";
import { LANE_ADMIN, LANE_LEARNER, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import type { LearnProof } from "./learn-proof.js";
import * as S from "./schemas.js";

/** "Verified" solves and the Pramaan Score's routes (learn-proof.ts). The shapes are core proof.ts, which the web takes them from. */

const level = z.enum(["easy", "medium", "hard"]);
const question = z.object({
  kind: z.enum(CODE_QUESTION_KINDS),
  inputs: z.array(z.string()).readonly().describe("What the code is given; for `change`, the options."),
  line: z.number().int().nullable(),
  change: z.object({ from: z.string(), to: z.string() }).nullable(),
  variable: z.string().nullable(),
});
const check = z.object({
  id: z.string(),
  kind: z.enum(["verify", "recheck"]),
  state: z.enum(["waiting", "ready", "open", "passed", "failed", "none"]).describe("`waiting`: being made on the judge, behind every Submit: ask again in a few seconds. `none`: no fair question could be made; nobody failed."),
  problem: z.object({ slug: z.string(), title: z.string() }),
  count: z.number().int(),
  minutes: z.number().int(),
  questions: z.array(question).readonly().describe("Empty until it is opened."),
  code: z.object({ language: z.string(), source: z.string() }).nullable(),
  endsAt: z.string().nullable(),
  now: z.string().describe("The server's clock when it answered: count by it."),
  result: z
    .object({
      right: z.number().int(),
      need: z.number().int(),
      late: z.boolean(),
      answers: z.array(z.object({ right: z.boolean(), given: z.array(z.string()).readonly().nullable(), answer: z.array(z.string()).readonly() })).readonly(),
      change: z.object({ change: z.number().int(), after: z.number().int() }).nullable(),
      retryAt: z.string().nullable(),
    })
    .nullable()
    .describe("Null until it is over: a question's answer is told only then."),
});
const standing = z.object({
  status: z.enum(["none", "solved", "verified"]),
  ask: z.enum(["verify", "recheck"]).nullable(),
  wait: z.enum(["not_yet", "not_solved", "in_contest", "later", "other_open", "rechecks_first"]).nullable(),
  retryAt: z.string().nullable(),
  check: z.string().nullable(),
});
const proof = z.object({
  score: z.number().int(),
  practice: z.number().int(),
  proctored: z.number().int(),
  verified: z.object({ easy: z.number().int(), medium: z.number().int(), hard: z.number().int(), total: z.number().int() }),
  contests: z.number().int(),
  graph: z.array(z.object({ day: z.string(), score: z.number().int() })).readonly(),
  companies: z.boolean(),
  updatedAt: z.string(),
});
const appeal = z.object({ body: z.string(), filedAt: z.string(), outcome: z.enum(["upheld", "declined"]).nullable(), reason: z.string().nullable() });
const change = { seq: z.number().int(), at: z.string(), change: z.number().int(), before: z.number().int(), after: z.number().int(), cause: z.enum(PROOF_CAUSES) } as const;
const page = z.object({
  proof: proof.nullable().describe("Null before the first change: everyone starts at 300."),
  topics: z.array(z.object({ topic: z.string(), points: z.number(), solves: z.number().int() })).readonly(),
  history: z
    .array(z.object({ ...change, about: z.object({ kind: z.enum(["problem", "contest"]), slug: z.string(), title: z.string() }), caseId: z.string().nullable(), appealable: z.boolean(), appeal: appeal.nullable() }))
    .readonly()
    .describe("Every change, newest first. Rows are only added: 300 and their changes sum to the score."),
  rechecks: z.array(z.object({ slug: z.string(), title: z.string(), dueAt: z.string(), due: z.boolean() })).readonly(),
  next: z.array(z.object({ slug: z.string(), title: z.string(), level })).readonly(),
  companies: z.boolean(),
});
const staffAppeal = z.object({
  id: z.string(),
  learner: z.object({ id: z.string(), name: z.string() }),
  body: z.string(),
  filedAt: z.string(),
  outcome: z.enum(["upheld", "declined"]).nullable(),
  reason: z.string().nullable(),
  decidedBy: z.string().nullable(),
  decidedAt: z.string().nullable(),
  row: z.object({ ...change, title: z.string(), slug: z.string() }),
});

const refusals = { ...laneRefusals, 503: S.errorResponse } as const;
const text = z.string().max(2_000);
const OFF = "403 `off` while the feature `verified` is off.";

export function registerLearnProofRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnProof): void {
  const guard = laneGuards(deps);
  const mine = async (request: Parameters<typeof guard.signedIn>[0], reply: Parameters<typeof guard.signedIn>[1]) => {
    const who = await guard.signedIn(request, reply);
    return who === null || !(await guard.feature(who.site.orgId, "verified", reply)) ? null : who;
  };
  const problemAt = laneSite.extend({ problem: z.string().min(1).max(80) });
  const checkAt = laneSite.extend({ id: z.string().min(1).max(64) });

  routes.get(
    "/practice/:site/proof",
    { schema: { tags: LANE_PRACTICE, summary: "My Pramaan Score: how it is made, and its whole history", description: OFF, security: LANE_LEARNER, params: laneSite, response: { 200: page, ...refusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      return who === null ? undefined : reply.send(await lane.page(who.site, who.learner));
    },
  );
  routes.put(
    "/practice/:site/proof/companies",
    { schema: { tags: LANE_PRACTICE, summary: "Whether companies may see my score", description: `No until the learner says yes. ${OFF}`, security: LANE_LEARNER, params: laneSite, body: z.object({ show: z.boolean() }), response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      if (who === null) return;
      await lane.setCompanies(who.learner, request.body.show);
      return reply.code(204).send(null);
    },
  );
  routes.post(
    "/practice/:site/proof/history/:seq/appeal",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Appeal a row of my history that took something away", description: `For a re-check that was not passed, once a row: a person answers. A contest's case has its own appeal, on the case's page. ${OFF}`,
        security: LANE_LEARNER, params: laneSite.extend({ seq: z.coerce.number().int().min(1).max(1_000_000) }), body: z.object({ body: z.string().trim().min(20).max(2_000) }), response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await mine(request, reply);
      if (who === null) return;
      await lane.appeal(who.learner, request.params.seq, request.body.body);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice/:site/proof/problems/:problem",
    { schema: { tags: LANE_PRACTICE, summary: "Whether my solve of a problem is Verified, and what can be asked", description: OFF, security: LANE_LEARNER, params: problemAt, response: { 200: standing, ...refusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      return who === null ? undefined : reply.send(await lane.standing(who.site, who.learner, request.params.problem));
    },
  );
  routes.post(
    "/practice/:site/proof/problems/:problem",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Ask for questions on my own accepted code of a problem", description: `They are made on the judge behind every Submit, so the answer is mostly \`waiting\`: ask after it with its id. 409 \`not_yet\` when nothing can be asked now. ${OFF}`,
        security: LANE_LEARNER, params: problemAt, response: { 200: check, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await mine(request, reply);
      return who === null ? undefined : reply.send(await lane.start(who.site, who.learner, request.params.problem));
    },
  );
  routes.get(
    "/practice/:site/proof/checks/:id",
    { schema: { tags: LANE_PRACTICE, summary: "A set of questions of mine, as it stands", description: OFF, security: LANE_LEARNER, params: checkAt, response: { 200: check, ...refusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      return who === null ? undefined : reply.send(await lane.check(who.learner, request.params.id));
    },
  );
  routes.post(
    "/practice/:site/proof/checks/:id/open",
    { schema: { tags: LANE_PRACTICE, summary: "Show me the questions: their time begins", description: `Once. Run and Submit are closed (409 \`questions_open\`) until they are answered or their time is over. ${OFF}`, security: LANE_LEARNER, params: checkAt, response: { 200: check, ...refusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      return who === null ? undefined : reply.send(await lane.open(who.learner, request.params.id));
    },
  );
  routes.post(
    "/practice/:site/proof/checks/:id/answers",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Answer them, once, all together", description: `A list a question: a text an input for \`output\`, the option's place from 0 for \`change\`, one text for \`value\`. The answer has each question's own. ${OFF}`,
        security: LANE_LEARNER, params: checkAt, body: z.object({ answers: z.array(z.array(text).max(8)).max(8) }), response: { 200: check, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await mine(request, reply);
      return who === null ? undefined : reply.send(await lane.answer(who.learner, request.params.id, request.body.answers));
    },
  );

  // --- staff: appeals --------------------------------------------------------------------------------------------------

  const view = (a: Awaited<ReturnType<LearnProof["appeals"]>>[number]) => ({
    id: a.id,
    learner: { id: a.learnerId, name: a.learnerName },
    body: a.body,
    filedAt: a.filedAt,
    outcome: a.outcome,
    reason: a.reason,
    decidedBy: a.decidedBy,
    decidedAt: a.decidedAt,
    row: { seq: a.row.seq, at: a.row.at, change: a.row.change, before: a.row.before, after: a.row.after, cause: a.row.cause, title: a.row.ref.title, slug: a.row.ref.slug },
  });
  routes.get(
    "/practice-admin/proof-appeals",
    { schema: { tags: LANE_ADMIN, summary: "Appeals of the Pramaan Score's rows", description: "Those waiting, the oldest first; with `state=answered`, the latest answered.", security: LANE_STAFF, querystring: z.object({ state: z.enum(["waiting", "answered"]).default("waiting") }), response: { 200: z.object({ appeals: z.array(staffAppeal).readonly() }), ...refusals } } },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "community:moderate");
      return actor === null ? undefined : reply.send({ appeals: (await lane.appeals(actor.orgId, request.query.state === "waiting")).map(view) });
    },
  );
  const appealAt = z.object({ id: z.string().min(1).max(64) });
  routes.get(
    "/practice-admin/proof-appeals/:id",
    { schema: { tags: LANE_ADMIN, summary: "An appeal, with the questions it is about and what was answered", security: LANE_STAFF, params: appealAt, response: { 200: z.object({ appeal: staffAppeal, check: check.nullable() }), ...refusals } } },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "community:moderate");
      if (actor === null) return;
      const found = await lane.appealed(actor.orgId, request.params.id);
      return reply.send({ appeal: view(found.appeal), check: found.check });
    },
  );
  routes.post(
    "/practice-admin/proof-appeals/:id",
    {
      schema: {
        tags: LANE_ADMIN, summary: "Answer an appeal", description: "Final, by a person, and in the audit log. Upheld: the solve is Verified again, and the history gets a row that gives its points back. The learner reads the reason.",
        security: LANE_STAFF, params: appealAt, body: z.object({ upheld: z.boolean(), reason: z.string().trim().min(5).max(2_000) }), response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "community:moderate");
      if (actor === null) return;
      await lane.answerAppeal(actor, request.params.id, request.body.upheld, request.body.reason);
      return reply.code(204).send(null);
    },
  );
}
