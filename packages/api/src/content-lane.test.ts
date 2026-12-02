import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { orgId } from "@parikshaa/core";
import { RunnerTimedOut, RunnerUnavailable, type RunRequest, type RunResult } from "@parikshaa/runner";
import { ContentStore, PracticeStore, PrepStore, pgliteExecutor, type SqlExecutor, type UploadDraft, type UploadItemDraft } from "@parikshaa/store";
import { contentHash, readBundle } from "./content-bundle.js";
import { ContentUploads, DEFER, INTAKE_LIMITS, PROBE, PROBE_TRIES, RETRY, STALE_MS } from "./content-uploads.js";
import { ContentLaneBusy } from "./judge-queue.js";
import { PracticeError } from "./practice.js";
import { bundleJson, dsaItem, fakeRunner, MANIFEST, mcqItem, storyMcq } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The content gate lane's worker (PLAN P16): items in flight at once, each
 * claimed once; heartbeats that keep a long item from being taken by another
 * server, and a silent one that is; the runner down or full tried again with
 * the claim kept; and the intake caps (F4-A15). The clock is the test's.
 */

const A = orgId("org-a");
const ME = { id: "staff-1", name: "Asha" };
const START = Date.parse("2026-11-30T10:00:00Z");
const MINUTE = 60_000;

let db: PGlite;
let sql: SqlExecutor;
let store: ContentStore;
let clock: number;
const now = () => clock;
const at = () => new Date(clock);

/** An MCQ of its own: its slug, title and variant sets, so each item's runner requests are told apart by their input. */
function mcq(n: number) {
  const item = mcqItem({
    slug: `apt-lane-${n}`,
    title: `Mangoes, pile ${n}`,
    variants: { params: [{ name: "a", description: "first pile" }, { name: "b", description: "second pile" }], sets: [{ a: 10 + n, b: 30 }, { a: 20 + n, b: 40 }] },
  });
  return item;
}
const pending = (item: Record<string, unknown>, type = "mcq"): UploadItemDraft => ({
  namespace: "problem",
  slug: item.slug as string,
  type,
  version: 1,
  hash: contentHash(item),
  title: item.title as string,
  item,
  status: "pending",
  problems: [],
  warnings: [],
});
const draft = (items: readonly UploadItemDraft[]): UploadDraft => ({
  bundleId: "lane-tests",
  bundleVersion: 1,
  title: "Lane tests",
  fileName: "bundle.json",
  bytes: 100,
  manifest: { bundle_id: "lane-tests", tracks: [] },
  problems: [],
  createdBy: ME,
  items,
});
const workerFor = (run: (r: RunRequest) => Promise<RunResult>, over: Partial<ConstructorParameters<typeof ContentUploads>[0]> = {}) =>
  new ContentUploads({ store, practice: new PracticeStore(sql), prep: new PrepStore(sql), run, now, ...over });
const statuses = async (id: string) => (await store.upload(A, id))!.items.map((i) => i.status);

/** A runner that answers as the fixtures' fake does, but only when the test lets each request go. */
function heldRunner() {
  const fake = fakeRunner();
  const waiting: { request: RunRequest; go: () => void }[] = [];
  const run = (request: RunRequest) =>
    new Promise<RunResult>((resolve, reject) => {
      waiting.push({ request, go: () => fake.run(request).then(resolve, reject) });
    });
  /** Let every request in flight go, and return their inputs. */
  const release = () => waiting.splice(0).map((w) => (w.go(), w.request.tests[0]?.input ?? ""));
  return { run, waiting, release, requests: fake.requests };
}

/** Let the held runner answer until this process's worker has nothing left. */
async function drainWith(worker: ContentUploads, held: ReturnType<typeof heldRunner>) {
  let done = false;
  const idle = worker.idle(A).then(() => void (done = true));
  while (!done) {
    held.release();
    await new Promise((r) => setTimeout(r, 0));
  }
  await idle;
}

/** Let the worker's promises run until `done` holds (or give up). */
async function until(done: () => boolean | Promise<boolean>, tries = 500) {
  for (let i = 0; i < tries; i++) {
    if (await done()) return;
    await new Promise((r) => setTimeout(r, 0));
  }
  throw new Error("waited too long for the worker");
}

