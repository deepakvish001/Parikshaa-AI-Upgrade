import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { TEXT_LANGUAGES, type LearnConfig, type OrgId } from "@parikshaa/core";
import type { PracticeService } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import { moderatorOr } from "./learn-moderation-need.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface LearnEngageRouteDeps {
  readonly practice: PracticeService;
  /** The site's Learn settings (`peerSolutions`). */
  readonly settings: (orgId: OrgId) => Promise<LearnConfig>;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
  readonly bearer: (request: FastifyRequest) => string | null;
}

const PRACTICE = ["Practice"];
const ADMIN = ["Practice (staff)"];
const OPEN: { learnerAuth: never[] }[] = [];
const LEARNER = [{ learnerAuth: [] }];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;
const siteParams = z.object({ site: z.string().min(1).max(40) });
const problemParams = siteParams.extend({ problem: z.string().min(1).max(80) });
const lessonParams = siteParams.extend({ lesson: z.string().min(1).max(80) });
const idParams = z.object({ id: z.string().min(1).max(64) });

/** Predict answers per address: a guess is cheap to make, so it is held like a visual's doc (VISUAL_DOC_LIMIT). */
export const PREDICT_LIMIT = { perSecond: 1, burst: 60 } as const;

const reactionBody = z.object({ value: z.union([z.literal(-1), z.literal(0), z.literal(1)]).describe("1 like, -1 dislike, 0 take it back.") });
const reactionView = z.object({ up: z.number().nullable().describe("Likes; null below the site's floor."), mine: z.union([z.literal(-1), z.literal(0), z.literal(1)]) });
const solution = z.object({
  id: z.string(),
  author: z.string().describe("Their public username, else their display name."),
  language: z.string(),
  source: z.string(),
  createdAt: z.string(),
  up: z.number().nullable().describe("Likes; null below the site's floor."),
});
const staffSolution = z.object({ id: z.string(), problem: z.string(), learner: z.string(), language: z.string(), source: z.string(), createdAt: z.string(), hiddenAt: z.string().nullable(), hiddenBy: z.string().nullable() });

const OFF = { error: "off", message: "Peer solutions are not open on this site" } as const;
const NO_PREDICT = { error: "no_predict", message: "This problem has no predict question" } as const;
const SIGN_IN = { error: "sign_in_required", message: "Sign in to do that" } as const;
const CONTEST_RUNNING = { error: "contest_running", message: "Not while a contest that includes this problem runs" } as const;
const EDITORIAL_LOCKED = { error: "editorial_locked", message: "Other learners' solutions open with the editorial: solve it, or try it a few times" } as const;
const NOT_PASSED = { error: "not_passed", message: "List one of your own accepted submissions of this problem" } as const;
const textLang = z.enum(TEXT_LANGUAGES).optional().describe("The reading language of the answer's why; else the problem's own.");

/**
 * A problem's and a lesson's engagement (TUF-PARITY-PLAN §2 items 40, 43, 45 and 48; migration 0100): predict the
 * output, like or dislike, peer solutions and their moderation.
 *
 * Shapes, permissions and refusals from the seam (S0b); the work behind them is practice.ts's (lane L4a). Peer
 * solutions answer 403 `off` while the site has them off, as it does by default.
 */
