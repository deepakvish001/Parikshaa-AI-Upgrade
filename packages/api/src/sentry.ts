import { randomBytes } from "node:crypto";

/**
 * Faults to Sentry (docs/OPERATIONS.md, "Sentry"), for whoever has to find them.
 *
 * What goes is what the server's own log already says at "error": the log is read line by line, and a line of that
 * level becomes an event. The log never holds an answer, an address, a token or an error's message, since a message can
 * quote the row it tripped on (observability.test.ts); and of a line only the fields named here are taken, so one a
 * future line adds stays here until it is named. The browser's faults come to `POST /client-errors`, are logged, and
 * go the same way: no page of ours talks to Sentry, and no learner's network address reaches it.
 *
 * Sentry's own SDK is not used: it takes errors whole, message and all, and would add some 25 KB to every page. What
 * is spoken here is its envelope, one event each, in the shape the SDK sends (11.30.0).
 *
 * Sending never holds up or fails anything: at most 30 events at once and one every two seconds after, and a pause when Sentry is
 * away or says to wait. What is not sent is still in the log.
 */

export interface SentrySettings {
  readonly dsn: string;
  /** Which server: the site's host, as in the alerts' subject. */
  readonly environment: string;
  /** The commit. */
  readonly release: string | null;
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

/** From the environment; null without `SENTRY_DSN`. */
export function sentryFromEnv(env: Readonly<Record<string, string | undefined>>, about: { readonly environment: string; readonly release: string | null }): SentrySettings | null {
  const dsn = (env["SENTRY_DSN"] ?? "").trim();
  if (dsn === "") return null;
  parseDsn(dsn);
  return { dsn, ...about };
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

/** Events at once, and a second after that. */
const BURST = 30;
const PER_SECOND = 0.5;
const PAUSE_MS = 60_000;

export class Sentry {
  readonly #settings: SentrySettings;
  readonly #to: ReturnType<typeof parseDsn>;
  readonly #fetch: typeof fetch;
  readonly #now: () => number;
  readonly #under = new Set<Promise<void>>();
  #tokens = BURST;
  #at: number;
  #pausedUntil = 0;

  constructor(settings: SentrySettings, options: { readonly fetch?: typeof fetch; readonly now?: () => number } = {}) {
    this.#settings = settings;
    this.#to = parseDsn(settings.dsn);
    this.#fetch = options.fetch ?? fetch;
    this.#now = options.now ?? Date.now;
    this.#at = this.#now();
  }

  /** A line of the log, as it is written. Never throws, never waits. */
  line(line: string): void {
    const event = eventOf(line, this.#settings);
    if (event === null || !this.#room()) return;
    const sending = this.#send(event).finally(() => this.#under.delete(sending));
    this.#under.add(sending);
  }

  /** When what is on its way has gone, or could not go. */
  async flush(): Promise<void> {
    await Promise.all(this.#under);
  }

  #room(): boolean {
    const now = this.#now();
    if (now < this.#pausedUntil) return false;
    this.#tokens = Math.min(BURST, this.#tokens + ((now - this.#at) / 1000) * PER_SECOND);
    this.#at = now;
    if (this.#tokens < 1) return false;
    this.#tokens -= 1;
    return true;
  }

  async #send(event: Record<string, unknown>): Promise<void> {
    const body = [{ event_id: event["event_id"], sent_at: new Date(this.#now()).toISOString() }, { type: "event" }, event].map((part) => JSON.stringify(part)).join("\n");
    try {
      const answer = await this.#fetch(this.#to.envelope, {
        method: "POST",
        headers: { "content-type": "application/x-sentry-envelope", "x-sentry-auth": `Sentry sentry_version=7, sentry_client=parikshaa/1.0, sentry_key=${this.#to.key}` },
        body,
        signal: AbortSignal.timeout(5000),
      });
      await answer.arrayBuffer().catch(() => undefined);
      if (answer.ok) return;
      const wait = Number(answer.headers.get("retry-after"));
      this.#pausedUntil = this.#now() + (Number.isFinite(wait) && wait > 0 ? Math.min(wait, 3600) * 1000 : PAUSE_MS);
    } catch {
      // Not logged: a line at "error" would come back here.
      this.#pausedUntil = this.#now() + PAUSE_MS;
    }
  }
}