describe("the content lane's worker", () => {
  beforeEach(async () => {
    db = await freshDatabase();
    sql = pgliteExecutor(db);
    await sql.query(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A')`);
    await db.exec(`SET ROLE parikshaa_app`);
    store = new ContentStore(sql);
    clock = START;
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await db.close();
  });

  it("keeps two items in flight in each process, and never gives one item to two workers", async () => {
    const held = heldRunner();
    // Two servers, each with two items in flight, over one database.
    const one = workerFor(held.run, { inFlight: 2 });
    const two = workerFor(held.run, { inFlight: 2 });
    const id = await store.createUpload(A, draft([1, 2, 3, 4, 5].map((n) => pending(mcq(n)))), at());
    one.kick(A);
    await until(() => held.waiting.length === 2);
    // A kick while they run only tops the loops up: still two from this server.
    one.kick(A);
    two.kick(A);
    await until(() => held.waiting.length === 4);
    for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0));
    expect(held.waiting).toHaveLength(4);
    expect((await statuses(id)).filter((s) => s === "checking")).toHaveLength(4);
    const seen: string[] = [];
    while ((await statuses(id)).some((s) => s === "pending" || s === "checking")) {
      seen.push(...held.release());
      await new Promise((r) => setTimeout(r, 0));
    }
    await Promise.all([one.idle(A), two.idle(A)]);
    expect(await statuses(id)).toEqual(["passed", "passed", "passed", "passed", "passed"]);
    // Each item's two sets went to the runner once: no item was checked twice.
    expect([...seen].sort()).toEqual([1, 2, 3, 4, 5].flatMap((n) => [JSON.stringify({ a: 10 + n, b: 30 }), JSON.stringify({ a: 20 + n, b: 40 })]).sort());
    expect((await store.upload(A, id))!.state).toBe("done");
  });

  it("never lets another server take an item that takes 12 minutes while it keeps saying it is on it", async () => {
    const fake = fakeRunner();
    const touches = vi.spyOn(store, "touchClaim");
    const taken: (string | null)[] = [];
    // Each request takes two minutes; meanwhile another server looks for work.
    const slow = async (request: RunRequest) => {
      clock += 2 * MINUTE;
      taken.push((await store.claimNext(A, STALE_MS, at()))?.slug ?? null);
      return fake.run(request);
    };
    const id = await store.createUpload(A, draft([pending(dsaItem(), "dsa-problem")]), at());
    const worker = workerFor(slow);
    worker.kick(A);
    await worker.idle(A);
    expect(clock - START).toBeGreaterThanOrEqual(12 * MINUTE);
    expect(taken.length).toBeGreaterThanOrEqual(6);
    expect(taken.every((t) => t === null)).toBe(true);
    expect(touches.mock.calls.length).toBeGreaterThanOrEqual(5);
    expect(await statuses(id)).toEqual(["passed"]);
    expect(await store.item(A, "problem", "list-total")).toMatchObject({ version: 1, state: "draft" });
  });

  it("does not fail an item because one heartbeat found the database away: the next one keeps the claim", async () => {
    const fake = fakeRunner();
    const touchClaim = store.touchClaim.bind(store);
    let dropped = 0;
    vi.spyOn(store, "touchClaim").mockImplementation(async (...args) => {
      if (dropped++ === 0) throw new Error("Connection terminated unexpectedly");
      return touchClaim(...args);
    });
    // Each request takes two minutes: the first heartbeat fails, the ones after it keep the item.
    const slow = async (request: RunRequest) => {
      clock += 2 * MINUTE;
      return fake.run(request);
    };
    const id = await store.createUpload(A, draft([pending(dsaItem(), "dsa-problem")]), at());
    const worker = workerFor(slow);
    worker.kick(A);
    await worker.idle(A);
    expect(dropped).toBeGreaterThanOrEqual(2);
    expect(await statuses(id)).toEqual(["passed"]);
    expect((await store.upload(A, id))!.items[0]!.problems).toEqual([]);
  });

  it("takes back an item whose server went silent for five minutes, and not before", async () => {
    const fake = fakeRunner();
    const id = await store.createUpload(A, draft([pending(mcq(1))]), at());
    // A server claims it and is never heard from again.
    const dead = (await store.claimNext(A, STALE_MS, at()))!;
    const worker = workerFor(fake.run);
    clock += 4 * MINUTE;
    worker.kick(A);
    await worker.idle(A);
    expect(fake.requests).toHaveLength(0);
    expect(await statuses(id)).toEqual(["checking"]);
    clock += MINUTE + 1000;
    worker.kick(A);
    await worker.idle(A);
    expect(fake.requests).toHaveLength(2);
    expect(await statuses(id)).toEqual(["passed"]);
    // The silent server's report, if it ever comes, changes nothing.
    expect(await store.finishItem(A, dead, { problems: [{ gate: "solver", message: "late" }], warnings: [], draft: null }, at())).toBe("lost");
    expect(await statuses(id)).toEqual(["passed"]);
  });

  it("tries a runner that is down or full again, keeping its claim, and puts the item back only after every try", async () => {
    const fake = fakeRunner();
    const slept: number[] = [];
    const sleep = async (ms: number) => {
      slept.push(ms);
      clock += ms;
    };
    const release = vi.spyOn(store, "releaseItem");
    let failures = 2;
    const flaky = async (request: RunRequest) => {
      if (failures-- > 0) throw failures === 1 ? new RunnerUnavailable("The code runner could not be reached") : new ContentLaneBusy("waited_too_long");
      return fake.run(request);
    };
    const id = await store.createUpload(A, draft([pending(mcq(1))]), at());
    const worker = workerFor(flaky, { sleep });
    worker.kick(A);
    await worker.idle(A);
    expect(slept).toEqual([RETRY.firstMs, RETRY.firstMs * 2]);
    expect(release).not.toHaveBeenCalled();
    expect(await statuses(id)).toEqual(["passed"]);

    // Down for good: every try, then the item waits for the next look, and this loop stops, saying so.
    slept.length = 0;
    const down = async () => {
      throw new RunnerUnavailable("The code runner answered 502");
    };
    const second = await store.createUpload(A, draft([pending(mcq(2))]), at());
    const said: unknown[] = [];
    const stuck = workerFor(down, { sleep, inFlight: 1, onError: (error) => said.push(error) });
    stuck.kick(A);
    await stuck.idle(A);
    // The item's tries, then the check program's (PROBE_TRIES), each waiting longer.
    expect(slept).toHaveLength(RETRY.attempts - 1 + PROBE_TRIES - 1);
    expect(slept.slice(RETRY.attempts - 1)).toEqual(Array.from({ length: PROBE_TRIES - 1 }, (_, k) => RETRY.firstMs * 2 ** k));
    expect(Math.max(...slept)).toBeLessThanOrEqual(RETRY.maxMs);
    expect(release).toHaveBeenCalledTimes(1);
    expect(await statuses(second)).toEqual(["pending"]);
    expect(said).toHaveLength(1);
    expect(said[0]).toMatchObject({ message: expect.stringContaining(`did not take apt-lane-2 (upload ${second}) after ${RETRY.attempts} tries (last: The code runner answered 502)`) });
    expect(said[0]).toMatchObject({ message: expect.stringContaining(`nor a short check program, ${PROBE_TRIES} tries`) });
    expect(stuck.releases(A)).toBe(1);
    // The next look finds it, and a runner that is back checks it.
    const back = workerFor(fake.run);
    back.kick(A);
    await back.idle(A);
    expect(await statuses(second)).toEqual(["passed"]);
  });

  /**
   * A runner that takes every request but those of `mcq(n)`, which it answers as staging's runner answered on
   * 1 Dec 2026 once a slot could not be cleaned: 500, every time (import run 46619167377, "ackermann-small").
   */
  const refusing = (n: number, fake = fakeRunner()) => {
    const mine = (r: RunRequest) => r.tests.some((t) => t.input.includes(`"a":${10 + n},`) || t.input.includes(`"a":${20 + n},`));
    let refused = 0;
    return {
      refused: () => refused,
      requests: fake.requests,
      run: async (request: RunRequest) => {
        if (mine(request)) {
          refused++;
          throw new RunnerUnavailable("The code runner answered 500: Processes of uid 61001 survived cleanup; this slot must not be reused", 500);
        }
        return fake.run(request);
      },
    };
  };

  it("goes on to the items behind one the runner will not take, and puts that one off until its next look", async () => {
    const slept: number[] = [];
    const sleep = async (ms: number) => {
      slept.push(ms);
      clock += ms;
    };
    const runner = refusing(1);
    const said: unknown[] = [];
    const id = await store.createUpload(A, draft([1, 2, 3].map((n) => pending(mcq(n)))), at());
    const worker = workerFor(runner.run, { sleep, inFlight: 1, onError: (error) => said.push(error) });
    worker.kick(A);
    await worker.idle(A);
    // The items behind it are checked (staging's import stopped at the first: head-of-line).
    expect(await statuses(id)).toEqual(["pending", "passed", "passed"]);
    expect(runner.refused()).toBe(RETRY.attempts);
    expect(said).toEqual([]);
    // It waits, put off: nothing to take before its next look, by the server's sweep or anyone.
    expect(await store.deferred(A, id, at())).toEqual({ count: 1, next: new Date(clock + DEFER.firstMs) });
    expect(await store.claimable(A, STALE_MS, at())).toBe(false);
    expect(await worker.resume([A])).toBe(0);
    clock += DEFER.firstMs;
    expect(await store.claimable(A, STALE_MS, at())).toBe(true);
    // The runner takes it now: it passes, and the upload is done.
    const back = workerFor(fakeRunner().run);
    expect(await back.resume([A])).toBe(1);
    await back.idle(A);
    expect(await statuses(id)).toEqual(["passed", "passed", "passed"]);
    expect((await store.upload(A, id))!.state).toBe("done");
  });

  it("fails an item the runner has still not taken at its last look, while it took other work, so the upload finishes", async () => {
    const sleep = async (ms: number) => {
      clock += ms;
    };
    const runner = refusing(1);
    const id = await store.createUpload(A, draft([1, 2].map((n) => pending(mcq(n)))), at());
    const notes: string[] = [];
    const worker = workerFor(runner.run, { sleep, inFlight: 1, log: (line) => notes.push(line) });
    const looks: number[] = [];
    for (let look = 1; look <= DEFER.looks + 2 && (await store.upload(A, id))!.state === "checking"; look++) {
      looks.push(look);
      worker.kick(A);
      await worker.idle(A);
      const next = (await store.deferred(A, id, at())).next;
      if (next !== null) clock = Math.max(clock, next.getTime());
    }
    expect(looks).toHaveLength(DEFER.looks);
    expect(runner.refused()).toBe(DEFER.looks * RETRY.attempts);
    const [first, second] = (await store.upload(A, id))!.items;
    expect(second!.status).toBe("passed");
    expect(first!.status).toBe("failed");
    expect(first!.problems).toEqual([{ gate: "runner", message: expect.stringContaining(`The runner did not take this item at ${DEFER.looks} looks`) }]);
    // What the runner said, so the report points at the runner's log.
    expect(first!.problems[0]!.message).toContain("survived cleanup");
    expect((await store.upload(A, id))!.state).toBe("done");
    // A line for each look it was put off at, with the runner's words, so a server's log shows why it waited.
    expect(notes).toHaveLength(DEFER.looks - 1);
    expect(notes[0]).toContain(`The runner did not take apt-lane-1 (upload ${id}) after ${RETRY.attempts} tries (last: The code runner answered 500`);
    expect(notes[0]).toContain(`though it took a short check program: put off 1 min (look 1 of ${DEFER.looks})`);
    expect(notes[1]).toContain(`put off 2 min (look 2 of ${DEFER.looks})`);
    expect(worker.releases(A)).toBe(0);
  });

  it("puts off an item whose own request takes the runner down while it restarts: the check program waits for it to come back", async () => {
    const sleep = async (ms: number) => {
      clock += ms;
    };
    // mcq(1)'s request drops the connection, and the runner is away 30 s each time (it restarts).
    const fake = fakeRunner();
    const mine = (r: RunRequest) => r.tests.some((t) => t.input.includes('"a":11,') || t.input.includes('"a":21,'));
    let downUntil = 0;
    const crashing = async (request: RunRequest): Promise<RunResult> => {
      if (clock < downUntil) throw new RunnerUnavailable("The code runner could not be reached: connect ECONNREFUSED");
      if (mine(request)) {
        downUntil = clock + 30_000;
        throw new RunnerUnavailable("The code runner could not be reached: socket hang up");
      }
      return fake.run(request);
    };
    const id = await store.createUpload(A, draft([1, 2].map((n) => pending(mcq(n)))), at());
    const said: unknown[] = [];
    const worker = workerFor(crashing, { sleep, inFlight: 1, onError: (error) => said.push(error) });
    worker.kick(A);
    await worker.idle(A);
    // One look: the item behind it checked, the crashing one put off, nothing put back as the runner's fault.
    expect(await statuses(id)).toEqual(["pending", "passed"]);
    expect((await store.deferred(A, id, at())).count).toBe(1);
    expect(said).toEqual([]);
    expect(worker.releases(A)).toBe(0);
  });

  it("does not count a look at which the runner took nothing at all against the item: the runner is down, not the item", async () => {
    const sleep = async (ms: number) => {
      clock += ms;
    };
    const down = async (): Promise<RunResult> => {
      throw new RunnerUnavailable("The code runner could not be reached: connect ECONNREFUSED");
    };
    const id = await store.createUpload(A, draft([1, 2].map((n) => pending(mcq(n)))), at());
    const said: unknown[] = [];
    const worker = workerFor(down, { sleep, inFlight: 1, onError: (error) => said.push(error) });
    for (let look = 0; look < DEFER.looks + 2; look++) {
      worker.kick(A);
      await worker.idle(A);
      clock += STALE_MS;
    }
    // Each look stops at the first item and says so; nothing is put off or failed for it.
    expect(said).toHaveLength(DEFER.looks + 2);
    expect(said[0]).toMatchObject({ message: expect.stringContaining("nor a short check program") });
    expect(said[0]).toMatchObject({ message: expect.stringContaining("connect ECONNREFUSED") });
    expect(worker.releases(A)).toBe(DEFER.looks + 2);
    expect(await statuses(id)).toEqual(["pending", "pending"]);
    expect(await store.deferred(A, id, at())).toEqual({ count: 0, next: null });

    // A lane with no room is never the item's fault: no check program is sent for it, and nothing is counted.
    const fake = fakeRunner();
    const busy = async (request: RunRequest): Promise<RunResult> => {
      if (request.source === PROBE.source) return fake.run(request);
      throw new ContentLaneBusy("waited_too_long");
    };
    const busyWas: unknown[] = [];
    const lane = workerFor(busy, { sleep, inFlight: 1, onError: (error) => busyWas.push(error) });
    for (let look = 0; look < DEFER.looks + 1; look++) {
      lane.kick(A);
      await lane.idle(A);
    }
    expect(fake.requests).toHaveLength(0);
    expect(busyWas[0]).toMatchObject({ message: expect.stringContaining("no check program was sent: that answer is the runner's, whatever the item") });
    expect(await statuses(id)).toEqual(["pending", "pending"]);
    expect(await store.deferred(A, id, at())).toEqual({ count: 0, next: null });

    const back = workerFor(fakeRunner().run);
    back.kick(A);
    await back.idle(A);
    expect(await statuses(id)).toEqual(["passed", "passed"]);
  });

  it("fails at once an item whose request the runner refuses as it is, without sending it again", async () => {
    const slept: number[] = [];
    const sleep = async (ms: number) => {
      slept.push(ms);
      clock += ms;
    };
    let sent = 0;
    const refuses = async (): Promise<RunResult> => {
      sent++;
      throw new RunnerUnavailable("The code runner answered 400: invalid_request: tests: Too big: expected array to have <=100 items", 400);
    };
    const id = await store.createUpload(A, draft([pending(mcq(1))]), at());
    const worker = workerFor(refuses, { sleep, inFlight: 1 });
    worker.kick(A);
    await worker.idle(A);
    expect(sent).toBe(1);
    expect(slept).toEqual([]);
    const item = (await store.upload(A, id))!.items[0]!;
    expect(item.status).toBe("failed");
    expect(item.problems).toEqual([{ gate: "runner", message: expect.stringContaining("The runner refused one of this item's requests as it is") }]);
    expect(item.problems[0]!.message).toContain("invalid_request");
  });

  it("sends a request the runner did not answer in time again once only, then fails the item with a runner problem", async () => {
    const slept: number[] = [];
    const sleep = async (ms: number) => {
      slept.push(ms);
      clock += ms;
    };
    let sent = 0;
    // The runner may still be running each one it did not answer: a third copy would only crowd it more.
    const late = async (): Promise<RunResult> => {
      sent++;
      throw new RunnerTimedOut("The code runner did not answer within 150 s");
    };
    const release = vi.spyOn(store, "releaseItem");
    const id = await store.createUpload(A, draft([pending(mcq(1))]), at());
    const worker = workerFor(late, { sleep, inFlight: 1 });
    worker.kick(A);
    await worker.idle(A);
    expect(sent).toBe(RETRY.timeouts + 1);
    expect(slept).toEqual([RETRY.firstMs]);
    expect(release).not.toHaveBeenCalled();
    const item = (await store.upload(A, id))!.items[0]!;
    expect(item.status).toBe("failed");
    expect(item.problems).toEqual([{ gate: "runner", message: expect.stringContaining("did not answer within 150 s for one of this item's requests, 2 times") }]);
    expect((await store.upload(A, id))!.state).toBe("done");
  });

  it("stops its heartbeat before it puts an item back, so a late one cannot leave the item 'checking'", async () => {
    const sleep = async (ms: number) => {
      clock += ms;
    };
    const down = async (): Promise<RunResult> => {
      throw new RunnerUnavailable("The code runner answered 502");
    };
    const touches = vi.spyOn(store, "touchClaim");
    const releaseItem = store.releaseItem.bind(store);
    vi.spyOn(store, "releaseItem").mockImplementation(async (...args) => {
      // Putting it back takes a moment, and time goes on: a heartbeat timer still running touches the claim meanwhile.
      clock += 1000;
      const before = touches.mock.calls.length;
      for (let i = 0; i < 20 && touches.mock.calls.length === before; i++) await new Promise((r) => setTimeout(r, 5));
      return releaseItem(...args);
    });
    const id = await store.createUpload(A, draft([pending(mcq(1))]), at());
    // A short stale time: the heartbeat timer fires every few milliseconds.
    const worker = workerFor(down, { sleep, inFlight: 1, staleMs: 50 });
    worker.kick(A);
    await worker.idle(A);
    expect(await statuses(id)).toEqual(["pending"]);
  });

  it("keeps its claim by the timer alone while one request waits longer than the stale time (as in the content lane's half hour)", async () => {
    const held = heldRunner();
    const touches = vi.spyOn(store, "touchClaim");
    const staleMs = 60;
    const id = await store.createUpload(A, draft([pending(mcq(1))]), at());
    const worker = workerFor(held.run, { staleMs, inFlight: 1 });
    worker.kick(A);
    await until(() => held.waiting.length === 1);
    // The one request waits: ten stale times go by with no gate step between to say the worker is on it.
    for (let i = 0; i < 10; i++) {
      clock += staleMs;
      const before = touches.mock.calls.length;
      await until(() => touches.mock.calls.length > before);
      // Another server looking for work finds the item taken.
      expect(await store.claimNext(A, staleMs, at())).toBeNull();
    }
    await drainWith(worker, held);
    expect(await statuses(id)).toEqual(["passed"]);
  });

  it("wakes the organisation's worker when it refuses an upload as busy: what waits is what must finish first", async () => {
    const fake = fakeRunner();
    const actor = { orgId: A, id: ME.id, name: ME.name };
    const send = (worker: ContentUploads, n: number) => worker.upload(actor, { name: "bundle.json", bytes: Buffer.from(bundleJson([storyMcq(n)])) }).catch((e: unknown) => e);
    // Two items wait and no worker is on them (the server restarted, or its loops gave up while the runner was away).
    const waiting = await store.createUpload(A, draft([pending(mcq(1)), pending(mcq(2))]), at());
    const full = workerFor(fake.run, { limits: { waiting: 2, uploadsPerHour: 60 } });
    expect(await send(full, 0)).toMatchObject({ code: "busy", message: expect.stringContaining("at most 2 may wait") });
    await full.idle(A);
    expect(await statuses(waiting)).toEqual(["passed", "passed"]);
    // So does the hourly cap's refusal.
    const hour = await store.createUpload(A, draft([pending(mcq(3))]), at());
    const hourly = workerFor(fake.run, { limits: { waiting: 100, uploadsPerHour: 2 } });
    expect(await send(hourly, 1)).toMatchObject({ code: "busy", message: expect.stringContaining("2 an hour") });
    await hourly.idle(A);
    expect(await statuses(hour)).toEqual(["passed"]);
  });

  it("resumes, from the server's sweep, each organisation with an item to take, and only those", async () => {
    const fake = fakeRunner();
    const worker = workerFor(fake.run);
    const B = orgId("org-b");
    expect(await worker.resume([A, B])).toBe(0);
    const id = await store.createUpload(A, draft([pending(mcq(1)), pending(mcq(2))]), at());
    // A server holds the first, and is on it still.
    await store.claimNext(A, STALE_MS, at());
    expect(await worker.resume([A, B])).toBe(1);
    await worker.idle(A);
    expect(await statuses(id)).toEqual(["checking", "passed"]);
    // Nothing to take until that server has been quiet for the stale time.
    expect(await worker.resume([A])).toBe(0);
    clock += STALE_MS + 1000;
    expect(await worker.resume([A])).toBe(1);
    await worker.idle(A);
    expect(await statuses(id)).toEqual(["passed", "passed"]);
    // A server without a runner wakes nothing, and fails nothing.
    const later = await store.createUpload(A, draft([pending(mcq(3))]), at());
    expect(await workerFor(fake.run, { run: null }).resume([A])).toBe(0);
    expect(await statuses(later)).toEqual(["pending"]);
  });

  it("counts the caps again as it records an upload, so uploads sent together cannot pass them together", async () => {
    const held = heldRunner();
    const actor = { orgId: A, id: ME.id, name: ME.name };
    const intake = store.intake.bind(store);
    /** The next two uploads both read the intake before either is recorded. */
    const together = () => {
      let arrived = 0;
      let go!: () => void;
      const all = new Promise<void>((r) => (go = r));
      return vi.spyOn(store, "intake").mockImplementation(async (orgId, since) => {
        const counts = await intake(orgId, since);
        if (++arrived === 2) go();
        await all;
        return counts;
      });
    };
    const send = (worker: ContentUploads, stories: readonly number[]) =>
      worker.upload(actor, { name: "bundle.json", bytes: Buffer.from(bundleJson(stories.map(storyMcq))) }).catch((e: unknown) => e);

    // Two items each: one upload fits under three waiting, the two together do not.
    const waitingCap = workerFor(held.run, { limits: { waiting: 3, uploadsPerHour: 60 } });
    let spy = together();
    const both = await Promise.all([send(waitingCap, [0, 1]), send(waitingCap, [2, 3])]);
    spy.mockRestore();
    expect(both.filter((r) => r instanceof PracticeError)).toEqual([expect.objectContaining({ code: "busy", message: expect.stringContaining("2 items are waiting for their checks already and this upload would add 2: at most 3 may wait") })]);
    expect(await store.uploads(A)).toHaveLength(1);
    expect((await store.intake(A, new Date(clock - 3_600_000))).waiting).toBe(2);
    await drainWith(waitingCap, held);

    // One console upload this hour already, two at most: one of the next two is refused.
    const hourlyCap = workerFor(held.run, { limits: { waiting: 100, uploadsPerHour: 2 } });
    spy = together();
    const pair = await Promise.all([send(hourlyCap, [4]), send(hourlyCap, [5])]);
    spy.mockRestore();
    expect(pair.filter((r) => r instanceof PracticeError)).toEqual([expect.objectContaining({ code: "busy", message: expect.stringContaining("made 2 console uploads in the last hour") })]);
    expect(await store.uploads(A)).toHaveLength(2);
    await drainWith(hourlyCap, held);
  });

  it("refuses an upload as busy past the waiting cap or the hourly cap, keeping nothing of it", async () => {
    const held = heldRunner();
    const worker = workerFor(held.run, { limits: { waiting: 3, uploadsPerHour: 3 } });
    /** Let the runner answer until this process's worker has nothing left. */
    const drain = async () => {
      let done = false;
      const idle = worker.idle(A).then(() => void (done = true));
      while (!done) {
        held.release();
        await new Promise((r) => setTimeout(r, 0));
      }
      await idle;
    };
    const actor = { orgId: A, id: ME.id, name: ME.name };
    const bundle = (items: readonly unknown[]) => ({ name: "bundle.json", bytes: Buffer.from(bundleJson(items)) });
    // Two items wait already, and a server that went quiet has one of them.
    await store.createUpload(A, draft([pending(mcq(1)), pending(mcq(2))]), at());
    await store.claimNext(A, STALE_MS, at());
    // One more fits the cap of three.
    const taken = await worker.upload(actor, bundle([mcq(3)]));
    expect(taken.counts).toMatchObject({ total: 1, failed: 0 });
    // A fourth is one too many: refused, and nothing of it is kept.
    const refused = await worker.upload(actor, bundle([mcq(4)])).catch((e: unknown) => e);
    expect(refused).toBeInstanceOf(PracticeError);
    expect(refused).toMatchObject({ code: "busy", message: expect.stringContaining("at most 3 may wait") });
    expect(await store.uploads(A)).toHaveLength(2);
    // A bundle with nothing to wait for (its item fails at once) is still taken.
    const broken = await worker.upload(actor, bundle([mcqItem({ slug: "apt-broken", correct: 9 })]));
    expect(broken.counts.failed).toBe(1);
    // Three uploads this hour: the fourth waits for the hour to turn.
    const hourly = await worker.upload(actor, bundle([mcq(5)])).catch((e: unknown) => e);
    expect(hourly).toMatchObject({ code: "busy", message: expect.stringContaining("3 an hour") });
    expect(await store.uploads(A)).toHaveLength(3);
    await drain();
    clock += 61 * MINUTE;
    const later = await worker.upload(actor, bundle([mcq(5)]));
    expect(later.counts.total).toBe(1);
    await drain();
    // The quiet server's item was taken back after five minutes; everything has its report.
    expect((await store.uploads(A)).every((u) => u.state === "done")).toBe(true);
  });

  it("holds the console to the caps, never the repository's import, whose waiting items still count against the console's", async () => {
    const held = heldRunner();
    const worker = workerFor(held.run, { limits: { waiting: 2, uploadsPerHour: 1 } });
    const importer = { orgId: A, id: "content-import", name: "Content import from the repository" };
    const staff = { orgId: A, id: ME.id, name: ME.name };
    const stage = (n: number) => readBundle(Buffer.from(bundleJson([0, 1, 2].map((i) => storyMcq(n * 3 + i)), { ...MANIFEST, bundle_id: `lane-stage-${n}` })));
    // Three stages of three items each, none waited for: more than may wait, in more uploads than the console's hour.
    for (let n = 0; n < 3; n++) {
      const d = await worker.importBundle(importer, stage(n), { name: `S${n}`, bytes: 1 }, { gates: "full" });
      expect(d.counts, `S${n}`).toMatchObject({ total: 3, failed: 0, skipped: 0 });
    }
    expect(await store.intake(A, new Date(clock - 3_600_000))).toEqual({ waiting: 9, uploads: 0 });
    // The console waits behind them: its upload would make ten wait.
    const behind = await worker.upload(staff, { name: "bundle.json", bytes: Buffer.from(bundleJson([storyMcq(9)], { ...MANIFEST, bundle_id: "console-1" })) }).catch((e: unknown) => e);
    expect(behind).toMatchObject({ code: "busy", message: expect.stringContaining("9 items are waiting") });
    await drainWith(worker, held);
    expect((await store.uploads(A)).map((u) => [u.source, u.counts.passed])).toEqual([
      ["repo", 3],
      ["repo", 3],
      ["repo", 3],
    ]);
    // Once they are checked, the console's first upload this hour is taken: the import's three were not the console's.
    const first = await worker.upload(staff, { name: "bundle.json", bytes: Buffer.from(bundleJson([storyMcq(9)], { ...MANIFEST, bundle_id: "console-1" })) });
    expect(first.counts.failed).toBe(0);
    const second = await worker.upload(staff, { name: "bundle.json", bytes: Buffer.from(bundleJson([storyMcq(10)], { ...MANIFEST, bundle_id: "console-2" })) }).catch((e: unknown) => e);
    expect(second).toMatchObject({ code: "busy", message: expect.stringContaining("1 an hour") });
    await drainWith(worker, held);
  });
});

