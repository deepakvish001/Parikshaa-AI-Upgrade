import { zlibSync } from "fflate";

/**
 * A small PDF writer: A4 pages of Helvetica text, lines and filled boxes —
 * enough for a scorecard, and nothing to install. Text is WinAnsi, which
 * covers English and the punctuation Indian institutions' names use; any
 * other character is written as "?" rather than breaking the file. Code is set
 * in Courier, and photos are JPEGs placed as they are (DCTDecode: the PDF
 * carries the JPEG's own bytes, nothing is decoded or re-encoded here).
 */

export const A4 = { width: 595.28, height: 841.89 } as const;

/** Helvetica's advance widths for ASCII 32–126, in thousandths of the size (Adobe's AFM). */
const WIDTHS = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
  1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
  333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
];

/** Characters outside ASCII that WinAnsi has, by their byte. */
const WIN_ANSI: Record<string, number> = { "—": 0x97, "–": 0x96, "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "•": 0x95, "…": 0x85, "₹": 0x3f, "€": 0x80, "™": 0x99, "Š": 0x8a, "š": 0x9a, "Ž": 0x8e, "ž": 0x9e, "Œ": 0x8c, "œ": 0x9c, "Ÿ": 0x9f, "·": 0xb7, "é": 0xe9, "ü": 0xfc, "×": 0xd7 };

const byteOf = (c: string): number => {
  const code = c.charCodeAt(0);
  if (code >= 32 && code <= 126) return code;
  // Latin-1's letters and signs keep their numbers in WinAnsi: ñ, ä, ç, °…
  if (code >= 0xa1 && code <= 0xff && code !== 0xad) return code;
  return WIN_ANSI[c] ?? 0x3f;
};

/** Whether Helvetica here can print this character, rather than "?". */
export const hasLatin = (c: string): boolean => c === "?" || byteOf(c) !== 0x3f;

/** Courier's advance width, the same for every character, in thousandths of the size. */
const MONO_WIDTH = 600;

/** How many characters of Courier at `size` fit in `width` points. */
export const monoColumns = (width: number, size: number): number => Math.max(1, Math.floor((width * 1000) / (MONO_WIDTH * size)));

/**
 * A program's text broken for Courier at `size` into lines no wider than `width`: tabs as two spaces, and a line too
 * long cut where it reaches the edge, the rest carried on the next line (code is never reflowed at its spaces).
 */
export function monoWrap(text: string, width: number, size: number): string[] {
  const columns = monoColumns(width, size);
  const lines: string[] = [];
  for (const raw of text.replace(/\r\n?/g, "\n").replace(/\t/g, "  ").split("\n")) {
    const chars = [...raw];
    if (chars.length === 0) lines.push("");
    for (let i = 0; i < chars.length; i += columns) lines.push(chars.slice(i, i + columns).join(""));
  }
  return lines;
}

/** How wide `text` is at `size`, in points; bold is about five per cent wider. */
export function textWidth(text: string, size: number, bold = false): number {
  let units = 0;
  for (const c of text) {
    const b = byteOf(c);
    units += b >= 32 && b <= 126 ? WIDTHS[b - 32]! : 556;
  }
  return (units * size * (bold ? 1.05 : 1)) / 1000;
}

/**
 * `text` cut to fit `width`, ending in an ellipsis when cut: the longest start of it that fits with the ellipsis.
 * A start is never narrower than a shorter one, so the cut is found by halving, in a few measures of the text
 * rather than one per character (a line of a thousand characters, as a learner's event can send, stays cheap).
 */
export function fit(text: string, width: number, size: number, bold = false): string {
  if (textWidth(text, size, bold) <= width) return text;
  // The longest `keep` (in UTF-16 units, as slice counts) whose start fits with "…": 0 when even "…" alone does not.
  let low = 0;
  let high = text.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (textWidth(`${text.slice(0, mid)}…`, size, bold) <= width) low = mid;
    else high = mid - 1;
  }
  return `${text.slice(0, low).trimEnd()}…`;
}

