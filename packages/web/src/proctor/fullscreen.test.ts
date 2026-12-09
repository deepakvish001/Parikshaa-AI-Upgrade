import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { countedExit } from "@parikshaa/core/browser";
import { enterFullscreen, exitStep, expectExitStep, fullscreenState, loadExits, overlayOf, returnStep, saveExits, watchFullscreen, EXPECT_EXIT_MS, type FullscreenState } from "./fullscreen.ts";
import { collect } from "./report.ts";

/** §6.3: every exit reported, the expected one not counted, the limit's exit submits once, the count outlives a reload. */

let element: Element | null = null;
beforeEach(() => {
  element = null;
  Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => element });
  localStorage.clear();
});
afterEach(() => {
  vi.useRealTimers();
});

const goOut = () => {
  element = null;
  document.dispatchEvent(new Event("fullscreenchange"));
};
const goIn = () => {
  element = document.documentElement;
  document.dispatchEvent(new Event("fullscreenchange"));
};

describe("the full screen state machine", () => {
  it("counts each exit, says how long the page was out, and submits at the limit once", () => {
    let s: FullscreenState = fullscreenState(3, 0, true, 0);
    const kinds: string[] = [];
    for (let i = 1; i <= 4; i++) {
      const out = exitStep(s, i * 1_000);
      kinds.push(...out.events.map((e) => e.kind));
      expect(out.state.counted).toBe(i);
      expect(out.submit).toBe(i === 3);
      const back = returnStep(out.state, i * 1_000 + 400);
      expect(back.events).toEqual([{ kind: "fullscreen_return", detail: { awayMs: 400 } }]);
      s = back.state;
    }
    expect(kinds).toEqual(["fullscreen_exit", "fullscreen_exit", "fullscreen_exit", "auto_submit", "fullscreen_exit"]);
    expect(s.submitted).toBe(true);
  });

  it("does not count an exit the page expected (a share picker), and the server's rule agrees", () => {
    let s = fullscreenState(2, 1, true, 0);
    s = expectExitStep(s, "screen_share", 10_000);
    const out = exitStep(s, 10_000 + EXPECT_EXIT_MS - 1);
    expect(out.events).toEqual([{ kind: "fullscreen_exit", detail: { n: 1, expected: true, reason: "screen_share" } }]);
    expect(out.submit).toBe(false);
    expect(countedExit(out.events[0]!)).toBe(false);
    // The window is spent: the next exit counts, and reaches the limit.
    const back = returnStep(out.state, 11_000).state;
    const next = exitStep(back, 12_000);
    expect(next.events[0]).toEqual({ kind: "fullscreen_exit", detail: { n: 2 } });
    expect(countedExit(next.events[0]!)).toBe(true);
    expect(next.submit).toBe(true);
  });

  it("counts an exit after the expected window has passed", () => {
    const s = expectExitStep(fullscreenState(null, 0, true, 0), "camera", 0);
    const out = exitStep(s, EXPECT_EXIT_MS + 1);
    expect(out.events[0]!.detail).toEqual({ n: 1 });
  });

  it("warns on the last chance, never without a limit", () => {
    expect(overlayOf(fullscreenState(5, 4, false))).toMatchObject({ show: true, counted: 4, limit: 5, lastChance: true });
    expect(overlayOf(fullscreenState(5, 3, false)).lastChance).toBe(false);
    expect(overlayOf(fullscreenState(null, 9, false)).lastChance).toBe(false);
    expect(overlayOf(fullscreenState(5, 2, true)).show).toBe(false);
  });

  it("ignores an exit while out and a return while in", () => {
    const out = fullscreenState(null, 0, false, 0);
    expect(exitStep(out, 5).events).toEqual([]);
    const inside = fullscreenState(null, 0, true, 0);
    expect(returnStep(inside, 5).events).toEqual([]);
  });
});

