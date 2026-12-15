import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import * as S from "./schemas.js";
import { refusalOf, type Actor, type Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestReviewRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  /** server.ts's staff check behind contestStaff (contest-access.ts): the route's own permission, then a person with contest:read. */
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
}

const CONTESTS = ["Contests"];
const SECURED = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

/** Without the review's service (contest-wiring.ts), a route answers this. */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Proctored contests are being built: this route answers once lane C1c is done (docs/learn/CONTEST.md §8.2)." });

/**
 * A contest's review (docs/learn/CONTEST.md §5.2 #29-#37, §5.10, §5.11, §12.1): similarity pairs across the contest
 * and a person's decision on each, and integrity cases from open to final. Signals are observations; a case is a
 * person's to decide, a second person's to countersign and a third's to hear the appeal (as many different people as
 * the organisation's number of reviewers, §12.1), and nothing reaches a learner or a public record before that.
 */
export function registerContestReviewRoutes(routes: Routes, deps: ContestReviewRouteDeps): void {
  const { staff } = deps;
  const integrity = deps.contests.integrity;

  routes.get(
    "/contests/:contestId/similarity",
    {
      schema: {
        tags: CONTESTS,
        summary: "Submissions alike enough to be worth a look, problem by problem",
        description: "Copy pairs (shared fingerprints, the starter and common templates taken out) and probe pairs (one's wrong answer like another's later accepted one). Evidence for a person; it changes nothing by itself.",
        security: SECURED,
        params: C.contestParams,
        querystring: C.similarityQuery,
        response: { 200: C.contestSimilarityResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      const filter = { ...(request.query.letter === undefined ? {} : { letter: request.query.letter }), ...(request.query.decision === undefined ? {} : { decision: request.query.decision }) };
      return { pairs: await integrity.similarity(actor, request.params.contestId, filter) };
    },
  );

  routes.post(
    "/contests/:contestId/similarity/run",
    {
      schema: {
        tags: CONTESTS,
        summary: "Look for similar submissions again",
        description: "Pairs found before keep their decisions.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.similarityRunResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.runSimilarity(actor.orgId, request.params.contestId, actor);
    },
  );

  routes.put(
    "/contests/:contestId/similarity/:letter/:a/:b",
    {
      schema: {
        tags: CONTESTS,
        summary: "Decide a similarity pair",
        description:
          "cleared; void_a, void_b or void_both (the submissions stop counting, which needs attempt:void too); or case (a similarity case on each side, which needs attempt:extend too). Results are not published while a pair is pending. Audited as contest.similarity_decided.",
        security: SECURED,
        params: C.similarityPairParams,
        body: C.similarityDecisionBody,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "integrity:decide");
      if (actor === null) return;
      const decision = request.body.decision;
      const also: Permission | null = decision === "case" ? "attempt:extend" : decision.startsWith("void_") ? "attempt:void" : null;
      const refusal = also === null ? null : refusalOf(actor, also);
      if (refusal !== null) return reply.code(403).send(refusal);
      if (integrity === undefined) return notBuilt(reply);
      const { contestId, letter, a, b } = request.params;
      await integrity.decidePair(actor, contestId, letter, a, b, decision, request.body.reason);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/contests/:contestId/integrity",
    {
      schema: {
        tags: CONTESTS,
        summary: "A contest's integrity cases: the queue",
        description: "Opened by a rule (from the counts of events), from a similarity pair, or by a person.",
        security: SECURED,
        params: C.contestParams,
        querystring: C.integrityCasesQuery,
        response: { 200: C.integrityCasesResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      const { state, kind, severity } = request.query;
      return { cases: await integrity.cases(actor, request.params.contestId, { ...(state === undefined ? {} : { state }), ...(kind === undefined ? {} : { kind }), ...(severity === undefined ? {} : { severity }) }) };
    },
  );

  routes.post(
    "/contests/:contestId/integrity",
    {
      schema: {
        tags: CONTESTS,
        summary: "Open a case on what a person saw",
        description: "An invigilator's observation, kind manual, severity warn. Audited as integrity.case_opened.",
        security: SECURED,
        params: C.contestParams,
        body: C.manualCaseBody,
        response: { 201: C.integrityCaseResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:extend");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return reply.code(201).send(await integrity.openManual(actor, request.params.contestId, request.body));
    },
  );

  routes.get(
    "/contests/:contestId/integrity/:caseId",
    {
      schema: {
        tags: CONTESTS,
        summary: "A case: its evidence, history and appeal",
        security: SECURED,
        params: C.contestCaseParams,
        response: { 200: C.integrityCaseResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.get(actor, request.params.contestId, request.params.caseId);
    },
  );

  routes.post(
    "/contests/:contestId/integrity/:caseId/decision",
    {
      schema: {
        tags: CONTESTS,
        summary: "Clear or confirm an open case",
        description: "With a reason of at least 20 characters. A cleared case is closed and never shown to the learner; a confirmed one waits for a countersign. Audited as integrity.case_decided.",
        security: SECURED,
        params: C.contestCaseParams,
        body: C.caseDecisionBody,
        response: { 200: C.integrityCaseResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "integrity:decide");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.decide(actor, request.params.contestId, request.params.caseId, request.body.outcome, request.body.reason);
    },
  );

  routes.post(
    "/contests/:contestId/integrity/:caseId/countersign",
    {
      schema: {
        tags: CONTESTS,
        summary: "Countersign a confirmed case, or disagree",
        description:
          "Someone other than the decider, unless the organisation has one reviewer (then labelled single review). Agreeing tells the learner by email, and their appeal days start when it reaches them; disagreeing sends the case back open, the decision kept in its history. Audited as integrity.case_countersigned or integrity.case_disputed.",
        security: SECURED,
        params: C.contestCaseParams,
        body: C.countersignBody,
        response: { 200: C.integrityCaseResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "integrity:decide");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.countersign(actor, request.params.contestId, request.params.caseId, request.body.agree, request.body.reason);
    },
  );

  routes.post(
    "/contests/:contestId/integrity/:caseId/appeal-decision",
    {
      schema: {
        tags: CONTESTS,
        summary: "Hear a learner's appeal",
        description:
          "Someone who neither decided nor countersigned the case, unless the organisation has fewer reviewers (then not before 24 hours after the appeal). Upheld or overturned, final. Audited as integrity.appeal_decided.",
        security: SECURED,
        params: C.contestCaseParams,
        body: C.appealDecisionBody,
        response: { 200: C.integrityCaseResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "integrity:decide");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.decideAppeal(actor, request.params.contestId, request.params.caseId, request.body.outcome, request.body.reason);
    },
  );

  routes.get(
    "/integrity/reviewers",
    {
      schema: {
        tags: CONTESTS,
        summary: "How many different people a case takes in this organisation",
        description: "Deciding, countersigning and hearing an appeal (§12.1): 1 to 3, and how many may decide now.",
        security: SECURED,
        response: { 200: C.reviewersResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.reviewers(actor.orgId);
    },
  );

  routes.put(
    "/integrity/reviewers",
    {
      schema: {
        tags: CONTESTS,
        summary: "Set how many different people a case takes",
        description: "An owner who may decide cases (two-step sign-in). With 1, every case says single review, to staff, the learner and any public record. Audited.",
        security: SECURED,
        body: C.reviewersBody,
        response: { 200: C.reviewersResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      const refusal = refusalOf(actor, "integrity:decide");
      if (refusal !== null) return reply.code(403).send(refusal);
      if (integrity === undefined) return notBuilt(reply);
      return integrity.setReviewers(actor, request.body.minReviewers);
    },
  );
}
