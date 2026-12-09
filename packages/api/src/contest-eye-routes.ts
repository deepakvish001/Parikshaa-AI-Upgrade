import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { AttemptClaims } from "./auth.js";
import { EyeCodes, type EyeClaims } from "./contest-eye.js";
import { ContestError } from "./contest-errors.js";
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
 * The server's own ceiling, far above any sitting's, bounds the lookups. A code is looked up before the organisation's
 * allowance is asked, and only a code that is not one (a miss) is charged to it: the prefix is printed on every code in
 * a lab, so a flood of made-up codes with it from many addresses meets 429 itself, but never holds up a real code.
 */
export const EYE_CLAIM_LIMITS = {
  perAddress: { perSecond: 2, burst: 60 },
  perOrganisation: { perSecond: 50, burst: 100 },
  server: { perSecond: 500, burst: 1000 },
} as const satisfies Record<string, RateLimit>;

/**
 * What one paired phone may send (§5.3), by its token: a desk photo every 15 s at the most often a contest allows, the
 * four room photos at once and the five it held while offline, so twelve at once and one every two seconds after; its
 * events a few at a time. The photo caps (contest-eye.ts) bound what it may store in all.
 */
export const EYE_PHONE_LIMITS = {
  photos: { perSecond: 0.5, burst: 12 },
  events: { perSecond: 1, burst: 10 },
} as const satisfies Record<string, RateLimit>;

