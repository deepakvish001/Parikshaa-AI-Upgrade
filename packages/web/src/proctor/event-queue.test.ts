import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eventQueue, loadQueue, queueKey, trimQueue, BATCH_SIZE, FLUSH_EVERY_MS, QUEUE_MAX } from "./event-queue.ts";
import { memoryTransport, type PageEvent } from "./transport.ts";

/** §6.7: events in batches with the page's clock, urgent ones at once, kept on the device through a network gone or a reload. */

beforeEach(() => {
  vi.useFakeTimers({ now: 1_000_000 });
  localStorage.clear();
});
afterEach(() => vi.useRealTimers());

describe("the event queue", () => {
  it("sends batches of at most 50 every 5 seconds, stamped with the page's clock", async () => {
    const transport = memoryTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    for (let i = 0; i < 60; i++) {
      vi.setSystemTime(1_000_000 + i);
      queue.report("blur", { awayMs: 1_600 });
    }
    expect(transport.sent).toEqual([]);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    const batches = transport.sent.filter((s) => s.type === "events");
    expect(batches.map((b) => b.events.length)).toEqual([BATCH_SIZE, 10]);
    expect(batches[0]!.events[0]).toEqual({ kind: "blur", clientAt: 1_000_000, detail: { awayMs: 1_600 } });
    expect(queue.size).toBe(0);
    expect(localStorage.getItem(queueKey("a1"))).toBeNull();
    queue.stop();
  });

  it("sends an urgent event alone at once", async () => {
    const transport = memoryTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    queue.report("tab_hidden");
    queue.report("fullscreen_exit", { n: 1 });
    await vi.advanceTimersByTimeAsync(0);
    expect(transport.sent).toEqual([{ type: "events", events: [{ kind: "fullscreen_exit", clientAt: 1_000_000, detail: { n: 1 } }], keepalive: false }]);
    expect(queue.size).toBe(1);
    queue.stop();
  });

  it("keeps everything on the device while the network is gone, and through a reload, and sends it after in order", async () => {
    const transport = memoryTransport();
    transport.fail = true;
    const sizes: number[] = [];
    const first = eventQueue({ transport, attemptId: "a1", storage: localStorage, onSize: (n) => sizes.push(n) });
    first.report("tab_hidden");
    vi.setSystemTime(1_000_500);
    first.report("devtools", { how: "size", dw: 400, dh: 0 });
    vi.setSystemTime(1_001_000);
    first.report("tab_visible", { awayMs: 1_000 });
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS * 3);
    expect(first.size).toBe(3);
    first.stop();

    // The page reloads; the network is back.
    transport.fail = false;
    const second = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    expect(second.size).toBe(3);
    await second.flush();
    expect(transport.sent.flatMap((s) => (s.type === "events" ? s.events.map((e) => e.kind) : []))).toEqual(["tab_hidden", "devtools", "tab_visible"]);
    expect(second.size).toBe(0);
    expect(sizes.at(-1)).toBe(3);
    second.stop();
  });

  it("sends what fits with keepalive when the page closes, and takes it off the device", async () => {
    const transport = memoryTransport();
    transport.fail = true;
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    for (let i = 0; i < 70; i++) queue.report("copy", { chars: i });
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    transport.fail = false;
    window.dispatchEvent(new Event("pagehide"));
    await vi.advanceTimersByTimeAsync(0);
    expect(transport.sent).toHaveLength(1);
    expect(transport.sent[0]).toMatchObject({ type: "events", keepalive: true });
    expect(queue.size).toBe(20);
    expect(loadQueue(localStorage, "a1")).toHaveLength(20);
    queue.stop();
  });

  it("flushes when the tab is hidden and when the browser is back online", async () => {
    const transport = memoryTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    queue.report("paste", { chars: 3, inside: true });
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "hidden" });
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(0);
    expect(transport.sent).toHaveLength(1);
    queue.report("paste", { chars: 4, inside: true });
    window.dispatchEvent(new Event("online"));
    await vi.advanceTimersByTimeAsync(0);
    expect(transport.sent).toHaveLength(2);
    Reflect.deleteProperty(document, "visibilityState");
    queue.stop();
  });

  it("drops what the server refuses, says why, and sends what follows", async () => {
    const transport = memoryTransport();
    const refused: unknown[] = [];
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage, onRefused: (error) => refused.push(error) });
    queue.report("tab_hidden");
    queue.report("tab_visible", { awayMs: 900 });
    // The attempt was submitted: every send is refused from now.
    const closed = Object.assign(new Error("attempt_closed (409)"), { status: 409 });
    transport.fail = closed;
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(queue.size).toBe(0);
    expect(loadQueue(localStorage, "a1")).toEqual([]);
    // An urgent one refused is not kept either.
    queue.report("devtools", { how: "size", dw: 300, dh: 0 });
    await vi.advanceTimersByTimeAsync(0);
    expect(queue.size).toBe(0);
    expect(refused).toEqual([closed, closed]);
    // Asked to wait (rate limited, or the contest paused): they stay, to go later.
    transport.fail = Object.assign(new Error("rate_limited (429)"), { status: 429 });
    queue.report("blur", { awayMs: 1_600 });
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(queue.size).toBe(1);
    transport.fail = false;
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(queue.size).toBe(0);
    expect(transport.sent.flatMap((s) => (s.type === "events" ? s.events.map((e) => e.kind) : []))).toEqual(["blur"]);
    queue.stop();
  });

  it("sends a batch refused as malformed one event at a time, so only the bad one is lost", async () => {
    const inner = memoryTransport();
    const refused: unknown[] = [];
    const bad = Object.assign(new Error("bad_detail (400)"), { status: 400 });
    const transport = { ...inner, events: async (events: readonly PageEvent[]) => (events.some((e) => e.detail?.["chars"] === 13) ? Promise.reject(bad) : inner.events(events)) };
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage, onRefused: (error) => refused.push(error) });
    for (const chars of [11, 12, 13, 14]) queue.report("copy", { chars });
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(queue.size).toBe(0);
    expect(inner.sent.flatMap((s) => (s.type === "events" ? s.events.map((e) => e.detail?.["chars"]) : []))).toEqual([11, 12, 14]);
    expect(refused).toEqual([bad]);
    queue.stop();
  });

  it("keeps at most 500, dropping the commonest kinds first", () => {
    const events: PageEvent[] = [
      { kind: "devtools", clientAt: 0 },
      ...Array.from({ length: QUEUE_MAX }, (_, i): PageEvent => ({ kind: "blur", clientAt: i + 1 })),
      { kind: "paste_blocked", clientAt: 9_999, detail: { chars: 40 } },
    ];
    const kept = trimQueue(events);
    expect(kept).toHaveLength(QUEUE_MAX);
    expect(kept[0]!.kind).toBe("devtools");
    expect(kept.at(-1)!.kind).toBe("paste_blocked");
  });

  it("reads nothing it cannot trust from the device", () => {
    localStorage.setItem(queueKey("a1"), "not json");
    expect(loadQueue(localStorage, "a1")).toEqual([]);
    localStorage.setItem(queueKey("a1"), JSON.stringify([{ kind: "blur", clientAt: 1 }, { kind: 3 }, null, "x"]));
    expect(loadQueue(localStorage, "a1")).toEqual([{ kind: "blur", clientAt: 1 }]);
  });
});
