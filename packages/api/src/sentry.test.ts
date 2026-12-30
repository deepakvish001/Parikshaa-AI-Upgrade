import type Anthropic from "@anthropic-ai/sdk";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { pgliteExecutor } from "@parikshaa/store";
import { afterEach, describe, expect, it } from "vitest";
import { eventOf, framesOf, parseDsn, Sentry, sentryFromEnv } from "./sentry.js";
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

describe("sending", () => {
  let server: Server | undefined;
  afterEach(() => new Promise<void>((resolve) => (server === undefined ? resolve() : server.close(() => resolve()))));

  it("is Sentry's envelope, at the project's address, with its key", async () => {
    const got: { url: string; auth: string; body: string }[] = [];
    server = createServer(async (req, res) => {
      const parts: Buffer[] = [];
      for await (const part of req) parts.push(part as Buffer);
      got.push({ url: req.url!, auth: String(req.headers["x-sentry-auth"]), body: Buffer.concat(parts).toString() });
      res.end("{}");
    });
    await new Promise<void>((resolve) => server!.listen(0, "127.0.0.1", resolve));
    const sentry = new Sentry({ dsn: `http://abc123@127.0.0.1:${(server.address() as AddressInfo).port}/42`, ...ABOUT });
    sentry.line(line({ msg: "request" }, 30));
    sentry.line(line({ msg: "ops: down", check: "disk" }));
    await sentry.flush();
    expect(got).toHaveLength(1);
    expect(got[0]).toMatchObject({ url: "/api/42/envelope/", auth: "Sentry sentry_version=7, sentry_client=parikshaa/1.0, sentry_key=abc123" });
    const [head, item, event, ...rest] = got[0]!.body.split("\n").map((part) => JSON.parse(part));
    expect(rest).toEqual([]);
    expect(item).toEqual({ type: "event" });
    expect(head.event_id).toBe(event.event_id);
    expect(event.tags.check).toBe("disk");
  });

  it("a flood is held to thirty, then one in two seconds; and Sentry away, or saying wait, is left alone a while", async () => {
    let now = 0;
    let answer: () => Promise<Response> = async () => new Response("{}");
    let asked = 0;
    const sentry = new Sentry({ dsn: "https://k@o1.ingest.sentry.io/1", ...ABOUT }, { now: () => now, fetch: (async () => ((asked += 1), answer())) as unknown as typeof fetch });
    const fault = line({ msg: "x", err: { type: "Error" } });
    for (let i = 0; i < 100; i += 1) sentry.line(fault);
    await sentry.flush();
    expect(asked).toBe(30);
    now += 4000;
    for (let i = 0; i < 10; i += 1) sentry.line(fault);
    await sentry.flush();
    expect(asked).toBe(32);

    now += 60_000;
    answer = async () => new Response("", { status: 429, headers: { "retry-after": "120" } });
    sentry.line(fault);
    await sentry.flush();
    now += 119_000;
    sentry.line(fault);
    expect(asked).toBe(33);
    now += 2000;
    answer = () => Promise.reject(new Error("no network"));
    sentry.line(fault);
    await sentry.flush();
    sentry.line(fault);
    expect(asked).toBe(34);
  });

  it("the address: as Sentry shows it, or the server does not start; none, and nothing is sent", () => {
    expect(parseDsn("https://abc123@o1.ingest.de.sentry.io/42")).toEqual({ key: "abc123", project: "42", envelope: "https://o1.ingest.de.sentry.io/api/42/envelope/" });
    for (const wrong of ["sentry.io", "https://o1.ingest.sentry.io/42", "https://k@o1.ingest.sentry.io/", "https://k@o1.ingest.sentry.io/a", "ftp://k@h/1"]) expect(() => sentryFromEnv({ SENTRY_DSN: wrong }, ABOUT), wrong).toThrow("SENTRY_DSN should be");
    expect(sentryFromEnv({ SENTRY_DSN: " " }, ABOUT)).toBeNull();
    expect(sentryFromEnv({ SENTRY_DSN: "https://k@h.io/1" }, ABOUT)).toEqual({ dsn: "https://k@h.io/1", ...ABOUT });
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
