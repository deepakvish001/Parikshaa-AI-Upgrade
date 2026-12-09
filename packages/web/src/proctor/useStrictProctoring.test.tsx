import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS, type ProctoringPolicy } from "@parikshaa/core/browser";
import type { Camera } from "../camera.ts";
import type { ScreenShare } from "../screen.ts";
import type { FaceDetector, FoundFace } from "./face.ts";
import { memoryTransport, type Sent } from "./transport.ts";
import { useStrictProctoring, type ProctorPhase, type StrictProctoringOptions } from "./useStrictProctoring.ts";

/** §6: the hook runs what the policy asks, when the phase allows, and gives the overlays what they need. */

let fullscreen: Element | null = null;
let extended = false;

beforeEach(() => {
  vi.useFakeTimers({ now: 1_000_000 });
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(async () => undefined);
  localStorage.clear();
  fullscreen = document.documentElement;
  extended = false;
  Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => fullscreen });
  Object.defineProperty(window.screen, "isExtended", { configurable: true, get: () => extended });
  document.body.innerHTML = `<main id="ws"><section><p>Statement</p></section><div class="cm-editor"><div id="code" contenteditable="true"></div></div></main>`;
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

function fakeCamera(): Camera & { end(): void } {
  let ended: (() => void) | null = null;
  return {
    stream: { getVideoTracks: () => [{ label: "FaceTime HD Camera" }] } as unknown as MediaStream,
    capture: vi.fn(() => "webcam-jpeg"),
    onEnded: (l) => {
      ended = l;
    },
    stop: vi.fn(),
    end: () => ended?.(),
  };
}
function fakeShare(): ScreenShare & { end(): void } {
  const listeners: (() => void)[] = [];
  return {
    stream: { getVideoTracks: () => [{ readyState: "live" }] } as unknown as MediaStream,
    onEnded: (l) => void listeners.push(l),
    stop: vi.fn(),
    end: () => listeners.splice(0).forEach((l) => l()),
  };
}
const detector = (faces: readonly FoundFace[] = [{ box: { x: 0, y: 0, width: 0.3, height: 0.3 }, yaw: 0 }]): FaceDetector => ({ backend: "webgl", detect: async () => ({ faces }) });

const events = (sent: readonly Sent[]) => sent.flatMap((s) => (s.type === "events" ? s.events : []));
const kinds = (sent: readonly Sent[]) => events(sent).map((e) => e.kind);

function mount(policy: ProctoringPolicy | null, phase: ProctorPhase, extra: Partial<StrictProctoringOptions> = {}) {
  const transport = memoryTransport();
  const camera = fakeCamera();
  const share = fakeShare();
  const loadDetector = vi.fn(async () => detector());
  const listen = vi.fn(async () => ({ stop: vi.fn() }));
  const root = { current: document.getElementById("ws") };
  const options: StrictProctoringOptions = { attemptId: "a1", deviceId: "tab-1", camera, share, loadDetector, listen, root, storage: localStorage, ...extra };
  const hook = renderHook(({ p }: { p: ProctorPhase }) => useStrictProctoring(transport, policy, p, options), { initialProps: { p: phase } });
  return { hook, transport, camera, share, loadDetector, listen };
}

describe("in the lobby", () => {
  it("beats and loads the face model, and watches nothing yet", async () => {
    const { hook, transport, loadDetector } = mount(PROCTORING_PRESETS.strict, "lobby");
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(loadDetector).toHaveBeenCalledOnce();
    expect(transport.sent.filter((s) => s.type === "beat")).toHaveLength(1);
    const right = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    document.body.dispatchEvent(right);
    expect(right.defaultPrevented).toBe(false);
    expect(hook.result.current.fullscreen).toBeNull();
    expect(hook.result.current.cameraOn).toBeNull();
    hook.unmount();
  });
});

describe("without a transport yet", () => {
  it("runs nothing: no beat, no guard on the page", async () => {
    const hook = renderHook(() => useStrictProctoring(null, PROCTORING_PRESETS.strict, "live", { attemptId: "a1", deviceId: "tab-1", storage: localStorage, loadDetector: async () => detector() }));
    await act(() => vi.advanceTimersByTimeAsync(15_000));
    const f12 = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, code: "F12", key: "F12" });
    document.body.dispatchEvent(f12);
    expect(f12.defaultPrevented).toBe(false);
    expect(hook.result.current).toMatchObject({ cameraOn: null, online: true, queued: 0 });
    hook.unmount();
  });
});

