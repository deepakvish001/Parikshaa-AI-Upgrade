import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * §6.4: the face model loads in the lobby and is warmed up there (one run of each model on a blank picture the size of
 * the check's frames), so WebGL compiles its shaders before the contest starts, not at its first check. jsdom has no
 * WebGL: face-api stands in here.
 */

const api = vi.hoisted(() => {
  const calls: string[] = [];
  const backends = { available: ["webgl", "cpu"] as string[], current: undefined as string | undefined };
  return { calls, backends };
});

vi.mock("@vladmandic/face-api", () => ({
  tf: {
    setBackend: async (name: string) => {
      api.calls.push(`backend:${name}`);
      if (!api.backends.available.includes(name)) return false;
      api.backends.current = name;
      return true;
    },
    ready: async () => undefined,
    getBackend: () => api.backends.current,
  },
  nets: {
    tinyFaceDetector: { loadFromUri: async (base: string) => void api.calls.push(`load:detector:${base}`) },
    faceLandmark68TinyNet: {
      loadFromUri: async (base: string) => void api.calls.push(`load:landmarks:${base}`),
      detectLandmarks: async (input: HTMLCanvasElement) => void api.calls.push(`warm:landmarks:${input.width}x${input.height}`),
    },
  },
  TinyFaceDetectorOptions: class {
    constructor(readonly options: unknown) {}
  },
  detectAllFaces: (input: HTMLCanvasElement) => {
    const run = Promise.resolve().then(() => {
      api.calls.push(`detect:${input.width}x${input.height}`);
      return [];
    });
    return Object.assign(run, { withFaceLandmarks: () => run });
  },
}));

const { loadFaceModel } = await import("./face-model.ts");

beforeEach(() => {
  api.calls.length = 0;
  api.backends.available = ["webgl", "cpu"];
  api.backends.current = undefined;
});

describe("the face model", () => {
  it("loads both models from this site and runs each once before the contest needs it", async () => {
    const detector = await loadFaceModel("/proctor-model/1.7.15");
    expect(detector.backend).toBe("webgl");
    expect(api.calls).toEqual([
      "backend:webgl",
      "load:detector:/proctor-model/1.7.15",
      "load:landmarks:/proctor-model/1.7.15",
      "detect:320x240",
      "warm:landmarks:320x240",
    ]);
  });

  it("runs on the CPU where there is no WebGL, warmed up the same", async () => {
    api.backends.available = ["cpu"];
    const detector = await loadFaceModel("/m");
    expect(detector.backend).toBe("cpu");
    expect(api.calls.filter((c) => c.startsWith("detect:") || c.startsWith("warm:"))).toEqual(["detect:320x240", "warm:landmarks:320x240"]);
  });

  it("refuses where neither runs", async () => {
    api.backends.available = [];
    await expect(loadFaceModel("/m")).rejects.toThrow("No backend");
  });
});
