import type Anthropic from "@anthropic-ai/sdk";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { hostname } from "node:os";
import { gunzipSync } from "node:zlib";
import { pgliteExecutor } from "@parikshaa/store";
import { afterEach, describe, expect, it } from "vitest";
import * as sdk from "@sentry/node";
import { eventOf, framesOf, parseDsn, Sentry, sentryFromEnv, sentryOptions, tidySpan, warningOf, type SentryOut } from "./sentry.js";
import { freshDatabase, wire } from "./testing/harness.js";

const ABOUT = { environment: "staging.example.in", release: "deadbeef0" };
const line = (fields: Record<string, unknown>, level = 50) => `${JSON.stringify({ level, time: 1_798_674_271_178, pid: 1, hostname: "vm", ...fields })}\n`;
const STACK = "TypeError: Key (email)=(asha@example.in) already exists\n    at Practice.solve (file:///app/packages/api/dist/practice.js:12:34)\n    at async Object.<anonymous> (/app/node_modules/fastify/lib/x.js:5:6)\n    at node:internal/process/task_queues:88:21";

describe("what goes to Sentry of a log line", () => {
  it("nothing of a request, a warning, or what is no line of the log", () => {
    for (const none of [line({ msg: "request", route: "/x", status: 500 }, 30), line({ msg: "careful" }, 40), "Server listening\n", '{"level":50,"broken', ""]) expect(eventOf(none, ABOUT)).toBeNull();
  });

  it("a fault: its type, code, route and places, the oldest call first, and never its message", () => {
    const event = eventOf(line({ reqId: "r-1", method: "POST", route: "/practice/:site/submit", err: { type: "TypeError", code: "23505", stack: STACK, message: "asha@example.in" }, msg: "unhandled error" }), ABOUT)!;
    expect(event).toMatchObject({
      platform: "node",
      level: "error",
      environment: "staging.example.in",
      release: "deadbeef0",
      timestamp: 1_798_674_271.178,
      tags: { app: "api", route: "POST /practice/:site/submit", code: "23505" },
      extra: { reqId: "r-1" },
      exception: {
        values: [
          {
            type: "TypeError",
            value: "POST /practice/:site/submit (23505)",
            stacktrace: {
              frames: [
                { filename: "node:internal/process/task_queues", lineno: 88, colno: 21, in_app: false },
                { filename: "/app/node_modules/fastify/lib/x.js", function: "Object.<anonymous>", in_app: false },
                { filename: "/app/packages/api/dist/practice.js", function: "Practice.solve", lineno: 12, colno: 34, in_app: true },
              ],
            },
          },
        ],
      },
    });
    expect(event["event_id"]).toMatch(/^[0-9a-f]{32}$/);
    expect(event).not.toHaveProperty("fingerprint");
    expect(JSON.stringify(event)).not.toContain("asha@");
  });

  it("only the fields it names: what a line may hold beside them stays here", () => {
    const event = eventOf(line({ org: "acme-college", email: "asha@example.in", answer: "42", err: { type: "Error", detail: "asha@example.in" }, msg: "delivery tick failed" }), ABOUT);
    expect(JSON.stringify(event)).not.toMatch(/asha@|acme|42"|vm"/);
    expect(event).toMatchObject({ exception: { values: [{ type: "Error", value: "delivery tick failed" }] }, fingerprint: ["delivery tick failed", "Error", "", "", ""] });
  });

  it("the watch's own word that a part is down, each part apart", () => {
    const down = eventOf(line({ check: "judge", wrong: "It answered 503", msg: "ops: down" }), ABOUT);
    expect(down).toMatchObject({ message: { formatted: "ops: down" }, tags: { check: "judge" }, extra: { wrong: "It answered 503" }, fingerprint: ["ops: down", "", "", "judge", ""] });
    expect(eventOf(line({ msg: "the server stopped", err: { type: "Error" } }, 60), ABOUT)).toMatchObject({ level: "fatal" });
  });

  it("no place in a stack that is prose", () => {
    expect(framesOf("Error: at home (asha:1:2)\nat asha@example.in:1:2\n    at the end of the day")).toEqual([]);
  });
});

const SETTINGS = { dsn: "https://k@h.io/1", ...ABOUT, traces: 1, replay: false };

describe("a warning of the log", () => {
  it("goes to Sentry's logs by its own words and the fields it names, an error's kind and never its message", () => {
    const warned = warningOf(line({ msg: "database connection lost", ms: 12, email: "asha@example.in", err: { type: "Error", code: "57P01", message: "asha@example.in" } }, 40));
    expect(warned).toEqual({ message: "database connection lost", attributes: { ms: 12, "error.type": "Error", "error.code": "57P01" } });
    for (const none of [line({ msg: "request" }, 30), line({ msg: "x" }), '{"level":40,broken', ""]) expect(warningOf(none)).toBeNull();
  });
});

