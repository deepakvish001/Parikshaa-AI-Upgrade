import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { inflateSync } from "node:zlib";
import type * as HarfBuzz from "harfbuzzjs";
import { hasLatin, textWidth, type DrawnFont, type DrawnGlyph, type Page, type Rgb } from "./pdf.js";

/**
 * India's scripts in a PDF: Devanagari, and the eight others we have an open
 * font for (Noto Sans, SIL OFL 1.1; the brand package's own files).
 *
 * In these scripts letters join, change shape and trade places: क्षि is one
 * drawing of four characters, its vowel written last and drawn first. HarfBuzz,
 * which browsers use for the same, says which shapes a word takes and where.
 * Only the shapes a document uses go into it, as the outlines they are, and
 * each says which characters it stands for, so that the text can still be
 * searched, copied and read aloud.
 *
 * Latin stays in Helvetica, which every reader has. Nothing here replaces a
 * character with "?": `unprintable` says beforehand what cannot be printed.
 */

interface Script {
  readonly font: string;
  /** Its letters, and the signs its font also has. */
  readonly letters: RegExp;
}

const SCRIPTS: readonly Script[] = [
  { font: "devanagari", letters: /[\u0900-\u097f\ua8e0-\ua8ff\u20b9]/u },
  { font: "bengali", letters: /[\u0980-\u09ff]/u },
  { font: "gurmukhi", letters: /[\u0a00-\u0a7f]/u },
  { font: "gujarati", letters: /[\u0a80-\u0aff]/u },
  { font: "oriya", letters: /[\u0b00-\u0b7f]/u },
  { font: "tamil", letters: /[\u0b80-\u0bff]/u },
  { font: "telugu", letters: /[\u0c00-\u0c7f]/u },
  { font: "kannada", letters: /[\u0c80-\u0cff]/u },
  { font: "malayalam", letters: /[\u0d00-\u0d7f]/u },
];
/** Joins or parts the letters around it; it has no shape of its own. */
const JOINER = /[\u200c\u200d]/u;

/** A run of one script; `script` null: Latin. */
interface Run {
  readonly script: Script | null;
  readonly text: string;
}

function runsOf(text: string): Run[] {
  const runs: { script: Script | null; text: string }[] = [];
  for (const c of text) {
    const last = runs.at(-1);
    const script = JOINER.test(c) ? (last?.script ?? null) : (SCRIPTS.find((s) => s.letters.test(c)) ?? null);
    if (last !== undefined && last.script === script) last.text += c;
    else runs.push({ script, text: c });
  }
  return runs;
}

/** As it is written, in the form the fonts expect: composed, with plain spaces, and without marks that only steer an editor. */
export const printed = (text: string): string =>
  text
    .normalize("NFC")
    .replace(/[\u00a0\u2000-\u200a\u202f\u3000\t]/g, " ")
    .replace(/[\u00ad\u200b\u200e\u200f\u2060\ufe0f\ufeff]/g, "")
    .replace(/[\u2010\u2011]/g, "-")
    // A joiner beside anything but an Indian letter does nothing.
    .replace(/(?<![\u0900-\u0d7f])[\u200c\u200d]/g, "");

// --- the fonts ----------------------------------------------------------------------------------

interface Loaded {
  readonly font: HarfBuzz.Font;
  readonly characters: ReadonlySet<number>;
}

const from = createRequire(import.meta.url);
let library: Promise<typeof HarfBuzz> | null = null;
const loaded = new Map<string, Loaded>();

/** A WOFF 1 file as the font inside it: its tables, each inflated. */
function unwoff(file: Buffer): ArrayBuffer {
  if (file.toString("latin1", 0, 4) !== "wOFF") throw new Error("Not a WOFF font");
  const count = file.readUInt16BE(12);
  const head = Buffer.alloc(12 + count * 16);
  head.writeUInt32BE(file.readUInt32BE(4), 0);
  head.writeUInt16BE(count, 4);
  const parts = [head];
  let at = head.length;
  for (let i = 0; i < count; i++) {
    const entry = 44 + i * 20;
    const [offset, packed, length] = [file.readUInt32BE(entry + 4), file.readUInt32BE(entry + 8), file.readUInt32BE(entry + 12)];
    const data = file.subarray(offset, offset + packed);
    const table = Buffer.alloc((length + 3) & ~3);
    (packed < length ? inflateSync(data) : data).copy(table);
    file.copy(head, 12 + i * 16, entry, entry + 4);
    head.writeUInt32BE(file.readUInt32BE(entry + 16), 12 + i * 16 + 4);
    head.writeUInt32BE(at, 12 + i * 16 + 8);
    head.writeUInt32BE(length, 12 + i * 16 + 12);
    parts.push(table);
    at += table.length;
  }
  return new Uint8Array(Buffer.concat(parts)).buffer;
}

