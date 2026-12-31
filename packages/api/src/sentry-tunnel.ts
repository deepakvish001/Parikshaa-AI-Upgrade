import type { FastifyBaseLogger, FastifyInstance, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { RateLimiter, type RateLimit } from "./rate-limit.js";
import { parseDsn, type SentrySettings } from "./sentry.js";

/**
 * What our pages' Sentry (packages/brand/src/watch.ts) sends, passed on by this server. The page knows neither where it
 * goes nor the key: it writes to this address, and the key is put in here. So the pages' policy stays "connect to
 * this site alone", an ad blocker hides nothing, and Sentry sees this server's network address, never a learner's.
 *
 * Open to anyone, as a page may break before anyone signs in. Hence: only the kinds of thing our pages send, 2 MB at
 * most, so many a second for one address and for all together, and nothing of it is read, kept or logged here.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression<RawServerDefault>, RawReplyDefaultExpression<RawServerDefault>, FastifyBaseLogger, ZodTypeProvider>;

/** A fault, times, a recording and what was left out. Not logs, files, check-ins or feedback, which no page of ours sends. */
const KINDS = new Set(["event", "transaction", "span", "client_report", "replay_event", "replay_recording"]);
const MOST_BYTES = 2 * 1024 * 1024;
/** A college's learners can share one address. */
const EACH: RateLimit = { perSecond: 5, burst: 100 };
const ALL: RateLimit = { perSecond: 40, burst: 400 };

const NEWLINE = 0x0a;
const parsed = (bytes: Buffer): Record<string, unknown> | null => {
  try {
    const value: unknown = JSON.parse(bytes.toString("utf8"));
    return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
};

/**
 * The envelope as it goes on, addressed with our key; null when it is not one, or holds a kind we do not send. Its
 * parts go byte for byte: a recording is compressed.
 */
export function readdress(envelope: Buffer, dsn: string): Buffer | null {
  const { key } = parseDsn(dsn);
  const lineEnd = (from: number) => {
    const at = envelope.indexOf(NEWLINE, from);
    return at === -1 ? envelope.length : at;
  };
  const first = lineEnd(0);
  const header = parsed(envelope.subarray(0, first));
  if (header === null) return null;
  let at = first + 1;
  let items = 0;
  while (at < envelope.length) {
    const end = lineEnd(at);
    if (end === at) {
      at += 1;
      continue;
    }
    const item = parsed(envelope.subarray(at, end));
    if (item === null || typeof item["type"] !== "string" || !KINDS.has(item["type"])) return null;
    const length = item["length"];
    if (length !== undefined && !(typeof length === "number" && Number.isInteger(length) && length >= 0)) return null;
    const until = length === undefined ? lineEnd(end + 1) : end + 1 + length;
    if (until > envelope.length) return null;
    at = until + 1;
    items += 1;
  }
  if (items === 0) return null;
  const trace = header["trace"];
  const readdressed = {
    ...(typeof header["event_id"] === "string" ? { event_id: header["event_id"] } : {}),
    sent_at: new Date().toISOString(),
    dsn,
    ...(typeof header["sdk"] === "object" ? { sdk: header["sdk"] } : {}),
    ...(typeof trace === "object" && trace !== null ? { trace: { ...trace, public_key: key } } : {}),
  };
  return Buffer.concat([Buffer.from(`${JSON.stringify(readdressed)}\n`), envelope.subarray(first + 1)]);
}

export interface TunnelOptions {
  readonly settings: SentrySettings | null;
  readonly fetch?: typeof fetch;
  readonly each?: RateLimit;
}

export function registerTelemetryRoutes(routes: Routes, options: TunnelOptions): void {
  const { settings } = options;
  const each = new RateLimiter(options.each ?? EACH);
  const all = new RateLimiter(ALL);
  const send = options.fetch ?? fetch;

  routes.get(
    "/telemetry",
    {
      schema: {
        tags: ["Institution"],
        summary: "Whether our pages watch themselves",
        description: "Open. Asked by our pages once they are drawn: whether faults and slow pages go to Sentry (by POST here), the share of visits timed, and whether Learn's pages may keep the minute before a fault as a recording with every word covered.",
        security: [],
        response: { 200: z.object({ on: z.boolean(), environment: z.string(), traces: z.number(), replay: z.boolean() }) },
      },
    },
    async (_request, reply) =>
      reply
        .header("cache-control", "public, max-age=300")
        .send(settings === null ? { on: false, environment: "", traces: 0, replay: false } : { on: true, environment: settings.environment, traces: settings.traces, replay: settings.replay }),
  );

  void routes.register(async (raw) => {
    // The SDK's envelope: lines of JSON with a compressed part between them, sent with any type or none.
    raw.removeAllContentTypeParsers();
    raw.addContentTypeParser("*", { parseAs: "buffer", bodyLimit: MOST_BYTES }, (_request, body, done) => done(null, body));
    raw.withTypeProvider<ZodTypeProvider>().post(
      "/telemetry",
      {
        bodyLimit: MOST_BYTES,
        schema: {
          tags: ["Institution"],
          summary: "What a page's Sentry sends",
          description: "Open. Sentry's envelope from our own pages, passed on with our key: a fault, times, a recording. 204 when it went or Sentry is off, 400 for anything else, 429 with Retry-After when there was too much.",
          security: [],
          response: { 204: z.null(), 400: z.null(), 429: z.null() },
        },
      },
      async (request, reply) => {
        if (settings === null) return reply.code(204).send(null);
        const allowed = each.take(request.ip);
        const room = allowed.ok ? all.take("all") : allowed;
        if (!room.ok) return reply.code(429).header("retry-after", String(room.retryAfterSeconds)).send(null);
        const envelope = Buffer.isBuffer(request.body) ? readdress(request.body, settings.dsn) : null;
        if (envelope === null) return reply.code(400).send(null);
        try {
          const answer = await send(parseDsn(settings.dsn).envelope, {
            method: "POST",
            headers: { "content-type": "application/x-sentry-envelope" },
            body: new Uint8Array(envelope),
            signal: AbortSignal.timeout(8000),
          });
          await answer.arrayBuffer().catch(() => undefined);
          // The page's SDK waits as long as Sentry asks, for each kind apart.
          for (const name of ["retry-after", "x-sentry-rate-limits"]) {
            const value = answer.headers.get(name);
            if (value !== null) reply.header(name, value);
          }
          if (answer.status === 429) return reply.code(429).send(null);
        } catch {
          // Away: the page is told nothing is wrong, for nothing it can do would help. Not logged as a fault: it would go the same way.
          request.log.info("telemetry not passed on");
        }
        return reply.code(204).send(null);
      },
    );
  });
}
