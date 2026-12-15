import type { ScreenSnapshot, ScreenTrigger } from "../contest/client.ts";
import { playQuietly } from "./face.ts";
import type { Stop } from "./report.ts";

/**
 * Pictures of the shared screen (docs/learn/CONTEST.md §6.5; lane C2), in Strict and Maximum
 * (`screenSnapshotEverySeconds`, which needs the whole screen shared): one at the interval, and one when something
 * happens that a reviewer would want to see the screen for (the window left for more than 2 seconds, a second screen,
 * developer tools). The candidate's notice says so, and the system check showed them what is seen, so they could close
 * anything personal first.
 *
 * Taken from the share's own stream (screen.ts), by `ImageCapture.grabFrame()` where the browser has it (Chromium), or
 * a video's frame drawn on a canvas. The longest side is at most {@link SCREEN_MAX_SIDE}; JPEG at quality 0.5, then
 * 0.35, then smaller, until it is at most {@link SCREEN_MAX_BYTES} (the server's limit). The tab being hidden slows the
 * page's timers, not the share: the picture of the window away is still taken.
 *
 * Event pictures are at most one every {@link EVENT_SHOT_EVERY_MS} per reason, and {@link EVENT_SHOTS_MAX} in an
 * attempt (the server keeps no more).
 */

export const SCREEN_MAX_SIDE = 1280;
export const SCREEN_QUALITY = 0.5;
export const SCREEN_LOW_QUALITY = 0.35;
export const SCREEN_MAX_BYTES = 300_000;
export const EVENT_SHOT_EVERY_MS = 10_000;
export const EVENT_SHOTS_MAX = 60;

/** How many bytes a base64 string holds. */
export const base64Bytes = (b64: string): number => Math.floor((b64.length * 3) / 4) - (b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0);

/** A frame of the screen, drawn on `canvas` at `width`×`height`. */
type Source = { readonly width: number; readonly height: number; draw(canvas: HTMLCanvasElement): void; close(): void };

interface ImageCaptureLike {
  grabFrame(): Promise<ImageBitmap>;
}
type ImageCaptureCtor = new (track: MediaStreamTrack) => ImageCaptureLike;

async function frameOf(stream: MediaStream, doc: Document): Promise<Source | null> {
  const track = stream.getVideoTracks()[0];
  if (track === undefined || track.readyState === "ended") return null;
  const Capture = (doc.defaultView as (Window & { ImageCapture?: ImageCaptureCtor }) | null)?.ImageCapture;
  if (Capture !== undefined) {
    try {
      const bitmap = await new Capture(track).grabFrame();
      return {
        width: bitmap.width,
        height: bitmap.height,
        draw: (canvas) => canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height),
        close: () => bitmap.close(),
      };
    } catch {
      // Fall back to a video's frame.
    }
  }
  const video = doc.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.srcObject = stream;
  await playQuietly(video);
  if (video.readyState < 2) await new Promise<void>((resolve) => {
    const done = () => resolve();
    video.addEventListener("loadeddata", done, { once: true });
    setTimeout(done, 2_000);
  });
  if (video.videoWidth === 0) {
    video.srcObject = null;
    return null;
  }
  return {
    width: video.videoWidth,
    height: video.videoHeight,
    draw: (canvas) => canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height),
    close: () => {
      video.srcObject = null;
    },
  };
}

/** The size to draw a `width`×`height` frame at, its longest side at most `max`. */
export function fitWithin(width: number, height: number, max: number): { width: number; height: number } {
  const scale = Math.min(1, max / Math.max(width, height, 1));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/** A picture of the screen as base64 JPEG (no data: prefix) at most {@link SCREEN_MAX_BYTES}; null when there is none to take. */
export async function grabScreen(stream: MediaStream, doc: Document = document): Promise<string | null> {
  const source = await frameOf(stream, doc);
  if (source === null) return null;
  try {
    const canvas = doc.createElement("canvas");
    for (const [side, quality] of [
      [SCREEN_MAX_SIDE, SCREEN_QUALITY],
      [SCREEN_MAX_SIDE, SCREEN_LOW_QUALITY],
      [960, SCREEN_LOW_QUALITY],
      [640, SCREEN_LOW_QUALITY],
    ] as const) {
      const size = fitWithin(source.width, source.height, side);
      canvas.width = size.width;
      canvas.height = size.height;
      source.draw(canvas);
      const jpeg = canvas.toDataURL("image/jpeg", quality).replace(/^data:image\/jpeg;base64,/, "");
      if (base64Bytes(jpeg) <= SCREEN_MAX_BYTES) return jpeg;
    }
    return null;
  } finally {
    source.close();
  }
}

export interface ScreenPhotosOptions {
  readonly stream: MediaStream;
  /** `screenSnapshotEverySeconds`. */
  readonly everySeconds: number;
  readonly send: (shot: ScreenSnapshot) => Promise<void>;
  readonly grab?: (stream: MediaStream) => Promise<string | null>;
  readonly now?: () => number;
}

export interface ScreenPhotos {
  /** A picture now, for an event (`event:blur`, `event:second_screen`, `event:devtools`). False when it is too soon. */
  shoot(trigger: Exclude<ScreenTrigger, "interval">): boolean;
  stop: Stop;
}

/** Pictures at the interval, and for events, until stopped. */
export function startScreenPhotos(options: ScreenPhotosOptions): ScreenPhotos {
  const grab = options.grab ?? ((s: MediaStream) => grabScreen(s));
  const now = options.now ?? Date.now;
  const lastFor = new Map<string, number>();
  let eventShots = 0;
  let stopped = false;

  const take = async (trigger: ScreenTrigger) => {
    if (stopped) return;
    const image = await grab(options.stream).catch(() => null);
    if (image === null || stopped) return;
    await options.send({ image, trigger }).catch(() => undefined);
  };
  const timer = setInterval(() => void take("interval"), options.everySeconds * 1000);
  return {
    shoot(trigger) {
      const t = now();
      if (stopped || eventShots >= EVENT_SHOTS_MAX || t - (lastFor.get(trigger) ?? -Infinity) < EVENT_SHOT_EVERY_MS) return false;
      lastFor.set(trigger, t);
      eventShots++;
      void take(trigger);
      return true;
    },
    stop() {
      stopped = true;
      clearInterval(timer);
    },
  };
}
