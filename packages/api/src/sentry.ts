import { randomBytes } from "node:crypto";
import type * as Sdk from "@sentry/node";
import type { ExhaustiveDataCollection, NodeOptions } from "@sentry/node";

/**
 * Faults, slow requests and warnings to Sentry (docs/OPERATIONS.md, "Sentry"), for whoever has to find them.
 *
 * Faults are what the server's own log already says at "error": the log is read line by line, and a line of that level
 * becomes an event. The log never holds an answer, an address, a token or an error's message, since a message can
 * quote the row it tripped on (observability.test.ts); and of a line only the fields named here are taken, so one a
 * future line adds stays here until it is named. A line at "warn" goes the same way, to Sentry's logs.
 *
 * Sentry's SDK (11.30.0) carries them, and times each request and what it asked of the database and of others. Left to
 * itself it takes an error whole, message and all, with the visitor's address, cookies, headers and what they sent. So:
 * every kind of data it gathers by itself is off ({@link NOTHING}; a kind a later version adds fails the typecheck
 * until someone decides), the parts of it that catch errors are left out, and of a span only what {@link KEPT} names
 * goes, under a name with no address in it.
 *
 * The browser's own: sentry-tunnel.ts. No page of ours talks to Sentry, and no learner's network address reaches it.
 *
 * Without SENTRY_DSN the SDK is not even loaded.
 */

export interface SentrySettings {
  readonly dsn: string;
  /** Which server: the site's host, as in the alerts' subject. */
  readonly environment: string;
  /** The commit. */
  readonly release: string | null;
  /** The share of requests timed, 0 to 1. */
  readonly traces: number;
  /** Whether Learn's pages may keep the minute before a fault as a recording, every word and picture in it covered. */
  readonly replay: boolean;
}

/** `https://<public key>@<host>/<project>`. */
export function parseDsn(dsn: string): { readonly key: string; readonly project: string; readonly envelope: string } {
  let url: URL | null = null;
  try {
    url = new URL(dsn);
  } catch {
    // Said below, the same as any other shape that is not one.
  }
  const project = url?.pathname.slice(1) ?? "";
  if (url === null || !/^https?:$/.test(url.protocol) || !/^[0-9a-z]+$/i.test(url.username) || !/^\d+$/.test(project)) {
    throw new Error("SENTRY_DSN should be https://KEY@HOST/PROJECT, as Sentry shows it under the project's Client Keys");
  }
  return { key: url.username, project, envelope: `${url.protocol}//${url.host}/api/${project}/envelope/` };
}

/**
 * From the environment; null without `SENTRY_DSN`. `SENTRY_TRACES` is the share of requests timed ("0.1" unless set;
 * "0" times none), and `SENTRY_REPLAY=on` lets Learn's pages record.
 */
export function sentryFromEnv(env: Readonly<Record<string, string | undefined>>): SentrySettings | null {
  const dsn = (env["SENTRY_DSN"] ?? "").trim();
  if (dsn === "") return null;
  parseDsn(dsn);
  const traces = Number((env["SENTRY_TRACES"] ?? "").trim() || "0.1");
  if (!(traces >= 0 && traces <= 1)) throw new Error("SENTRY_TRACES should be a share of requests, from 0 to 1");
  const place = env["PUBLIC_URL"] ?? "";
  const sha = (env["GIT_SHA"] ?? "").trim();
  return {
    dsn,
    environment: (URL.canParse(place) ? new URL(place).host : "") || "parikshaa",
    release: /^[0-9a-f]{7,40}$/.test(sha) ? sha : null,
    traces,
    replay: (env["SENTRY_REPLAY"] ?? "").trim() === "on",
  };
}

interface Frame {
  readonly filename: string;
  readonly abs_path?: string;
  readonly function?: string;
  readonly lineno: number;
  readonly colno: number;
  readonly in_app: boolean;
}

