import type Anthropic from "@anthropic-ai/sdk";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { pgliteExecutor } from "@parikshaa/store";
import { afterEach, describe, expect, it } from "vitest";
import { readdress } from "./sentry-tunnel.js";
import { freshDatabase, wire } from "./testing/harness.js";

const DSN = "https://abc123@o1.ingest.de.sentry.io/42";
const envelope = (...parts: (Buffer | object)[]) => Buffer.concat(parts.flatMap((part) => [Buffer.isBuffer(part) ? part : Buffer.from(JSON.stringify(part)), Buffer.from("\n")]));
const HEAD = { event_id: "e1", sent_at: "x", dsn: "https://page@parikshaa.invalid/1", trace: { trace_id: "t", public_key: "page" }, note: "hello" };

describe("a page's envelope, addressed anew", () => {
  it("with our key, its parts byte for byte, a compressed one with newlines in it too", () => {
    const packed = Buffer.from([0x78, 0x9c, 0x0a, 0x00, 0xff, 0x0a, 0x0a, 0x01]);
    const items = envelope({ type: "event" }, { type: "x" }, { type: "replay_recording", length: packed.length }, packed);
    const out = readdress(Buffer.concat([envelope(HEAD), items]), DSN)!;
    const first = out.indexOf(0x0a);
    expect(JSON.parse(out.subarray(0, first).toString())).toEqual({ event_id: "e1", sent_at: expect.stringMatching(/^20/), dsn: DSN, trace: { trace_id: "t", public_key: "abc123" } });
    expect(out.subarray(first + 1).equals(items)).toBe(true);
  });

  it("nothing else: a kind no page sends, a length past its end, no parts, no envelope", () => {
    const wrong = [
      envelope(HEAD, { type: "attachment", length: 2 }, Buffer.from("ab")),
      envelope(HEAD, { type: "event" }, {}, { type: "log" }, {}),
      envelope(HEAD, { type: "event", length: 9999 }, {}),
      envelope(HEAD, { type: "event", length: -1 }, {}),
      envelope(HEAD, Buffer.from("prose")),
      envelope(HEAD),
      Buffer.from("prose"),
      Buffer.alloc(0),
    ];
    for (const one of wrong) expect(readdress(one, DSN), one.toString("latin1")).toBeNull();
  });
});

describe("/telemetry", () => {
  let sentry: Server | undefined;
  afterEach(() => new Promise<void>((resolve) => (sentry === undefined ? resolve() : sentry.close(() => resolve()))));

  it("says off and takes nothing without a DSN; with one says what is on, and passes a page's word on without who sent it", async () => {
    const got: { url: string; headers: Record<string, unknown>; body: string }[] = [];
    let answer: { status: number; headers: Record<string, string> } = { status: 200, headers: {} };
    sentry = createServer(async (req, res) => {
      const parts: Buffer[] = [];
      for await (const part of req) parts.push(part as Buffer);
      got.push({ url: req.url!, headers: req.headers, body: Buffer.concat(parts).toString() });
      res.writeHead(answer.status, answer.headers).end("{}");
    });
    await new Promise<void>((resolve) => sentry!.listen(0, "127.0.0.1", resolve));
    const db = await freshDatabase();
    const client = {} as unknown as Anthropic;
    const good = envelope(HEAD, { type: "event" }, { message: "x" });
    const headers = { "user-agent": "AshaPhone", cookie: "s=asha" };
    try {
      const { app: off } = await wire(pgliteExecutor(db), { client });
      expect((await off.inject("/api/telemetry")).json()).toEqual({ on: false, environment: "", traces: 0, replay: false });
      expect((await off.inject({ method: "POST", url: "/api/telemetry", payload: good })).statusCode).toBe(204);
      await off.close();
      expect(got).toEqual([]);

      const dsn = `http://abc123@127.0.0.1:${(sentry.address() as AddressInfo).port}/42`;
      const { app } = await wire(pgliteExecutor(db), { client, server: { telemetry: { dsn, environment: "staging.example.in", release: null, traces: 0.1, replay: true } } });
      try {
        const asked = await app.inject("/api/telemetry");
        expect(asked.json()).toEqual({ on: true, environment: "staging.example.in", traces: 0.1, replay: true });
        expect(asked.body).not.toContain("abc123");
        // As a browser sends a string, and as it sends bytes: with no type at all.
        for (const type of ["text/plain;charset=UTF-8", undefined])
          expect((await app.inject({ method: "POST", url: "/api/telemetry", remoteAddress: "49.36.1.2", headers: { ...headers, ...(type === undefined ? {} : { "content-type": type }) }, payload: good })).statusCode, String(type)).toBe(204);
        expect(got).toHaveLength(2);
        expect(got[1]!.url).toBe("/api/42/envelope/");
        expect(got[1]!.body).toContain(`"dsn":"${dsn}"`);
        expect(JSON.stringify(got)).not.toMatch(/asha|49\.36|parikshaa\.invalid/i);

        expect((await app.inject({ method: "POST", url: "/api/telemetry", headers, payload: Buffer.from("prose") })).statusCode).toBe(400);
        expect((await app.inject({ method: "POST", url: "/api/telemetry", headers, payload: Buffer.alloc(2 * 1024 * 1024 + 1) })).statusCode).toBe(413);

        // Sentry says wait: the page hears how long.
        answer = { status: 429, headers: { "retry-after": "60", "x-sentry-rate-limits": "60:replay:organization" } };
        const wait = await app.inject({ method: "POST", url: "/api/telemetry", headers, payload: good });
        expect([wait.statusCode, wait.headers["retry-after"], wait.headers["x-sentry-rate-limits"]]).toEqual([429, "60", "60:replay:organization"]);

        // One address cannot fill it.
        const before = got.length;
        const many = await Promise.all(Array.from({ length: 130 }, () => app.inject({ method: "POST", url: "/api/telemetry", remoteAddress: "10.0.0.9", payload: Buffer.from("prose") })));
        expect(many.filter((one) => one.statusCode === 429).length).toBeGreaterThan(20);
        expect(got).toHaveLength(before);
      } finally {
        await app.close();
      }
    } finally {
      await db.close();
    }
  });
});