/** Without the phone's service (contest-wiring.ts), its routes answer this. */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "The phone camera of a proctored contest is not set up on this server (docs/learn/CONTEST.md §8.2)." });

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
  const eye = deps.contests.eye;
  const claimsFrom = new RateLimiter(EYE_CLAIM_LIMITS.perAddress);
  const claimsFor = new RateLimiter(EYE_CLAIM_LIMITS.perOrganisation);
  const claimsAll = new RateLimiter(EYE_CLAIM_LIMITS.server);
  const photosOf = new RateLimiter(EYE_PHONE_LIMITS.photos);
  const eventsOf = new RateLimiter(EYE_PHONE_LIMITS.events);

  /** The pairing the phone's token names, or the 401 sent for it. */
  const phone = async (request: FastifyRequest, reply: FastifyReply, limiter: RateLimiter): Promise<EyeClaims | null> => {
    const token = bearer(request);
    if (token === null) {
      await reply.code(401).send({ error: "eye_token_required" });
      return null;
    }
    if (eye === undefined) {
      await notBuilt(reply);
      return null;
    }
    const claims = await eye.verify(token);
    if (claims === null) {
      await reply.code(401).send({ error: "invalid_eye_token", message: "This phone's link has ended: scan a new code from the laptop" });
      return null;
    }
    request.orgId = claims.orgId;
    const allowed = limiter.take(`${claims.orgId}/${claims.linkId}`);
    if (!allowed.ok) {
      await tooMany(reply, allowed.retryAfterSeconds);
      return null;
    }
    return claims;
  };

  // --- the laptop (tag Candidate) ------------------------------------------------------------------------------------

  routes.post(
    "/attempts/me/eye-link",
    {
      schema: {
        tags: CANDIDATE,
        summary: "A code for the phone to claim, and its QR",
        description:
          "Once, for five minutes, for this attempt alone; a code still waiting from before expires with it. 409 eye_in_use while a phone is linked (confirm it, or change phone first), no_phone_camera when the contest uses none, attempt_closed after the attempt.",
        security: ATTEMPT,
        response: { 201: C.eyeLinkResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      if (eye === undefined) return notBuilt(reply);
      return reply.code(201).send(await eye.createLink(claims));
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
      const claims = await candidate(request, reply);
      if (claims === null) return;
      if (eye === undefined) return notBuilt(reply);
      return eye.state(claims);
    },
  );

  routes.post(
    "/attempts/me/eye/confirm",
    {
      schema: {
        tags: CANDIDATE,
        summary: "The candidate says whether the phone that claimed the code is theirs",
        description:
          "Yes: paired, and its photos count from its claim on (third_eye_paired). No: the link is revoked and its photos deleted; a new code may be made. 409 no_phone_waiting when no phone claimed a code.",
        security: ATTEMPT,
        body: C.eyeConfirmBody,
        response: { 200: C.eyeStateResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      if (eye === undefined) return notBuilt(reply);
      return eye.confirm(claims, request.body.yes);
    },
  );

  routes.delete(
    "/attempts/me/eye",
    {
      schema: {
        tags: CANDIDATE,
        summary: "Change phone: the phone in use is let go",
        description: "Recorded (third_eye_lost, until another phone is paired) and audited; a new code pairs another. A phone never confirmed takes its photos with it.",
        security: ATTEMPT,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      if (eye === undefined) return notBuilt(reply);
      await eye.drop(claims);
      return reply.code(204).send(null);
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
          "The code is the proof, once; the same phone (its device id) claiming it again within its five minutes is given its pairing back, for a phone that never heard the first answer. Back comes the phone's token, until an hour after the attempt's end; its photos are taken only once the candidate confirms the phone on the laptop. A wrong, used or expired code answers the same 404 invalid_code. Two a second from one address (sixty at once: a lab's phones share one); codes that are not one, fifty a second for one organisation's prefix (a real code is never held up by them).",
        security: [],
        params: C.eyeCodeParams,
        body: C.eyeClaimBody,
        response: { 200: C.eyeClaimResponse, 400: S.errorResponse, 404: S.errorResponse, 429: S.errorResponse },
      },
    },
    async (request, reply) => {
      const mine = claimsFrom.take(addressKey(request.ip));
      if (!mine.ok) return tooMany(reply, mine.retryAfterSeconds);
      const all = claimsAll.take("server");
      if (!all.ok) return tooMany(reply, all.retryAfterSeconds);
      if (eye === undefined) return notBuilt(reply);
      const ua = request.headers["user-agent"];
      try {
        return await eye.claim(request.params.code, request.body.deviceId, typeof ua === "string" ? ua : undefined);
      } catch (error) {
        if (error instanceof ContestError && error.code === "invalid_code") {
          // A miss, charged to the organisation its four characters name, read as a claim reads them (an O typed for a
          // zero is the same organisation).
          const theirs = claimsFor.take(EyeCodes.prefix(request.params.code));
          if (!theirs.ok) return tooMany(reply, theirs.retryAfterSeconds);
        }
        throw error;
      }
    },
  );

  routes.post(
    "/eye/me/photos",
    {
      bodyLimit: 600_000,
      schema: {
        tags: PROCTORING,
        summary: "A photo from the phone: of the desk, or of the room before the start",
        description:
          "A desk photo at most 250 KB at the contest's interval; four room photos of at most 400 KB, eight at most. Timed by the server on arrival; one the phone held while offline (its clock says it was taken over 45 s before) is kept as queued. Nothing is kept before the candidate confirms the phone: 409 eye_pending, and the phone holds the photo. A desk photo the same as the two before it is recorded as frozen_camera. 409 eye_unlinked once the phone is let go, attempt_closed after the attempt, room_photos_full once two phones have scanned the room (the phone skips the room and goes on), too_many_photos at the contest's count of desk photos.",
        security: EYE,
        body: C.eyePhotoBody,
        response: { 204: z.null(), ...refusals, 413: S.errorResponse },
      },
    },
    async (request, reply) => {
      const claims = await phone(request, reply, photosOf);
      if (claims === null || eye === undefined) return;
      await eye.photo(claims, request.body);
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/eye/me/events",
    {
      schema: {
        tags: PROCTORING,
        summary: "What the phone saw happen to itself",
        description:
          "Its camera stopping or starting, or the phone going to the background; kept as camera_off, camera_on and tab_hidden from the phone, apart from the laptop's, once the candidate has confirmed the phone.",
        security: EYE,
        body: C.eyeEventsBody,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await phone(request, reply, eventsOf);
      if (claims === null || eye === undefined) return;
      await eye.events(claims, request.body.kinds);
      return reply.code(204).send(null);
    },
  );
}
