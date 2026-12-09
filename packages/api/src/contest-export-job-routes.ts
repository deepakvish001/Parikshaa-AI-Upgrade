import { Readable } from "node:stream";
import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { ExportJobRecord } from "@parikshaa/store";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import { addressKey } from "./contest-access.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestExportJobRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  /** server.ts's staff check behind contestStaff (contest-access.ts): the route's own permission, then a person with contest:read. */
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
}

const CONTESTS = ["Contests"];
const SECURED = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 410: S.errorResponse, 429: S.errorResponse } as const;
const EVIDENCE: Permission = "contest:export_evidence";

/** A member of staff asks for at most one export of a contest a minute (§5.3), counted only when it is taken. */
export const EXPORT_REQUEST_MS = 60_000;
/**
 * A link that is not one (or is out of time) is tried at most once a second from one address (§5.3): what stops a
 * guess. A link that is one is opened at most once a second itself, so a part after another, or two reviewers behind
 * one college's address, are not refused; it gives three downloads at most anyway.
 */
export const EXPORT_LINK_GETS = { perSecond: 1, burst: 1 };

/** A server built without the contest's services (a test's own): the route is there, and says so. */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Proctored contests are being built: this export answers once lane C5b is done (docs/learn/CONTEST.md §8.2)." });

/** An export as the console reads it: never its object's key or its wrapped key. */
const jobView = (job: ExportJobRecord) => ({
  id: job.id,
  contestId: job.contestId,
  kind: job.kind,
  attemptId: job.attemptId,
  includeIdPhotos: job.includeIdPhotos,
  part: job.part,
  parts: job.parts,
  state: job.state,
  requestedBy: job.requestedBy,
  requestedAt: job.requestedAt,
  startedAt: job.startedAt,
  finishedAt: job.finishedAt,
  progress: job.progress,
  bytes: job.bytes,
  sha256: job.sha256,
  expiresAt: job.expiresAt,
  downloads: job.downloads,
  maxDownloads: job.maxDownloads,
  error: job.error,
});

/**
 * One a window per key, where a request that is refused gives its turn back ({@link refund}): someone who asked for a
 * kind this server cannot make may ask for another at once. Held in memory, as RateLimiter's buckets are.
 */
class OneAWindow {
  readonly #ms: number;
  readonly #last = new Map<string, number>();

  constructor(ms: number) {
    this.#ms = ms;
  }

