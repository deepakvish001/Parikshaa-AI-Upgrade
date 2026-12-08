import { deflateSync } from "node:zlib";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { bundlePictureProblems, inspectPicture, MEDIA_SOURCE_MAX_BYTES } from "./content-media-inspect.js";

/**
 * A picture's header checks, M2–M5 (F3-media.md §3.3, F3-A8; plan P05, O12): fixtures made here, with sharp for the
 * real pictures and by hand for the shapes nothing should export (a PNG declaring 20000 × 20000, an APNG, a polyglot).
 */

const solid = (width: number, height: number) => sharp({ create: { width, height, channels: 3, background: "#3366cc" } });
const two = async (format: "gif" | "webp") => {
  const red = await sharp({ create: { width: 40, height: 30, channels: 3, background: "#ff0000" } }).png().toBuffer();
  const blue = await sharp({ create: { width: 40, height: 30, channels: 3, background: "#0000ff" } }).png().toBuffer();
  return sharp([red, blue], { join: { animated: true } })[format]().toBuffer();
};

/** A PNG chunk: length, type, data, CRC (not checked by the header reader, so zero here). */
const chunk = (type: string, data: Uint8Array) => {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "ascii");
  Buffer.from(data).copy(out, 8);
  return out;
};
const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ihdr = (width: number, height: number) => {
  const d = Buffer.alloc(13);
  d.writeUInt32BE(width, 0);
  d.writeUInt32BE(height, 4);
  d[8] = 8; // bit depth
  d[9] = 0; // greyscale
  return chunk("IHDR", d);
};

describe("inspectPicture", () => {
  it("reads PNG, JPEG, WebP (lossy and lossless) and a still GIF from their headers", async () => {
    const cases = [
      ["png", await solid(320, 200).png().toBuffer()],
      ["jpeg", await solid(320, 200).jpeg().toBuffer()],
      ["webp", await solid(320, 200).webp().toBuffer()],
      ["webp", await solid(320, 200).webp({ lossless: true }).toBuffer()],
      ["gif", await solid(320, 200).gif().toBuffer()],
    ] as const;
    for (const [format, bytes] of cases) {
      const found = inspectPicture(bytes);
      expect(found, format).toMatchObject({ ok: true, header: { format, width: 320, height: 200, animated: false, bytes: bytes.length } });
    }
    // A WebP with an alpha channel has a VP8X header.
    const alpha = await sharp({ create: { width: 64, height: 48, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0.5 } } }).webp().toBuffer();
    expect(inspectPicture(alpha)).toMatchObject({ ok: true, header: { format: "webp", width: 64, height: 48 } });
  });

  it("refuses an SVG named .png, HTML behind a PNG signature, and other files by what their bytes are", () => {
    const svg = Buffer.from(`<?xml version="1.0"?>\n<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>`);
    expect(inspectPicture(svg)).toMatchObject({ ok: false, code: "not_a_picture", message: expect.stringMatching(/is an SVG: export it as PNG/) });
    expect(inspectPicture(Buffer.from("﻿  <svg width='10'></svg>"))).toMatchObject({ code: "not_a_picture", message: expect.stringMatching(/SVG/) });
    // A PNG signature, then a web page: no IHDR, so not a whole PNG.
    const polyglot = Buffer.concat([SIGNATURE, Buffer.from("<html><script>fetch('/api/me')</script></html>")]);
    expect(inspectPicture(polyglot)).toMatchObject({ ok: false, code: "broken" });
    expect(inspectPicture(Buffer.from("<!DOCTYPE html><html></html>"))).toMatchObject({ code: "not_a_picture", message: expect.stringMatching(/web page/) });
    expect(inspectPicture(Buffer.from("%PDF-1.7\n..."))).toMatchObject({ message: expect.stringMatching(/PDF/) });
    expect(inspectPicture(Buffer.from([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63]))).toMatchObject({ message: expect.stringMatching(/HEIC/) });
    expect(inspectPicture(Buffer.from("BM\u0000\u0000"))).toMatchObject({ message: expect.stringMatching(/BMP/) });
    expect(inspectPicture(new Uint8Array(0))).toMatchObject({ code: "empty" });
  });

  it("refuses a real picture with a file after its end (a polyglot), and a PNG cut short", async () => {
    const real = await solid(64, 64).png().toBuffer();
    expect(inspectPicture(Buffer.concat([real, Buffer.from("PK\u0003\u0004 a zip after IEND")]))).toMatchObject({ ok: false, code: "trailing_data" });
    const gif = await solid(64, 64).gif().toBuffer();
    expect(inspectPicture(Buffer.concat([gif, Buffer.from("<script>")]))).toMatchObject({ code: "trailing_data" });
    const webp = await solid(64, 64).webp().toBuffer();
    expect(inspectPicture(Buffer.concat([webp, Buffer.from("<html>")]))).toMatchObject({ code: "trailing_data" });
    expect(inspectPicture(real.subarray(0, real.length - 20))).toMatchObject({ ok: false, code: "broken", message: expect.stringMatching(/not a whole PNG/) });
    expect(inspectPicture((await solid(64, 64).jpeg().toBuffer()).subarray(0, 40))).toMatchObject({ code: "broken" });
  });

  it("refuses an APNG, an animated WebP and an animated GIF", async () => {
    const still = await solid(64, 64).png().toBuffer();
    const actl = chunk("acTL", Buffer.from([0, 0, 0, 2, 0, 0, 0, 0]));
    const apng = Buffer.concat([still.subarray(0, 33), actl, still.subarray(33)]);
    expect(inspectPicture(apng)).toMatchObject({ ok: false, code: "animated", message: expect.stringMatching(/animated: use a dry-run visual/) });
    expect(inspectPicture(await two("webp"))).toMatchObject({ code: "animated" });
    expect(inspectPicture(await two("gif"))).toMatchObject({ code: "animated" });
  });

  it("refuses a 100 KB PNG declaring 20000 × 20000 from its header, without decoding it, in well under 200 ms", () => {
    const bomb = Buffer.concat([SIGNATURE, ihdr(20000, 20000), chunk("IDAT", deflateSync(Buffer.alloc(100_000))), chunk("IDAT", Buffer.alloc(100_000)), chunk("IEND", Buffer.alloc(0))]);
    expect(bomb.length).toBeGreaterThan(100_000);
    const started = performance.now();
    const found = inspectPicture(bomb);
    expect(performance.now() - started).toBeLessThan(200);
    expect(found).toMatchObject({ ok: false, code: "too_large", message: "is 20000 × 20000 px; at most 8000 px a side" });
  });

  it("holds sides to 16-8000 px, 24 megapixels, 6:1, and the file to 5 MB", async () => {
    const png = (w: number, h: number) => Buffer.concat([SIGNATURE, ihdr(w, h), chunk("IDAT", Buffer.alloc(10)), chunk("IEND", Buffer.alloc(0))]);
    expect(inspectPicture(png(10, 400))).toMatchObject({ code: "too_small" });
    expect(inspectPicture(png(6000, 6000))).toMatchObject({ code: "too_many_pixels" });
    expect(inspectPicture(png(1000, 10000 / 1))).toMatchObject({ code: "too_large" });
    expect(inspectPicture(png(100, 1000))).toMatchObject({ code: "too_thin", message: expect.stringMatching(/too long and thin/) });
    expect(inspectPicture(png(100, 600))).toMatchObject({ ok: true });
    const big = Buffer.concat([SIGNATURE, ihdr(800, 600), chunk("IDAT", Buffer.alloc(MEDIA_SOURCE_MAX_BYTES)), chunk("IEND", Buffer.alloc(0))]);
    expect(inspectPicture(big)).toMatchObject({ ok: false, code: "too_big", message: expect.stringMatching(/at most 5.0 MB/) });
  });
});