export function registerLearnEngageRoutes(routes: Routes, deps: LearnEngageRouteDeps): void {
  const { practice, settings, staff, bearer } = deps;
  const predicts = new RateLimiter(PREDICT_LIMIT);
  const siteOf = async (request: FastifyRequest) => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    return site;
  };
  const signedIn = async (request: FastifyRequest, reply: FastifyReply) => {
    const site = await siteOf(request);
    const learner = await practice.learner(site, bearer(request) ?? undefined);
    if (learner === null) await reply.code(401).send(SIGN_IN);
    return learner === null ? null : { site, learner };
  };
  const peerOn = async (orgId: OrgId) => (await settings(orgId)).peerSolutions === "on";

  routes.post(
    "/practice/:site/problems/:problem/predict",
    {
      schema: {
        tags: PRACTICE,
        summary: "Check a predict-the-output answer",
        description: "Open, limited per address. Answers whether `choice` (0-3) is right, then the answer and why; records nothing. 404 `no_predict`; 403 `contest_running` while a contest it is in runs.",
        security: OPEN,
        params: problemParams,
        querystring: z.object({ textLang }),
        body: z.object({ choice: z.number().int().min(0).max(3), contest: z.string().max(80).optional() }),
        response: { 200: z.object({ correct: z.boolean(), answer: z.number(), why: z.string() }), ...refusals },
      },
    },
    async (request, reply) => {
      const allowed = predicts.take(request.ip);
      if (!allowed.ok) return reply.code(429).header("retry-after", String(allowed.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${allowed.retryAfterSeconds}s` });
      const site = await siteOf(request);
      // ---- TP1 L4a ----
      const learner = await practice.learner(site, bearer(request) ?? undefined);
      const answer = await practice.predict(site, request.params.problem, request.body.choice, learner, { contest: request.body.contest, textLang: request.query.textLang });
      if (answer.kind === "contest_running") return reply.code(403).send(CONTEST_RUNNING);
      if (answer.kind === "checked") return reply.send({ correct: answer.correct, answer: answer.answer, why: answer.why });
      // ---- end L4a ----
      return reply.code(404).send(NO_PREDICT);
    },
  );

  for (const [kind, params, path] of [
    ["problem", problemParams, "/practice/:site/problems/:problem/reaction"],
    ["lesson", lessonParams, "/practice/:site/lessons/:lesson/reaction"],
  ] as const)
    routes.put(
      path,
      {
        schema: {
          tags: PRACTICE,
          summary: `Like or dislike a ${kind}`,
          description: "A learner's own; 0 takes it back. Answers the like count through the site's floor and the learner's own. A dislike count is never shown.",
          security: LEARNER,
          params,
          body: reactionBody,
          response: { 200: reactionView, ...refusals },
        },
      },
      async (request, reply) => {
        const who = await signedIn(request, reply);
        if (who === null) return;
        const params = request.params as { problem?: string; lesson?: string };
        return reply.send(await practice.react(who.site, who.learner, kind, (kind === "problem" ? params.problem : params.lesson) ?? "", request.body.value));
      },
    );

  routes.get(
    "/practice/:site/problems/:problem/solutions",
    {
      schema: {
        tags: PRACTICE,
        summary: "Other learners' accepted solutions",
        description:
          "Open, but only once the viewer's editorial is open (solved, or tried enough), never during a contest: else 403 `editorial_locked`. 403 `off` while the site has peer solutions off (the default). Newest first, 20 a page; `before`: the last one's `createdAt`.",
        security: OPEN,
        params: problemParams,
        querystring: z.object({ language: z.string().min(1).max(40).optional(), before: z.string().max(40).optional(), limit: z.coerce.number().int().min(1).max(50).optional() }),
        response: { 200: z.object({ solutions: z.array(solution).readonly(), next: z.string().nullable().describe("`before` for the next page; null at the end.") }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      if (!(await peerOn(site.orgId))) return reply.code(403).send(OFF);
      const learner = await practice.learner(site, bearer(request) ?? undefined);
      const page = await practice.peerSolutions(site, request.params.problem, learner, request.query);
      if (page.kind === "editorial_locked") return reply.code(403).send(EDITORIAL_LOCKED);
      return reply.header("cache-control", "private, no-store").send({ solutions: page.solutions, next: page.next });
    },
  );

  routes.post(
    "/practice/:site/problems/:problem/solutions",
    {
      schema: {
        tags: PRACTICE,
        summary: "List one of my accepted submissions for other learners",
        description: "A learner's own passed submission's code, shown under their username or name. Counts toward the day's share limit; not during a contest. 403 `off` while the site has peer solutions off.",
        security: LEARNER,
        params: problemParams,
        body: z.object({ submissionId: z.string().min(1).max(200) }),
        response: { 201: solution, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      if (!(await peerOn(who.site.orgId))) return reply.code(403).send(OFF);
      const listed = await practice.listSolution(who.site, who.learner, request.params.problem, request.body.submissionId);
      if (listed.kind === "contest_running") return reply.code(403).send(CONTEST_RUNNING);
      if (listed.kind === "not_passed") return reply.code(422).send(NOT_PASSED);
      return reply.code(201).send(listed.solution);
    },
  );

  routes.delete(
    "/practice/:site/problems/:problem/solutions/:id",
    {
      schema: {
        tags: PRACTICE,
        summary: "Take down a solution I listed",
        description: "A learner's own (it is their share, deleted as one).",
        security: LEARNER,
        params: problemParams.merge(idParams),
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await signedIn(request, reply);
      if (who === null) return;
      if (!(await peerOn(who.site.orgId))) return reply.code(403).send(OFF);
      await practice.unlistSolution(who.site, who.learner, request.params.problem, request.params.id);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice-admin/solutions/problems",
    {
      schema: {
        tags: ADMIN,
        summary: "Problems with listed peer solutions, the last listed first",
        description: "`content:review` or `community:moderate` (two-step sign-in): what a moderator, who reads no problem bank, picks from. 500 at most. 403 `off` while peer solutions are off.",
        security: STAFF,
        response: { 200: z.object({ problems: z.array(z.object({ id: z.string(), slug: z.string(), title: z.string(), listed: z.number() })).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, moderatorOr("content:review"));
      if (actor === null) return;
      if (!(await peerOn(actor.orgId))) return reply.code(403).send(OFF);
      return reply.send({ problems: await practice.solutionProblems(actor.orgId) });
    },
  );

  routes.get(
    "/practice-admin/solutions",
    {
      schema: {
        tags: ADMIN,
        summary: "A problem's listed peer solutions, hidden ones too",
        description: "`content:review` or `community:moderate` (two-step sign-in). 403 `off` while the site's peer solutions are off (learners see none).",
        security: STAFF,
        querystring: z.object({ problem: z.string().min(1).max(200) }),
        response: { 200: z.object({ solutions: z.array(staffSolution).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, moderatorOr("content:review"));
      if (actor === null) return;
      if (!(await peerOn(actor.orgId))) return reply.code(403).send(OFF);
      return reply.send({ solutions: await practice.staffSolutions(actor.orgId, request.query.problem) });
    },
  );

  routes.put(
    "/practice-admin/solutions/:id",
    {
      schema: {
        tags: ADMIN,
        summary: "Hide a peer solution, or show it again",
        description: "`content:review` or `community:moderate` (two-step sign-in). Audit `prep.solution_hidden` / `prep.solution_shown`, with the `reason` when given.",
        security: STAFF,
        params: idParams,
        body: z.object({ hidden: z.boolean(), reason: z.string().trim().min(10).max(300).optional().describe("Why, for the audit log (10 to 300 characters).") }),
        response: { 200: staffSolution, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, moderatorOr("content:review"));
      if (actor === null) return;
      return reply.send(await practice.hideSolution(actor, request.params.id, request.body.hidden, request.body.reason));
    },
  );
}