describe("watching the browser's full screen", () => {
  it("reports exits and returns, expects the page's own exit, and submits at the limit", () => {
    vi.useFakeTimers({ now: 0 });
    const report = collect();
    const submitted = vi.fn();
    const changes: boolean[] = [];
    element = document.documentElement;
    const watch = watchFullscreen({ report, limit: 2, attemptId: "a1", storage: localStorage, onAutoSubmit: submitted, onChange: (s) => changes.push(s.inFullscreen) });

    vi.setSystemTime(1_000);
    watch.expectExit("screen_share");
    goOut();
    vi.setSystemTime(1_500);
    goIn();
    vi.setSystemTime(10_000);
    goOut();
    vi.setSystemTime(12_000);
    goIn();
    vi.setSystemTime(20_000);
    goOut();
    expect(report.seen).toEqual([
      { kind: "fullscreen_exit", detail: { n: 0, expected: true, reason: "screen_share" } },
      { kind: "fullscreen_return", detail: { awayMs: 500 } },
      { kind: "fullscreen_exit", detail: { n: 1 } },
      { kind: "fullscreen_return", detail: { awayMs: 2_000 } },
      { kind: "fullscreen_exit", detail: { n: 2 } },
      { kind: "auto_submit", detail: { reason: "fullscreen_exits", n: 2 } },
    ]);
    expect(submitted).toHaveBeenCalledOnce();
    expect(watch.state()).toMatchObject({ inFullscreen: false, counted: 2, submitted: true });
    expect(changes.at(-1)).toBe(false);
    watch.stop();
    goIn();
    expect(report.seen).toHaveLength(6);
  });

  it("keeps the count across a reload, and counts a reload made in full screen as an exit", () => {
    const report = collect();
    saveExits(localStorage, "a1", { counted: 1, inFullscreen: true });
    element = null;
    const watch = watchFullscreen({ report, limit: 5, attemptId: "a1", storage: localStorage });
    expect(report.seen).toEqual([{ kind: "fullscreen_exit", detail: { n: 2, reason: "reload" } }]);
    expect(loadExits(localStorage, "a1")).toEqual({ counted: 2, inFullscreen: false });
    watch.stop();

    // Reloaded again while out: nothing new.
    const again = collect();
    watchFullscreen({ report: again, limit: 5, attemptId: "a1", storage: localStorage }).stop();
    expect(again.seen).toEqual([]);
  });

  it("counts a reload made before any change, the page in full screen since the start", () => {
    element = document.documentElement;
    watchFullscreen({ report: collect(), limit: 5, attemptId: "a6", storage: localStorage }).stop();
    expect(loadExits(localStorage, "a6")).toEqual({ counted: 0, inFullscreen: true });
    element = null;
    const report = collect();
    watchFullscreen({ report, limit: 5, attemptId: "a6", storage: localStorage }).stop();
    expect(report.seen).toEqual([{ kind: "fullscreen_exit", detail: { n: 1, reason: "reload" } }]);
  });

  it("asks again for the submit a reload finds owed, once per load, and says it is due", () => {
    // The fifth exit was counted offline and the page reloaded before its submit reached the server.
    const report = collect();
    saveExits(localStorage, "a3", { counted: 5, inFullscreen: false });
    const submitted = vi.fn();
    const watch = watchFullscreen({ report, limit: 5, attemptId: "a3", storage: localStorage, onAutoSubmit: submitted });
    expect(submitted).toHaveBeenCalledOnce();
    expect(report.seen).toEqual([]);
    expect(overlayOf(watch.state())).toMatchObject({ counted: 5, lastChance: false, submitted: true });
    goIn();
    goOut();
    expect(submitted).toHaveBeenCalledOnce();
    watch.stop();

    // The reload itself reaches the limit: one submit, not two.
    const last = vi.fn();
    saveExits(localStorage, "a4", { counted: 4, inFullscreen: true });
    element = null;
    watchFullscreen({ report: collect(), limit: 5, attemptId: "a4", storage: localStorage, onAutoSubmit: last }).stop();
    expect(last).toHaveBeenCalledOnce();
    // Below the limit, nothing is owed.
    const none = vi.fn();
    saveExits(localStorage, "a5", { counted: 3, inFullscreen: false });
    watchFullscreen({ report: collect(), limit: 5, attemptId: "a5", storage: localStorage, onAutoSubmit: none }).stop();
    expect(none).not.toHaveBeenCalled();
  });

  it("does not count a page that was never in full screen", () => {
    const report = collect();
    const watch = watchFullscreen({ report, limit: 5, attemptId: "a2", storage: localStorage });
    expect(report.seen).toEqual([]);
    expect(overlayOf(watch.state()).show).toBe(true);
    goIn();
    expect(report.seen).toEqual([{ kind: "fullscreen_return", detail: { awayMs: expect.any(Number) } }]);
    watch.stop();
  });

  it("reports a split view in full screen, at most every 10 seconds", () => {
    vi.useFakeTimers({ now: 0 });
    const report = collect();
    Object.assign(window, { innerWidth: 1440, innerHeight: 900 });
    element = document.documentElement;
    const watch = watchFullscreen({ report, limit: null });
    Object.assign(window, { innerWidth: 720 });
    window.dispatchEvent(new Event("resize"));
    Object.assign(window, { innerWidth: 1440 });
    window.dispatchEvent(new Event("resize"));
    Object.assign(window, { innerWidth: 700 });
    window.dispatchEvent(new Event("resize"));
    expect(report.seen).toEqual([{ kind: "resize", detail: { w: 720, h: 900 } }]);
    vi.setSystemTime(11_000);
    Object.assign(window, { innerWidth: 1440 });
    window.dispatchEvent(new Event("resize"));
    Object.assign(window, { innerWidth: 600 });
    window.dispatchEvent(new Event("resize"));
    expect(report.seen).toHaveLength(2);
    watch.stop();
  });

  it("asks for full screen with the browser's bar hidden, and holds Escape where it can", async () => {
    const lock = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "keyboard", { configurable: true, value: { lock } });
    const request = vi.fn(async () => {
      element = document.documentElement;
    });
    document.documentElement.requestFullscreen = request as unknown as Element["requestFullscreen"];
    await expect(enterFullscreen()).resolves.toBe(true);
    expect(request).toHaveBeenCalledWith({ navigationUI: "hide" });
    expect(lock).toHaveBeenCalledWith(["Escape"]);

    element = null;
    document.documentElement.requestFullscreen = vi.fn(async () => {
      throw new TypeError("not from a gesture");
    }) as unknown as Element["requestFullscreen"];
    await expect(enterFullscreen()).resolves.toBe(false);
    Reflect.deleteProperty(navigator, "keyboard");
  });

  it("forgets nothing it cannot read", () => {
    localStorage.setItem("parikshaa.contest.a9.fullscreen", "{not json");
    expect(loadExits(localStorage, "a9")).toBeNull();
    localStorage.setItem("parikshaa.contest.a9.fullscreen", JSON.stringify({ counted: -1, inFullscreen: true }));
    expect(loadExits(localStorage, "a9")).toBeNull();
    expect(loadExits(null, "a9")).toBeNull();
  });
});