/** The places in a Node stack, Sentry's way round (the oldest call first). Only lines that are a place: never the message above them. */
export function framesOf(stack: string): Frame[] {
  const frames: Frame[] = [];
  for (const line of stack.split("\n")) {
    const found = /^\s+at (?:async )?(?:([^()]{1,120}) \()?((?:file:\/\/)?[^\s()]{1,300}):(\d+):(\d+)\)?$/.exec(line);
    if (found === null) continue;
    const filename = found[2]!.replace(/^file:\/\//, "");
    frames.push({
      filename,
      ...(found[1] === undefined ? {} : { function: found[1] }),
      lineno: Number(found[3]),
      colno: Number(found[4]),
      in_app: !filename.startsWith("node:") && !filename.includes("node_modules"),
    });
  }
  return frames.reverse();
}

const text = (value: unknown, max = 200): string | undefined => (typeof value === "string" && value !== "" ? value.slice(0, max) : undefined);
const record = (value: unknown): Readonly<Record<string, unknown>> => (typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {});

/** An event of a log line at "error" or worse; null for any other. */
export function eventOf(line: string, settings: Pick<SentrySettings, "environment" | "release">): Record<string, unknown> | null {
  // Most lines are requests: told apart before anything is parsed.
  if (!/^\{"level":(?:50|60),/.test(line)) return null;
  let entry: Readonly<Record<string, unknown>>;
  try {
    entry = record(JSON.parse(line));
  } catch {
    return null;
  }
  const err = record(entry["err"]);
  const model = record(entry["model"]);
  const msg = text(entry["msg"]) ?? "error";
  const type = text(err["type"]);
  const code = text(err["code"], 60);
  const route = [text(entry["method"], 10), text(entry["route"])].filter((part) => part !== undefined).join(" ");
  const browser = entry["app"] === "web" || entry["app"] === "console" ? entry["app"] : undefined;
  const tags = Object.fromEntries(
    Object.entries({
      app: browser ?? "api",
      route: route === "" ? undefined : route,
      code,
      check: text(entry["check"], 40),
      area: text(entry["area"], 60),
      browser: text(entry["browser"], 40),
      failure: text(model["failure"], 60),
    }).filter((tag): tag is [string, string] => tag[1] !== undefined),
  );
  const said = browser === undefined ? undefined : text(err["said"], 160);
  const frames = browser === undefined ? framesOf(typeof err["stack"] === "string" ? err["stack"] : "") : browserFrames(err["frames"], settings.environment);
  const what = type === undefined ? { message: { formatted: msg } } : {
    exception: {
      values: [{ type, value: said ?? [route === "" ? msg : route, ...(code === undefined ? [] : [`(${code})`])].join(" "), ...(frames.length === 0 ? {} : { stacktrace: { frames } }) }],
    },
  };
  const at = Number(entry["time"]);
  return {
    event_id: randomBytes(16).toString("hex"),
    timestamp: (Number.isFinite(at) ? at : Date.now()) / 1000,
    platform: browser === undefined ? "node" : "javascript",
    level: entry["level"] === 60 ? "fatal" : "error",
    environment: settings.environment,
    ...release(text(entry["build"], 64) ?? settings.release),
    logger: msg,
    tags,
    // The log line this came from: `reqId` finds it.
    extra: Object.fromEntries(Object.entries({ reqId: text(entry["reqId"]), wrong: text(entry["wrong"], 300) }).filter(([, v]) => v !== undefined)),
    // Without a place to group by, what was said and of which part.
    ...(frames.length > 0 ? {} : { fingerprint: [msg, type ?? "", code ?? "", tags["check"] ?? "", tags["failure"] ?? ""] }),
    ...what,
  };
}

const release = (value: string | null) => (value === null ? {} : { release: value });

/** The browser's places as the route took them (client-errors.ts), addressed as the page knew them. */
function browserFrames(value: unknown, host: string): Frame[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((one) => {
      const { fn, file, line, col } = record(one);
      return { filename: String(file), abs_path: `https://${host}${String(file)}`, ...(typeof fn === "string" ? { function: fn } : {}), lineno: Number(line), colno: Number(col), in_app: true };
    })
    .reverse();
}

/** The fields of a log line that may go, as eventOf takes them for an error: a number or a short word each. */
const LOGGED = ["method", "route", "status", "ms", "check", "area", "count", "app"] as const;

/** A line at "warn": its own words, and of its fields those above, its error's type and code. Null for any other line. */
export function warningOf(line: string): { readonly message: string; readonly attributes: Record<string, string | number> } | null {
  if (!line.startsWith('{"level":40,')) return null;
  let entry: Readonly<Record<string, unknown>>;
  try {
    entry = record(JSON.parse(line));
  } catch {
    return null;
  }
  const err = record(entry["err"]);
  const attributes: Record<string, string | number> = {};
  const put = (name: string, value: unknown) => {
    const kept = typeof value === "number" && Number.isFinite(value) ? value : text(value, 120);
    if (kept !== undefined) attributes[name] = kept;
  };
  for (const name of LOGGED) put(name, entry[name]);
  put("error.type", err["type"]);
  put("error.code", err["code"]);
  put("reqId", entry["reqId"]);
  return { message: text(entry["msg"]) ?? "warning", attributes };
}

/** Nothing the SDK gathers by itself but the lines of our own code round a fault. */
const NOTHING = {
  userInfo: false,
  cookies: false,
  httpHeaders: { request: false, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  hostName: false,
  stackFrameVariables: false,
  frameContextLines: 5,
} satisfies ExhaustiveDataCollection;

/** What a span may say: which kind, how it went, the route's pattern, the statement without its values, the model and its counts. */
const KEPT =
  /^(?:sentry\.(?:op|origin|source|sample_rate|kind|segment\.(?:name\.source|id)|sdk\.(?:name|version)|trace\.status|release|environment)|http\.(?:request\.method|response\.status_code|route)|server\.address|error\.type|db\.(?:system(?:\.name)?|operation(?:\.name)?|collection\.name|query\.(?:text|summary)|response\.status_code)|gen_ai\.(?:operation\.name|system|provider\.name|request\.model|response\.model|usage\.[a-z_.]+))$/;

interface SpanPart {
  name: string;
  attributes: Record<string, unknown>;
}

/** An SQL statement of ours holds `$1` where a value goes. One written into it is taken out all the same. */
const withoutValues = (sql: string) => sql.replace(/'(?:[^']|'')*'/g, "'?'").replace(/\s+/g, " ").slice(0, 2000);

/** A span as it goes: named by the route's pattern, the statement's gist or the other server's host; never by an address. */
export function tidySpan<S extends SpanPart>(span: S): S {
  const was = span.attributes;
  const attributes = Object.fromEntries(Object.entries(was).filter(([name]) => KEPT.test(name)));
  if (typeof was["db.query.text"] === "string") attributes["db.query.text"] = withoutValues(was["db.query.text"]);
  const op = String(was["sentry.op"] ?? "");
  const method = text(was["http.request.method"], 10) ?? "HTTP";
  let name = span.name;
  if (op.startsWith("http.server")) {
    name = `${method} ${text(was["http.route"]) ?? "(no route)"}`;
    delete attributes["server.address"];
  } else if (op.startsWith("http")) name = `${method} ${text(was["server.address"]) ?? "elsewhere"}`;
  else if (op.startsWith("db")) name = withoutValues(span.name).slice(0, 200);
  return { ...span, name, attributes };
}

/** What goes with a fault besides what {@link eventOf} chose: the runtime and the trace it was in. `transaction` is the request's address, name and all; the tag `route` says its pattern. */
export function tidyEvent<E extends object>(event: E): E {
  const { request: _r, user: _u, server_name: _s, breadcrumbs: _b, modules: _m, transaction: _t, sdk, ...rest } = event as Record<string, unknown>;
  // Sentry puts the sender's address on a browser's fault unless told not to: here that is this server's, on everyone's.
  return { ...rest, sdk: { ...record(sdk), settings: { infer_ip: "never" } } } as unknown as E;
}

/** Asked every few seconds by machines, or a stream open for minutes: not timed. */
const UNTIMED = /^\/(?:api\/)?(?:health(?:\/|$)|telemetry$|client-errors$)|\.(?:js|css|woff2?|png|svg|ico|webp|json|webmanifest|map|wasm)(?:\?|$)/;

export function sentryOptions(sdk: typeof Sdk, settings: SentrySettings): NodeOptions {
  const { envelope } = parseDsn(settings.dsn);
  return {
    dsn: settings.dsn,
    environment: settings.environment,
    ...(settings.release === null ? {} : { release: settings.release }),
    dataCollection: NOTHING,
    // Only what is named: the SDK's own set also takes uncaught errors whole, the console's lines and what a visitor sent.
    defaultIntegrations: false,
    integrations: [
      sdk.httpIntegration({ sessions: false, breadcrumbs: false, tracePropagation: false, ignoreRequestBody: () => true, ignoreIncomingRequests: (url) => UNTIMED.test(url) }),
      // What the pages send on through here (sentry-tunnel.ts) is not work of ours to time.
      sdk.nativeNodeFetchIntegration({ breadcrumbs: false, tracePropagation: false, ignoreOutgoingRequests: (url) => url.startsWith(envelope) }),
      sdk.fastifyIntegration({ shouldHandleError: () => false }),
      sdk.postgresIntegration(),
      sdk.anthropicAIIntegration({ recordInputs: false, recordOutputs: false }),
      sdk.contextLinesIntegration(),
      sdk.nodeContextIntegration({ app: false, os: true, device: false, culture: false, cloudResource: false }),
    ],
    maxBreadcrumbs: 0,
    // Our own trace never leaves with a call to someone else's server.
    tracePropagationTargets: [],
    // Many to every request, and none says anything: our own hooks, a connection taken, a transaction's ends.
    ignoreSpans: [{ op: "middleware" }, /^pg(?:-pool)?\.connect$/, /^(?:BEGIN|COMMIT|ROLLBACK)\b/i],
    tracesSampler: ({ inheritOrSampleWith }) => inheritOrSampleWith(settings.traces),
    beforeSend: (event) => tidyEvent(event),
    beforeSendSpan: (span) => tidySpan(span),
  };
}

/** Events at once, and a second after that. A fault that repeats is told by its first few; the log has them all. */
const BURST = 30;
const PER_SECOND = 0.5;

/** So many tokens at once, and so many more each second. */
class Bucket {
  readonly #most: number;
  readonly #perSecond: number;
  readonly #now: () => number;
  #tokens: number;
  #at: number;
  constructor(most: number, perSecond: number, now: () => number) {
    this.#most = most;
    this.#perSecond = perSecond;
    this.#now = now;
    this.#tokens = most;
    this.#at = now();
  }
  take(): boolean {
    const now = this.#now();
    this.#tokens = Math.min(this.#most, this.#tokens + ((now - this.#at) / 1000) * this.#perSecond);
    this.#at = now;
    if (this.#tokens < 1) return false;
    this.#tokens -= 1;
    return true;
  }
}

/** The part of the SDK the log's lines go through. */
export type SentryOut = Pick<typeof Sdk, "captureEvent" | "flush"> & { readonly logger: Pick<typeof Sdk.logger, "warn"> };

export class Sentry {
  readonly settings: SentrySettings;
  readonly #out: SentryOut;
  readonly #events: Bucket;
  readonly #warnings: Bucket;

  constructor(settings: SentrySettings, out: SentryOut, now: () => number = Date.now) {
    this.settings = settings;
    this.#out = out;
    this.#events = new Bucket(BURST, PER_SECOND, now);
    this.#warnings = new Bucket(BURST * 4, PER_SECOND * 4, now);
  }

  /** A line of the log, as it is written. Never throws, never waits. */
  line(line: string): void {
    const event = eventOf(line, this.settings);
    if (event !== null) {
      if (this.#events.take()) this.#out.captureEvent(event as Parameters<SentryOut["captureEvent"]>[0]);
      return;
    }
    const warning = warningOf(line);
    if (warning !== null && this.#warnings.take()) this.#out.logger.warn(warning.message, warning.attributes);
  }

  /** When what is on its way has gone, or could not go within three seconds. */
  async flush(): Promise<void> {
    await this.#out.flush(3000);
  }
}

let started: Sentry | null = null;

/**
 * Starts the SDK where `SENTRY_DSN` says so. From instrument.ts, before the server's own code is loaded: what it times
 * (Fastify, Postgres) it has to see arrive.
 */
export async function startSentry(env: Readonly<Record<string, string | undefined>>): Promise<Sentry | null> {
  const settings = sentryFromEnv(env);
  if (settings === null || started !== null) return started;
  const sdk = await import("@sentry/node");
  sdk.init(sentryOptions(sdk, settings));
  started = new Sentry(settings, sdk);
  return started;
}
