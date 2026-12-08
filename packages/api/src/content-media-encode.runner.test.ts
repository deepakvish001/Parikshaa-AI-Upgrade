import { randomBytes } from "node:crypto";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { encoderSelfTest, MEDIA_CHILD_ENV, MEDIA_OUT_MAX_BYTES, MEDIA_PIPELINE, MediaEncoder, MediaRefused, normaliseImage } from "./content-media-encode.js";

/**
 * The picture encoder (plan P13; F3-media.md §3.3 M6, F3-A8, F3-A15): every picture re-encoded to WebP in a child
 * process with no environment, under limits, killed when it hangs. Real encodes run the worker through sharp; the
 * child's own conduct (its environment, a hang, the queue) is checked with small stand-in workers written here.
 */

const solid = (width: number, height: number, background: string | { r: number; g: number; b: number; alpha: number } = "#2255aa", channels: 3 | 4 = 3) => sharp({ create: { width, height, channels, background } });
/** Pixels no encoder can shrink much: random. */
const noise = (width: number, height: number) => sharp(randomBytes(width * height * 3), { raw: { width, height, channels: 3 } });

let workers: string;
const stand = (name: string, body: string) => {
  const path = join(workers, name);
  writeFileSync(path, body);
  return path;
};

beforeAll(() => {
  workers = mkdtempSync(join(tmpdir(), "parikshaa-media-worker-"));
});

const saved = { ...process.env };
afterEach(() => {
  for (const k of Object.keys(process.env)) if (!(k in saved)) delete process.env[k];
});

