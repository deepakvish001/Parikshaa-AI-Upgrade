import { createHash } from "node:crypto";
import { imageMimeOf, type ImageMime } from "@parikshaa/store";

/**
 * A picture's checks from its header alone, before anything decodes it
 * (docs/learn/launch/F3-media.md §3.3 M2–M5 with F3-A8; plan P05, O12; lane 2H
 * of STAGING-FINISH.md). The upload runs them while the request waits, the
 * offline validator runs the same code from `packages/api/dist/`, and only a
 * picture that passes goes to the encoder's child process
 * (content-media-encode.ts), which decodes it for real.
 *
 * What is read: the signature (`imageMimeOf`, never the file's name or what
 * the client says it is), then the dimensions and the frame count from the
 * format's own header: PNG `IHDR` and `acTL`, JPEG `SOFn`, WebP `VP8 `/`VP8L`/
 * `VP8X` and `ANIM`, GIF's image descriptors. A file whose structure runs past
 * its end, or that carries anything after the picture's own end (a PNG after
 * `IEND`, a GIF after its trailer, a WebP past its RIFF size: the usual shape
 * of a polyglot), is refused here; the re-encode removes whatever is left.
 */

export type PictureFormat = "png" | "jpeg" | "webp" | "gif";

/** Largest file in, per picture (plan O12: 5 MB). */
export const MEDIA_SOURCE_MAX_BYTES = 5 * 1024 * 1024;
/** Each side, in pixels (M4). */
export const MEDIA_SIDE_MIN = 16;
export const MEDIA_SIDE_MAX = 8000;
/** Pixels in one picture (M4): what the encoder may decode. */
export const MEDIA_MAX_PIXELS = 24_000_000;
/** Long side over short side (M4): 6:1 at most. */
export const MEDIA_MAX_ASPECT = 6;
/** Per bundle (O12, F3-A8): distinct pictures, their bytes, and their pixels together. */
export const MEDIA_BUNDLE_MAX_PICTURES = 300;
export const MEDIA_BUNDLE_MAX_BYTES = 18 * 1024 * 1024;
export const MEDIA_BUNDLE_MAX_PIXELS = 600_000_000;

/** What the header says. */
export interface PictureHeader {
  readonly format: PictureFormat;
  readonly mime: ImageMime;
  readonly width: number;
  readonly height: number;
  /** 1 for a still picture; more (or a flag for it) for an animation. */
  readonly animated: boolean;
  readonly bytes: number;
  /** SHA-256 of the file as uploaded. */
  readonly sha256: string;
}

export type PictureProblemCode = "empty" | "not_a_picture" | "too_big" | "broken" | "trailing_data" | "animated" | "too_small" | "too_large" | "too_many_pixels" | "too_thin";

export type PictureInspection =
  | { readonly ok: true; readonly header: PictureHeader }
  | {
      readonly ok: false;
      readonly code: PictureProblemCode;
      /** What is wrong, said after the file's name: "is an SVG: export it as PNG ...". */
      readonly message: string;
      /** What could be read before it was refused (a too-large picture's size, say). */
      readonly header?: PictureHeader;
    };

class Broken extends Error {}

const u16be = (b: Uint8Array, at: number) => {
  if (at + 2 > b.length) throw new Broken();
  return (b[at]! << 8) | b[at + 1]!;
};
const u32be = (b: Uint8Array, at: number) => {
  if (at + 4 > b.length) throw new Broken();
  return ((b[at]! << 24) >>> 0) + ((b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!);
};
const u16le = (b: Uint8Array, at: number) => {
  if (at + 2 > b.length) throw new Broken();
  return b[at]! | (b[at + 1]! << 8);
};
const u24le = (b: Uint8Array, at: number) => {
  if (at + 3 > b.length) throw new Broken();
  return b[at]! | (b[at + 1]! << 8) | (b[at + 2]! << 16);
};
const u32le = (b: Uint8Array, at: number) => u24le(b, at) + b[at + 3]! * 0x1000000;
const byte = (b: Uint8Array, at: number) => {
  if (at >= b.length) throw new Broken();
  return b[at]!;
};
const ascii = (b: Uint8Array, at: number, n: number) => {
  if (at + n > b.length) throw new Broken();
  return String.fromCharCode(...b.subarray(at, at + n));
};

interface Dimensions {
  readonly width: number;
  readonly height: number;
  readonly animated: boolean;
  /** Where the picture's own data ends; bytes after it are not part of it. */
  readonly end: number | null;
}

function png(b: Uint8Array): Dimensions {
  let at = 8;
  let width = 0;
  let height = 0;
  let animated = false;
  let first = true;
  for (;;) {
    const length = u32be(b, at);
    const type = ascii(b, at + 4, 4);
    const end = at + 12 + length;
    if (end > b.length) throw new Broken();
    if (first) {
      if (type !== "IHDR" || length !== 13) throw new Broken();
      width = u32be(b, at + 8);
      height = u32be(b, at + 12);
      first = false;
    }
    if (type === "acTL") animated = true;
    if (type === "IEND") return { width, height, animated, end };
    at = end;
  }
}

/** JPEG markers that start a frame (SOF0–SOF15 but DHT C4, JPG C8, DAC CC). */
const SOF = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);

