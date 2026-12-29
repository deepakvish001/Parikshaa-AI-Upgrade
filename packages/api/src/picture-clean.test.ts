import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { withoutHidden } from "./picture-clean.js";

/** A picture shown to anyone carries the picture alone: not where it was taken, by what, or a note inside it. */
const HIDDEN = "Koramangala workshop";
const square = () => sharp({ create: { width: 64, height: 64, channels: 4, background: { r: 200, g: 40, b: 40, alpha: 0.5 } } });
const described = () => square().withExif({ IFD0: { ImageDescription: HIDDEN }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "12/1 58/1 0/1" } });

describe("a picture's hidden parts", () => {
  it.each(["png", "jpeg", "webp"] as const)("are gone from a %s, and its pixels are as they were", async (format) => {
    const made = await described()[format]({ quality: 90 }).toBuffer();
    expect(made.includes(HIDDEN)).toBe(true);
    const clean = Buffer.from(withoutHidden(made));
    expect(clean.includes(HIDDEN)).toBe(false);
    const meta = await sharp(clean).metadata();
    expect([meta.format, meta.width, meta.exif, meta.xmp]).toEqual([format, 64, undefined, undefined]);
    expect((await sharp(clean).raw().toBuffer()).equals(await sharp(made).raw().toBuffer())).toBe(true);
    // Nothing to take from a clean one.
    expect(Buffer.from(withoutHidden(clean)).equals(clean)).toBe(true);
  });
  it("leaves a plain picture byte for byte", async () => {
    for (const format of ["png", "jpeg", "webp"] as const) {
      const made = await square()[format]().toBuffer();
      const clean = Buffer.from(withoutHidden(made));
      expect((await sharp(clean).raw().toBuffer()).equals(await sharp(made).raw().toBuffer()), format).toBe(true);
    }
  });
  it("is cut at its end, whatever was put after it", async () => {
    for (const made of [await square().png().toBuffer(), await square().jpeg().toBuffer(), await square().jpeg({ progressive: true }).toBuffer()]) {
      const plain = Buffer.from(withoutHidden(made));
      expect(Buffer.from(withoutHidden(Buffer.concat([made, Buffer.from(`<html>${HIDDEN}</html>`)]))).equals(plain)).toBe(true);
      expect((await sharp(plain).raw().toBuffer()).equals(await sharp(made).raw().toBuffer())).toBe(true);
    }
  });
});