function load(hb: typeof HarfBuzz, script: string, bold: boolean): Loaded {
  const key = `${script}-${bold ? 700 : 400}`;
  let found = loaded.get(key);
  if (found === undefined) {
    const file = readFileSync(from.resolve(`@fontsource/noto-sans-${script}/files/noto-sans-${script}-${script}-${bold ? 700 : 400}-normal.woff`));
    const face = new hb.Face(new hb.Blob(unwoff(file)));
    if (face.upem !== 1000) throw new Error("A font of 1000 units is expected");
    found = { font: new hb.Font(face), characters: new Set(face.collectUnicodes()) };
    loaded.set(key, found);
  }
  return found;
}

/** The printer for one document. HarfBuzz is loaded the first time any text needs it. */
export async function scripts(): Promise<Scripts> {
  library ??= import("harfbuzzjs");
  return new Scripts(await library);
}

// --- one document ----------------------------------------------------------------------------------

/** A PDF font names its shapes by one byte. */
const SHAPES = 255;

/** What a reader sees as one letter. */
export interface Letter {
  readonly says: string;
  readonly advance: number;
  /** The font's shapes in it, by their number, with where each stands. */
  readonly parts: readonly { readonly id: number; readonly x: number; readonly y: number }[];
}

export class Scripts {
  readonly #hb: typeof HarfBuzz;
  /** This document's own fonts: the shapes used, a few hundred to each. */
  readonly #fonts: { readonly drawn: DrawnFont; readonly glyphs: DrawnGlyph[] }[] = [];
  readonly #codes = new Map<string, { readonly drawn: DrawnFont; readonly code: number }>();

  constructor(hb: typeof HarfBuzz) {
    this.#hb = hb;
  }