function jpeg(b: Uint8Array): Dimensions {
  let at = 2;
  for (;;) {
    if (byte(b, at) !== 0xff) throw new Broken();
    while (byte(b, at + 1) === 0xff) at++;
    const marker = byte(b, at + 1);
    if ((marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) {
      at += 2;
      continue;
    }
    // The end of the picture, or its scan, before any frame header: nothing to size it by.
    if (marker === 0xd9 || marker === 0xda) throw new Broken();
    const length = u16be(b, at + 2);
    if (length < 2) throw new Broken();
    if (SOF.has(marker)) return { height: u16be(b, at + 5), width: u16be(b, at + 7), animated: false, end: null };
    at += 2 + length;
  }
}

function webp(b: Uint8Array): Dimensions {
  const end = 8 + u32le(b, 4);
  if (end > b.length) throw new Broken();
  let at = 12;
  const fourcc = ascii(b, at, 4);
  const data = at + 8;
  if (data + u32le(b, at + 4) > end) throw new Broken();
  if (fourcc === "VP8 ") {
    if (byte(b, data + 3) !== 0x9d || byte(b, data + 4) !== 0x01 || byte(b, data + 5) !== 0x2a) throw new Broken();
    return { width: u16le(b, data + 6) & 0x3fff, height: u16le(b, data + 8) & 0x3fff, animated: false, end };
  }
  if (fourcc === "VP8L") {
    if (byte(b, data) !== 0x2f) throw new Broken();
    const bits = u32le(b, data + 1);
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1, animated: false, end };
  }
  if (fourcc !== "VP8X") throw new Broken();
  let animated = (byte(b, data) & 0x02) !== 0;
  const width = u24le(b, data + 4) + 1;
  const height = u24le(b, data + 7) + 1;
  while (at + 8 <= end) {
    const kind = ascii(b, at, 4);
    if (kind === "ANIM" || kind === "ANMF") animated = true;
    const size = u32le(b, at + 4);
    at += 8 + size + (size % 2);
    if (at > end) throw new Broken();
  }
  return { width, height, animated, end };
}

function gif(b: Uint8Array): Dimensions {
  const width = u16le(b, 6);
  const height = u16le(b, 8);
  const flags = byte(b, 10);
  let at = 13 + ((flags & 0x80) !== 0 ? 3 * 2 ** ((flags & 0x07) + 1) : 0);
  let images = 0;
  const subBlocks = () => {
    for (let n = byte(b, at); n !== 0; n = byte(b, at)) at += n + 1;
    at += 1;
  };
  for (;;) {
    const kind = byte(b, at);
    if (kind === 0x3b) return { width, height, animated: images > 1, end: at + 1 };
    if (kind === 0x21) {
      at += 2;
      subBlocks();
    } else if (kind === 0x2c) {
      images += 1;
      // Two images are an animation: no need to read further.
      if (images > 1) return { width, height, animated: true, end: null };
      const local = byte(b, at + 9);
      at += 10 + ((local & 0x80) !== 0 ? 3 * 2 ** ((local & 0x07) + 1) : 0);
      at += 1;
      subBlocks();
    } else throw new Broken();
  }
}

/** What a file that is not one of the four pictures looks like, for the message. */
function notAPicture(b: Uint8Array): string {
  const head = new TextDecoder("utf-8", { fatal: false })
    .decode(b.subarray(0, 1024))
    .replace(/^﻿/, "")
    .trimStart()
    .toLowerCase();
  if (head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg")) || (head.startsWith("<!doctype svg"))) {
    return "is an SVG: export it as PNG (an SVG can carry script; diagrams drawn from data go in visuals)";
  }
  if (head.startsWith("<!doctype html") || head.startsWith("<html") || head.startsWith("<script")) return "is a web page, not a picture: export the picture as PNG or JPEG";
  if (head.startsWith("<?xml") || head.startsWith("<")) return "is XML or markup, not a picture: export it as PNG or JPEG";
  if (head.startsWith("%pdf-")) return "is a PDF: export the page as PNG";
  const at4 = String.fromCharCode(...b.subarray(4, 12));
  if (at4.startsWith("ftyp") && /heic|heix|hevc|mif1|msf1/.test(at4)) return "is a HEIC photo: export it as JPEG or PNG";
  if (at4.startsWith("ftyp") && /avif|avis/.test(at4)) return "is an AVIF picture: export it as PNG or JPEG";
  if (b[0] === 0x42 && b[1] === 0x4d) return "is a BMP: export it as PNG";
  if ((b[0] === 0x49 && b[1] === 0x49 && b[2] === 0x2a && b[3] === 0) || (b[0] === 0x4d && b[1] === 0x4d && b[2] === 0 && b[3] === 0x2a)) return "is a TIFF: export it as PNG or JPEG";
  if (b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04) return "is a ZIP file, not a picture";
  return "is not a PNG, JPEG, WebP or GIF picture (read from its bytes, not its name)";
}

