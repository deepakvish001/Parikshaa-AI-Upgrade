import type { Report, Stop } from "./report.ts";

/**
 * Checking the webcam's picture for a face, on the candidate's own device (docs/learn/CONTEST.md §6.2, §6.4; lane C2),
 * with `faceCheck` on. No frame leaves the device: what is sent is what was found, and when, and with each finding one
 * webcam photo (taken by the page's webcam, for a reviewer).
 *
 * Every {@link FACE_EVERY_MS} (twice that on a computer without WebGL), when the browser is idle, a 320×240 frame is
 * checked by the model behind {@link FaceDetector} (face-model.ts, loaded only when needed, in the lobby):
 *
 * - no face for {@link NO_FACE_MS} in a row: `no_face`; when one is back, `face_back { awayMs, from: "no_face" }`;
 * - two or more faces, each at least {@link MANY_FACE_AREA} of the frame, at {@link MANY_FACE_CHECKS} checks in a row:
 *   `many_faces { count }`, once until it is back to one (a poster or a photo on the wall is small, and passes);
 * - one face turned sideways (|yaw| over {@link TURNED_YAW}) for {@link TURNED_MS}: `face_turned`, then `face_back
 *   { awayMs, from: "face_turned" }`. Only sideways: looking down at the keyboard is ordinary, so up and down are not
 *   counted;
 * - the model could not load or run: `face_check_unavailable`, once, and the beat says "unavailable" (the server
 *   counts how long none came). A load that failed (the network for a moment, a deploy) is tried again,
 *   {@link FACE_RETRY_MS} on and then less often, and the check starts when one works.
 *
 * Low light makes faces harder to find: the detector's threshold is low (0.4) and a dark frame is not "unavailable";
 * a covered lens is the webcam's to report (`camera_blocked`, webcam.ts). All of it is an observation for a reviewer.
 */

/**
 * The face model's package version, pinned exactly in packages/web/package.json: its weights are served from a folder
 * of this name (scripts/copy-face-model.mjs checks the three agree), so the folder can be cached for good.
 */
export const FACE_MODEL_VERSION = "1.7.15";
export const FACE_MODEL_URL = `/proctor-model/${FACE_MODEL_VERSION}`;

export const FACE_EVERY_MS = 2_500;
export const FACE_EVERY_CPU_MS = 5_000;
export const NO_FACE_MS = 10_000;
export const MANY_FACE_AREA = 0.06;
export const MANY_FACE_CHECKS = 2;
export const TURNED_YAW = 0.35;
export const TURNED_MS = 6_000;
/** The detector's lowest score for a face (face-model.ts): low, for dim rooms. */
export const FACE_SCORE = 0.4;
/** After a failed load of the model, the next try: this long, then twice as long each time, at most {@link FACE_RETRY_MAX_MS}. */
export const FACE_RETRY_MS = 5_000;
export const FACE_RETRY_MAX_MS = 60_000;

/** A face found in a frame: its box as shares of the frame (0 to 1), and how far it is turned sideways (−1 to 1; null when not known). */
export interface FoundFace {
  readonly box: { readonly x: number; readonly y: number; readonly width: number; readonly height: number };
  readonly yaw: number | null;
}

/**
 * The model, behind one call (§6.4): face-api today, another (MediaPipe) tomorrow, without anything here changing.
 * `backend` says how it runs: "cpu" checks half as often.
 */
export interface FaceDetector {
  readonly backend: "webgl" | "cpu";
  detect(frame: HTMLCanvasElement): Promise<{ readonly faces: readonly FoundFace[] }>;
}

/** What the beat says of the face (contest client's FaceStatus). */
export type FaceStatus = "one" | "none" | "many" | "turned" | "unavailable";

export interface FaceState {
  readonly status: FaceStatus | null;
  readonly noFaceSince: number | null;
  readonly noFaceReported: boolean;
  readonly turnedSince: number | null;
  readonly turnedReported: boolean;
  readonly manyChecks: number;
  readonly manyReported: boolean;
  readonly unavailable: boolean;
}

interface Point {
  readonly x: number;
  readonly y: number;
}

/**
 * How far a face is turned sideways, from its 68 landmarks: where the tip of the nose (the nose's fourth point) sits
 * between the jaw's two ends, −1 (towards one) to 1 (towards the other), 0 facing the camera.
 */
export function yawOf(jaw: readonly Point[], nose: readonly Point[]): number | null {
  const left = jaw[0];
  const right = jaw[jaw.length - 1];
  const tip = nose[3];
  if (left === undefined || right === undefined || tip === undefined) return null;
  const half = (right.x - left.x) / 2;
  if (Math.abs(half) < 1e-6) return null;
  return Math.max(-1, Math.min(1, (tip.x - (left.x + half)) / half));
}

export const FACE_START: FaceState = { status: null, noFaceSince: null, noFaceReported: false, turnedSince: null, turnedReported: false, manyChecks: 0, manyReported: false, unavailable: false };

