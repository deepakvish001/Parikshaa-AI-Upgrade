import { imageMimeOf } from "@parikshaa/store";

/**
 * A PNG, JPEG or WebP picture without what is not the picture: camera and place (EXIF), XMP, comments and anything a
 * program added, or put after its end. Its pixels are not touched: whole parts of the file are left out, and the colours' own parts stay. For
 * a file already found whole (content-media-inspect.ts); a part that does not add up ends the reading, and the rest stays as it is.
 */
export function withoutHidden(bytes: Uint8Array): Uint8Array {
  const b = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.length);
  const mime = imageMimeOf(bytes);
  return mime === "image/png" ? png(b) : mime === "image/jpeg" ? jpeg(b) : mime === "image/webp" ? webp(b) : bytes;
}

/** PNG's own parts and those that say its colours: the rest is text, time or a program's. */
const PNG_KEPT = new Set(["IHDR", "PLTE", "IDAT", "IEND", "tRNS", "gAMA", "cHRM", "sRGB", "iCCP", "sBIT", "bKGD", "pHYs", "cICP"]);
function png(b: Buffer): Buffer {
  const out = [b.subarray(0, 8)];
  let at = 8;
  while (at + 12 <= b.length) {
    const end = at + 12 + b.readUInt32BE(at);
    if (end > b.length) break;
    const kind = b.toString("latin1", at + 4, at + 8);
    if (PNG_KEPT.has(kind)) out.push(b.subarray(at, end));
    // What follows the end of a picture is no picture.
    if (kind === "IEND") return Buffer.concat(out);
    at = end;
  }
  return Buffer.concat([...out, b.subarray(at)]);
}

function jpeg(b: Buffer): Buffer {
  const out = [b.subarray(0, 2)];
  let at = 2;
  while (at + 2 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    // The picture ends here, whatever follows.
    if (marker === 0xd9) return Buffer.concat([...out, b.subarray(at, at + 2)]);
    if (at + 4 > b.length) break;
    const end = at + 2 + b.readUInt16BE(at + 2);
    if (end > b.length) break;
    const icc = marker === 0xe2 && b.toString("latin1", at + 4, at + 15) === "ICC_PROFILE";
    // APP0 (JFIF) and APP14 (Adobe) say how its colours are kept; every other APPn and the comments go.
    const hidden = marker === 0xfe || (marker >= 0xe1 && marker <= 0xef && marker !== 0xee && !icc);
    if (!hidden) out.push(b.subarray(at, end));
    at = end;
    if (marker !== 0xda) continue;
    // After a scan's header, its data: up to the next marker that is not part of it (a stuffed zero, a restart).
    const from = at;
    while (at + 1 < b.length && !(b[at] === 0xff && b[at + 1] !== 0 && b[at + 1] !== 0xff && !(b[at + 1]! >= 0xd0 && b[at + 1]! <= 0xd7))) at++;
    out.push(b.subarray(from, at));
  }
  return Buffer.concat([...out, b.subarray(at)]);
}

const WEBP_KEPT = new Set(["VP8 ", "VP8L", "VP8X", "ALPH", "ICCP"]);
function webp(b: Buffer): Buffer {
  const parts: Buffer[] = [];
  let at = 12;
  while (at + 8 <= b.length) {
    const size = b.readUInt32LE(at + 4);
    const end = Math.min(at + 8 + size + (size % 2), b.length);
    const kind = b.toString("latin1", at, at + 4);
    if (WEBP_KEPT.has(kind)) {
      const part = Buffer.from(b.subarray(at, end));
      // The header says which parts follow: no EXIF (0x08), no XMP (0x04).
      if (kind === "VP8X" && part.length > 8) part[8]! &= ~0x0c;
      parts.push(part);
    }
    at = end;
  }
  const body = Buffer.concat(parts);
  const head = Buffer.from(b.subarray(0, 12));
  head.writeUInt32LE(body.length + 4, 4);
  return Buffer.concat([head, body]);
}