/** `text` broken into lines no wider than `width`. */
export function wrap(text: string, width: number, size: number, bold = false): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter((w) => w !== "")) {
    const next = line === "" ? word : `${line} ${word}`;
    if (line !== "" && textWidth(next, size, bold) > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line !== "") lines.push(line);
  return lines;
}

const literal = (text: string): string => {
  let out = "(";
  for (const c of text) {
    const b = byteOf(c);
    if (b === 0x28 || b === 0x29 || b === 0x5c) out += `\\${String.fromCharCode(b)}`;
    else if (b < 128) out += String.fromCharCode(b);
    else out += `\\${b.toString(8).padStart(3, "0")}`;
  }
  return `${out})`;
};

const n = (value: number) => (Math.round(value * 100) / 100).toString();

/** A shape of a {@link DrawnFont}, in thousandths of the size: its outline in PDF operators, and the characters it stands for. */
export interface DrawnGlyph {
  readonly advance: number;
  readonly outline: string;
  readonly says: string;
}

/** A font made of the shapes one document uses (pdf-scripts.ts); a shape's code is its place, from one. */
export interface DrawnFont {
  readonly name: string;
  readonly glyphs: readonly DrawnGlyph[];
}

const utf16 = (text: string): string => [...Buffer.from(text, "utf16le").swap16()].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
/** Text a viewer shows as its own (the title): any script, where the page's own fonts have only Latin. */
const anyText = (text: string): string => ([...text].every(hasLatin) ? literal(text) : `<FEFF${utf16(text)}>`);

export type Rgb = readonly [number, number, number];

/** A JPEG's size and colours, read from its frame header; null when the bytes are not a JPEG this writer can place. */
export interface JpegInfo {
  readonly width: number;
  readonly height: number;
  /** 1: grey; 3: colour. A four-component (CMYK) JPEG is refused: its colours come out inverted in most viewers. */
  readonly components: 1 | 3;
}

/** The longest side a JPEG may have to be placed (a phone camera's 4032 fits; a header claiming 65535 does not). */
export const JPEG_MAX_SIDE = 4096;
/**
 * The most pixels a JPEG may claim per byte of it. Every 8x8 block of a JPEG costs at least one bit (its DC code),
 * even of one flat colour, so no JPEG holds more than 512 pixels a byte, and a real photo holds far fewer. A header
 * that claims more is not the picture its bytes hold, and a viewer would spend minutes drawing what it claims.
 */
export const JPEG_MAX_PIXELS_PER_BYTE = 1_000;

/**
 * Read a JPEG's frame header: its width, height and number of colour components. Null for anything this writer will
 * not place, so a caller draws a placeholder instead: a PNG, a truncated file, a frame with no size; a frame other
 * than Huffman-coded 8-bit baseline, extended or progressive (what DCTDecode reads everywhere); a side longer than
 * `maxSide`; or more pixels than its bytes could hold. The bytes are only read, never decoded: a photo a learner's
 * page sent is untrusted, and nothing here hands it to an image decoder.
 */
export function jpegInfo(bytes: Uint8Array, maxSide: number = JPEG_MAX_SIDE): JpegInfo | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let i = 2;
  while (i + 3 < bytes.length) {
    if (bytes[i] !== 0xff) return null;
    const marker = bytes[i + 1]!;
    if (marker === 0xff) {
      i += 1; // fill byte
      continue;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      i += 2; // markers with no length
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) return null; // the image or its data began before any frame header
    const length = (bytes[i + 2]! << 8) | bytes[i + 3]!;
    if (length < 2) return null;
    const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) {
      // SOF0 baseline, SOF1 extended, SOF2 progressive, all Huffman; lossless, hierarchical and arithmetic are not placed.
      if (marker > 0xc2) return null;
      if (i + 9 >= bytes.length) return null;
      const precision = bytes[i + 4]!;
      const height = (bytes[i + 5]! << 8) | bytes[i + 6]!;
      const width = (bytes[i + 7]! << 8) | bytes[i + 8]!;
      const components = bytes[i + 9]!;
      if (precision !== 8 || width === 0 || height === 0 || (components !== 1 && components !== 3)) return null;
      if (width > maxSide || height > maxSide || width * height > bytes.length * JPEG_MAX_PIXELS_PER_BYTE) return null;
      return { width, height, components };
    }
    i += 2 + length;
  }
  return null;
}

