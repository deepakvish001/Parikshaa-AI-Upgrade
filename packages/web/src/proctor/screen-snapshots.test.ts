import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ScreenSnapshot } from "../contest/client.ts";
import { base64Bytes, fitWithin, grabScreen, startScreenPhotos, EVENT_SHOT_EVERY_MS, EVENT_SHOTS_MAX, SCREEN_MAX_BYTES } from "./screen-snapshots.ts";

/** §6.5: pictures of the shared screen at the interval and for events, each within the server's 300 KB. */

describe("sizes", () => {
  it("fits the longest side within the bound, never enlarging", () => {
    expect(fitWithin(2560, 1440, 1280)).toEqual({ width: 1280, height: 720 });
    expect(fitWithin(1440, 2560, 1280)).toEqual({ width: 720, height: 1280 });
    expect(fitWithin(1024, 768, 1280)).toEqual({ width: 1024, height: 768 });
  });

  it("counts a base64 string's bytes", () => {
    expect(base64Bytes(btoa("abc"))).toBe(3);
    expect(base64Bytes(btoa("abcd"))).toBe(4);
    expect(base64Bytes(btoa("abcde"))).toBe(5);
  });
});

describe("taking a picture", () => {
  const qualities: number[] = [];
  const sizes: number[] = [];
  beforeEach(() => {
    qualities.length = 0;
    sizes.length = 0;
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation((() => ({ drawImage: vi.fn() })) as unknown as HTMLCanvasElement["getContext"]);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(window, "ImageCapture");
  });

  const stream = (ended = false) => ({ getVideoTracks: () => [{ readyState: ended ? "ended" : "live" }] }) as unknown as MediaStream;
  const imageCapture = (width: number, height: number) => {
    const close = vi.fn();
    Object.assign(window, {
      ImageCapture: class {
        async grabFrame() {
          return { width, height, close };
        }
      },
    });
    return close;
  };
  /** A JPEG of `bytes(quality, width)` bytes. */
  const jpegOf = (bytes: (quality: number, width: number) => number) =>
    vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockImplementation(function (this: HTMLCanvasElement, _type?: string, quality?: unknown) {
      qualities.push(quality as number);
      sizes.push(this.width);
      return `data:image/jpeg;base64,${"A".repeat(Math.ceil((bytes(quality as number, this.width) * 4) / 3))}`;
    });

  it("grabs a frame of the shared screen at most 1280 wide, JPEG 0.5", async () => {
    const close = imageCapture(2560, 1440);
    jpegOf(() => 120_000);
    const shot = await grabScreen(stream());
    expect(shot).not.toBeNull();
    expect(qualities).toEqual([0.5]);
    expect(sizes).toEqual([1280]);
    expect(close).toHaveBeenCalled();
  });

  it("goes down in quality, then in size, until it is within 300 KB", async () => {
    imageCapture(2560, 1440);
    jpegOf((q, w) => (q === 0.5 ? 500_000 : w > 960 ? 350_000 : 200_000));
    const shot = await grabScreen(stream());
    expect(base64Bytes(shot!)).toBeLessThanOrEqual(SCREEN_MAX_BYTES);
    expect(qualities).toEqual([0.5, 0.35, 0.35]);
    expect(sizes).toEqual([1280, 1280, 960]);
  });

  it("takes nothing from a share that has ended", async () => {
    expect(await grabScreen(stream(true))).toBeNull();
  });
});

describe("pictures over the contest", () => {
  beforeEach(() => vi.useFakeTimers({ now: 0 }));
  afterEach(() => vi.useRealTimers());

  it("takes one at the interval and one for an event, at most one per reason every 10 seconds", async () => {
    const sent: ScreenSnapshot[] = [];
    const photos = startScreenPhotos({ stream: {} as MediaStream, everySeconds: 120, send: async (s) => void sent.push(s), grab: async () => "jpeg" });
    expect(photos.shoot("event:blur")).toBe(true);
    expect(photos.shoot("event:blur")).toBe(false);
    expect(photos.shoot("event:devtools")).toBe(true);
    await vi.advanceTimersByTimeAsync(120_000);
    expect(photos.shoot("event:blur")).toBe(true);
    await vi.advanceTimersByTimeAsync(10);
    expect(sent.map((s) => s.trigger)).toEqual(["event:blur", "event:devtools", "interval", "event:blur"]);
    photos.stop();
    await vi.advanceTimersByTimeAsync(240_000);
    expect(sent).toHaveLength(4);
  });

  it("takes at most 60 for events in an attempt, and keeps going when one fails to send", async () => {
    let n = 0;
    const photos = startScreenPhotos({
      stream: {} as MediaStream,
      everySeconds: 600,
      send: async () => {
        n++;
        throw new Error("offline");
      },
      grab: async () => "jpeg",
    });
    let taken = 0;
    for (let i = 0; i < EVENT_SHOTS_MAX + 5; i++) {
      vi.setSystemTime(i * EVENT_SHOT_EVERY_MS);
      if (photos.shoot("event:blur")) taken++;
    }
    await vi.advanceTimersByTimeAsync(10);
    expect(taken).toBe(EVENT_SHOTS_MAX);
    expect(n).toBe(EVENT_SHOTS_MAX);
    photos.stop();
  });
});
