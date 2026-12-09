import { describe, expect, it } from "vitest";
import { SlotUnclean, type RunRequest, type RunResult } from "./execute.js";
import { buildRunnerServer } from "./server.js";

const TOKEN = "t".repeat(40);
const request: RunRequest = { language: "python", source: "print(1)", tests: [{ id: "t", input: "", expected: "1" }] };
const ok: RunResult = { compiled: true, tests: [{ id: "t", status: "passed", timeMs: 1, memoryKb: 1024, stdout: "1", stderr: "" }] };

describe("the runner service", () => {
  it("refuses a request without its token", async () => {
    const app = buildRunnerServer({ token: TOKEN, workRoot: "/tmp", slots: [], run: async () => ok });
    const res = await app.inject({ method: "POST", url: "/run", payload: request, headers: { authorization: "Bearer wrong" } });
    expect(res.statusCode).toBe(401);
  });

  it("refuses a language it does not know and limits beyond its ceiling", async () => {
    const app = buildRunnerServer({ token: TOKEN, workRoot: "/tmp", slots: [], run: async () => ok });
    const headers = { authorization: `Bearer ${TOKEN}` };
    expect((await app.inject({ method: "POST", url: "/run", headers, payload: { ...request, language: "cobol" } })).statusCode).toBe(400);
    expect(
      (await app.inject({ method: "POST", url: "/run", headers, payload: { ...request, limits: { timeMs: 60_000 } } })).statusCode,
    ).toBe(400);
  });

  it("takes a checker and a result marker, and refuses a checker it does not know", async () => {
    let seen: RunRequest | undefined;
    const app = buildRunnerServer({ token: TOKEN, workRoot: "/tmp", slots: [], run: async (r) => ((seen = r), ok) });
    const headers = { authorization: `Bearer ${TOKEN}` };
    const payload = { ...request, checker: { kind: "json", tolerance: 1e-6, unordered: "top" }, resultMarker: "\u001eRESULT" };
    expect((await app.inject({ method: "POST", url: "/run", headers, payload })).statusCode).toBe(200);
    expect(seen).toMatchObject({ checker: { kind: "json", unordered: "top" }, resultMarker: "\u001eRESULT" });
    const unknown = { ...request, checker: { kind: "regex", pattern: ".*" } };
    expect((await app.inject({ method: "POST", url: "/run", headers, payload: unknown })).statusCode).toBe(400);
  });

  it("gives each concurrent run its own slot, never two at once", async () => {
    const inUse = new Set<number>();
    let overlap = false;
    const app = buildRunnerServer({
      token: TOKEN,
      workRoot: "/tmp",
      slots: [
        { uid: 1, gid: 1 },
        { uid: 2, gid: 2 },
      ],
      run: async (_request, options) => {
        const uid = options.slot!.uid;
        if (inUse.has(uid)) overlap = true;
        inUse.add(uid);
        await new Promise((r) => setTimeout(r, 20));
        inUse.delete(uid);
        return ok;
      },
    });
    const headers = { authorization: `Bearer ${TOKEN}` };
    const results = await Promise.all(
      Array.from({ length: 6 }, () => app.inject({ method: "POST", url: "/run", headers, payload: request })),
    );
    expect(results.every((r) => r.statusCode === 200)).toBe(true);
    expect(overlap).toBe(false);
  });

  // Staging, 1 Dec 2026: the last slot freed was the next one taken, so one slot that could not be cleaned (every
  // run there ended "survived cleanup") failed nearly every request that came one at a time, an import's.
  it("hands out its slots in turn, takes one it could not clean out of service, and answers 503 once none is left", async () => {
    const used: number[] = [];
    const unclean = new Set<number>([1]);
    const app = buildRunnerServer({
      token: TOKEN,
      workRoot: "/tmp",
      slots: [1, 2, 3].map((uid) => ({ uid, gid: uid })),
      run: async (_request, options) => {
        const uid = options.slot!.uid;
        used.push(uid);
        if (unclean.has(uid)) throw new SlotUnclean(uid);
        return ok;
      },
    });
    const headers = { authorization: `Bearer ${TOKEN}` };
    const send = async () => {
      const res = await app.inject({ method: "POST", url: "/run", headers, payload: request });
      return { status: res.statusCode, body: res.json() as { message?: string; error?: string } };
    };
    // One after another, as an import's: slot 1 fails once and is out; the others take turns.
    const first = await send();
    expect(first.status).toBe(500);
    expect(first.body.message).toContain("Processes of uid 1 survived cleanup");
    for (let i = 0; i < 4; i++) expect((await send()).status).toBe(200);
    expect(used).toEqual([1, 2, 3, 2, 3]);
    expect((await app.inject({ method: "GET", url: "/health" })).json()).toMatchObject({ ok: true, unclean: 1 });
    // The other two go the same way: the runner then says it has no slot, and its health check fails.
    unclean.add(2).add(3);
    expect((await send()).status).toBe(500);
    expect((await send()).status).toBe(500);
    const none = await send();
    expect(none).toEqual({ status: 503, body: { error: "no_clean_slot", message: expect.stringContaining("restart the runner") } });
    expect(used).toEqual([1, 2, 3, 2, 3, 2, 3]);
    const health = await app.inject({ method: "GET", url: "/health" });
    expect(health.statusCode).toBe(503);
    expect(health.json()).toMatchObject({ ok: false, unclean: 3 });
  });

  it("refuses the requests waiting for a slot once the last one is taken out of service", async () => {
    let fail!: () => void;
    const gate = new Promise<void>((_, reject) => (fail = () => reject(new SlotUnclean(1))));
    const app = buildRunnerServer({ token: TOKEN, workRoot: "/tmp", slots: [{ uid: 1, gid: 1 }], run: () => gate.then(() => ok) });
    const headers = { authorization: `Bearer ${TOKEN}` };
    const first = app.inject({ method: "POST", url: "/run", headers, payload: request });
    await new Promise((r) => setTimeout(r, 20));
    const second = app.inject({ method: "POST", url: "/run", headers, payload: request });
    await new Promise((r) => setTimeout(r, 20));
    fail();
    expect((await first).statusCode).toBe(500);
    expect((await second).statusCode).toBe(503);
  });

  it("answers busy rather than queueing without end", async () => {
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const app = buildRunnerServer({
      token: TOKEN,
      workRoot: "/tmp",
      slots: [{ uid: 1, gid: 1 }],
      maxQueue: 1,
      run: async () => {
        await gate;
        return ok;
      },
    });
    const headers = { authorization: `Bearer ${TOKEN}` };
    const first = app.inject({ method: "POST", url: "/run", headers, payload: request });
    const second = app.inject({ method: "POST", url: "/run", headers, payload: request });
    await new Promise((r) => setTimeout(r, 20));
    const third = await app.inject({ method: "POST", url: "/run", headers, payload: request });
    expect(third.statusCode).toBe(503);
    release();
    expect((await first).statusCode).toBe(200);
    expect((await second).statusCode).toBe(200);
  });
});

