import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { counterUpdatesOf } from "@parikshaa/core/browser";
import type { Camera } from "../camera.ts";
import { collect } from "./report.ts";
import { lightOf, lightStep, startWebcam, DARK_MS, EVENT_PHOTO_EVERY_MS, LIGHT_EVERY_MS, type LightState } from "./webcam.ts";

/** §6.2: webcam photos at the interval and for findings; the camera stopping or covered, and back. */

function fakeCamera(label = "FaceTime HD Camera") {
  let ended: (() => void) | null = null;
  let shots = 0;
  const camera = {
    stream: { getVideoTracks: () => [{ label }] } as unknown as MediaStream,
    capture: vi.fn(() => `photo${++shots}`),
    onEnded: (l: () => void) => {
      ended = l;
    },
    stop: vi.fn(),
  } satisfies Camera;
  return { camera, end: () => ended?.() };
}

describe("the lens's light", () => {
  it("reports a lens dark for 10 seconds, and the light back", () => {
    let s: LightState = { darkSince: null, reported: false };
    const events: unknown[] = [];
    for (const [t, level] of [
      [0, 0.5],
      [1_000, 0.02],
      [6_000, 0.03],
      [1_000 + DARK_MS, 0.01],
      [20_000, 0.02],
      [25_000, 0.3],
    ] as const) {
      const step = lightStep(s, level, t);
      s = step.state;
      if (step.event !== null) events.push(step.event);
    }
    expect(events).toEqual([{ kind: "camera_blocked" }, { kind: "camera_on", awayMs: 24_000 }]);
  });

  it("does not take a dim room for a covered lens", () => {
    let s: LightState = { darkSince: null, reported: false };
    for (let t = 0; t < 60_000; t += 2_500) {
      const step = lightStep(s, 0.12, t);
      s = step.state;
      expect(step.event).toBeNull();
    }
  });

  it("measures a frame's mean light", () => {
    expect(lightOf(new Uint8ClampedArray([0, 0, 0, 255, 0, 0, 0, 255]))).toBe(0);
    expect(lightOf(new Uint8ClampedArray([255, 255, 255, 255]))).toBeCloseTo(1);
    expect(lightOf(new Uint8ClampedArray([]))).toBe(1);
  });
});

describe("the webcam over the contest", () => {
  beforeEach(() => vi.useFakeTimers({ now: 0 }));
  afterEach(() => vi.useRealTimers());

  const dark = { level: 0.5 };
  const light = () => ({ read: () => dark.level, stop: vi.fn() });

  it("takes a photo at once and at the interval, and one for a finding at most every 10 seconds, each saying why", async () => {
    const { camera } = fakeCamera();
    const sent: string[] = [];
    const triggers: string[] = [];
    const webcam = startWebcam({ report: collect(), everySeconds: 60, send: async (p, trigger) => void (sent.push(p), triggers.push(trigger)), camera, light });
    expect(sent).toEqual(["photo1"]);
    expect(webcam.photo("event:no_face")).toBe(true);
    expect(webcam.photo("event:many_faces")).toBe(false);
    await vi.advanceTimersByTimeAsync(EVENT_PHOTO_EVERY_MS);
    expect(webcam.photo("event:many_faces")).toBe(true);
    await vi.advanceTimersByTimeAsync(60_000 - EVENT_PHOTO_EVERY_MS);
    expect(sent).toHaveLength(4);
    expect(triggers).toEqual(["interval", "event:no_face", "event:many_faces", "interval"]);
    webcam.stop();
    // The lobby's camera is the lobby's to stop.
    expect(camera.stop).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(120_000);
    expect(sent).toHaveLength(4);
  });

  it("reports the camera stopping, and back when asked again, as one span", async () => {
    const first = fakeCamera();
    const second = fakeCamera();
    const report = collect();
    const states: boolean[] = [];
    const webcam = startWebcam({ report, everySeconds: 60, send: async () => undefined, camera: first.camera, open: async () => second.camera, onState: (on) => states.push(on), light });
    vi.setSystemTime(5_000);
    first.end();
    expect(webcam.on()).toBe(false);
    expect(webcam.photo("event:no_face")).toBe(false);
    vi.setSystemTime(9_000);
    await expect(webcam.restart()).resolves.toBe(true);
    expect(report.seen).toEqual([{ kind: "camera_off" }, { kind: "camera_on", detail: { awayMs: 4_000, from: "camera_off" } }]);
    expect(states).toEqual([true, false, true]);
    expect(counterUpdatesOf({ kind: "camera_on", source: "page", detail: report.seen[1]!.detail ?? null }).map((u) => u.key)).toEqual(["camera_on", "camera_off"]);
    webcam.stop();
    expect(second.camera.stop).toHaveBeenCalled();
  });

  it("reports a covered lens, and a virtual camera by its name", async () => {
    const { camera } = fakeCamera("OBS Virtual Camera");
    const report = collect();
    const webcam = startWebcam({ report, everySeconds: null, send: async () => undefined, camera, light });
    dark.level = 0.01;
    await vi.advanceTimersByTimeAsync(DARK_MS + LIGHT_EVERY_MS * 2);
    dark.level = 0.5;
    await vi.advanceTimersByTimeAsync(LIGHT_EVERY_MS);
    expect(report.seen.map((e) => e.kind)).toEqual(["virtual_camera", "camera_blocked", "camera_on"]);
    expect(report.seen[0]!.detail).toEqual({ label: "OBS Virtual Camera" });
    expect(report.seen[2]!.detail).toMatchObject({ from: "camera_blocked" });
    webcam.stop();
  });

  it("says why when the camera cannot be opened", async () => {
    const report = collect();
    const denied = Object.assign(new Error("camera denied"), { reason: "denied" });
    startWebcam({ report, everySeconds: 60, send: async () => undefined, open: async () => Promise.reject(denied), light }).stop;
    await vi.advanceTimersByTimeAsync(10);
    expect(report.seen).toEqual([{ kind: "camera_off", detail: { reason: "denied" } }]);
  });
});