describe("what goes of a span", () => {
  const span = (name: string, attributes: Record<string, unknown>) => tidySpan({ name, attributes });

  it("a request: the route's pattern, never the address, the visitor or what they sent", () => {
    const told = span("GET /practice/demo/u/asha", {
      "sentry.op": "http.server", "http.request.method": "GET", "http.route": "/practice/:site/u/:name", "http.response.status_code": 200, "url.full": "http://x/u/asha", "url.path": "/u/asha",
      "url.query": "email=asha", "user_agent.original": "Asha", "client.address": "49.36.1.2", "network.peer.address": "49.36.1.2", "http.request.header.cookie": "asha", "server.address": "learn.example.in",
    });
    expect(told).toEqual({ name: "GET /practice/:site/u/:name", attributes: { "sentry.op": "http.server", "http.request.method": "GET", "http.route": "/practice/:site/u/:name", "http.response.status_code": 200 } });
    expect(span("GET /practice/demo/u/asha", { "sentry.op": "http.server", "http.request.method": "GET" }).name).toBe("GET (no route)");
  });

  it("a call to another server: its host; a statement: without a value written in it", () => {
    expect(span("GET https://x.supabase.co/asha.png?token=1", { "sentry.op": "http.client", "http.request.method": "GET", "server.address": "x.supabase.co", "url.full": "https://x.supabase.co/asha.png" })).toEqual({
      name: "GET x.supabase.co",
      attributes: { "sentry.op": "http.client", "http.request.method": "GET", "server.address": "x.supabase.co" },
    });
    const told = span("SELECT * FROM learners WHERE email = 'asha@example.in'", { "sentry.op": "db", "db.query.text": "SELECT *\n FROM learners WHERE email = 'asha''s@example.in' AND id = $1", "db.query.parameter.0": "asha" });
    expect(JSON.stringify(told)).not.toContain("asha");
    expect(told.attributes["db.query.text"]).toBe("SELECT * FROM learners WHERE email = '?' AND id = $1");
  });
});

describe("sending", () => {
  let server: Server | undefined;
  afterEach(async () => {
    await sdk.close(1000);
    await new Promise<void>((resolve) => (server === undefined ? resolve() : server.close(() => resolve())));
    server = undefined;
  });

  it("by Sentry's own SDK: the fault as chosen, the request's time, and nothing the SDK would take by itself", async () => {
    const got: { url: string; body: string }[] = [];
    server = createServer(async (req, res) => {
      const parts: Buffer[] = [];
      for await (const part of req) parts.push(part as Buffer);
      got.push({ url: req.url!, body: (req.headers["content-encoding"] === "gzip" ? gunzipSync(Buffer.concat(parts)) : Buffer.concat(parts)).toString() });
      res.end("{}");
    });
    await new Promise<void>((resolve) => server!.listen(0, "127.0.0.1", resolve));
    const settings = { ...SETTINGS, dsn: `http://abc123@127.0.0.1:${(server.address() as AddressInfo).port}/42` };
    sdk.init(sentryOptions(sdk, settings));
    const sentry = new Sentry(settings, sdk);
    const site = createServer((req, res) => {
      sentry.line(line({ msg: "unhandled error", method: "POST", route: "/x/:id", err: { type: "TypeError", stack: STACK } }));
      sentry.line(line({ msg: "mail is slow", ms: 9 }, 40));
      req.resume().on("end", () => res.end("ok"));
    });
    await new Promise<void>((resolve) => site.listen(0, "127.0.0.1", resolve));
    try {
      await (await fetch(`http://127.0.0.1:${(site.address() as AddressInfo).port}/x/asha?email=asha@example.in`, { method: "POST", body: "asha's answer", headers: { cookie: "s=asha", "user-agent": "AshaPhone", "x-forwarded-for": "49.36.1.2" } })).text();
      await sentry.flush();
    } finally {
      await new Promise((resolve) => site.close(resolve));
    }
    const all = got.map((one) => one.body).join("\n");
    expect(new Set(got.map((one) => one.url.split("?")[0]))).toEqual(new Set(["/api/42/envelope/"]));
    expect(all).not.toMatch(/asha|49\.36/i);
    expect(all).not.toContain(hostname());
    expect(all).toContain('"value":"POST /x/:id"');
    // Else Sentry takes a page's fault to be from whoever sent it: this server's address, one "user" for every learner.
    const events = all.split("\n").map((part) => JSON.parse(part) as Record<string, unknown>).filter((part) => "exception" in part);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ sdk: { name: "sentry.javascript.node", settings: { infer_ip: "never" } } });
    expect(all).toContain('"mail is slow"');
    expect(all).toContain('"name":"POST (no route)"');
  });

  it("a flood of faults is held to thirty, then one in two seconds", () => {
    let now = 0;
    const sent: unknown[] = [];
    const sentry = new Sentry(SETTINGS, { captureEvent: (event) => (sent.push(event), ""), flush: async () => true, logger: { warn: () => undefined } } satisfies SentryOut, () => now);
    const fault = line({ msg: "x", err: { type: "Error" } });
    for (let i = 0; i < 100; i += 1) sentry.line(fault);
    expect(sent).toHaveLength(30);
    now += 4000;
    for (let i = 0; i < 10; i += 1) sentry.line(fault);
    expect(sent).toHaveLength(32);
  });

  it("the settings: the address as Sentry shows it and a share of requests, or the server does not start; no address, and it is off", () => {
    expect(parseDsn("https://abc123@o1.ingest.de.sentry.io/42")).toEqual({ key: "abc123", project: "42", envelope: "https://o1.ingest.de.sentry.io/api/42/envelope/" });
    for (const wrong of ["sentry.io", "https://o1.ingest.sentry.io/42", "https://k@o1.ingest.sentry.io/", "https://k@o1.ingest.sentry.io/a", "ftp://k@h/1"]) expect(() => sentryFromEnv({ SENTRY_DSN: wrong }), wrong).toThrow("SENTRY_DSN should be");
    for (const wrong of ["2", "-1", "some"]) expect(() => sentryFromEnv({ SENTRY_DSN: "https://k@h.io/1", SENTRY_TRACES: wrong }), wrong).toThrow("SENTRY_TRACES should be");
    expect(sentryFromEnv({ SENTRY_DSN: " ", SENTRY_REPLAY: "on" })).toBeNull();
    // docker-compose passes what is not set as "".
    expect(sentryFromEnv({ SENTRY_DSN: "https://k@h.io/1", SENTRY_TRACES: "", SENTRY_REPLAY: "", GIT_SHA: "", PUBLIC_URL: "" })).toEqual({ dsn: "https://k@h.io/1", environment: "parikshaa", release: null, traces: 0.1, replay: false });
    expect(sentryFromEnv({ SENTRY_DSN: "https://k@h.io/1", SENTRY_TRACES: "0", SENTRY_REPLAY: "on", GIT_SHA: "deadbeef0", PUBLIC_URL: "https://staging.example.in/x" })).toEqual({ dsn: "https://k@h.io/1", ...ABOUT, traces: 0, replay: true });
  });
});

