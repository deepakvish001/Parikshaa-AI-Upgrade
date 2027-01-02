import type { FastifyBaseLogger, FastifyInstance, FastifyReply, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { mediaBytesMatch, type MediaServed } from "@parikshaa/store";
import { addressKey } from "./address-key.js";
import type { LearnMedia, MediaPurge } from "./content-view.js";
import { GUEST, MEDIA_SHA, mediaFile, parseMediaFile, type MediaSignature } from "./media-url.js";
import { RateLimiter, type RateLimit } from "./rate-limit.js";
import * as S from "./schemas.js";

/**
 * Serving Learn's pictures (plan P23; docs/learn/launch/F3-media.md §3.6 with F3-A4, A5, A6, A9, A13):
 *
 * - `GET /api/learn-media/<sha>[-800].webp`, **open**: through migration 0082's `content_media_open`, so only the
 *   statement of a published, public problem, a use not hidden, a picture not blocked. Kept by the CDN a day (one
 *   route in vercel-output.ts turns its caching on), tagged `lm-<sha>` so a takedown can delete it there at once; when
 *   the server has no CDN purge set up (plan O34), the CDN keeps none, so nothing taken down outlives its takedown
 *   there. Any query string is a 404: one cached copy per picture, never a second address for it.
 * - `GET /api/learn-media/s/<sha>[-800].webp?e&u&s`, **signed**: the signature checked first (media-url.ts), then
 *   `content_media_signed` (any picture not blocked). Kept privately by the browser until it expires, never by the CDN.
 * - Every refusal (unknown, not open, hidden, blocked, a bad or old signature, a bad name, missing or wrong bytes) is
 *   the same 404 with `no-store` for the browser and both CDN headers, so the route says nothing of what exists, and
 *   no CDN keeps a 404 that turns into a picture at publish.
 *
 * The bytes are kept in a 64 MB LRU by the hash of each rendition, which never changes; the lock (the function's
 * answer) is asked on every request, so hiding a use or blocking a picture is a 404 at once although its bytes are
 * still kept (F3-A6). Bytes read from the bucket are checked against their hash before they are kept or sent (F3-A4).
 *
 * Rates (F3-A9, VF30): a signed reader 600 a minute; per address 3,000 a minute for what reaches the API on the open
 * path (the CDN takes the rest), a guest's signed requests, and refused signatures. Every request is charged before the
 * database is asked, an `If-None-Match` or not; a 304 (the browser's or the CDN's copy is this one) is given back, so
 * it is not counted.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export const MEDIA_LIMITS = {
  /** Signed requests per reader: 600 a minute, 10 a second. */
  signed: { perSecond: 10, burst: 600 },
  /** Per address: open requests that reach the API, a guest's signed ones, and refused signatures: 3,000 a minute. */
  address: { perSecond: 50, burst: 3_000 },
} as const satisfies Record<string, RateLimit>;

/** Bytes kept at once (F3 §3.6): 64 MB. */
const KEPT_BYTES = 64 * 1024 * 1024;

/** An open picture's time in the browser and in the CDN (F3-A5): an hour and a day, a takedown purging the CDN's. */
const OPEN_CACHE = "public, max-age=3600";
const OPEN_CDN_CACHE = "max-age=86400, stale-while-revalidate=600";

/** What every picture answer carries (F3-A13): sniff nothing, run nothing, embed only on this site. */
const PICTURE_HEADERS = {
  "x-content-type-options": "nosniff",
  "content-security-policy": "default-src 'none'; sandbox",
  "cross-origin-resource-policy": "same-origin",
} as const;

/** What a refusal carries: kept by nobody. */
const NOT_KEPT = { "cache-control": "no-store", "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store" } as const;

/** One rendition's bytes, kept by its hash: the hash of bytes that never change, so a kept copy is always right. */
class KeptBytes {
  readonly #max: number;
  readonly #kept = new Map<string, Buffer>();
  #bytes = 0;

  constructor(max: number) {
    this.#max = max;
  }

  take(sha256: string): Buffer | undefined {
    const bytes = this.#kept.get(sha256);
    if (bytes === undefined) return undefined;
    // Most recently used last: the first in the map goes first.
    this.#kept.delete(sha256);
    this.#kept.set(sha256, bytes);
    return bytes;
  }

