import * as faceapi from "@vladmandic/face-api";
import { FACE_MODEL_URL, FACE_SCORE, yawOf, type FaceDetector, type FoundFace } from "./face.ts";

/**
 * The face model (docs/learn/CONTEST.md §6.4; lane C2): `@vladmandic/face-api` (MIT), its tiny face detector (193 KB of
 * weights) and its tiny 68-point landmarks (77 KB, for how far the face is turned). Only face.ts's
 * {@link FaceDetector} is seen outside: another model can stand in without anything else changing.
 *
 * - Loaded only with `import()` (face.ts `loadFaceDetector`), in the lobby, when the contest checks faces: its own
 *   chunk, about 340 KB gzipped, never on the way to the workspace's first paint.
 * - The weights come from this site (`/proctor-model/<version>/`, copied from the npm package at build by
 *   scripts/copy-face-model.mjs), never from another's: the version is in the path, so they can be cached for good.
 * - WebGL when the computer has it, else the plain CPU (checked half as often). Never WebAssembly: the page's
 *   `script-src` stays as it is, without 'wasm-unsafe-eval', and the bundle has no eval.
 *
 * A frame goes in and boxes come out, on this device; no picture is sent anywhere by this file.
 */

/** The detector's input: small, fast, and enough for a face at a desk. */
const INPUT_SIZE = 224;

/** The parts of TensorFlow.js used here, which face-api's types leave out but its bundle carries. */
interface TfRuntime {
  setBackend(name: string): Promise<boolean>;
  ready(): Promise<void>;
  getBackend(): string | undefined;
}

async function useBackend(tf: TfRuntime): Promise<"webgl" | "cpu"> {
  for (const name of ["webgl", "cpu"] as const) {
    try {
      if (!(await tf.setBackend(name))) continue;
      await tf.ready();
      if (tf.getBackend() === name) return name;
    } catch {
      // Not on this computer: try the next.
    }
  }
  throw new Error("No backend for the face model");
}

/** Loads the backend and the two models; rejects when they cannot run here (face.ts then reports it once). */
export async function loadFaceModel(base = FACE_MODEL_URL): Promise<FaceDetector> {
  const backend = await useBackend(faceapi.tf as unknown as TfRuntime);
  await Promise.all([faceapi.nets.tinyFaceDetector.loadFromUri(base), faceapi.nets.faceLandmark68TinyNet.loadFromUri(base)]);
  const options = new faceapi.TinyFaceDetectorOptions({ inputSize: INPUT_SIZE, scoreThreshold: FACE_SCORE });
  return {
    backend,
    async detect(frame) {
      const found = await faceapi.detectAllFaces(frame, options).withFaceLandmarks(true);
      const w = frame.width || 1;
      const h = frame.height || 1;
      const faces: FoundFace[] = found.map((f) => {
        const box = f.detection.box;
        return {
          box: { x: box.x / w, y: box.y / h, width: box.width / w, height: box.height / h },
          yaw: yawOf(f.landmarks.getJawOutline(), f.landmarks.getNose()),
        };
      });
      return { faces };
    },
  };
}