describe("POST /client-errors", () => {
  const frames = [{ fn: "solve", file: "/assets/LearnProblems-abc.js", line: 1, col: 2345 }, { file: "/assets/index-abc.js", line: 1, col: 9 }];
  const good = { app: "web", type: "TypeError", said: "Cannot read properties of undefined (reading 'title')", area: "practice/problems", browser: "Firefox 140", build: "0123456789abcdef", frames };

  it("logs a page's fault as an error, and from the log it is an event of the browser's", async () => {
    const db = await freshDatabase();
    const lines: string[] = [];
    const { app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, server: { log: { level: "info", stream: { write: (l) => void lines.push(l) } } } });
    const post = (payload: unknown, ip = "10.0.0.1") => app.inject({ method: "POST", url: "/api/client-errors", remoteAddress: ip, payload: payload as object });
    try {
      expect((await post(good)).statusCode).toBe(204);
      const [event] = lines.map((l) => eventOf(l, ABOUT)).filter((e) => e !== null);
      expect(event).toMatchObject({
        platform: "javascript",
        release: "0123456789abcdef",
        logger: "a page failed",
        tags: { app: "web", area: "practice/problems", browser: "Firefox 140" },
        exception: { values: [{ type: "TypeError", value: "Cannot read properties of undefined (reading 'title')" }] },
      });
      const places = (event as unknown as { exception: { values: { stacktrace: { frames: unknown[] } }[] } }).exception.values[0]!.stacktrace.frames;
      expect(places).toEqual([
        { filename: "/assets/index-abc.js", abs_path: "https://staging.example.in/assets/index-abc.js", lineno: 1, colno: 9, in_app: true },
        { filename: "/assets/LearnProblems-abc.js", abs_path: "https://staging.example.in/assets/LearnProblems-abc.js", function: "solve", lineno: 1, colno: 2345, in_app: true },
      ]);

      // Prose has no way in, by any field.
      const before = lines.filter((l) => l.includes("a page failed")).length;
      for (const wrong of [
        { ...good, said: "asha@example.in is not valid JSON" },
        { ...good, said: "Cannot read properties of undefined (reading 'asha rao')" },
        { ...good, area: "practice/Asha" },
        { ...good, area: "u/asha/9876543210" },
        { ...good, type: "asha@example.in" },
        { ...good, browser: "Asha's phone" },
        { ...good, build: "asha" },
        { ...good, frames: [] },
        { ...good, frames: [{ file: "/practice/demo/u/asha", line: 1, col: 1 }] },
        { ...good, frames: [{ fn: "asha@example.in", file: "/assets/a.js", line: 1, col: 1 }] },
        { ...good, note: "hello" },
        { ...good, frames: Array.from({ length: 13 }, () => frames[1]) },
      ])
        expect((await post(wrong, "10.0.0.2")).statusCode, JSON.stringify(wrong).slice(0, 80)).toBe(400);
      expect(lines.filter((l) => l.includes("a page failed"))).toHaveLength(before);
      expect(lines.join("")).not.toMatch(/asha/i);

      // One address cannot fill the log.
      for (let i = 0; i < 30; i += 1) expect((await post(good, "10.0.0.3")).statusCode).toBe(204);
      expect(lines.filter((l) => l.includes("a page failed"))).toHaveLength(before + 10);
    } finally {
      await app.close();
      await db.close();
    }
  });
});