export interface FaceFinding {
  readonly kind: "no_face" | "many_faces" | "face_turned" | "face_back" | "face_check_unavailable";
  readonly detail?: Readonly<Record<string, string | number | boolean>>;
  /** A webcam photo goes with it, for the reviewer. */
  readonly photo: boolean;
}

const area = (f: FoundFace) => f.box.width * f.box.height;

/** One check's faces, at `now`: the state after, and what to report. */
export function faceStep(state: FaceState, faces: readonly FoundFace[], now: number): { state: FaceState; findings: readonly FaceFinding[] } {
  const findings: FaceFinding[] = [];
  let next: FaceState = { ...state, unavailable: false };
  const big = faces.filter((f) => area(f) >= MANY_FACE_AREA).length;

  // Many: two checks in a row, once until there is one again.
  const manyChecks = big >= 2 ? state.manyChecks + 1 : 0;
  next = { ...next, manyChecks, manyReported: big >= 2 ? state.manyReported : false };
  if (manyChecks >= MANY_FACE_CHECKS && !state.manyReported) {
    findings.push({ kind: "many_faces", detail: { count: big }, photo: true });
    next = { ...next, manyReported: true };
  }

  if (faces.length === 0) {
    const since = state.noFaceSince ?? now;
    next = { ...next, noFaceSince: since };
    if (!state.noFaceReported && now - since >= NO_FACE_MS) {
      findings.push({ kind: "no_face", photo: true });
      next = { ...next, noFaceReported: true };
    }
    return { state: { ...next, status: next.noFaceReported ? "none" : (state.status ?? "none") }, findings };
  }

  // A face is back.
  if (state.noFaceReported && state.noFaceSince !== null) findings.push({ kind: "face_back", detail: { awayMs: Math.max(0, now - state.noFaceSince), from: "no_face" }, photo: false });
  next = { ...next, noFaceSince: null, noFaceReported: false };

  // The largest face is the candidate's.
  const main = faces.reduce((a, b) => (area(b) > area(a) ? b : a));
  const turned = main.yaw !== null && Math.abs(main.yaw) > TURNED_YAW;
  if (turned) {
    const since = state.turnedSince ?? now;
    next = { ...next, turnedSince: since };
    if (!state.turnedReported && now - since >= TURNED_MS) {
      findings.push({ kind: "face_turned", photo: true });
      next = { ...next, turnedReported: true };
    }
  } else {
    if (state.turnedReported && state.turnedSince !== null) findings.push({ kind: "face_back", detail: { awayMs: Math.max(0, now - state.turnedSince), from: "face_turned" }, photo: false });
    next = { ...next, turnedSince: null, turnedReported: false };
  }
  const status: FaceStatus = big >= 2 && next.manyReported ? "many" : next.turnedReported ? "turned" : "one";
  return { state: { ...next, status }, findings };
}

/** The model could not load, or stopped working: reported once. */
export function faceUnavailableStep(state: FaceState): { state: FaceState; findings: readonly FaceFinding[] } {
  if (state.unavailable) return { state, findings: [] };
  return { state: { ...state, status: "unavailable", unavailable: true }, findings: [{ kind: "face_check_unavailable", photo: false }] };
}

// --- running it -------------------------------------------------------------------------------------------------------------

export const FRAME_WIDTH = 320;
export const FRAME_HEIGHT = 240;

/** Draws the webcam's current picture, small, for a check; false when there is none yet. */
export type DrawFrame = (canvas: HTMLCanvasElement) => boolean;

/** Starts a muted video; a browser that refuses (or an old one that returns nothing) is not an error here. */
export async function playQuietly(video: HTMLVideoElement): Promise<void> {
  try {
    await video.play();
  } catch {
    // Not playing: a frame is then not ready, and a check is skipped.
  }
}

/** A frame source from a camera stream: a muted video, drawn on demand. */
export function videoFrames(stream: MediaStream, doc: Document = document): { draw: DrawFrame; stop: Stop } {
  const video = doc.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.srcObject = stream;
  void playQuietly(video);
  return {
    draw(canvas) {
      if (video.readyState < 2 || video.videoWidth === 0) return false;
      canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
      return true;
    },
    stop() {
      video.srcObject = null;
    },
  };
}

let loading: Promise<FaceDetector> | null = null;

/**
 * Loads the model (face-model.ts) only when called: it is a separate, large file, fetched in the lobby. Loaded once
 * for the page (the system check, the identity photos and the contest share it); a load that failed is tried afresh
 * the next time.
 */
export function loadFaceDetector(): Promise<FaceDetector> {
  loading ??= import("./face-model.ts")
    .then((model) => model.loadFaceModel())
    .catch((error: unknown) => {
      loading = null;
      throw error;
    });
  return loading;
}

