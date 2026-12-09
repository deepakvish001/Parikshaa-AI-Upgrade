import { openCamera, type Camera } from "../camera.ts";
import { videoFrames } from "./face.ts";
import { virtualCameraOfStream } from "./virtual-camera.ts";
import type { Report, Stop } from "./report.ts";
import type { SnapshotTrigger } from "./transport.ts";

/**
 * The webcam during a proctored contest (docs/learn/CONTEST.md §6.2; lane C2), in Strict and Maximum:
 *
 * - a photo every `snapshotEverySeconds` (320 px wide, JPEG 0.6; half that and a third as often in low-bandwidth mode),
 *   sent as the interval's, and one at once when a check finds something (no face, two faces), sent with the finding
 *   as its trigger (`event:no_face`), so a reviewer sees which finding it is for and the server counts it apart; at most
 *   one every {@link EVENT_PHOTO_EVERY_MS} and {@link EVENT_PHOTOS_MAX} in an attempt, as the server allows;
 * - the camera stopping (unplugged, permission withdrawn): `camera_off`, and on {@link Webcam.restart} `camera_on
 *   { awayMs, from: "camera_off" }`;
 * - the lens covered (the picture's light under {@link DARK_LEVEL} for {@link DARK_MS}): `camera_blocked`, and when there
 *   is light again `camera_on { awayMs, from: "camera_blocked" }`. A dim room is lighter than this;
 * - a known virtual camera (virtual-camera.ts): `virtual_camera { label }`.
 *
 * The camera may be the one the lobby opened (for the identity photos and the preview): it is then the lobby's to stop.
 */

export const EVENT_PHOTO_EVERY_MS = 10_000;
export const EVENT_PHOTOS_MAX = 60;
export const DARK_LEVEL = 0.08;
export const DARK_MS = 10_000;
export const LIGHT_EVERY_MS = 2_500;

/** The lens's light over time: when it went dark, and whether that was reported. */
export interface LightState {
  readonly darkSince: number | null;
  readonly reported: boolean;
}

export function lightStep(state: LightState, level: number, now: number): { state: LightState; event: { kind: "camera_blocked" } | { kind: "camera_on"; awayMs: number } | null } {
  if (level < DARK_LEVEL) {
    const since = state.darkSince ?? now;
    if (!state.reported && now - since >= DARK_MS) return { state: { darkSince: since, reported: true }, event: { kind: "camera_blocked" } };
    return { state: { darkSince: since, reported: state.reported }, event: null };
  }
  const back = state.reported && state.darkSince !== null ? { kind: "camera_on" as const, awayMs: Math.max(0, now - state.darkSince) } : null;
  return { state: { darkSince: null, reported: false }, event: back };
}

/** Mean light of a frame's pixels (RGBA), 0 (black) to 1 (white). */
export function lightOf(pixels: Uint8ClampedArray): number {
  let sum = 0;
  let n = 0;
  for (let i = 0; i + 2 < pixels.length; i += 4) {
    sum += 0.2126 * pixels[i]! + 0.7152 * pixels[i + 1]! + 0.0722 * pixels[i + 2]!;
    n++;
  }
  return n === 0 ? 1 : sum / n / 255;
}

export interface WebcamOptions {
  readonly report: Report;
  readonly everySeconds: number | null;
  /** Sends a photo, with why it was taken. */
  readonly send: (image: string, trigger: SnapshotTrigger) => Promise<void>;
  /** The camera the lobby opened; else one is opened here. */
  readonly camera?: Camera | null;
  readonly open?: () => Promise<Camera>;
  readonly lite?: boolean;
  /** The camera came on or went off, for the beat and the overlay. */
  readonly onState?: (on: boolean) => void;
  /** Reads a frame's light; tests stand in for it. Null where a frame cannot be read. */
  readonly light?: (stream: MediaStream) => { read(): number | null; stop: Stop };
  readonly now?: () => number;
}

export interface Webcam {
  on(): boolean;
  stream(): MediaStream | null;
  /** A photo now, for a finding (`event:no_face`). False when too soon after the last, or the camera is off. */
  photo(trigger: `event:${string}`): boolean;
  /** Ask for the camera again, from a click on the overlay. */
  restart(): Promise<boolean>;
  stop: Stop;
}