  keep(sha256: string, bytes: Buffer): void {
    if (bytes.length > this.#max || this.#kept.has(sha256)) return;
    this.#kept.set(sha256, bytes);
    this.#bytes += bytes.length;
    for (const [oldest, kept] of this.#kept) {
      if (this.#bytes <= this.#max) break;
      this.#kept.delete(oldest);
      this.#bytes -= kept.length;
    }
  }

  get size(): { readonly pictures: number; readonly bytes: number } {
    return { pictures: this.#kept.size, bytes: this.#bytes };
  }
}

/** A request for a picture, as the route has it. */
export interface MediaRequest {
  /** The file's name: `<sha>[-800].webp`. */
  readonly name: string;
  readonly signed: boolean;
  /** The query string, parsed; null when the URL has none at all. */
  readonly query: Readonly<Record<string, unknown>> | null;
  readonly ifNoneMatch?: string | undefined;
  /** The client's address, as the server trusts it (`trustProxy`). */
  readonly ip: string;
}

/**
 * What the route answers. `privateSeconds`: a signed address's time left, kept that long by the browser alone; null for
 * an open one. `cdn`: an open picture the CDN may keep (a purge is set up to empty it at a takedown).
 */
export type MediaAnswer =
  | { readonly kind: "gone" }
  | { readonly kind: "limited"; readonly retryAfterSeconds: number }
  | { readonly kind: "unchanged"; readonly picture: string; readonly sha256: string; readonly privateSeconds: number | null; readonly cdn: boolean }
  | { readonly kind: "bytes"; readonly picture: string; readonly sha256: string; readonly bytes: Buffer; readonly privateSeconds: number | null; readonly cdn: boolean; readonly file: string };

/** Whether an If-None-Match header names this hash (strong or weak), or any. */
function etagNames(header: string | undefined, sha256: string): boolean {
  if (header === undefined) return false;
  return header.split(",").some((tag) => {
    const t = tag.trim();
    return t === "*" || (t.startsWith("W/") ? t.slice(2) : t) === `"${sha256}"`;
  });
}

/**
 * The serving side of Learn's pictures: the checks, the bytes and the rates. One per server; `answer` is the whole
 * decision, `sendMedia` its reply, so a test can drive either.
 */
export class MediaServer {
  readonly #media: LearnMedia;
  readonly #kept: KeptBytes;
  readonly #signedRate: RateLimiter;
  readonly #addressRate: RateLimiter;
  readonly #log: Pick<FastifyBaseLogger, "error">;

  constructor(media: LearnMedia, options: { readonly limits?: { readonly signed: RateLimit; readonly address: RateLimit }; readonly maxBytes?: number; readonly now?: () => number; readonly log?: Pick<FastifyBaseLogger, "error"> } = {}) {
    this.#media = media;
    this.#kept = new KeptBytes(options.maxBytes ?? KEPT_BYTES);
    const limits = options.limits ?? MEDIA_LIMITS;
    this.#signedRate = new RateLimiter(limits.signed, options.now);
    this.#addressRate = new RateLimiter(limits.address, options.now);
    this.#log = options.log ?? { error: () => undefined };
  }

  async answer(request: MediaRequest): Promise<MediaAnswer> {
    const file = parseMediaFile(request.name);
    if (file === null) return { kind: "gone" };
    let charge: { readonly limiter: RateLimiter; readonly key: string };
    let privateSeconds: number | null = null;
    if (!request.signed) {
      // One address per picture: anything after it is not this route's.
      if (request.query !== null) return { kind: "gone" };
      charge = { limiter: this.#addressRate, key: `a:${addressKey(request.ip)}` };
    } else {
      const signer = this.#media.signer;
      const signature: Partial<Record<keyof MediaSignature, unknown>> = request.query ?? {};
      if (signer === null || !signer.verify(file.sha256, signature)) {
        // A refused signature costs the address, so guessing is slow; it is the same 404 as any other.
        return this.#spend(this.#addressRate, `a:${addressKey(request.ip)}`) ?? { kind: "gone" };
      }
      privateSeconds = signer.secondsLeft(signature);
      if (privateSeconds <= 0) return { kind: "gone" };
      const reader = signature.u;
      charge = reader === GUEST ? { limiter: this.#addressRate, key: `a:${addressKey(request.ip)}` } : { limiter: this.#signedRate, key: `u:${reader}` };
    }
    // Charged before the database is asked, whatever the headers, so a refused request costs nothing and no header
    // gets round the rate; a 304 (the browser's or the CDN's copy is this one) is given back below.
    const refused = this.#spend(charge.limiter, charge.key);
    if (refused !== null) return refused;
    const served = request.signed ? await this.#media.store.signed(file.sha256, file.small) : await this.#media.store.open(file.sha256, file.small);
    if (served === null) return { kind: "gone" };
    // The CDN keeps an open picture only when a takedown can empty its copy (LearnMedia.cdnPurged).
    const cdn = !request.signed && this.#media.cdnPurged;
    if (etagNames(request.ifNoneMatch, served.sha256)) {
      charge.limiter.refund(charge.key);
      return { kind: "unchanged", picture: file.sha256, sha256: served.sha256, privateSeconds, cdn };
    }
    const bytes = await this.#bytes(served);
    if (bytes === null) return { kind: "gone" };
    return { kind: "bytes", picture: file.sha256, sha256: served.sha256, bytes, privateSeconds, cdn, file: mediaFile(file.sha256, file.small) };
  }

  #spend(limiter: RateLimiter, key: string): MediaAnswer | null {
    const taken = limiter.take(key);
    return taken.ok ? null : { kind: "limited", retryAfterSeconds: taken.retryAfterSeconds };
  }

  /** A rendition's bytes: kept, in its row (checked by the store), or from the bucket and checked here (F3-A4). */
  async #bytes(served: MediaServed): Promise<Buffer | null> {
    const kept = this.#kept.take(served.sha256);
    if (kept !== undefined) return kept;
    let bytes: Buffer | null;
    if (served.inline !== null) bytes = served.inline;
    else {
      const blobs = this.#media.blobs;
      if (blobs === null || served.objectKey === null) {
        this.#log.error({ sha256: served.sha256, objectKey: served.objectKey }, "learn-media: a picture is in the bucket, and the server has no bucket");
        return null;
      }
      bytes = await blobs.get(served.objectKey);
      if (bytes === null) {
        this.#log.error({ sha256: served.sha256, objectKey: served.objectKey }, "learn-media: a picture's object is missing from the bucket");
        return null;
      }
      if (!mediaBytesMatch(served.sha256, bytes)) {
        // F3-A4: an object that is not what its name says is never served (a bucket written behind our back).
        this.#log.error({ sha256: served.sha256, objectKey: served.objectKey, alert: "learn_media_sha_mismatch" }, "learn-media: a picture's bytes do not match their hash");
        return null;
      }
    }
    this.#kept.keep(served.sha256, bytes);
    return bytes;
  }

  /** Bytes kept now: for tests. */
  get kept(): { readonly pictures: number; readonly bytes: number } {
    return this.#kept.size;
  }
}

/** The reply for an answer: the bytes or a 304 with their cache headers, or the one 404 or a 429, kept by nobody. */
export function sendMedia(reply: FastifyReply, answer: MediaAnswer): FastifyReply {
  if (answer.kind === "gone" || answer.kind === "limited") {
    reply.headers({ ...NOT_KEPT, "x-content-type-options": "nosniff" });
    if (answer.kind === "limited") {
      return reply
        .code(429)
        .header("retry-after", String(answer.retryAfterSeconds))
        .send({ error: "rate_limited", message: `Too many requests; try again in ${answer.retryAfterSeconds}s` });
    }
    return reply.code(404).send({ error: "not_found" });
  }
  reply.headers({ ...PICTURE_HEADERS, etag: `"${answer.sha256}"` });
  if (answer.privateSeconds === null) {
    reply.header("cache-control", OPEN_CACHE);
    // Kept by the CDN a day, tagged for its purge, only when a takedown can empty it; else not at all, so a picture
    // taken down is gone from the CDN as it is from the API: at once.
    reply.headers(answer.cdn ? { "vercel-cdn-cache-control": OPEN_CDN_CACHE, "vercel-cache-tag": `lm-${answer.picture}` } : { "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store" });
  } else {
    reply.headers({ "cache-control": `private, max-age=${answer.privateSeconds}`, "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store" });
  }
  if (answer.kind === "unchanged") return reply.code(304).send();
  return (
    reply
      .header("content-type", "image/webp")
      .header("content-disposition", `inline; filename="${answer.file}"`)
      // A Buffer goes out as it is: Fastify serialises only objects.
      .send(answer.bytes as never)
  );
}

/** Not "Practice": these are under /learn-media, outside any one site, as a picture's address must be for the CDN. */
const LEARN_MEDIA = ["Learn media"];
const nameParams = z.object({ name: z.string().describe("`<sha256>.webp`, or `<sha256>-800.webp` for the 800 px copy (the picture itself when it has none).") });
const pictureRefusals = { 404: S.errorResponse.describe("Not a picture this address may show: one 404 for every reason, kept by nobody."), 429: S.errorResponse } as const;

/** The two picture routes (registered by server.ts when the practice service has pictures set up). */
export function registerMediaRoutes(routes: Routes, deps: { readonly media: LearnMedia; readonly server?: MediaServer }): MediaServer {
  const server = deps.server ?? new MediaServer(deps.media, { log: routes.log });
  const ask = (request: { readonly params: { readonly name: string }; readonly url: string; readonly query: unknown; readonly headers: Record<string, unknown>; readonly ip: string }, signed: boolean) => {
    const header = request.headers["if-none-match"];
    return server.answer({
      name: request.params.name,
      signed,
      query: request.url.includes("?") ? ((request.query ?? {}) as Record<string, unknown>) : null,
      ifNoneMatch: typeof header === "string" ? header : undefined,
      ip: request.ip,
    });
  };

  routes.get(
    "/learn-media/:name",
    {
      schema: {
        tags: LEARN_MEDIA,
        summary: "A picture anyone who can read its page may see",
        description:
          "The statement picture of a published, public problem, as its page lists it (`media[].url`). No session and no query string (any query string is a 404). Kept by the browser an hour, and by the CDN a day when the server can empty the CDN's copy at a takedown (else the CDN keeps none); `ETag` is the bytes' hash (`If-None-Match` → 304). Refused (unknown, hidden, taken down, not open): 404, kept by nobody.",
        security: [],
        params: nameParams,
        response: { 304: z.null().describe("Not modified: the copy whose ETag was sent is this one."), ...pictureRefusals },
      },
    },
    async (request, reply) => sendMedia(reply, await ask(request, false)),
  );

  routes.get(
    "/learn-media/s/:name",
    {
      schema: {
        tags: LEARN_MEDIA,
        summary: "A picture behind a lock, at the signed address its page gave",
        description:
          "A lesson's, an editorial's or a contest-only problem's picture, at the address its page lists (`media[].url`) once the lock that guards its text has said yes: `e` (expiry, Unix seconds), `u` (the reader it was minted for) and `s` (the signature). Good for 6 to 12 hours; read the page again for a new one. Kept privately by the browser until then, never by the CDN. 600 a minute for one reader. Refused (a bad or old signature, unknown, taken down): 404, kept by nobody.",
        security: [],
        params: nameParams,
        response: { 304: z.null().describe("Not modified: the copy whose ETag was sent is this one."), ...pictureRefusals },
      },
    },
    async (request, reply) => sendMedia(reply, await ask(request, true)),
  );
  return server;
}

// --- emptying the CDN's copies (plan P23, F3-A5; plan O34 for the token) ------------------------------------------

/** Tags deleted per call to Vercel's API. */
const PURGE_BATCH = 50;

/**
 * Deletes the CDN's copies of open pictures by their tag (`lm-<sha>`, set by `sendMedia`), through Vercel's
 * `dangerously-delete-by-tags`: a takedown must not be served stale while the CDN refetches (which `invalidate` would).
 * Called through `LearnMedia.takenDown` when a use is hidden or dropped, a problem unpublished, or a picture blocked.
 */
export class VercelMediaPurge implements MediaPurge {
  readonly #token: string;
  readonly #project: string;
  readonly #team: string | null;
  readonly #fetch: typeof fetch;
  readonly #api: string;

  constructor(options: { readonly token: string; readonly project: string; readonly team?: string | null; readonly fetch?: typeof fetch; readonly api?: string }) {
    this.#token = options.token;
    this.#project = options.project;
    this.#team = options.team ?? null;
    this.#fetch = options.fetch ?? fetch;
    this.#api = options.api ?? "https://api.vercel.com";
  }

  async purge(sha256s: readonly string[]): Promise<void> {
    const tags = [...new Set(sha256s.filter((s) => MEDIA_SHA.test(s)))].map((s) => `lm-${s}`);
    for (let i = 0; i < tags.length; i += PURGE_BATCH) {
      const url = new URL("/v1/edge-cache/dangerously-delete-by-tags", this.#api);
      url.searchParams.set("projectIdOrName", this.#project);
      if (this.#team !== null) url.searchParams.set("teamId", this.#team);
      const res = await this.#fetch(url, {
        method: "POST",
        headers: { authorization: `Bearer ${this.#token}`, "content-type": "application/json" },
        body: JSON.stringify({ tags: tags.slice(i, i + PURGE_BATCH) }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`Vercel answered ${res.status} to the purge of ${tags.slice(i, i + PURGE_BATCH).length} picture tag(s)`);
    }
  }
}

/**
 * The CDN purge from the environment: `VERCEL_PURGE_TOKEN` (plan O34) and the project (`VERCEL_PROJECT_ID`, with
 * `VERCEL_ORG_ID` for a team's). Null when either is missing: the CDN then keeps no picture (`sendMedia`), and
 * `LearnMedia.takenDown` only warns.
 */
export function mediaPurgeFromEnv(env: Readonly<Record<string, string | undefined>>, fetcher?: typeof fetch): VercelMediaPurge | null {
  const token = env.VERCEL_PURGE_TOKEN?.trim();
  const project = env.VERCEL_PROJECT_ID?.trim();
  if (token === undefined || token === "" || project === undefined || project === "") return null;
  const team = env.VERCEL_ORG_ID?.trim();
  return new VercelMediaPurge({ token, project, team: team === undefined || team === "" ? null : team, ...(fetcher === undefined ? {} : { fetch: fetcher }) });
}