/** What one picture shows: whether the model runs on this computer (and how), the faces found, and how many are large. */
export interface FaceProbe {
  readonly loaded: boolean;
  readonly backend: FaceDetector["backend"] | null;
  /** Every face found. */
  readonly faces: number;
  /** Faces of at least {@link MANY_FACE_AREA} of the picture: the ones the contest's check counts. */
  readonly large: number;
}

/** A picture to look at: the camera's preview (a video), or a photo just taken (a canvas or an image). */
export type ProbeSource = HTMLVideoElement | HTMLCanvasElement | HTMLImageElement;

const sizeOf = (source: ProbeSource): { width: number; height: number } =>
  source instanceof HTMLVideoElement
    ? { width: source.videoWidth, height: source.videoHeight }
    : source instanceof HTMLImageElement
      ? { width: source.naturalWidth, height: source.naturalHeight }
      : { width: source.width, height: source.height };

/**
 * The system check's face test and the lobby's identity photo (docs/learn/CONTEST.md §2.1 steps 3–4, L3, L6): loads the
 * model (once for the page) and counts the faces in one picture, on this device. `loaded: false` when the model cannot
 * run on this computer: the check shows it, and the contest's face check will say "unavailable". Nothing is sent.
 */
export async function probeFace(source: ProbeSource, load: () => Promise<FaceDetector> = loadFaceDetector, doc: Document = document): Promise<FaceProbe> {
  let detector: FaceDetector;
  try {
    detector = await load();
  } catch {
    return { loaded: false, backend: null, faces: 0, large: 0 };
  }
  const { width, height } = sizeOf(source);
  if (!(width > 0 && height > 0)) return { loaded: true, backend: detector.backend, faces: 0, large: 0 };
  // The picture's own shape, its long side as the face check's frame.
  const scale = Math.min(1, FRAME_WIDTH / Math.max(width, height));
  const canvas = doc.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  canvas.getContext("2d")?.drawImage(source, 0, 0, canvas.width, canvas.height);
  try {
    const { faces } = await detector.detect(canvas);
    return { loaded: true, backend: detector.backend, faces: faces.length, large: faces.filter((f) => area(f) >= MANY_FACE_AREA).length };
  } catch {
    return { loaded: false, backend: detector.backend, faces: 0, large: 0 };
  }
}

export interface FaceCheckOptions {
  readonly report: Report;
  readonly frames: DrawFrame;
  /**
   * Loads the model (once for the page: {@link loadFaceDetector}, or the lobby's load still on its way). Called again
   * after a failure, {@link FACE_RETRY_MS} on and then less often; the check says "unavailable" until one works.
   */
  readonly load: () => Promise<FaceDetector>;
  /** A finding wants a webcam photo for the reviewer: `event:<kind>`, the photo's trigger. */
  readonly onPhoto?: (trigger: `event:${FaceFinding["kind"]}`) => void;
  /** The status changed, for the beat and the page. */
  readonly onStatus?: (status: FaceStatus | null) => void;
  readonly doc?: Document;
  readonly now?: () => number;
}

type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number };

/** Runs the check until stopped. */
export function startFaceCheck(options: FaceCheckOptions): Stop {
  const doc = options.doc ?? document;
  const win = doc.defaultView as IdleWindow | null;
  const now = options.now ?? Date.now;
  const canvas = doc.createElement("canvas");
  canvas.width = FRAME_WIDTH;
  canvas.height = FRAME_HEIGHT;
  let state = FACE_START;
  let stopped = false;
  let detector: FaceDetector | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const apply = (step: { state: FaceState; findings: readonly FaceFinding[] }) => {
    const before = state.status;
    state = step.state;
    for (const f of step.findings) {
      options.report(f.kind, f.detail);
      if (f.photo) options.onPhoto?.(`event:${f.kind}`);
    }
    if (state.status !== before) options.onStatus?.(state.status);
  };

  const check = async () => {
    if (stopped || detector === null) return;
    if (options.frames(canvas)) {
      try {
        const { faces } = await detector.detect(canvas);
        if (!stopped) apply(faceStep(state, faces, now()));
      } catch {
        if (!stopped) apply(faceUnavailableStep(state));
      }
    }
    schedule();
  };
  const schedule = () => {
    if (stopped || detector === null) return;
    const every = detector.backend === "cpu" ? FACE_EVERY_CPU_MS : FACE_EVERY_MS;
    timer = setTimeout(() => {
      if (win?.requestIdleCallback !== undefined) win.requestIdleCallback(() => void check(), { timeout: every });
      else void check();
    }, every);
  };

  let retryMs = FACE_RETRY_MS;
  const load = () => {
    if (stopped) return;
    Promise.resolve()
      .then(options.load)
      .then(
        (d) => {
          if (stopped) return;
          detector = d;
          schedule();
        },
        () => {
          if (stopped) return;
          apply(faceUnavailableStep(state));
          timer = setTimeout(load, retryMs);
          retryMs = Math.min(retryMs * 2, FACE_RETRY_MAX_MS);
        },
      );
  };
  load();
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}
