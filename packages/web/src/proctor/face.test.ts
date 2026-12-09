import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { counterUpdatesOf } from "@parikshaa/core/browser";
import {
  faceStep,
  faceUnavailableStep,
  startFaceCheck,
  yawOf,
  FACE_EVERY_CPU_MS,
  FACE_EVERY_MS,
  FACE_RETRY_MAX_MS,
  FACE_RETRY_MS,
  FACE_START,
  MANY_FACE_AREA,
  NO_FACE_MS,
  TURNED_MS,
  type FaceDetector,
  type FaceState,
  type FoundFace,
} from "./face.ts";
import { collect } from "./report.ts";

/**
 * §6.2, §6.4: the face check's state machine, run with a stand-in detector (jsdom has no WebGL, and the model's own
 * accuracy is the e2e suite's, with a fixture face).
 */

const face = (size = 0.3, yaw: number | null = 0): FoundFace => ({ box: { x: 0.3, y: 0.2, width: size, height: size }, yaw });
const ONE = [face()];
const TWO = [face(0.3), face(0.26)];

/** Runs a script of checks, one every 2.5 s, from t = 0; returns what was reported. */
function run(checks: readonly (readonly FoundFace[])[], start: FaceState = FACE_START) {
  let state = start;
  const out: { at: number; kind: string; detail?: unknown; photo: boolean }[] = [];
  checks.forEach((faces, i) => {
    const at = i * FACE_EVERY_MS;
    const step = faceStep(state, faces, at);
    state = step.state;
    for (const f of step.findings) out.push(f.detail === undefined ? { at, kind: f.kind, photo: f.photo } : { at, kind: f.kind, detail: f.detail, photo: f.photo });
  });
  return { out, state };
}

describe("the face check", () => {
  it("reports no face after 10 seconds in a row, with a photo, and when it is back how long it was gone", () => {
    const empty = Array.from({ length: 6 }, () => [] as FoundFace[]);
    const { out, state } = run([ONE, ...empty, ONE]);
    expect(out).toEqual([
      { at: (1 + NO_FACE_MS / FACE_EVERY_MS) * FACE_EVERY_MS, kind: "no_face", photo: true },
      { at: 7 * FACE_EVERY_MS, kind: "face_back", detail: { awayMs: 6 * FACE_EVERY_MS, from: "no_face" }, photo: false },
    ]);
    expect(state.status).toBe("one");
    // The server's span: no_face opens it, face_back from no_face closes it.
    expect(counterUpdatesOf({ kind: "face_back", source: "page", detail: out[1]!.detail as Record<string, unknown> }).map((u) => u.key)).toContain("no_face");
  });

  it("does not report a face missing for less than 10 seconds", () => {
    const { out } = run([ONE, [], [], [], ONE, [], [], ONE]);
    expect(out).toEqual([]);
  });

  it("reports two faces at the second check in a row, once, and not a small face on a poster", () => {
    const { out, state } = run([ONE, TWO, ONE, TWO, TWO, TWO, ONE, TWO, TWO]);
    expect(out.filter((f) => f.kind === "many_faces")).toEqual([
      { at: 4 * FACE_EVERY_MS, kind: "many_faces", detail: { count: 2 }, photo: true },
      { at: 8 * FACE_EVERY_MS, kind: "many_faces", detail: { count: 2 }, photo: true },
    ]);
    expect(state.status).toBe("many");
    const poster = face(Math.sqrt(MANY_FACE_AREA) - 0.01);
    expect(run([[face(), poster], [face(), poster], [face(), poster]]).out).toEqual([]);
  });

  it("reports a face turned sideways for 6 seconds, not one looking down, and when it is back", () => {
    const turned = [face(0.3, 0.6)];
    const checks = [ONE, ...Array.from({ length: Math.ceil(TURNED_MS / FACE_EVERY_MS) + 1 }, () => turned), ONE];
    const { out } = run(checks);
    expect(out.map((f) => f.kind)).toEqual(["face_turned", "face_back"]);
    expect(out[1]!.detail).toMatchObject({ from: "face_turned" });
    // A yaw within the bound (looking down moves pitch, not yaw), or one not known, is facing the screen.
    expect(run([[face(0.3, 0.3)], [face(0.3, 0.3)], [face(0.3, 0.3)], [face(0.3, 0.3)], [face(0.3, null)]]).out).toEqual([]);
  });

  it("says once that the check cannot run", () => {
    const first = faceUnavailableStep(FACE_START);
    expect(first.findings).toEqual([{ kind: "face_check_unavailable", photo: false }]);
    expect(first.state.status).toBe("unavailable");
    expect(faceUnavailableStep(first.state).findings).toEqual([]);
  });

  it("works out yaw from the jaw and the tip of the nose", () => {
    const jaw = [{ x: 100, y: 100 }, ...Array.from({ length: 15 }, () => ({ x: 150, y: 150 })), { x: 200, y: 100 }];
    const nose = (x: number) => [{ x, y: 100 }, { x, y: 110 }, { x, y: 120 }, { x, y: 130 }];
    expect(yawOf(jaw, nose(150))).toBe(0);
    expect(yawOf(jaw, nose(180))).toBeCloseTo(0.6);
    expect(yawOf(jaw, nose(110))).toBeCloseTo(-0.8);
    expect(yawOf(jaw, nose(400))).toBe(1);
    expect(yawOf([], nose(150))).toBeNull();
  });
});

