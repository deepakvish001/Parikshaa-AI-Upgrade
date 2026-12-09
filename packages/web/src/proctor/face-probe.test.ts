import { afterEach, describe, expect, it, vi } from "vitest";
import type { FaceDetector, FoundFace } from "./face.ts";

/**
 * §2.1 steps 3–4 (L3, L6): the system check and the identity photo count the faces in one picture with the model the
 * contest's check uses, loaded once for the page. The model itself is stood in for (jsdom has no WebGL).
 */

const load = vi.hoisted(() => ({ calls: 0, fail: 0, detector: null as FaceDetector | null }));
vi.mock("./face-model.ts", () => ({
  loadFaceModel: async () => {
    load.calls++;
    if (load.fail > 0) {
      load.fail--;
      throw new Error("no webgl, no cpu");
    }
    return load.detector;
  },
}));

const { loadFaceDetector, probeFace, MANY_FACE_AREA } = await import("./face.ts");

const face = (size: number): FoundFace => ({ box: { x: 0.2, y: 0.2, width: size, height: size }, yaw: 0 });

function canvasOf(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

afterEach(() => vi.restoreAllMocks());

describe("loading the face model", () => {
  it("loads it once for the page, and afresh after a load that failed", async () => {
    load.calls = 0;
    load.fail = 1;
    load.detector = { backend: "webgl", detect: async () => ({ faces: [] }) };
    await expect(loadFaceDetector()).rejects.toThrow("no webgl");
    const first = await loadFaceDetector();
    const second = await loadFaceDetector();
    expect(first).toBe(second);
    expect(load.calls).toBe(2);
  });
});

describe("a face probe", () => {
  it("counts every face, and the large ones the contest's check counts, at the picture's own shape", async () => {
    const drawn: number[][] = [];
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement) {
      return { drawImage: () => drawn.push([this.width, this.height]) } as unknown as CanvasRenderingContext2D;
    } as unknown as HTMLCanvasElement["getContext"]);
    const seen: HTMLCanvasElement[] = [];
    const detector: FaceDetector = {
      backend: "cpu",
      detect: async (frame) => {
        seen.push(frame);
        return { faces: [face(0.3), face(Math.sqrt(MANY_FACE_AREA) / 2)] };
      },
    };
    const probe = await probeFace(canvasOf(1280, 720), async () => detector);
    expect(probe).toEqual({ loaded: true, backend: "cpu", faces: 2, large: 1 });
    expect(drawn).toEqual([[320, 180]]);
    expect([seen[0]!.width, seen[0]!.height]).toEqual([320, 180]);
  });

  it("says the model is not loaded when it cannot run here, and finds nothing in a picture not ready", async () => {
    expect(await probeFace(canvasOf(640, 480), () => Promise.reject(new Error("no backend")))).toEqual({ loaded: false, backend: null, faces: 0, large: 0 });
    const detect = vi.fn(async () => ({ faces: [face(0.3)] }));
    // A camera's preview before its first frame.
    const video = document.createElement("video");
    expect(await probeFace(video, async () => ({ backend: "webgl", detect }))).toEqual({ loaded: true, backend: "webgl", faces: 0, large: 0 });
    expect(detect).not.toHaveBeenCalled();
  });

  it("says the model is not working when a check fails", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const broken: FaceDetector = { backend: "webgl", detect: () => Promise.reject(new Error("context lost")) };
    expect(await probeFace(canvasOf(640, 480), async () => broken)).toEqual({ loaded: false, backend: "webgl", faces: 0, large: 0 });
  });
});
