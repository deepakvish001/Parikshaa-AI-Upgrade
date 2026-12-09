import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import type { Learner } from "@parikshaa/store";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import type { PracticeService } from "./practice.js";
import { RateLimiter, type RateLimit } from "./rate-limit.js";
import * as S from "./schemas.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface IntegrityLearnerRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  readonly practice: PracticeService;
  readonly bearer: (request: FastifyRequest) => string | null;
}

const PRACTICE = ["Practice"];
const LEARNER = [{ learnerAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

/** What a learner may ask of their cases, per learner (docs/learn/CONTEST.md §5.2 #63-#66). */
export const INTEGRITY_LIMITS = {
  read: { perSecond: 1, burst: 3 },
  evidence: { perSecond: 2, burst: 8 },
  /** An appeal: one in 20 s (one a case, kept in the database). */
  appeal: { perSecond: 0.05, burst: 1 },
} as const satisfies Record<string, RateLimit>;

/** Without the review's service (contest-wiring.ts), a route answers this. */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Integrity cases are being built: this answers once lane C1c is done (docs/learn/CONTEST.md §8.2)." });

const tooMany = (reply: FastifyReply, retryAfterSeconds: number) =>
  reply.code(429).header("retry-after", String(retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${retryAfterSeconds}s` });

/**
 * A learner's own integrity cases (docs/learn/CONTEST.md §2.1 steps 7-8, §5.2 #63-#66, §5.10): only those a reviewer
 * confirmed and a second person countersigned; never an open or a cleared one. What was observed and when, the
 * reviewer's reason, their own photos of the time, and an appeal, after the deadline too (marked late). Opening a
 * case the first time counts as being told, when no email reached them.
 */
export function registerIntegrityLearnerRoutes(routes: Routes, deps: IntegrityLearnerRouteDeps): void {
  const { practice, bearer } = deps;
  const integrity = deps.contests.integrity;
  const reads = new RateLimiter(INTEGRITY_LIMITS.read);
  const photos = new RateLimiter(INTEGRITY_LIMITS.evidence);
  const appeals = new RateLimiter(INTEGRITY_LIMITS.appeal);

  /** The signed-in learner and a token of `limiter` spent, or a 401 or 429 sent and null. */
  const learnerOf = async (request: FastifyRequest, reply: FastifyReply, limiter: RateLimiter): Promise<Learner | null> => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    const learner = await practice.learner(site, bearer(request) ?? undefined);
    if (learner === null) {
      await reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
      return null;
    }
    const taken = limiter.take(learner.id);
    if (!taken.ok) {
      await tooMany(reply, taken.retryAfterSeconds);
      return null;
    }
    return learner;
  };

  routes.get(
    "/practice/:site/integrity",
    {
      schema: {
        tags: PRACTICE,
        summary: "Their confirmed integrity cases",
        description: "Only cases a reviewer confirmed and a second person countersigned; never an open or a cleared one.",
        security: LEARNER,
        params: C.learnerSiteParams,
        response: { 200: C.learnerCasesResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply, reads);
      if (learner === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return { cases: await integrity.forLearner(learner.orgId, learner.id) };
    },
  );

  routes.get(
    "/practice/:site/integrity/:caseId",
    {
      schema: {
        tags: PRACTICE,
        summary: "One of their cases: what was found, the reviewer's reason, and appealing",
        description: "The first opening counts as being told when no email reached them: the appeal days start then.",
        security: LEARNER,
        params: C.learnerCaseParams,
        response: { 200: C.learnerCaseResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply, reads);
      if (learner === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.learnerCase(learner.orgId, learner.id, request.params.caseId);
    },
  );

  routes.get(
    "/practice/:site/integrity/:caseId/evidence/:mediaId",
    {
      schema: {
        tags: PRACTICE,
        summary: "One of their own photos in a case's evidence",
        description: "image/jpeg; only a photo the case names.",
        security: LEARNER,
        params: C.learnerEvidenceParams,
        response: { 200: C.fileResponse("image/jpeg"), ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply, photos);
      if (learner === null) return;
      if (integrity === undefined) return notBuilt(reply);
      const photo = await integrity.evidenceImage(learner.orgId, learner.id, request.params.caseId, request.params.mediaId);
      if (photo === null) return reply.code(404).send({ error: "not_found", message: "No such photo in this case" });
      // Theirs alone, and it never changes: kept by their browser only, for a while.
      return reply.header("content-type", photo.type).header("cache-control", "private, max-age=300").header("x-content-type-options", "nosniff").send(photo.image);
    },
  );

  routes.post(
    "/practice/:site/integrity/:caseId/appeal",
    {
      schema: {
        tags: PRACTICE,
        summary: "Appeal a case",
        description: "20 to 4,000 characters, once a case. After the deadline it is still heard, marked late, with the reason in it. A person who neither decided nor countersigned it hears it.",
        security: LEARNER,
        params: C.learnerCaseParams,
        body: C.appealBody,
        response: { 200: C.learnerCaseResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply, appeals);
      if (learner === null) return;
      if (integrity === undefined) return notBuilt(reply);
      return integrity.appeal(learner.orgId, learner.id, request.params.caseId, request.body.body);
    },
  );
}