describe("running the check", () => {
  beforeEach(() => vi.useFakeTimers({ now: 0 }));
  afterEach(() => vi.useRealTimers());

  const detector = (script: (readonly FoundFace[])[], backend: "webgl" | "cpu" = "webgl"): FaceDetector & { calls: number } => {
    const d = {
      backend,
      calls: 0,
      async detect() {
        return { faces: script[Math.min(d.calls++, script.length - 1)]! };
      },
    };
    return d;
  };

  it("checks every 2.5 s, asks for a photo with each finding, and tells the beat the status", async () => {
    const report = collect();
    const onPhoto = vi.fn();
    const statuses: (string | null)[] = [];
    const d = detector([ONE, TWO, TWO, ONE]);
    const stop = startFaceCheck({ report, frames: () => true, load: async () => d, onPhoto, onStatus: (s) => statuses.push(s) });
    await vi.advanceTimersByTimeAsync(FACE_EVERY_MS * 4 + 10);
    expect(d.calls).toBe(4);
    expect(report.seen).toEqual([{ kind: "many_faces", detail: { count: 2 } }]);
    expect(onPhoto).toHaveBeenCalledWith("event:many_faces");
    expect(statuses).toEqual(["one", "many", "one"]);
    stop();
    await vi.advanceTimersByTimeAsync(FACE_EVERY_MS * 4);
    expect(d.calls).toBe(4);
  });

  it("checks half as often on the CPU, and skips a check with no frame yet", async () => {
    const report = collect();
    const d = detector([ONE], "cpu");
    let frames = 0;
    const stop = startFaceCheck({ report, frames: () => ++frames > 1, load: async () => d });
    await vi.advanceTimersByTimeAsync(FACE_EVERY_CPU_MS * 3 + 10);
    expect(frames).toBe(3);
    expect(d.calls).toBe(2);
    stop();
  });

  it("says unavailable when the model does not load, or fails", async () => {
    const report = collect();
    const statuses: (string | null)[] = [];
    const stopFirst = startFaceCheck({ report, frames: () => true, load: () => Promise.reject(new Error("no webgl, no cpu")), onStatus: (s) => statuses.push(s) });
    await vi.advanceTimersByTimeAsync(10);
    expect(report.seen).toEqual([{ kind: "face_check_unavailable" }]);
    expect(statuses).toEqual(["unavailable"]);
    // Tried again, less and less often, and said once.
    await vi.advanceTimersByTimeAsync(FACE_RETRY_MS * 7);
    expect(report.seen).toEqual([{ kind: "face_check_unavailable" }]);
    stopFirst();

    const again = collect();
    const broken: FaceDetector = { backend: "webgl", detect: async () => Promise.reject(new Error("context lost")) };
    const stop = startFaceCheck({ report: again, frames: () => true, load: async () => broken });
    await vi.advanceTimersByTimeAsync(FACE_EVERY_MS * 3 + 10);
    expect(again.seen).toEqual([{ kind: "face_check_unavailable" }]);
    stop();
  });

  it("tries a failed load again, and checks once one works", async () => {
    // The model's files did not come (the network for a moment, a deploy): 5 s on, then 10 s on, it is asked again.
    const report = collect();
    const statuses: (string | null)[] = [];
    const d = detector([ONE]);
    const load = vi.fn(async () => (load.mock.calls.length < 3 ? Promise.reject(new Error("404 /proctor-model")) : d));
    const stop = startFaceCheck({ report, frames: () => true, load, onStatus: (s) => statuses.push(s) });
    await vi.advanceTimersByTimeAsync(10);
    expect(load).toHaveBeenCalledTimes(1);
    expect(statuses).toEqual(["unavailable"]);
    await vi.advanceTimersByTimeAsync(FACE_RETRY_MS);
    expect(load).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(FACE_RETRY_MS * 2);
    expect(load).toHaveBeenCalledTimes(3);
    await vi.advanceTimersByTimeAsync(FACE_EVERY_MS + 10);
    expect(d.calls).toBe(1);
    expect(statuses).toEqual(["unavailable", "one"]);
    expect(report.seen).toEqual([{ kind: "face_check_unavailable" }]);
    stop();
    await vi.advanceTimersByTimeAsync(FACE_RETRY_MAX_MS);
    expect(load).toHaveBeenCalledTimes(3);
  });
});
