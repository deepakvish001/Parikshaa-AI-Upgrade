import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { counterUpdatesOf } from "@parikshaa/core/browser";
import { watchFocus, BURST_PHOTO_AFTER_MS, PHOTO_AFTER_MS, SHORT_BLUR_MS, SHORT_BLUR_REPEAT, SHORT_BLUR_WINDOW_MS } from "./focus.ts";
import { collect } from "./report.ts";

/** §6.2: a moment's blur is no event; a longer one is; a tab switch is one switch, not a hidden tab and a long blur. */

let visibility: DocumentVisibilityState = "visible";
let hasFocus = true;
beforeEach(() => {
  vi.useFakeTimers({ now: 0 });
  visibility = "visible";
  hasFocus = true;
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => visibility });
  vi.spyOn(document, "hasFocus").mockImplementation(() => hasFocus);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const blur = () => window.dispatchEvent(new Event("blur"));
const focus = () => window.dispatchEvent(new Event("focus"));
const hide = () => {
  visibility = "hidden";
  document.dispatchEvent(new Event("visibilitychange"));
};
const show = () => {
  visibility = "visible";
  document.dispatchEvent(new Event("visibilitychange"));
};

describe("leaving the window or the tab", () => {
  it("lets a moment's blur pass with no event and no picture", () => {
    const report = collect();
    const onAway = vi.fn();
    const watch = watchFocus({ report, onAway });
    blur();
    expect(watch.focused()).toBe(false);
    vi.advanceTimersByTime(SHORT_BLUR_MS - 100);
    focus();
    vi.advanceTimersByTime(10_000);
    expect(report.seen).toEqual([]);
    expect(onAway).not.toHaveBeenCalled();
    expect(watch.focused()).toBe(true);
    watch.stop();
  });

  it("reports short blurs that repeat, each as a blur and its focus, and pictures the screen early while they do", () => {
    // 1.4 s away and 0.3 s back, again and again: no single blur is long, the pattern is.
    const report = collect();
    const onAway = vi.fn();
    const watch = watchFocus({ report, onAway });
    const glance = () => {
      blur();
      vi.advanceTimersByTime(1_400);
      focus();
      vi.advanceTimersByTime(300);
    };
    for (let i = 1; i < SHORT_BLUR_REPEAT; i++) glance();
    expect(report.seen).toEqual([]);
    glance();
    // Those that waited for the pattern say when they ended (1.7 s apart), for a reviewer.
    const short = (agoMs: number) => {
      const detail = agoMs > 0 ? { awayMs: 1_400, short: true, agoMs } : { awayMs: 1_400, short: true };
      return [
        { kind: "blur", detail },
        { kind: "focus", detail },
      ];
    };
    expect(report.seen).toEqual(Array.from({ length: SHORT_BLUR_REPEAT }, (_, i) => short((SHORT_BLUR_REPEAT - 1 - i) * 1_700)).flat());
    expect(onAway).not.toHaveBeenCalled();
    // While they keep coming, each is reported at once, and the screen pictured a moment into it.
    blur();
    vi.advanceTimersByTime(BURST_PHOTO_AFTER_MS);
    expect(onAway).toHaveBeenCalledOnce();
    vi.advanceTimersByTime(1_400 - BURST_PHOTO_AFTER_MS);
    focus();
    expect(report.seen).toHaveLength(SHORT_BLUR_REPEAT * 2 + 2);
    // The server counts them as blurs, none as a long one.
    const updates = report.seen.flatMap((e) => counterUpdatesOf({ kind: e.kind, detail: e.detail ?? null, source: "page" }));
    expect(updates.some((u) => u.key === "blur.long")).toBe(false);
    expect(updates.filter((u) => u.key === "blur" && u.n === 1)).toHaveLength(SHORT_BLUR_REPEAT + 1);
    // A minute with none ends the run: the next lone one is no event again.
    vi.advanceTimersByTime(SHORT_BLUR_WINDOW_MS + 1);
    glance();
    expect(report.seen).toHaveLength(SHORT_BLUR_REPEAT * 2 + 2);
    watch.stop();
  });

  it("does not count as short a blur in which the tab was hidden, nor two far apart", () => {
    const report = collect();
    const watch = watchFocus({ report });
    for (let i = 0; i < SHORT_BLUR_REPEAT; i++) {
      blur();
      hide();
      vi.advanceTimersByTime(500);
      show();
      focus();
      vi.advanceTimersByTime(SHORT_BLUR_WINDOW_MS / 2 + 1);
    }
    expect(report.seen.map((e) => e.kind)).toEqual(Array.from({ length: SHORT_BLUR_REPEAT }, () => ["tab_hidden", "tab_visible"]).flat());
    for (let i = 0; i < SHORT_BLUR_REPEAT; i++) {
      blur();
      vi.advanceTimersByTime(1_000);
      focus();
      vi.advanceTimersByTime(SHORT_BLUR_WINDOW_MS / 2 + 1);
    }
    expect(report.seen).toHaveLength(SHORT_BLUR_REPEAT * 2);
    watch.stop();
  });

  it("reports a longer blur and its end, and asks for one picture of the screen", () => {
    const report = collect();
    const onAway = vi.fn();
    const watch = watchFocus({ report, onAway });
    blur();
    vi.advanceTimersByTime(SHORT_BLUR_MS);
    vi.advanceTimersByTime(PHOTO_AFTER_MS - SHORT_BLUR_MS);
    vi.advanceTimersByTime(5_000);
    focus();
    expect(report.seen).toEqual([
      { kind: "blur", detail: { awayMs: SHORT_BLUR_MS } },
      { kind: "focus", detail: { awayMs: PHOTO_AFTER_MS + 5_000 } },
    ]);
    expect(onAway).toHaveBeenCalledOnce();
    // The server counts it as one switch away (blur.long).
    expect(counterUpdatesOf({ kind: "focus", source: "page", detail: report.seen[1]!.detail ?? null }).map((u) => u.key)).toContain("blur.long");
    watch.stop();
  });

  it("counts a tab switch once: hidden and visible, no blur sent, and the picture still taken", () => {
    const report = collect();
    const onAway = vi.fn();
    const watch = watchFocus({ report, onAway });
    blur();
    hide();
    vi.advanceTimersByTime(4_000);
    show();
    focus();
    expect(report.seen).toEqual([{ kind: "tab_hidden" }, { kind: "tab_visible", detail: { awayMs: 4_000 } }]);
    expect(onAway).toHaveBeenCalledOnce();
    watch.stop();
  });

  it("marks the focus of a blur in which the tab was then hidden, so it is not a second switch", () => {
    const report = collect();
    const watch = watchFocus({ report });
    blur();
    vi.advanceTimersByTime(3_000);
    hide();
    vi.advanceTimersByTime(1_000);
    show();
    focus();
    expect(report.seen.map((e) => e.kind)).toEqual(["blur", "tab_hidden", "tab_visible", "focus"]);
    const end = report.seen[3]!;
    expect(end.detail).toEqual({ awayMs: 4_000, hidden: true });
    expect(counterUpdatesOf({ kind: "focus", source: "page", detail: end.detail ?? null }).map((u) => u.key)).not.toContain("blur.long");
    watch.stop();
  });

  it("starts a span when the contest goes live with the candidate elsewhere", () => {
    hasFocus = false;
    visibility = "hidden";
    const report = collect();
    const watch = watchFocus({ report });
    expect(report.seen).toEqual([{ kind: "tab_hidden" }]);
    expect(watch.visible()).toBe(false);
    expect(watch.focused()).toBe(false);
    watch.stop();
  });

  it("stops listening when stopped", () => {
    const report = collect();
    watchFocus({ report }).stop();
    hide();
    blur();
    vi.advanceTimersByTime(5_000);
    expect(report.seen).toEqual([]);
  });
});