describe("the runner service's stop rule", () => {
  const headers = { authorization: `Bearer ${TOKEN}` };
  const many = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `t${i}`, input: "", expected: "1" }));

  it("takes more than 100 tests only with a time to stop at, and passes the rule on", async () => {
    let seen: RunRequest | undefined;
    const app = buildRunnerServer({ token: TOKEN, workRoot: "/tmp", slots: [], run: async (r) => ((seen = r), ok) });
    expect((await app.inject({ method: "POST", url: "/run", headers, payload: { ...request, tests: many(101) } })).statusCode).toBe(400);
    expect((await app.inject({ method: "POST", url: "/run", headers, payload: { ...request, tests: many(101), stop: { afterFailures: 1 } } })).statusCode).toBe(400);
    const payload = { ...request, tests: many(1000), stop: { afterFailures: 1, groups: [{ from: 1, to: 500 }], wallMs: 20_000 } };
    expect((await app.inject({ method: "POST", url: "/run", headers, payload })).statusCode).toBe(200);
    expect(seen?.stop).toEqual(payload.stop);
    expect(seen?.tests.length).toBe(1000);
    expect((await app.inject({ method: "POST", url: "/run", headers, payload: { ...payload, stop: { wallMs: 600_000 } } })).statusCode).toBe(400);
  });
});