const FORMAT: Readonly<Record<ImageMime, PictureFormat>> = { "image/png": "png", "image/jpeg": "jpeg", "image/webp": "webp", "image/gif": "gif" };
const READ: Readonly<Record<PictureFormat, (b: Uint8Array) => Dimensions>> = { png, jpeg, webp, gif };

const mb = (n: number) => `${(n / (1024 * 1024)).toFixed(1)} MB`;

/**
 * M2–M5 for one file: what it is, from its bytes; its size, dimensions and
 * shape; not animated; nothing after its end. Reads the header only, so a
 * picture that declares 20000 × 20000 is refused without being decoded.
 */
export function inspectPicture(bytes: Uint8Array): PictureInspection {
  if (bytes.length === 0) return { ok: false, code: "empty", message: "is empty" };
  const mime = imageMimeOf(bytes);
  if (mime === null) return { ok: false, code: "not_a_picture", message: notAPicture(bytes) };
  const format = FORMAT[mime];
  let read: Dimensions;
  try {
    read = READ[format](bytes);
  } catch (e) {
    if (!(e instanceof Broken)) throw e;
    return { ok: false, code: "broken", message: `is not a whole ${format.toUpperCase()}: it is cut short or damaged; export it again` };
  }
  const header: PictureHeader = { format, mime, width: read.width, height: read.height, animated: read.animated, bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex") };
  const fail = (code: PictureProblemCode, message: string): PictureInspection => ({ ok: false, code, message, header });
  if (read.end !== null && read.end < bytes.length) return fail("trailing_data", `has ${bytes.length - read.end} bytes after the end of the picture (a file hidden inside it?): export it again`);
  if (bytes.length > MEDIA_SOURCE_MAX_BYTES) return fail("too_big", `is ${mb(bytes.length)}; a picture can be at most ${mb(MEDIA_SOURCE_MAX_BYTES)}`);
  if (read.animated) return fail("animated", "is animated: use a dry-run visual (step by step) or one still picture");
  const { width, height } = read;
  if (width > MEDIA_SIDE_MAX || height > MEDIA_SIDE_MAX) return fail("too_large", `is ${width} × ${height} px; at most ${MEDIA_SIDE_MAX} px a side`);
  if (width < MEDIA_SIDE_MIN || height < MEDIA_SIDE_MIN) return fail("too_small", `is ${width} × ${height} px; at least ${MEDIA_SIDE_MIN} px a side`);
  if (width * height > MEDIA_MAX_PIXELS) return fail("too_many_pixels", `is ${width} × ${height} px, ${((width * height) / 1e6).toFixed(1)} megapixels; at most ${MEDIA_MAX_PIXELS / 1e6}`);
  if (Math.max(width, height) > MEDIA_MAX_ASPECT * Math.min(width, height)) return fail("too_thin", `is ${width} × ${height} px: too long and thin (at most ${MEDIA_MAX_ASPECT}:1); split it`);
  return { ok: true, header };
}

/** A path that names a picture by its extension (the schema's own list). */
export const PICTURE_FILE = /\.(png|jpe?g|webp|gif)$/i;

/**
 * The bundle's limits on its pictures together (O12, F3-A8): at most 300
 * distinct pictures (by their bytes), 18 MB of them and 600 megapixels. More
 * go through the console's Content → Media. `pictures` are the files the
 * items name, by path; a path named twice, or two files with the same bytes,
 * count once.
 */
export function bundlePictureProblems(assets: ReadonlyMap<string, Uint8Array>, pictures: Iterable<string>): string[] {
  const seen = new Map<string, number>();
  let pixels = 0;
  for (const path of new Set(pictures)) {
    const bytes = assets.get(path);
    if (bytes === undefined) continue;
    const sha = createHash("sha256").update(bytes).digest("hex");
    if (seen.has(sha)) continue;
    seen.set(sha, bytes.length);
    const found = inspectPicture(bytes);
    if (found.header !== undefined) pixels += found.header.width * found.header.height;
  }
  const total = [...seen.values()].reduce((a, b) => a + b, 0);
  const problems: string[] = [];
  if (seen.size > MEDIA_BUNDLE_MAX_PICTURES) problems.push(`the bundle has ${seen.size} pictures; at most ${MEDIA_BUNDLE_MAX_PICTURES} in one bundle (add more in the console: Content, Media)`);
  if (total > MEDIA_BUNDLE_MAX_BYTES) problems.push(`the bundle's pictures are ${mb(total)} together; at most ${mb(MEDIA_BUNDLE_MAX_BYTES)} in one bundle (split it, or add pictures in the console: Content, Media)`);
  if (pixels > MEDIA_BUNDLE_MAX_PIXELS) problems.push(`the bundle's pictures are ${Math.round(pixels / 1e6)} megapixels together; at most ${MEDIA_BUNDLE_MAX_PIXELS / 1e6} in one bundle (split it)`);
  return problems;
}