  take(key: string): { readonly ok: true; readonly at: number } | { readonly ok: false; readonly retryAfterSeconds: number } {
    const now = Date.now();
    const last = this.#last.get(key);
    if (last !== undefined && now - last < this.#ms) return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((last + this.#ms - now) / 1000)) };
    if (this.#last.size > 10_000) for (const [k, at] of this.#last) if (now - at >= this.#ms) this.#last.delete(k);
    this.#last.set(key, now);
    return { ok: true, at: now };
  }

  /** The turn taken at `at` given back, unless another has been taken since. */
  refund(key: string, at: number): void {
    if (this.#last.get(key) === at) this.#last.delete(key);
  }
}

/** The kinds this server makes, beside the list: the console offers only these, and says why not the rest. */
const listResponse = C.exportJobsResponse.extend({
  kinds: z
    .array(C.exportJobResponse.shape.kind)
    .readonly()
    .describe("The kinds this server makes now: media alone until the contest's tables and reports are wired in; none without a bucket."),
});

const tooMany = (reply: FastifyReply, retryAfterSeconds: number) =>
  reply.code(429).header("retry-after", String(retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${retryAfterSeconds}s` });

/**
 * A contest's large downloads, made in the background (docs/learn/CONTEST.md §5.2 #48-#53, §5.12): photos and
 * everything else in a ZIP, encrypted at rest under its own key, ready for seven days and at most three downloads,
 * each through a link of fifteen minutes that checks the person's role and two-step sign-in again at every download.
 * Only `contest:export_evidence` (owners and reviewers); every request, link and download is audited.
 */
export function registerContestExportJobRoutes(routes: Routes, deps: ContestExportJobRouteDeps): void {
  const { staff } = deps;
  const exports = deps.contests.exports;
  const requests = new OneAWindow(EXPORT_REQUEST_MS);
  const linkGuesses = new RateLimiter(EXPORT_LINK_GETS);
  const linkGets = new RateLimiter(EXPORT_LINK_GETS);

  routes.post(
    "/contests/:contestId/exports",
    {
      schema: {
        tags: CONTESTS,
        summary: "Ask for a ZIP of the contest, made in the background",
        description:
          "everything, code, media (photos, in parts), data (the CSVs) or one candidate's. Photo IDs only with includeIdPhotos and a reason. One a minute per person and contest (a refused request does not count); three at a time in the organisation; 409 export_too_large when its photos would take more than 50 parts, said before anything is made. Audited as contest.export_requested.",
        security: SECURED,
        params: C.contestParams,
        body: C.exportRequestBody,
        response: { 202: C.exportJobResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, EVIDENCE);
      if (actor === null) return;
      const key = `${actor.orgId}:${actor.kind === "user" ? actor.id : "key"}:${request.params.contestId}`;
      const taken = requests.take(key);
      if (!taken.ok) return tooMany(reply, taken.retryAfterSeconds);
      if (exports === undefined) return notBuilt(reply);
      try {
        const job = await exports.request(actor, request.params.contestId, request.body);
        return reply.code(202).send(jobView(job));
      } catch (error) {
        // Refused (a kind this server cannot make, no reason for the ID cards, too large): the minute is not spent.
        requests.refund(key, taken.at);
        throw error;
      }
    },
  );

  routes.get(
    "/contests/:contestId/exports",
    {
      schema: {
        tags: CONTESTS,
        summary: "The contest's background exports",
        description: "Each one's state, progress, size, expiry and downloads so far, and the kinds this server makes.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: listResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, EVIDENCE);
      if (actor === null) return;
      if (exports === undefined) return notBuilt(reply);
      return { jobs: (await exports.list(actor, request.params.contestId)).map(jobView), kinds: exports.kinds() };
    },
  );

  routes.get(
    "/contests/:contestId/exports/:jobId",
    {
      schema: {
        tags: CONTESTS,
        summary: "One background export",
        security: SECURED,
        params: C.exportJobParams,
        response: { 200: C.exportJobResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, EVIDENCE);
      if (actor === null) return;
      if (exports === undefined) return notBuilt(reply);
      return jobView(await exports.get(actor, request.params.contestId, request.params.jobId));
    },
  );

  routes.post(
    "/contests/:contestId/exports/:jobId/link",
    {
      schema: {
        tags: CONTESTS,
        summary: "A download link for a ready export, for fifteen minutes",
        description: "For the asker only. Audited as contest.export_link.",
        security: SECURED,
        params: C.exportJobParams,
        response: { 200: C.exportLinkResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, EVIDENCE);
      if (actor === null) return;
      if (exports === undefined) return notBuilt(reply);
      return exports.link(actor, request.params.contestId, request.params.jobId);
    },
  );

  routes.delete(
    "/contests/:contestId/exports/:jobId",
    {
      schema: {
        tags: CONTESTS,
        summary: "Delete a background export",
        description: "Its file goes from storage and its links stop working. Audited.",
        security: SECURED,
        params: C.exportJobParams,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, EVIDENCE);
      if (actor === null) return;
      if (exports === undefined) return notBuilt(reply);
      await exports.remove(actor, request.params.contestId, request.params.jobId);
      return reply.code(204).send(null);
    },
  );

  // A HEAD (a link checker, a chat's preview, a download manager's first look) takes no download and writes no audit:
  // answered before anything else, and the GET below has no HEAD of its own.
  routes.head("/exports/:token", async (_request, reply) =>
    reply.code(405).header("allow", "GET").send({ error: "method_not_allowed", message: "Open this link with GET: each download is counted" }),
  );

  routes.get(
    "/exports/:token",
    {
      exposeHeadRoute: false,
      schema: {
        tags: CONTESTS,
        summary: "Download an export by its link",
        description:
          "The link is the proof, and is checked again at each download: its person must still have contest:export_evidence with two-step sign-in, the export must be ready (not revoked or expired), and at most three downloads are made of it (403 or 410 otherwise). Streamed and decrypted as it goes. A link that is not one is tried once a second from one address; one that is, once a second itself. HEAD answers 405 and counts nothing. Audited as contest.export_downloaded.",
        security: [],
        params: C.exportTokenParams,
        response: { 200: C.fileResponse("application/zip"), 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 410: S.errorResponse, 429: S.errorResponse },
      },
    },
    async (request, reply) => {
      const link = exports?.checkLink(request.params.token) ?? "invalid";
      const taken = typeof link === "string" ? linkGuesses.take(addressKey(request.ip)) : linkGets.take(`${link.jobId}:${link.userId}`);
      if (!taken.ok) return tooMany(reply, taken.retryAfterSeconds);
      if (exports === undefined) return notBuilt(reply);
      const download = await exports.download(request.params.token);
      if ("status" in download) return reply.code(download.status).send({ error: download.error, message: download.message });
      const body = Readable.from(download.body);
      // A file that cannot be opened to its end is cut off: its length then says it is not whole.
      body.on("error", (error) => request.log.error({ err: { type: error.name } }, "An export's download stopped"));
      return reply
        .header("content-type", "application/zip")
        .header("content-length", String(download.bytes))
        .header("content-disposition", `attachment; filename="${download.filename}"`)
        .header("cache-control", "no-store")
        .header("referrer-policy", "no-referrer")
        .header("x-content-sha256", download.sha256)
        .send(body);
    },
  );
}