describe("while live, in Strict", () => {
  it("reports what the beat needs, and the camera and the face", async () => {
    // A camera's video with a frame ready, drawn on a canvas jsdom cannot paint.
    vi.spyOn(HTMLMediaElement.prototype, "readyState", "get").mockReturnValue(4);
    vi.spyOn(HTMLVideoElement.prototype, "videoWidth", "get").mockReturnValue(640);
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation((() => ({ drawImage: vi.fn(), getImageData: () => ({ data: new Uint8ClampedArray([200, 200, 200, 255]) }) })) as unknown as HTMLCanvasElement["getContext"]);
    const { hook, transport, loadDetector } = mount(PROCTORING_PRESETS.strict, "lobby", { letter: "B" });
    await act(() => vi.advanceTimersByTimeAsync(0));
    hook.rerender({ p: "live" });
    await act(() => vi.advanceTimersByTimeAsync(15_000));
    expect(loadDetector).toHaveBeenCalledOnce();
    const beats = transport.sent.filter((s): s is Extract<Sent, { type: "beat" }> => s.type === "beat");
    expect(beats.at(-1)!.status).toMatchObject({ deviceId: "tab-1", fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, letter: "B" });
    expect(hook.result.current).toMatchObject({ cameraOn: true, screenShared: true, face: "one", online: true });
    // The webcam's first photo went at once.
    expect(transport.sent.some((s) => s.type === "snapshot")).toBe(true);
    hook.unmount();
  });

  it("refuses a paste from outside in the workspace, and lets a sample's copy through", async () => {
    const { hook, transport } = mount(PROCTORING_PRESETS.strict, "live");
    await act(() => vi.advanceTimersByTimeAsync(0));
    const paste = (text: string) => {
      const data = new Map([["text/plain", text]]);
      const e = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(e, "clipboardData", { value: { getData: (t: string) => data.get(t) ?? "" } });
      document.getElementById("code")!.dispatchEvent(e);
      return e.defaultPrevented;
    };
    expect(paste("from an AI")).toBe(true);
    act(() => hook.result.current.noteCopy("3 4"));
    expect(paste("3 4")).toBe(false);
    await act(() => vi.advanceTimersByTimeAsync(5_000));
    expect(kinds(transport.sent)).toEqual(expect.arrayContaining(["paste_blocked", "paste"]));
    hook.unmount();
  });

  it("shows the overlay out of full screen, and does not count the exit a new share brings", async () => {
    const { hook, transport, share } = mount(PROCTORING_PRESETS.strict, "live", { askShare: async () => fakeShare() });
    await act(() => vi.advanceTimersByTimeAsync(0));
    act(() => share.end());
    expect(hook.result.current.screenShared).toBe(false);
    await act(async () => {
      const shared = hook.result.current.shareAgain();
      fullscreen = null;
      document.dispatchEvent(new Event("fullscreenchange"));
      await shared;
    });
    expect(hook.result.current.screenShared).toBe(true);
    expect(hook.result.current.fullscreen).toMatchObject({ show: true, counted: 0 });
    await act(() => vi.advanceTimersByTimeAsync(5_000));
    const sent = events(transport.sent);
    expect(sent.find((e) => e.kind === "fullscreen_exit")!.detail).toMatchObject({ expected: true, reason: "screen_share" });
    expect(sent.map((e) => e.kind)).toEqual(expect.arrayContaining(["screen_share_off", "screen_share_on", "fullscreen_exit"]));
    hook.unmount();
  });

  it("restarts the camera from the overlay's button", async () => {
    const second = fakeCamera();
    const { hook, camera } = mount(PROCTORING_PRESETS.strict, "live", { openCamera: async () => second });
    await act(() => vi.advanceTimersByTimeAsync(0));
    act(() => camera.end());
    expect(hook.result.current.cameraOn).toBe(false);
    await act(async () => {
      await hook.result.current.restartCamera();
    });
    expect(hook.result.current.cameraOn).toBe(true);
    hook.unmount();
  });

  it("stops everything when done, sending what waits", async () => {
    const { hook, transport } = mount(PROCTORING_PRESETS.strict, "live");
    await act(() => vi.advanceTimersByTimeAsync(0));
    document.body.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, code: "F12", key: "F12" }));
    hook.rerender({ p: "done" });
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(kinds(transport.sent)).toContain("devtools_key");
    const before = transport.sent.length;
    await act(() => vi.advanceTimersByTimeAsync(60_000));
    expect(transport.sent).toHaveLength(before);
    const f12 = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, code: "F12", key: "F12" });
    document.body.dispatchEvent(f12);
    expect(f12.defaultPrevented).toBe(false);
    hook.unmount();
  });
});