  /** The characters of `text` that cannot be printed, each once. */
  unprintable(text: string): string[] {
    const missing = new Set<string>();
    for (const c of printed(text)) {
      if (JOINER.test(c) || /[\r\n]/.test(c)) continue;
      const script = SCRIPTS.find((s) => s.letters.test(c));
      if (script === undefined ? !hasLatin(c) : !load(this.#hb, script.font, false).characters.has(c.codePointAt(0)!)) missing.add(c);
    }
    return [...missing];
  }

  width(text: string, size: number, bold = false): number {
    return runsOf(printed(text)).reduce((sum, r) => sum + (r.script === null ? textWidth(r.text, size, bold) : (this.#shape(r.script, r.text, bold).reduce((w, g) => w + g.advance, 0) * size) / 1000), 0);
  }

  /** Broken into lines no wider than `width`, at its spaces; a word wider than a line, between its letters. */
  wrap(text: string, width: number, size: number, bold = false): string[] {
    const lines: string[] = [];
    let line = "";
    for (const word of printed(text).split(/\s+/).filter((w) => w !== "")) {
      const next = line === "" ? word : `${line} ${word}`;
      if (this.width(next, size, bold) <= width) {
        line = next;
        continue;
      }
      if (line !== "") lines.push(line);
      line = word;
      while (this.width(line, size, bold) > width) {
        const start = this.#start(line, width, size, bold);
        lines.push(start);
        line = line.slice(start.length);
      }
    }
    if (line !== "") lines.push(line);
    return lines;
  }

  /** The longest start that fits, never ending inside a letter; one letter at least. */
  #start(text: string, width: number, size: number, bold: boolean): string {
    const letters = [...new Intl.Segmenter("hi", { granularity: "grapheme" }).segment(text)].map((s) => s.segment);
    let n = 1;
    while (n < letters.length && this.width(letters.slice(0, n + 1).join(""), size, bold) <= width) n++;
    return letters.slice(0, n).join("");
  }

  /** Draw `text` as {@link Page.text} does, in whatever scripts it has. */
  draw(page: Page, x: number, top: number, text: string, options: { readonly size?: number; readonly bold?: boolean; readonly color?: Rgb; readonly align?: "left" | "right" } = {}): void {
    const size = options.size ?? 10;
    const bold = options.bold ?? false;
    const said = printed(text);
    let at = options.align === "right" ? x - this.width(said, size, bold) : x;
    for (const run of runsOf(said)) {
      if (run.script === null) {
        page.text(at, top, run.text, { size, bold, ...(options.color === undefined ? {} : { color: options.color }) });
        at += textWidth(run.text, size, bold);
        continue;
      }
      const script = run.script;
      const shapes = this.#shape(script, run.text, bold);
      let pen = 0;
      page.glyphs(
        shapes.map((g) => {
          const placed = { ...this.#code(script, bold, g), x: at + (pen * size) / 1000 };
          pen += g.advance;
          return placed;
        }),
        top,
        run.text,
        { size, ...(options.color === undefined ? {} : { color: options.color }) },
      );
      at += (pen * size) / 1000;
    }
  }

  /**
   * A run as its letters, left to right: each with the characters it stands
   * for and the font's shapes that make it, placed from the letter's start.
   * A letter is drawn whole, so what a reader copies is what was written.
   */
  letters(text: string, bold = false): readonly Letter[] {
    const script = SCRIPTS.find((s) => s.letters.test(text));
    return script === undefined ? [] : this.#shape(script, text, bold);
  }

  #shape(script: Script, text: string, bold: boolean): readonly Letter[] {
    const buffer = new this.#hb.Buffer();
    buffer.addText(text);
    buffer.guessSegmentProperties();
    this.#hb.shape(load(this.#hb, script.font, bold).font, buffer);
    const infos = buffer.getGlyphInfos();
    const positions = buffer.getGlyphPositions();
    const starts = [...new Set(infos.map((g) => g.cluster))].sort((a, b) => a - b);
    const letters: { says: string; advance: number; at: number; parts: { id: number; x: number; y: number }[] }[] = [];
    infos.forEach((g, i) => {
      const p = positions[i]!;
      let letter = letters.at(-1);
      if (letter === undefined || letter.at !== g.cluster) {
        letter = { at: g.cluster, says: text.slice(g.cluster, starts[starts.indexOf(g.cluster) + 1] ?? text.length), advance: 0, parts: [] };
        letters.push(letter);
      }
      letter.parts.push({ id: g.codepoint, x: letter.advance + p.xOffset, y: p.yOffset });
      letter.advance += p.xAdvance;
    });
    return letters;
  }

  /** The letter's place in this document's fonts: given one the first time it is drawn. */
  #code(script: Script, bold: boolean, g: Letter): { readonly font: DrawnFont; readonly code: number } {
    const key = `${bold} ${g.says} ${g.advance} ${g.parts.map((p) => `${p.id},${p.x},${p.y}`).join(" ")}`;
    let known = this.#codes.get(key);
    if (known === undefined) {
      let font = this.#fonts.at(-1);
      if (font === undefined || font.glyphs.length === SHAPES) {
        const glyphs: DrawnGlyph[] = [];
        font = { glyphs, drawn: { name: `S${this.#fonts.length + 1}`, glyphs } };
        this.#fonts.push(font);
      }
      const face = load(this.#hb, script.font, bold).font;
      font.glyphs.push({ advance: g.advance, says: g.says, outline: g.parts.map((p) => outline(face.glyphToPath(p.id), p.x, p.y)).join("\n") });
      known = { drawn: font.drawn, code: font.glyphs.length };
      this.#codes.set(key, known);
    }
    return { font: known.drawn, code: known.code };
  }
}

/** An outline as HarfBuzz writes it (SVG's M, L, Q, C, Z), in a PDF's operators: quadratic curves become the cubic ones that draw the same. */
function outline(path: string, dx: number, dy: number): string {
  const out: string[] = [];
  let [x, y] = [0, 0];
  const n = (v: number) => String(Math.round(v * 100) / 100);
  for (const [, op, rest] of path.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) {
    const v = (rest ?? "").split(/[\s,]+/).filter((s) => s !== "").map((s, i) => Number(s) + (i % 2 === 0 ? dx : dy));
    if (op === "Z") {
      out.push("h");
      continue;
    }
    const [ex, ey] = [v.at(-2)!, v.at(-1)!];
    if (op === "M" || op === "L") out.push(`${n(ex)} ${n(ey)} ${op === "M" ? "m" : "l"}`);
    else {
      const [cx, cy] = [v[0]!, v[1]!];
      const c = op === "C" ? v.slice(0, 4) : [x + (2 * (cx - x)) / 3, y + (2 * (cy - y)) / 3, ex + (2 * (cx - ex)) / 3, ey + (2 * (cy - ey)) / 3];
      out.push(`${c.map(n).join(" ")} ${n(ex)} ${n(ey)} c`);
    }
    [x, y] = [ex, ey];
  }
  return out.length === 0 ? "" : `${out.join("\n")}\nf`;
}
