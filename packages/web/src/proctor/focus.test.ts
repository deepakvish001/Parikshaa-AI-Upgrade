import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { counterUpdatesOf } from "@parikshaa/core/browser";
import { watchFocus, PHOTO_AFTER_MS, SHORT_BLUR_MS } from "./focus.ts";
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