/** Reads a camera stream's light from a small frame (32×24). */
export function streamLight(stream: MediaStream, doc: Document = document): { read(): number | null; stop: Stop } {
  const frames = videoFrames(stream, doc);
  const canvas = doc.createElement("canvas");
  canvas.width = 32;
  canvas.height = 24;
  return {
    read() {
      if (!frames.draw(canvas)) return null;
      const data = canvas.getContext("2d")?.getImageData(0, 0, canvas.width, canvas.height).data;
      return data === undefined ? null : lightOf(data);
    },
    stop: frames.stop,
  };
}

export function startWebcam(options: WebcamOptions): Webcam {
  const now = options.now ?? Date.now;
  const open = options.open ?? openCamera;
  const lite = options.lite === true;
  const { report } = options;
  let camera: Camera | null = null;
  let own = false;
  let offSince: number | null = null;
  let stopped = false;
  let lastEventPhoto = -Infinity;
  let eventPhotos = 0;
  let interval: ReturnType<typeof setInterval> | undefined;
  let lightTimer: ReturnType<typeof setInterval> | undefined;
  let light: { read(): number | null; stop: Stop } | null = null;
  let lightState: LightState = { darkSince: null, reported: false };

  const shoot = (trigger: SnapshotTrigger) => {
    if (camera === null) return;
    void options.send(camera.capture(lite ? 160 : 320, lite ? 0.5 : 0.6), trigger).catch(() => undefined);
  };
  const detach = () => {
    clearInterval(interval);
    clearInterval(lightTimer);
    light?.stop();
    light = null;
  };
  const attach = (c: Camera, mine: boolean) => {
    camera = c;
    own = mine;
    options.onState?.(true);
    const virtual = virtualCameraOfStream(c.stream);
    if (virtual !== null) report("virtual_camera", { label: virtual });
    c.onEnded(() => {
      if (camera !== c || stopped) return;
      camera = null;
      offSince = now();
      detach();
      report("camera_off");
      options.onState?.(false);
    });
    if (options.everySeconds !== null) {
      shoot("interval");
      interval = setInterval(() => shoot("interval"), options.everySeconds * 1000 * (lite ? 3 : 1));
    }
    light = (options.light ?? streamLight)(c.stream);
    lightTimer = setInterval(() => {
      const level = light?.read() ?? null;
      if (level === null) return;
      const step = lightStep(lightState, level, now());
      lightState = step.state;
      if (step.event?.kind === "camera_blocked") report("camera_blocked");
      else if (step.event?.kind === "camera_on") report("camera_on", { awayMs: step.event.awayMs, from: "camera_blocked" });
    }, LIGHT_EVERY_MS);
  };
  const failed = (error: unknown) => {
    offSince ??= now();
    const reason = error instanceof Error && "reason" in error && typeof error.reason === "string" ? error.reason : "unavailable";
    report("camera_off", { reason });
    options.onState?.(false);
  };

  if (options.camera != null) attach(options.camera, false);
  else
    void open().then(
      (c) => (stopped ? c.stop() : attach(c, true)),
      (error: unknown) => !stopped && failed(error),
    );

  return {
    on: () => camera !== null,
    stream: () => camera?.stream ?? null,
    photo(trigger) {
      const t = now();
      if (camera === null || eventPhotos >= EVENT_PHOTOS_MAX || t - lastEventPhoto < EVENT_PHOTO_EVERY_MS) return false;
      lastEventPhoto = t;
      eventPhotos++;
      shoot(trigger);
      return true;
    },
    async restart() {
      if (camera !== null) return true;
      try {
        const c = await open();
        if (stopped) {
          c.stop();
          return false;
        }
        const awayMs = offSince === null ? 0 : Math.max(0, now() - offSince);
        offSince = null;
        lightState = { darkSince: null, reported: false };
        attach(c, true);
        report("camera_on", { awayMs, from: "camera_off" });
        return true;
      } catch {
        return false;
      }
    },
    stop() {
      stopped = true;
      detach();
      if (own) camera?.stop();
      camera = null;
    },
  };
}