describe("while live, in Maximum", () => {
  it("submits at the fifth counted exit, and reports a second screen with a picture", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "readyState", "get").mockReturnValue(4);
    vi.spyOn(HTMLVideoElement.prototype, "videoWidth", "get").mockReturnValue(1920);
    vi.spyOn(HTMLVideoElement.prototype, "videoHeight", "get").mockReturnValue(1080);
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation((() => ({ drawImage: vi.fn(), getImageData: () => ({ data: new Uint8ClampedArray([200, 200, 200, 255]) }) })) as unknown as HTMLCanvasElement["getContext"]);
    vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/jpeg;base64,c2NyZWVu");
    const onAutoSubmit = vi.fn();
    extended = true;
    const { hook, transport } = mount(PROCTORING_PRESETS.maximum, "live", { onAutoSubmit });
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(hook.result.current.secondScreen).toBe(true);
    for (let i = 0; i < 5; i++) {
      act(() => {
        fullscreen = null;
        document.dispatchEvent(new Event("fullscreenchange"));
      });
      if (i === 3) expect(hook.result.current.fullscreen).toMatchObject({ counted: 4, lastChance: true });
      act(() => {
        fullscreen = document.documentElement;
        document.dispatchEvent(new Event("fullscreenchange"));
      });
    }
    expect(onAutoSubmit).toHaveBeenCalledOnce();
    await act(() => vi.advanceTimersByTimeAsync(5_000));
    expect(kinds(transport.sent)).toEqual(expect.arrayContaining(["second_screen", "auto_submit"]));
    expect(transport.sent.some((s) => s.type === "screenSnapshot" && s.shot.trigger === "event:second_screen")).toBe(true);
    hook.unmount();
  });
});

describe("what the server refuses", () => {
  it("goes to the page, and the page stays online", async () => {
    const onRefused = vi.fn();
    const { hook, transport } = mount(PROCTORING_PRESETS.standard, "live", { onRefused });
    await act(() => vi.advanceTimersByTimeAsync(0));
    // The contest was moved to another device: the server refuses this one's beats and events.
    const superseded = Object.assign(new Error("session_superseded (409)"), { status: 409 });
    transport.fail = superseded;
    document.body.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, code: "F12", key: "F12" }));
    await act(() => vi.advanceTimersByTimeAsync(45_000));
    expect(onRefused).toHaveBeenCalledWith(superseded);
    expect(hook.result.current).toMatchObject({ online: true, queued: 0 });
    hook.unmount();
  });
});

describe("a policy of the admin's own", () => {
  it("records a second screen with no share asked for, when the policy names one", async () => {
    extended = true;
    const policy: ProctoringPolicy = { ...PROCTORING_PRESETS.standard, singleScreen: "flag" };
    const { hook, transport } = mount(policy, "live");
    await act(() => vi.advanceTimersByTimeAsync(5_000));
    expect(hook.result.current).toMatchObject({ secondScreen: true, screenShared: null });
    expect(kinds(transport.sent)).toContain("second_screen");
    expect(transport.sent.some((s) => s.type === "screenSnapshot")).toBe(false);
    hook.unmount();
  });
});

describe("in Standard", () => {
  it("uses no camera, no screen, no face model", async () => {
    const { hook, transport, loadDetector, listen } = mount(PROCTORING_PRESETS.standard, "live");
    await act(() => vi.advanceTimersByTimeAsync(15_000));
    expect(loadDetector).not.toHaveBeenCalled();
    expect(listen).not.toHaveBeenCalled();
    expect(transport.sent.some((s) => s.type === "snapshot" || s.type === "screenSnapshot")).toBe(false);
    expect(hook.result.current).toMatchObject({ cameraOn: null, screenShared: null, face: null });
    expect(hook.result.current.fullscreen).toMatchObject({ show: false });
    hook.unmount();
  });
});
