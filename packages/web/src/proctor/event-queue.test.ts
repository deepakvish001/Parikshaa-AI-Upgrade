import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../api.ts";
import { eventQueue, loadQueue, queueKey, trimQueue, BATCH_SIZE, FLUSH_EVERY_MS, QUEUE_MAX } from "./event-queue.ts";
import { memoryTransport, type PageEvent } from "./transport.ts";

/** §6.7: events in batches with the page's clock, urgent ones at once, kept on the device through a network gone or a reload. */

beforeEach(() => {
  vi.useFakeTimers({ now: 1_000_000 });
  localStorage.clear();
});
afterEach(() => vi.useRealTimers());

/** A transport whose event sends wait until the test answers them. */
function heldTransport() {
  const inner = memoryTransport();
  const held: { events: readonly PageEvent[]; keepalive: boolean; resolve: () => void; reject: (error: unknown) => void }[] = [];
  const transport = {
    ...inner,
    events: (events: readonly PageEvent[], options: { keepalive?: boolean } = {}) =>
      new Promise<void>((resolve, reject) => {
        held.push({ events, keepalive: options.keepalive === true, resolve, reject });
      }),
  };
  return { transport, held };
}

const kindsSent = (sent: ReturnType<typeof memoryTransport>["sent"]) => sent.flatMap((s) => (s.type === "events" ? s.events.map((e) => e.kind) : []));

