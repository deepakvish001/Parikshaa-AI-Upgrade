import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { devtoolsGap, devtoolsStep, watchDevtools, DEVTOOLS_EVERY_MS, DEVTOOLS_GAP, type DevtoolsState } from "./devtools.ts";
import { collect } from "./report.ts";

/** §6.2: docked developer tools change the viewport's shape in full screen; zoom does not. */

describe("the gap", () => {
  const screen = { screenWidth: 1920, screenHeight: 1080 };

  it("is nothing in full screen at any zoom", () => {
    expect(devtoolsGap({ innerWidth: 1920, innerHeight: 1080, ...screen })).toEqual({ dw: 0, dh: 0 });
    // 150%: the viewport is smaller in CSS pixels, its shape the screen's.
    expect(devtoolsGap({ innerWidth: 1280, innerHeight: 720, ...screen })).toEqual({ dw: 0, dh: 0 });
    // 67%.
    expect(devtoolsGap({ innerWidth: 2866, innerHeight: 1612, ...screen }).dw).toBeLessThan(5);
  });

  it("is the docked panel's width or height, in CSS pixels", () => {
    expect(devtoolsGap({ innerWidth: 1420, innerHeight: 1080, ...screen })).toEqual({ dw: 500, dh: 0 });
    expect(devtoolsGap({ innerWidth: 1920, innerHeight: 780, ...screen })).toEqual({ dw: 0, dh: 300 });
    // Docked at 150%: 500 device-independent pixels are 333 CSS pixels.
    expect(devtoolsGap({ innerWidth: Math.round(1420 / 1.5), innerHeight: 720, ...screen }).dw).toBeGreaterThanOrEqual(DEVTOOLS_GAP);
  });

  it("is nothing when the browser says no sizes", () => {
    expect(devtoolsGap({ innerWidth: 0, innerHeight: 0, screenWidth: 0, screenHeight: 0 })).toEqual({ dw: 0, dh: 0 });
  });
});

describe("the check", () => {
  it("reports at the second check over the gap, once, until it closes", () => {
    let s: DevtoolsState = { over: 0, reported: false };
    const found: unknown[] = [];
    for (const dw of [400, 400, 400, 0, 400, 400]) {
      const step = devtoolsStep(s, { dw, dh: 0 });
      s = step.state;
      found.push(step.found);
    }
    expect(found).toEqual([null, { dw: 400, dh: 0 }, null, null, null, { dw: 400, dh: 0 }]);
    // A small panel (a password manager's bar) is not developer tools.
    expect(devtoolsStep({ over: 5, reported: false }, { dw: DEVTOOLS_GAP - 1, dh: 0 }).found).toBeNull();
  });
});

describe("watching", () => {
  let fullscreen: Element | null;
  beforeEach(() => {
    vi.useFakeTimers({ now: 0 });
    fullscreen = document.documentElement;
    Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => fullscreen });
    Object.defineProperty(window.screen, "width", { configurable: true, value: 1920 });
    Object.defineProperty(window.screen, "height", { configurable: true, value: 1080 });
    Object.assign(window, { innerWidth: 1920, innerHeight: 1080 });
  });
  afterEach(() => vi.useRealTimers());

  it("checks only in full screen, and asks for a picture when it reports", () => {
    const report = collect();
    const onFound = vi.fn();
    const stop = watchDevtools({ report, onFound });
    vi.advanceTimersByTime(DEVTOOLS_EVERY_MS * 3);
    Object.assign(window, { innerWidth: 1400 });
    fullscreen = null;
    vi.advanceTimersByTime(DEVTOOLS_EVERY_MS * 3);
    expect(report.seen).toEqual([]);
    fullscreen = document.documentElement;
    vi.advanceTimersByTime(DEVTOOLS_EVERY_MS * 2);
    expect(report.seen).toEqual([{ kind: "devtools", detail: { how: "size", dw: 520, dh: 0 } }]);
    expect(onFound).toHaveBeenCalledOnce();
    stop();
    vi.advanceTimersByTime(DEVTOOLS_EVERY_MS * 5);
    expect(report.seen).toHaveLength(1);
  });
});