describe("the intake caps, through the API", () => {
  let app: FastifyInstance;
  let owner: string;
  let uploads: ContentUploads;

  beforeEach(async () => {
    db = await freshDatabase();
    sql = pgliteExecutor(db);
    let identity;
    ({ app, identity, contentUploads: uploads } = await wire(sql, { client: {} as unknown as Anthropic, runner: { run: fakeRunner().run } }));
    const org = await addOrganisation(identity, "org-a", "Parikshaa");
    await addStaff(identity, org, "owner@lane.test", "owner", "Asha Rao");
    await db.exec(`SET ROLE parikshaa_app`);
    owner = await signIn(app, "owner@lane.test");
    store = new ContentStore(sql);
  });

  afterEach(async () => {
    await uploads.idle(A);
    await app.close();
    await db.close();
  });

  const send = (items: readonly unknown[]) =>
    app.inject({ method: "POST", url: "/practice-admin/content/uploads", headers: bearer(owner), payload: { name: "bundle.json", file: Buffer.from(bundleJson(items)).toString("base64") } });

  it(`answers 429 busy when ${INTAKE_LIMITS.waiting} items wait already`, async () => {
    const id = await store.createUpload(A, draft([]), new Date());
    await db.exec(`RESET ROLE`);
    await db.query(
      `INSERT INTO content_upload_items (org_id, upload_id, position, namespace, slug, type, item, status)
       SELECT 'org-a', $1, g, 'problem', 'apt-waiting-' || g, 'mcq', '{}'::jsonb, 'pending' FROM generate_series(0, $2 - 1) AS g`,
      [id, INTAKE_LIMITS.waiting],
    );
    await db.exec(`SET ROLE parikshaa_app`);
    const res = await send([mcqItem()]);
    expect(res.statusCode, res.payload).toBe(429);
    expect(res.json()).toMatchObject({ error: "busy", message: expect.stringContaining(`at most ${INTAKE_LIMITS.waiting} may wait`) });
    expect(res.headers["retry-after"]).toBeDefined();
  });

  it(`answers 429 busy after ${INTAKE_LIMITS.uploadsPerHour} uploads in an hour`, async () => {
    for (let i = 0; i < INTAKE_LIMITS.uploadsPerHour; i++) await store.createUpload(A, draft([]), new Date());
    const res = await send([mcqItem()]);
    expect(res.statusCode, res.payload).toBe(429);
    expect(res.json()).toMatchObject({ error: "busy", message: expect.stringContaining(`${INTAKE_LIMITS.uploadsPerHour} an hour`) });
  });
});