describe("the event queue", () => {
  it("sends what waits every 5 seconds, in batches of at most 50, stamped with the page's clock", async () => {
    const transport = memoryTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    for (let i = 0; i < 60; i++) {
      vi.setSystemTime(1_000_000 + i);
      queue.report("blur", { awayMs: 1_600 });
    }
    expect(transport.sent).toEqual([]);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    const batches = transport.sent.filter((s) => s.type === "events");
    expect(batches.map((b) => b.events.length)).toEqual([BATCH_SIZE, 10]);
    expect(batches[0]!.events[0]).toEqual({ kind: "blur", clientAt: 1_000_000, detail: { awayMs: 1_600 } });
    // Each fits a browser's keepalive budget, so a reload does not cut it off.
    expect(batches.every((b) => b.keepalive)).toBe(true);
    expect(queue.size).toBe(0);
    expect(localStorage.getItem(queueKey("a1"))).toBeNull();
    queue.stop();
  });

  it("sends an urgent event at once, with those that wait before it, in order", async () => {
    const transport = memoryTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    queue.report("tab_hidden");
    queue.report("fullscreen_exit", { n: 1 });
    await vi.advanceTimersByTimeAsync(0);
    expect(transport.sent).toEqual([
      {
        type: "events",
        events: [
          { kind: "tab_hidden", clientAt: 1_000_000 },
          { kind: "fullscreen_exit", clientAt: 1_000_000, detail: { n: 1 } },
        ],
        keepalive: true,
      },
    ]);
    expect(queue.size).toBe(0);
    queue.stop();
  });

  it("keeps an urgent event on the device until the server has it, and sends one batch at a time", async () => {
    const { transport, held } = heldTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    queue.report("devtools", { how: "size", dw: 400, dh: 0 });
    await vi.advanceTimersByTimeAsync(0);
    expect(held).toHaveLength(1);
    expect(loadQueue(localStorage, "a1").map((e) => e.kind)).toEqual(["devtools"]);
    // A second urgent one waits for the first answer: nothing overtakes what came before it.
    queue.report("screen_share_off");
    await vi.advanceTimersByTimeAsync(0);
    expect(held).toHaveLength(1);
    held[0]!.reject(new TypeError("Failed to fetch"));
    await vi.advanceTimersByTimeAsync(0);
    expect(loadQueue(localStorage, "a1").map((e) => e.kind)).toEqual(["devtools", "screen_share_off"]);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(held).toHaveLength(2);
    expect(held[1]!.events.map((e) => e.kind)).toEqual(["devtools", "screen_share_off"]);
    held[1]!.resolve();
    await vi.advanceTimersByTimeAsync(0);
    expect(queue.size).toBe(0);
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

    // The page reloads; the network is back: what the last load left goes at once.
    transport.fail = false;
    const second = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    await vi.advanceTimersByTimeAsync(0);
    expect(kindsSent(transport.sent)).toEqual(["tab_hidden", "devtools", "tab_visible"]);
    expect(second.size).toBe(0);
    expect(sizes.at(-1)).toBe(3);
    second.stop();
  });

  it("sends what fits with keepalive when the page closes within reach of the server, and takes it off the device", async () => {
    const transport = memoryTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    for (let i = 0; i < 70; i++) queue.report("copy", { chars: i });
    window.dispatchEvent(new Event("pagehide"));
    expect(transport.sent).toHaveLength(1);
    expect(transport.sent[0]).toMatchObject({ type: "events", keepalive: true });
    expect(queue.size).toBe(20);
    expect(loadQueue(localStorage, "a1")).toHaveLength(20);
    queue.stop();
  });

  it("keeps everything on the device when the page closes offline, so a reload offline hides nothing", async () => {
    // A candidate goes offline, leaves full screen and opens developer tools, then reloads while still offline.
    const transport = memoryTransport();
    transport.fail = new TypeError("Failed to fetch");
    const first = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    for (let n = 1; n <= 5; n++) first.report("fullscreen_exit", { n });
    first.report("auto_submit", { reason: "fullscreen_exits", n: 5 });
    first.report("devtools_key");
    await vi.advanceTimersByTimeAsync(0);
    window.dispatchEvent(new Event("pagehide"));
    first.stop();
    expect(transport.sent).toEqual([]);
    expect(loadQueue(localStorage, "a1").map((e) => e.kind)).toEqual(["fullscreen_exit", "fullscreen_exit", "fullscreen_exit", "fullscreen_exit", "fullscreen_exit", "auto_submit", "devtools_key"]);

    // Still offline after the reload: nothing is lost. Then the network is back.
    const second = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    await vi.advanceTimersByTimeAsync(0);
    window.dispatchEvent(new Event("pagehide"));
    expect(loadQueue(localStorage, "a1")).toHaveLength(7);
    transport.fail = false;
    window.dispatchEvent(new Event("online"));
    await vi.advanceTimersByTimeAsync(0);
    expect(kindsSent(transport.sent)).toEqual(["fullscreen_exit", "fullscreen_exit", "fullscreen_exit", "fullscreen_exit", "fullscreen_exit", "auto_submit", "devtools_key"]);
    expect(second.size).toBe(0);
    second.stop();
  });

  it("keeps everything on the device when the page closes while the browser or the beat says offline", () => {
    const transport = memoryTransport();
    let beatOnline = false;
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage, online: () => beatOnline });
    queue.report("copy", { chars: 4 });
    window.dispatchEvent(new Event("pagehide"));
    expect(transport.sent).toEqual([]);
    expect(queue.size).toBe(1);
    beatOnline = true;
    const onLine = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    window.dispatchEvent(new Event("pagehide"));
    expect(transport.sent).toEqual([]);
    expect(queue.size).toBe(1);
    onLine.mockRestore();
    window.dispatchEvent(new Event("pagehide"));
    expect(transport.sent).toHaveLength(1);
    expect(queue.size).toBe(0);
    queue.stop();
  });

  it("takes off the device, as the page closes, what is in flight with keepalive, and does not send it twice", async () => {
    const { transport, held } = heldTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    queue.report("fullscreen_exit", { n: 1 });
    await vi.advanceTimersByTimeAsync(0);
    queue.report("blur", { awayMs: 1_600 });
    expect(held).toHaveLength(1);
    expect(held[0]!.keepalive).toBe(true);
    window.dispatchEvent(new Event("pagehide"));
    // The exit is on its way (keepalive outlives the page); the blur goes now; neither is left for the next load.
    expect(held.map((h) => h.events.map((e) => e.kind))).toEqual([["fullscreen_exit"], ["blur"]]);
    expect(loadQueue(localStorage, "a1")).toEqual([]);
    // The page lived on (the back-forward cache) and the network failed: they are back, to go again.
    held[0]!.reject(new TypeError("Failed to fetch"));
    held[1]!.reject(new TypeError("Failed to fetch"));
    await vi.advanceTimersByTimeAsync(0);
    expect(loadQueue(localStorage, "a1").map((e) => e.kind)).toEqual(["fullscreen_exit", "blur"]);
    queue.stop();
  });

  it("drains all that waits before a submit, for at most a while", async () => {
    const transport = memoryTransport();
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage });
    for (let i = 0; i < 120; i++) queue.report("blur", { awayMs: 1_600 + i });
    await expect(queue.drain()).resolves.toBe(true);
    expect(transport.sent.map((s) => (s.type === "events" ? s.events.length : 0))).toEqual([50, 50, 20]);
    expect(queue.size).toBe(0);

    // The network fails: false at once, and they wait on the device.
    transport.fail = true;
    queue.report("paste_blocked", { chars: 40 });
    await expect(queue.drain()).resolves.toBe(false);
    expect(queue.size).toBe(1);
    queue.stop();

    // A send that never answers: false after the time given.
    const { transport: slow } = heldTransport();
    const stuck = eventQueue({ transport: slow, attemptId: "a2", storage: localStorage });
    stuck.report("copy", { chars: 2 });
    const drained = stuck.drain(1_000);
    await vi.advanceTimersByTimeAsync(1_000);
    await expect(drained).resolves.toBe(false);
    stuck.stop();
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
    // The contest moved to another device: every send is refused from now.
    const superseded = new ApiError(409, "session_superseded");
    transport.fail = superseded;
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(queue.size).toBe(0);
    expect(loadQueue(localStorage, "a1")).toEqual([]);
    // An urgent one refused is not kept either.
    queue.report("devtools", { how: "size", dw: 300, dh: 0 });
    await vi.advanceTimersByTimeAsync(0);
    expect(queue.size).toBe(0);
    expect(refused).toEqual([superseded, superseded]);
    // Asked to wait (rate limited, or the contest paused): they stay, to go later.
    transport.fail = Object.assign(new Error("rate_limited (429)"), { status: 429 });
    queue.report("blur", { awayMs: 1_600 });
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(queue.size).toBe(1);
    // Taken back on this tab: the kinds refused before are sent again.
    transport.fail = false;
    queue.report("tab_hidden");
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(queue.size).toBe(0);
    expect(kindsSent(transport.sent)).toEqual(["blur", "tab_hidden"]);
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

  it("loses only the kind a contest does not record, and does not send that kind again", async () => {
    // The server's rule (409 invalid_state "This exam does not record …"): a batch refused so goes again one by one.
    const inner = memoryTransport();
    const refused: unknown[] = [];
    const notRecorded = new ApiError(409, "invalid_state", { message: "This exam does not record camera blocked" });
    const tries: string[][] = [];
    const transport = {
      ...inner,
      events: async (events: readonly PageEvent[]) => {
        tries.push(events.map((e) => e.kind));
        return events.some((e) => e.kind === "camera_blocked") ? Promise.reject(notRecorded) : inner.events(events);
      },
    };
    const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage, onRefused: (error) => refused.push(error) });
    for (const kind of ["tab_hidden", "paste_blocked", "camera_blocked", "camera_blocked", "tab_visible"] as const) queue.report(kind);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(kindsSent(inner.sent)).toEqual(["tab_hidden", "paste_blocked", "tab_visible"]);
    expect(queue.size).toBe(0);
    expect(refused).toEqual([notRecorded]);
    // The second camera_blocked was not even tried; a later one is not queued.
    expect(tries.filter((t) => t.length === 1 && t[0] === "camera_blocked")).toHaveLength(1);
    queue.report("camera_blocked");
    expect(queue.size).toBe(0);
    queue.stop();
  });

  it("drops a batch whole once the attempt has closed, not one event at a time", async () => {
    // The server answers an attempt that has closed with 409 invalid_state too: kinds it took before tell the two apart.
    const closedError = new ApiError(409, "invalid_state", { message: "The attempt has closed" });
    const closing = () => {
      const inner = memoryTransport();
      const state = { open: true, tries: [] as string[][], refused: [] as unknown[] };
      const transport = {
        ...inner,
        events: async (events: readonly PageEvent[]) => {
          state.tries.push(events.map((e) => e.kind));
          return state.open ? inner.events(events) : Promise.reject(closedError);
        },
      };
      const queue = eventQueue({ transport, attemptId: "a1", storage: localStorage, onRefused: (error) => state.refused.push(error) });
      return { queue, state };
    };

    // Submitted: a batch of kinds taken before is refused once, and dropped; so is every batch after.
    const first = closing();
    for (const kind of ["tab_hidden", "tab_visible", "blur", "focus"] as const) first.queue.report(kind);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    first.state.open = false;
    for (const kind of ["tab_hidden", "blur", "focus", "tab_visible", "blur"] as const) first.queue.report(kind);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(first.state.tries).toHaveLength(2);
    expect(first.queue.size).toBe(0);
    expect(first.state.refused).toEqual([closedError]);
    first.queue.report("copy_blocked");
    first.queue.report("drop_blocked");
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(first.state.tries.slice(2)).toEqual([["copy_blocked", "drop_blocked"]]);
    expect(first.queue.size).toBe(0);
    first.queue.stop();
    localStorage.clear();

    // A batch with a kind never sent before is tried one by one only until one taken before is refused.
    const second = closing();
    second.queue.report("tab_hidden");
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    second.state.open = false;
    for (const kind of ["paste_blocked", "tab_hidden", "blur", "focus"] as const) second.queue.report(kind);
    await vi.advanceTimersByTimeAsync(FLUSH_EVERY_MS);
    expect(second.state.tries.slice(1)).toEqual([["paste_blocked", "tab_hidden", "blur", "focus"], ["paste_blocked"], ["tab_hidden"]]);
    expect(second.queue.size).toBe(0);
    second.queue.stop();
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