/** A JPEG placed on a page: its bytes go into the file once, however many times it is drawn. */
interface PlacedImage {
  readonly bytes: Uint8Array;
  readonly info: JpegInfo;
}

/** One page, drawn with y measured from the top, as a layout is thought about. */
export class Page {
  readonly #ops: string[] = [];
  readonly #images: PlacedImage[] = [];
  readonly #drawn = new Set<DrawnFont>();
  #mono = false;
  #size = 0;

  #push(op: string): void {
    this.#ops.push(op);
    this.#size += op.length + 1;
  }

  text(x: number, top: number, text: string, options: { size?: number; bold?: boolean; mono?: boolean; color?: Rgb; align?: "left" | "right" | "center" } = {}): this {
    const size = options.size ?? 10;
    const bold = options.bold ?? false;
    const mono = options.mono ?? false;
    if (mono) this.#mono = true;
    const width = mono ? ([...text].length * MONO_WIDTH * size) / 1000 : textWidth(text, size, bold);
    const left = options.align === "right" ? x - width : options.align === "center" ? x - width / 2 : x;
    const [r, g, b] = options.color ?? [0.07, 0.09, 0.15];
    this.#push(`BT ${n(r)} ${n(g)} ${n(b)} rg /${mono ? "F3" : bold ? "F2" : "F1"} ${n(size)} Tf ${n(left)} ${n(A4.height - top - size)} Td ${literal(text)} Tj ET`);
    return this;
  }

  /** Shapes of one stretch of text, each at its own place; `says` is that text, for a reader's search and voice. */
  glyphs(glyphs: readonly { readonly font: DrawnFont; readonly code: number; readonly x: number }[], top: number, says: string, options: { readonly size: number; readonly color?: Rgb }): this {
    const [r, g, b] = options.color ?? [0.07, 0.09, 0.15];
    const base = A4.height - top - options.size;
    const shown = glyphs.map((s) => {
      this.#drawn.add(s.font);
      return `/${s.font.name} ${n(options.size)} Tf 1 0 0 1 ${n(s.x)} ${n(base)} Tm <${s.code.toString(16).padStart(2, "0")}> Tj`;
    });
    this.#push(`/Span << /ActualText <FEFF${utf16(says)}> >> BDC BT ${n(r)} ${n(g)} ${n(b)} rg ${shown.join(" ")} ET EMC`);
    return this;
  }

  /**
   * A JPEG fitted inside the box (its proportions kept, centred). Anything that is not a JPEG this writer can place
   * (a PNG, a CMYK JPEG, broken bytes, a side longer than `maxSide`: see {@link jpegInfo}) is drawn as a grey box with
   * `placeholder` in it, so the report still says where the picture would be. Returns whether the image was placed.
   */
  image(
    x: number,
    top: number,
    width: number,
    height: number,
    jpeg: Uint8Array,
    placeholder = "Picture not shown here",
    options: { readonly maxSide?: number } = {},
  ): boolean {
    const info = jpegInfo(jpeg, options.maxSide);
    if (info === null) {
      this.box(x, top, width, height, [0.93, 0.94, 0.96]);
      const lines = wrap(placeholder, width - 8, 7.5);
      lines.slice(0, Math.max(1, Math.floor((height - 6) / 10))).forEach((line, i) => this.text(x + width / 2, top + 6 + i * 10, line, { size: 7.5, color: [0.4, 0.43, 0.5], align: "center" }));
      return false;
    }
    let index = this.#images.findIndex((placed) => placed.bytes === jpeg);
    if (index < 0) index = this.#images.push({ bytes: jpeg, info }) - 1;
    const scale = Math.min(width / info.width, height / info.height);
    const w = info.width * scale;
    const h = info.height * scale;
    const left = x + (width - w) / 2;
    const bottom = A4.height - top - (height + h) / 2;
    this.#push(`q ${n(w)} 0 0 ${n(h)} ${n(left)} ${n(bottom)} cm /Im${index + 1} Do Q`);
    return true;
  }

  box(x: number, top: number, width: number, height: number, color: Rgb): this {
    this.#push(`${n(color[0])} ${n(color[1])} ${n(color[2])} rg ${n(x)} ${n(A4.height - top - height)} ${n(width)} ${n(height)} re f`);
    return this;
  }

  line(x1: number, top1: number, x2: number, top2: number, color: Rgb = [0.85, 0.87, 0.9], width = 0.75): this {
    this.#push(`${n(color[0])} ${n(color[1])} ${n(color[2])} RG ${n(width)} w ${n(x1)} ${n(A4.height - top1)} m ${n(x2)} ${n(A4.height - top2)} l S`);
    return this;
  }

  /** A square grid of dark modules, such as a QR code: `dark(row, column)`. */
  modules(x: number, top: number, size: number, count: number, dark: (row: number, column: number) => boolean): this {
    const cell = size / count;
    const rects: string[] = [];
    for (let row = 0; row < count; row++) {
      for (let column = 0; column < count; column++) {
        if (dark(row, column)) rects.push(`${n(x + column * cell)} ${n(A4.height - top - (row + 1) * cell)} ${n(cell)} ${n(cell)} re`);
      }
    }
    this.#push(`0 0 0 rg ${rects.join(" ")} f`);
    return this;
  }

  get content(): string {
    return this.#ops.join("\n");
  }

  /** The page's drawing, in bytes before any compression: what a caller keeping a file under a size counts. */
  get size(): number {
    return this.#size;
  }

  /** The JPEGs this page draws, in the order of their names (/Im1, /Im2…). */
  get images(): readonly PlacedImage[] {
    return this.#images;
  }

  /** The fonts of drawn shapes this page uses. */
  get drawnFonts(): ReadonlySet<DrawnFont> {
    return this.#drawn;
  }

  /** Whether any text on the page is in Courier. */
  get usesMono(): boolean {
    return this.#mono;
  }
}