describe("bundlePictureProblems", () => {
  const png = (seed: number, size: number) => {
    const d = Buffer.alloc(size, seed);
    return Buffer.concat([SIGNATURE, ihdr(400, 300), chunk("IDAT", d), chunk("IEND", Buffer.alloc(0))]);
  };

  it("counts each distinct picture once and refuses 19 MB of pictures in one bundle", () => {
    const assets = new Map<string, Uint8Array>();
    for (let i = 0; i < 19; i++) assets.set(`media/p${i}.png`, png(i, 1024 * 1024));
    assets.set("media/copy.png", assets.get("media/p0.png")!);
    const named = [...assets.keys()];
    expect(bundlePictureProblems(assets, named)).toEqual([expect.stringMatching(/^the bundle's pictures are 19\.0 MB together; at most 18\.0 MB/)]);
    expect(bundlePictureProblems(assets, named.slice(0, 17))).toEqual([]);
  });

  it("refuses more than 300 pictures, and 600 megapixels, in one bundle", () => {
    const assets = new Map<string, Uint8Array>();
    for (let i = 0; i < 301; i++) assets.set(`m/${i}.png`, Buffer.concat([SIGNATURE, ihdr(1000 + i, 2000), chunk("IDAT", Buffer.from([i & 255, i >> 8])), chunk("IEND", Buffer.alloc(0))]));
    const problems = bundlePictureProblems(assets, assets.keys());
    expect(problems).toEqual([expect.stringMatching(/301 pictures; at most 300/), expect.stringMatching(/megapixels together; at most 600/)]);
  });
});
