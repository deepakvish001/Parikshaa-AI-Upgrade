import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { AttemptClaims } from "./auth.js";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import { RateLimiter, type RateLimit } from "./rate-limit.js";
import * as S from "./schemas.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestAttemptRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  readonly candidate: (request: FastifyRequest, reply: FastifyReply) => Promise<AttemptClaims | null>;
}

const CANDIDATE = ["Candidate"];
const ATTEMPT = [{ attemptToken: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

/** What an attempt's page may send, per attempt (docs/learn/CONTEST.md §5.3). */
export const ATTEMPT_LIMITS = {
  /** The beat: one in 5 s, 3 at once (the page beats every 15 s). */
  beat: { perSecond: 0.2, burst: 3 },
  /** A question for staff: one in 20 s, 3 at once (and 30 an attempt, kept in the database). */
  clarify: { perSecond: 0.05, burst: 3 },
} as const satisfies Record<string, RateLimit>;

/** The live side is not wired. */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Proctored contests are being built: this answers once its lane is joined (docs/learn/CONTEST.md §8.2)." });

/** One value of a header, however the client sent it. */
const headerValue = (value: string | readonly string[] | undefined): string | undefined => (typeof value === "string" ? value : value?.[0]);

const tooMany = (reply: FastifyReply, retryAfterSeconds: number) =>
  reply.code(429).header("retry-after", String(retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${retryAfterSeconds}s` });

/**
 * A contest attempt's page while it runs (docs/learn/CONTEST.md §5.2 #68, #73, #74, #84, #85, §6.7): the beat that
 * says where the page stands and hears back the clock, pauses, warnings and answers; acknowledging a warning; a
 * picture of the shared screen; and questions to staff. Every request of a contest attempt carries the tab's device
 * id (`x-parikshaa-device`, §5.9); a request from a device that is not the attempt's answers 409 session_superseded.
 */
export function registerContestAttemptRoutes(routes: Routes, deps: ContestAttemptRouteDeps): void {
  const { candidate } = deps;
  const beats = new RateLimiter(ATTEMPT_LIMITS.beat);
  const questions = new RateLimiter(ATTEMPT_LIMITS.clarify);
  /** The live service, read per request: a test may join it after the server is built. */
  const live = () => deps.contests.live;

  routes.post(
    "/attempts/me/contest/beat",
    {
      schema: {
        tags: CANDIDATE,
        summary: "The page's beat, every 15 seconds",
        description:
          "What the page sees (visible, in full screen, sharing, the camera, the face, the phone, online, events waiting) for the live wall; back come the clock, the deadline, a pause, warnings not yet acknowledged, how many announcements and answers there are, the phone, and the board's version. A gap in beats is recorded by the server itself.",
        security: ATTEMPT,
        body: C.beatBody,
        response: { 200: C.beatResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const taken = beats.take(claims.attemptId);
      if (!taken.ok) return tooMany(reply, taken.retryAfterSeconds);
      const service = claims.strict === true ? deps.contests.strictTests : live();
      if (service === undefined) return notBuilt(reply);
      return reply.send(await service.beat(claims, request.body, request.ip, headerValue(request.headers["user-agent"])));
    },
  );

  routes.post(
    "/attempts/me/contest/warnings/:warningId/ack",
    {
      schema: {
        tags: CANDIDATE,
        summary: "The candidate read an invigilator's warning",
        description: "Recorded, with an event (warning_ack).",
        security: ATTEMPT,
        params: C.warningParams,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const service = live();
      if (service === undefined) return notBuilt(reply);
      await service.ackWarning(claims, request.params.warningId);
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/attempts/me/screen-snapshots",
    {
      bodyLimit: 450_000,
      schema: {
        tags: CANDIDATE,
        summary: "A picture of the shared screen",
        description:
          "At the contest's interval and when the page is left (blur), a second screen appears or developer tools open; a JPEG of at most 300 KB. Sealed under the attempt's key; capped per attempt. Only when the contest takes pictures of the screen (Strict, Maximum).",
        security: ATTEMPT,
        body: C.screenSnapshotBody,
        response: { 204: z.null(), ...refusals, 413: S.errorResponse },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const service = claims.strict === true ? deps.contests.strictTests : live();
      if (service === undefined) return notBuilt(reply);
      await service.screenSnapshot(claims, request.body.image, request.body.trigger, request.body.eventId);
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/attempts/me/contest/clarifications",
    {
      schema: {
        tags: CANDIDATE,
        summary: "Ask staff a question",
        description: "About a problem or the contest; at most 30 an attempt. The answer comes to the asker, or to everyone.",
        security: ATTEMPT,
        body: C.clarificationBody,
        response: { 201: C.attemptClarificationResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const taken = questions.take(claims.attemptId);
      if (!taken.ok) return tooMany(reply, taken.retryAfterSeconds);
      const service = live();
      if (service === undefined) return notBuilt(reply);
      return reply.code(201).send(await service.ask(claims, request.body.letter ?? null, request.body.question));
    },
  );

  routes.get(
    "/attempts/me/contest/clarifications",
    {
      schema: {
        tags: CANDIDATE,
        summary: "Their questions, and answers given to everyone",
        security: ATTEMPT,
        response: { 200: C.attemptClarificationsResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const service = live();
      if (service === undefined) return notBuilt(reply);
      return reply.send(await service.ownClarifications(claims));
    },
  );
}