/** The box an outline lies in, by its points: a curve never leaves the box of its own. */
function boxOf(outline: string): string {
  const v = (outline.match(/-?\d+(?:\.\d+)?/g) ?? ["0", "0"]).map(Number);
  const xs = v.filter((_, i) => i % 2 === 0);
  const ys = v.filter((_, i) => i % 2 === 1);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(n).join(" ");
}

/** A PDF object: its dictionary, and for a stream its bytes. */
interface PdfObject {
  readonly body: string;
  readonly stream?: Uint8Array;
}

/**
 * The document: its pages, and a title for the viewer's window. `compress` deflates each page's drawing (FlateDecode),
 * for a document with many pages of text; without it the file is as it always was.
 */
export function pdf(pages: readonly Page[], title: string, options: { readonly compress?: boolean } = {}): Uint8Array {
  const objects: PdfObject[] = [];
  // An object's number is its place, from one.
  const add = (body: string, stream?: Uint8Array) => objects.push(stream === undefined ? { body } : { body, stream });
  const catalog = add("");
  const tree = add("");
  const regular = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const bold = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  // Courier only when some page sets code in it, so a document without code is the same file as before it existed.
  const mono = pages.some((page) => page.usesMono) ? add("<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>") : null;
  const fonts = `/F1 ${regular} 0 R /F2 ${bold} 0 R${mono === null ? "" : ` /F3 ${mono} 0 R`}`;
  // A font of drawn shapes: a small drawing for each, its width, and the characters it stands for.
  const drawn = new Map<DrawnFont, number>();
  for (const font of new Set(pages.flatMap((page) => [...page.drawnFonts]))) {
    const procs = font.glyphs.map((g) => {
      const stream = zlibSync(Buffer.from(`${n(g.advance)} 0 ${boxOf(g.outline)} d1\n${g.outline}`, "latin1"), { level: 9 });
      return add(`<< /Length ${stream.length} /Filter /FlateDecode >>`, stream);
    });
    const codes = font.glyphs.map((g, i) => `<${(i + 1).toString(16).padStart(2, "0")}> <${utf16(g.says)}>`);
    const lines: string[] = [];
    // At most a hundred to a block, by the format's rule.
    for (let i = 0; i < codes.length; i += 100) lines.push(`${Math.min(100, codes.length - i)} beginbfchar`, ...codes.slice(i, i + 100), "endbfchar");
    const map = zlibSync(
      Buffer.from(
        `/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /Adobe-Identity-UCS def /CMapType 2 def\n1 begincodespacerange <00> <FF> endcodespacerange\n${lines.join("\n")}\nendcmap end end`,
        "latin1",
      ),
    );
    const unicode = add(`<< /Length ${map.length} /Filter /FlateDecode >>`, map);
    const names = font.glyphs.map((_, i) => `/g${i + 1}`);
    drawn.set(
      font,
      add(
        `<< /Type /Font /Subtype /Type3 /Name /${font.name} /FontBBox [0 0 0 0] /FontMatrix [0.001 0 0 0.001 0 0] /Resources << >> /FirstChar 1 /LastChar ${names.length} /Widths [${font.glyphs.map((g) => n(g.advance)).join(" ")}] /Encoding << /Type /Encoding /Differences [1 ${names.join(" ")}] >> /CharProcs << ${procs.map((p, i) => `${names[i]} ${p} 0 R`).join(" ")} >> /ToUnicode ${unicode} 0 R >>`,
      ),
    );
  }
  // Each JPEG once in the file, however many pages draw it.
  const imageObjects = new Map<Uint8Array, number>();
  const kids = pages.map((page) => {
    const names = page.images.map((image, i) => {
      let object = imageObjects.get(image.bytes);
      if (object === undefined) {
        object = add(
          `<< /Type /XObject /Subtype /Image /Width ${image.info.width} /Height ${image.info.height} /ColorSpace /${image.info.components === 1 ? "DeviceGray" : "DeviceRGB"} /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.bytes.length} >>`,
          image.bytes,
        );
        imageObjects.set(image.bytes, object);
      }
      return `/Im${i + 1} ${object} 0 R`;
    });
    const xobjects = names.length === 0 ? "" : ` /XObject << ${names.join(" ")} >>`;
    const plain = Buffer.from(page.content, "latin1");
    const stream = options.compress === true ? zlibSync(plain, { level: 6 }) : plain;
    const content = add(`<< /Length ${stream.length}${options.compress === true ? " /Filter /FlateDecode" : ""} >>`, stream);
    return add(`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 ${n(A4.width)} ${n(A4.height)}] /Resources << /Font << ${fonts}${[...page.drawnFonts].map((f) => ` /${f.name} ${drawn.get(f)} 0 R`).join("")} >>${xobjects} >> /Contents ${content} 0 R >>`);
  });
  objects[tree - 1] = { body: `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(" ")}] /Count ${kids.length} >>` };
  const info = add(`<< /Title ${anyText(title)} /Producer (Parikshaa) >>`);
  objects[catalog - 1] = { body: `<< /Type /Catalog /Pages ${tree} 0 R >>` };

  const chunks: Buffer[] = [];
  let length = 0;
  const write = (part: string | Uint8Array) => {
    const bytes = typeof part === "string" ? Buffer.from(part, "latin1") : Buffer.from(part.buffer, part.byteOffset, part.byteLength);
    chunks.push(bytes);
    length += bytes.length;
  };
  write("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");
  const offsets: number[] = [];
  objects.forEach((object, i) => {
    offsets.push(length);
    if (object.stream === undefined) write(`${i + 1} 0 obj\n${object.body}\nendobj\n`);
    else {
      write(`${i + 1} 0 obj\n${object.body}\nstream\n`);
      write(object.stream);
      write("\nendstream\nendobj\n");
    }
  });
  const xref = length;
  write(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`);
  write(`trailer\n<< /Size ${objects.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Uint8Array(Buffer.concat(chunks, length));
}