describe("normaliseImage (the real worker)", () => {
  it("re-encodes a PNG to lossless WebP at its own size, never upscaled, with no second copy when it is 800 px or less", async () => {
    const input = await solid(640, 360).png().toBuffer();
    const out = await normaliseImage(input);
    expect(out).toMatchObject({ pipeline: MEDIA_PIPELINE, mime: "image/webp", from: "png", small: null, warnings: [] });
    expect(out.large).toMatchObject({ width: 640, height: 360 });
    const meta = await sharp(out.large.bytes).metadata();
    expect(meta).toMatchObject({ format: "webp", width: 640, height: 360 });
    expect(out.sourceSha256).toMatch(/^[0-9a-f]{64}$/);
    expect(out.large.sha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it("shrinks a large photo to 1600 px with an 800 px copy, turns it upright, and drops its EXIF (GPS included)", async () => {
    const photo = await solid(2400, 1200, "#888888")
      .jpeg()
      .withMetadata({ orientation: 6 })
      .withExifMerge({ IFD0: { Make: "PhoneCo" }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "28/1 36/1 0/1", GPSLongitudeRef: "E", GPSLongitude: "77/1 12/1 0/1" } })
      .toBuffer();
    expect(await sharp(photo).metadata()).toMatchObject({ orientation: 6, exif: expect.any(Buffer) });
    const out = await normaliseImage(photo);
    expect(out.from).toBe("jpeg");
    // Orientation 6: the 2400 × 1200 frame is shown 1200 × 2400, so 800 × 1600.
    expect([out.large.width, out.large.height]).toEqual([800, 1600]);
    expect([out.small?.width, out.small?.height]).toEqual([400, 800]);
    for (const bytes of [out.large.bytes, out.small!.bytes]) {
      const meta = await sharp(bytes).metadata();
      expect(meta.exif).toBeUndefined();
      expect(meta.icc).toBeUndefined();
      expect(meta.xmp).toBeUndefined();
      expect(meta.orientation).toBeUndefined();
      expect(bytes.includes(Buffer.from("PhoneCo"))).toBe(false);
    }
  });

  it("gives the same bytes for the same input, and puts transparency on white", async () => {
    const input = await solid(300, 200, { r: 0, g: 0, b: 0, alpha: 0 }, 4).png().toBuffer();
    const one = await normaliseImage(input);
    const two = await normaliseImage(input);
    expect(two.large.bytes.equals(one.large.bytes)).toBe(true);
    expect(two.large.sha256).toBe(one.large.sha256);
    const { data, info } = await sharp(one.large.bytes).raw().toBuffer({ resolveWithObject: true });
    expect(info.channels).toBe(3);
    expect([...data.subarray(0, 3)]).toEqual([255, 255, 255]);
  });

  it("refuses what it cannot use: an animation, bytes that are no picture, and output over 600 KB; warns over 200 KB", async () => {
    const frame = (background: string) => solid(40, 30, background).png().toBuffer();
    const animated = await sharp([await frame("#ff0000"), await frame("#0000ff")], { join: { animated: true } }).gif().toBuffer();
    await expect(normaliseImage(animated)).rejects.toMatchObject({ name: "MediaRefused", code: "animated" });
    await expect(normaliseImage(Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'/>"))).rejects.toMatchObject({ code: "decode_failed" });
    const truncated = (await solid(400, 400).png().toBuffer()).subarray(0, 60);
    await expect(normaliseImage(truncated)).rejects.toBeInstanceOf(MediaRefused);
    // Past 24 megapixels the decoder is never asked (the header checks refuse it first, at intake).
    await expect(normaliseImage(await solid(6000, 4001).png().toBuffer())).rejects.toMatchObject({ code: "too_many_pixels" });

    const busy = await noise(1600, 1200).png().toBuffer();
    await expect(normaliseImage(busy)).rejects.toMatchObject({ code: "too_big", message: expect.stringMatching(new RegExp(`at most ${MEDIA_OUT_MAX_BYTES / 1024} KB`)) });
    const middling = await noise(320, 320).png().toBuffer();
    const kept = await normaliseImage(middling);
    expect(kept.large.bytes.length).toBeGreaterThan(200 * 1024);
    expect(kept.warnings).toEqual([expect.stringMatching(/over 200 KB is slow on a phone/)]);
  });
});

describe("the child process", () => {
  it("sees none of the server's environment: no database address, server secret, storage key or runner token", async () => {
    process.env.DATABASE_URL = "postgres://app:pw@db/parikshaa";
    process.env.PARIKSHAA_SERVER_SECRET = "s".repeat(32);
    process.env.SUPABASE_SECRET_KEY = "sb_secret_x";
    process.env.RUNNER_TOKEN = "runner-token";
    const tell = stand("tell-env.mjs", `process.stdout.write(JSON.stringify({ ok: false, code: "decode_failed", message: JSON.stringify(process.env) }) + "\\n");`);
    const refused = await normaliseImage(Buffer.from("x"), { worker: tell }).catch((e: unknown) => e as MediaRefused);
    const env = JSON.parse((refused as MediaRefused).message) as Record<string, string>;
    for (const name of ["DATABASE_URL", "PARIKSHAA_SERVER_SECRET", "SUPABASE_SECRET_KEY", "RUNNER_TOKEN", "HOME", "PATH"]) expect(env, name).not.toHaveProperty(name);
    // What it has: the two settings it is given, and what the shell itself sets.
    expect(Object.keys(env).filter((k) => !["PWD", "OLDPWD", "SHLVL", "_"].includes(k)).sort()).toEqual(Object.keys(MEDIA_CHILD_ENV).sort());
    expect(JSON.stringify(env)).not.toMatch(/runner-token|sb_secret|postgres:\/\//);
  });

  it("is killed when it hangs, and the picture is refused", async () => {
    const hang = stand("hang.mjs", `process.stdin.resume(); setInterval(() => {}, 1000);`);
    const started = Date.now();
    await expect(normaliseImage(Buffer.alloc(10), { worker: hang, timeoutMs: 400 })).rejects.toMatchObject({ code: "timeout" });
    expect(Date.now() - started).toBeLessThan(5000);
  });

  it("refuses an answer it cannot read, and a child that crashes", async () => {
    const garbage = stand("garbage.mjs", `process.stdout.write("not json\\n");`);
    await expect(normaliseImage(Buffer.alloc(10), { worker: garbage })).rejects.toMatchObject({ code: "crashed" });
    const crash = stand("crash.mjs", `process.stderr.write("Error: Could not load the sharp module"); process.exit(3);`);
    await expect(normaliseImage(Buffer.alloc(10), { worker: crash })).rejects.toMatchObject({ code: "crashed", detail: "exit 3: Error: Could not load the sharp module" });
    const short = stand("short.mjs", `process.stdout.write(JSON.stringify({ ok: true, format: "png", large: { width: 1, height: 1, bytes: 100 }, small: null }) + "\\nabc");`);
    await expect(normaliseImage(Buffer.alloc(10), { worker: short })).rejects.toMatchObject({ code: "crashed" });
  });

  it("checks itself through the real child before a deploy, and says what failed when it cannot", async () => {
    expect(await encoderSelfTest()).toMatchObject({ ok: true, width: 64, height: 48 });
    const crash = stand("crash-self.mjs", `process.stderr.write("ulimit: bad option"); process.exit(2);`);
    expect(await encoderSelfTest({ worker: crash })).toEqual({ ok: false, error: expect.stringMatching(/^crashed: .*\(exit 2: ulimit: bad option\)$/) });
  });

  it("runs one encode at a time per organisation, while another organisation's goes on", async () => {
    const slow = stand(
      "slow.mjs",
      `const start = Date.now(); setTimeout(() => process.stdout.write(JSON.stringify({ ok: false, code: "decode_failed", message: JSON.stringify([start, Date.now()]) }) + "\\n"), 300);`,
    );
    const encoder = new MediaEncoder({ worker: slow });
    const span = (p: Promise<unknown>): Promise<[number, number]> => p.then(() => [0, 0], (e: unknown) => JSON.parse((e as Error).message) as [number, number]);
    const [a1, a2, b1] = await Promise.all([span(encoder.encode("org-a", Buffer.alloc(1))), span(encoder.encode("org-a", Buffer.alloc(1))), span(encoder.encode("org-b", Buffer.alloc(1)))]);
    expect(a2[0]).toBeGreaterThanOrEqual(a1[1]);
    expect(b1[0]).toBeLessThan(a1[1]);
  });
});
