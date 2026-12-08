import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { AttemptClaims } from "./auth.js";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import { addressKey } from "./contest-access.js";
import { RateLimiter, type RateLimit } from "./rate-limit.js";
import * as S from "./schemas.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestEyeRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  readonly candidate: (request: FastifyRequest, reply: FastifyReply) => Promise<AttemptClaims | null>;
  readonly bearer: (request: FastifyRequest) => string | null;
}

const CANDIDATE = ["Candidate"];
const PROCTORING = ["Proctoring"];
const ATTEMPT = [{ attemptToken: [] }];
const EYE = [{ eyeToken: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

/**
 * Claiming a phone's code (docs/learn/CONTEST.md §5.3, as changed by C0b's review): the code (the organisation's prefix
 * and ten characters, about 50 bits, five minutes, once) is the proof, so these limits keep a flood off the server, not
 * a guess from finding a code. A Maximum sitting in a lab pairs its phones over the campus Wi-Fi, one address (or one
 * IPv6 /64) for all of them, so an address may claim two a second, sixty at once: 300 phones in about two minutes.
 * The rest of the server's allowance is kept per organisation (the code's prefix), so a flood of made-up codes shuts
 * out only the organisation it names; the server's own ceiling is far above any sitting's.
 */
export const EYE_CLAIM_LIMITS = {
  perAddress: { perSecond: 2, burst: 60 },
  perOrganisation: { perSecond: 50, burst: 100 },
  server: { perSecond: 500, burst: 1000 },
} as const satisfies Record<string, RateLimit>;

/** How many characters of a phone's code name its organisation (§6.6). */
export const EYE_CODE_PREFIX = 4;

/** The route, its contract and its limit are final; what it does is lane C7's (docs/learn/CONTEST.md §8.2). */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "The phone camera of a proctored contest is being built: this answers once lane C7 is done (docs/learn/CONTEST.md §8.2)." });

const tooMany = (reply: FastifyReply, retryAfterSeconds: number) =>
  reply.code(429).header("retry-after", String(retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${retryAfterSeconds}s` });

/**
 * The phone "third eye" of a Maximum contest (docs/learn/CONTEST.md §5.2 #75-#79, #86, #87, §6.6): the laptop makes a
 * one-time code of five minutes (with its QR, blurred until the candidate shows it), a phone claims it, and the
 * candidate says on the laptop that the phone is theirs before any of its photos count. The phone then sends a photo
 * of the desk at the contest's interval and three kinds of event; its photos are timed by the server.
 */
export function registerContestEyeRoutes(routes: Routes, deps: ContestEyeRouteDeps): void {
  const { candidate, bearer } = deps;
  const claimsFrom = new RateLimiter(EYE_CLAIM_LIMITS.perAddress);
  const claimsFor = new RateLimiter(EYE_CLAIM_LIMITS.perOrganisation);
  const claimsAll = new RateLimiter(EYE_CLAIM_LIMITS.server);

  // --- the laptop (tag Candidate) ------------------------------------------------------------------------------------

  routes.post(
    "/attempts/me/eye-link",
    {
      schema: {
        tags: CANDIDATE,
        summary: "A code for the phone to claim, and its QR",
        description: "Once, for five minutes, for this attempt alone; a code still waiting from before expires with it.",
        security: ATTEMPT,
        response: { 201: C.eyeLinkResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await candidate(request, reply)) === null) return;
      return notBuilt(reply);
    },
  );

  routes.get(
    "/attempts/me/eye",
    {
      schema: {
        tags: CANDIDATE,
        summary: "Where the phone stands",
        description: "Claimed: the phone's browser, to ask the candidate whether it is theirs.",
        security: ATTEMPT,
        response: { 200: C.eyeStateResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await candidate(request, reply)) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/attempts/me/eye/confirm",
    {
      schema: {
        tags: CANDIDATE,
        summary: "The candidate says whether the phone that claimed the code is theirs",
        description: "Yes: paired, and its photos count from its claim on (third_eye_paired). No: the link is revoked and its photos deleted; a new code may be made.",
        security: ATTEMPT,
        body: C.eyeConfirmBody,
        response: { 200: C.eyeStateResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await candidate(request, reply)) === null) return;
      return notBuilt(reply);
    },
  );

  routes.delete(
    "/attempts/me/eye",
    {
      schema: {
        tags: CANDIDATE,
        summary: "Change phone: the phone in use is let go",
        description: "Recorded (third_eye_lost) and audited; a new code pairs another.",
        security: ATTEMPT,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      if ((await candidate(request, reply)) === null) return;
      return notBuilt(reply);
    },
  );

  // --- the phone (tag Proctoring) ---------------------------------------------------------------------------------------

  routes.post(
    "/eye/:code/claim",
    {
      schema: {
        tags: PROCTORING,
        summary: "A phone claims the laptop's code",
        description:
          "The code is the proof, once. Back comes the phone's token, until an hour after the attempt's end; its photos count only once the candidate confirms the phone on the laptop. A wrong, used or expired code answers the same 404 invalid_code. Two a second from one address (sixty at once: a lab's phones share one), fifty a second for one organisation's codes.",
        security: [],
        params: C.eyeCodeParams,
        body: C.eyeClaimBody,
        response: { 200: C.eyeClaimResponse, 400: S.errorResponse, 404: S.errorResponse, 429: S.errorResponse },
      },
    },
    async (request, reply) => {
      const mine = claimsFrom.take(addressKey(request.ip));
      if (!mine.ok) return tooMany(reply, mine.retryAfterSeconds);
      const theirs = claimsFor.take(request.params.code.slice(0, EYE_CODE_PREFIX).toUpperCase());
      if (!theirs.ok) return tooMany(reply, theirs.retryAfterSeconds);
      const all = claimsAll.take("server");
      if (!all.ok) return tooMany(reply, all.retryAfterSeconds);
      return notBuilt(reply);
    },
  );

  routes.post(
    "/eye/me/photos",
    {
      bodyLimit: 600_000,
      schema: {
        tags: PROCTORING,
        summary: "A photo from the phone: of the desk, or of the room before the start",
        description: "A desk photo at most 250 KB at the contest's interval; four room photos of at most 400 KB, eight at most. Timed by the server on arrival; the phone's clock is kept as detail.",
        security: EYE,
        body: C.eyePhotoBody,
        response: { 204: z.null(), ...refusals, 413: S.errorResponse },
      },
    },
    async (request, reply) => {
      if (bearer(request) === null) return reply.code(401).send({ error: "eye_token_required" });
      return notBuilt(reply);
    },
  );

  routes.post(
    "/eye/me/events",
    {
      schema: {
        tags: PROCTORING,
        summary: "What the phone saw happen to itself",
        description: "Its camera stopping or starting, or the phone going to the background; kept as camera_off, camera_on and tab_hidden from the phone, apart from the laptop's.",
        security: EYE,
        body: C.eyeEventsBody,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      if (bearer(request) === null) return reply.code(401).send({ error: "eye_token_required" });
      return notBuilt(reply);
    },
  );
}
