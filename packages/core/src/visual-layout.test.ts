import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { buildAuthored, cellAt, cellChars, cellText, drawsOnStage, labelLines, layoutLayers, layoutVisual, pointerMarks, VISUAL_GEOMETRY as G, wrapChars, type VisualLayerInput, type VisualPointerMark } from "./visual-layout.js";
import { describeFrame, guardVisualDoc, valueText, VISUAL_FRAMES, type VisualBox, type VisualDoc, type VisualFrame, type VisualLayerState, type VisualVal, type VisualWords } from "./visual.js";

const WORDS: VisualWords = {
  stepOf: (k, n) => `Step ${k} of ${n}`,
  at: (name, i) => `${name} at ${i}`,
  lineIn: (line, lang) => `Line ${line} in ${lang}`,
  count: (n) => `${n} values`,
  state: { active: "now", compare: "compared", done: "done", muted: "out" },
  empty: "empty",
  top: "top",
  front: "front",
  answer: "answer",
  printed: "Printed",
};

const overlap = (a: VisualBox, b: VisualBox) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Every drawn box inside the stage and clear of every other. */
function expectTidy(size: { w: number; h: number }, boxes: Record<string, VisualBox>, layers: readonly VisualLayerInput[]) {
  const drawn = layers.filter((l) => drawsOnStage(l.layer)).map((l) => [l.id, boxes[l.id]!] as const);
  for (const [id, b] of drawn) {
    expect(b.x, id).toBeGreaterThanOrEqual(0);
    expect(b.y, id).toBeGreaterThanOrEqual(0);
    expect(b.x + b.w, id).toBeLessThanOrEqual(size.w + 0.01);
    expect(b.y + b.h, id).toBeLessThanOrEqual(size.h + 0.01);
  }
  for (let i = 0; i < drawn.length; i++) for (let j = i + 1; j < drawn.length; j++) expect(overlap(drawn[i]![1], drawn[j]![1]), `${drawn[i]![0]} and ${drawn[j]![0]}`).toBe(false);
}

describe("wrapChars and cellText", () => {
  it("wraps on spaces, cuts a word longer than a line, and drops extra spaces", () => {
    expect(wrapChars("the stack of openers (bottom to top)", 12)).toEqual(["the stack of", "openers", "(bottom to", "top)"]);
    expect(wrapChars("abcdefghij  xy", 4)).toEqual(["abcd", "efgh", "ij", "xy"]);
    expect(wrapChars("", 10)).toEqual([]);
  });

  it("draws at most 14 characters of a value, or as many as the cell says", () => {
    expect(cellText(12)).toBe("12");
    expect(cellText(null)).toBe("—");
    expect(cellText("abcdefghijklmnopq")).toBe("abcdefghijklm…");
    expect(cellText("digitalRoot(9875)", 17)).toBe("digitalRoot(9875)");
    expect(cellText("digitalRoot(9875)", 12)).toBe("digitalRoot…");
    // A cell made for n characters gives n back.
    for (const n of [2, 5, 14, 30]) expect(cellChars(n * G.valueChar + G.cellPad)).toBe(n);
    expect(cellChars(n2(17) + 8, G.stackPad)).toBe(17);
  });
});

const n2 = (chars: number) => chars * G.valueChar + G.cellPad;

describe("layoutLayers", () => {
  const frames = (cells: number): VisualFrame[] => [
    {
      step: "s",
      caption: { en: "c" },
      state: {
        a: { t: "array", cells: Array.from({ length: cells }, (_, k) => ({ v: k * 7 })), pointers: [{ name: "i", at: 0, tone: "pen" }] },
        st: { t: "stack", items: [{ v: "(" }, { v: "[" }] },
        v: { t: "vars", vars: [{ name: "i", v: 0 }] },
        out: { t: "output", lines: ["7"] },
      },
    },
  ];
  const layers: VisualLayerInput[] = [
    { id: "a", layer: "array", label: { en: "a" } },
    { id: "st", layer: "stack", label: { en: "stack" } },
    { id: "v", layer: "vars" },
    { id: "out", layer: "output" },
  ];

  it("puts a short array and a stack side by side on the wide stage, and gives vars and output no box", () => {
    const { size, boxes } = layoutLayers(layers, frames(6), G.wide);
    expect(size.w).toBe(G.wide);
    expect(boxes.a!.y).toBe(boxes.st!.y);
    expect(boxes.a!.left).toBeGreaterThan(0);
    expect(boxes.a!.per).toBe(6);
    expect(boxes.v).toEqual({ x: 0, y: 0, w: 0, h: 0 });
    expect(boxes.out).toEqual({ x: 0, y: 0, w: 0, h: 0 });
    expectTidy(size, boxes, layers);
  });

  it("wraps a long array into rows on the narrow stage and keeps it inside 310", () => {
    const { size, boxes } = layoutLayers(layers, frames(26), G.narrow);
    expect(size.w).toBe(G.narrow);
    expect(boxes.a!.per).toBeLessThan(26);
    expect(boxes.a!.h).toBe(Math.ceil(26 / boxes.a!.per!) * boxes.a!.row!);
    expect(cellAt(boxes.a!, boxes.a!.per!)).toEqual({ x: boxes.a!.x + boxes.a!.left!, y: boxes.a!.y + boxes.a!.row! + G.idx });
    expectTidy(size, boxes, layers);
  });

  it("wraps an array into at most 8 rows; a longer one grows wide (the player then scrolls it)", () => {
    const { size, boxes } = layoutLayers(layers, frames(380), G.narrow);
    expect(boxes.a!.per).toBe(48);
    expect(boxes.a!.h).toBe(8 * boxes.a!.row!);
    expect(size.w).toBeGreaterThan(G.narrow);
    expectTidy(size, boxes, layers);
  });

  it("is deterministic: the same input gives the same boxes", () => {
    expect(layoutLayers(layers, frames(9), G.wide)).toEqual(layoutLayers(layers, frames(9), G.wide));
  });

  it("sizes a layer on the union of its frames, so nothing moves while stepping", () => {
    const grow: VisualFrame[] = [1, 4, 2].map((n) => ({ step: "s", caption: { en: "c" }, state: { st: { t: "stack", items: Array.from({ length: n }, () => ({ v: 1 })) } } }));
    const { boxes } = layoutLayers([{ id: "st", layer: "stack" }], grow, G.wide);
    expect(boxes.st!.h).toBe(4 * G.stackItem + 14);
  });

  it("reserves a top label's lines in both languages, the same lines the player draws", () => {
    const label = { en: "count per zone 0 to 3 for every parcel we read", "hi-Latn": "har zone 0 se 3 ki ginti, har parcel padhte hue, ek ek karke" };
    const l: VisualLayerInput[] = [{ id: "a", layer: "array", label }];
    const { boxes } = layoutLayers(l, frames(4), G.narrow);
    const box = boxes.a!;
    const lines = Math.max(labelLines(label, "en", box).length, labelLines(label, "hi-Latn", box).length);
    expect(box.top).toBe(lines * G.labelLine + G.labelGap);
    expect(lines).toBeGreaterThan(1);
    for (const line of [...labelLines(label, "en", box), ...labelLines(label, "hi-Latn", box)]) expect(line.length * G.labelChar).toBeLessThanOrEqual(box.w + 0.01);
  });

  it("keeps a value whole when a phone's stage has room for it, and gives every layout the same cells", () => {
    const calls = ["digitalRoot(9875)", "digitalRoot(29)", "digitalRoot(2)"];
    const st: VisualFrame[] = [{ step: "s", caption: { en: "c" }, state: { s: { t: "stack", items: calls.map((v) => ({ v })) }, a: { t: "array", cells: ["null ← 10 → null", "null ← 30 → null"].map((v) => ({ v })) } } }];
    const l: VisualLayerInput[] = [
      { id: "s", layer: "stack", label: { en: "calls" } },
      { id: "a", layer: "array", label: { en: "list" } },
    ];
    for (const width of [G.wide, G.narrow]) {
      const { size, boxes } = layoutLayers(l, st, width);
      expect(cellText(calls[0]!, cellChars(boxes.s!.cell!, G.stackPad))).toBe("digitalRoot(9875)");
      expect(cellText("null ← 10 → null", cellChars(boxes.a!.cell!))).toBe("null ← 10 → null");
      expect(size.w).toBe(width);
      expectTidy(size, boxes, l);
    }
    // A value too long for any phone is still cut, after more than 14 characters.
    const long: VisualFrame[] = [{ step: "s", caption: { en: "c" }, state: { a: { t: "array", cells: [{ v: "x".repeat(60) }] } } }];
    const { size, boxes } = layoutLayers([{ id: "a", layer: "array" }], long, G.narrow);
    const shown = cellText("x".repeat(60), cellChars(boxes.a!.cell!));
    expect(shown.length).toBeGreaterThan(G.valueChars);
    expect(shown.endsWith("…")).toBe(true);
    expect(size.w).toBe(G.narrow);
  });

  it("shrinks a wide grid's cells to fit, down to a floor", () => {
    const grid: VisualFrame[] = [{ step: "s", caption: { en: "c" }, state: { g: { t: "grid", rows: [Array.from({ length: 12 }, (_, k) => ({ v: k * 100 }))] } } }];
    const { size, boxes } = layoutLayers([{ id: "g", layer: "grid", label: { en: "dp" } }], grid, G.narrow);
    expect(boxes.g!.cell).toBeLessThan(G.gridMin + 30);
    expect(boxes.g!.cell).toBeGreaterThanOrEqual(G.gridFloor);
    expect(size.w).toBe(G.narrow);
  });
});

describe("pointers", () => {
  const row = (n: number, pointers: { name: string; at: number }[]): VisualFrame[] => [
    { step: "s", caption: { en: "c" }, state: { a: { t: "array", cells: Array.from({ length: n }, (_, k) => ({ v: k })), pointers: pointers.map((p) => ({ ...p, tone: "pen" as const })) } } },
  ];
  const marks = (frames: VisualFrame[], width: number = G.wide, label = "a") => {
    const { size, boxes } = layoutLayers([{ id: "a", layer: "array", label: { en: label } }], frames, width);
    return { size, box: boxes.a!, marks: pointerMarks(boxes.a!, frames[0]!.state.a!) };
  };
  const inside = (m: VisualPointerMark, box: VisualBox) => m.x - (m.name.length * G.pointerChar) / 2 >= box.x - 0.01 && m.x + (m.name.length * G.pointerChar) / 2 <= box.x + box.w + 0.01;

  it("puts a pointer one past the end beside the last cell, on its row, inside the box", () => {
    const { size, box, marks: [m] } = marks(row(6, [{ name: "i", at: 6 }]));
    const last = cellAt(box, 5);
    expect(m!.at).toBe(6);
    expect(m!.x).toBe(last.x + box.cell! + box.cell! / 2);
    expect(m!.y).toBe(last.y + G.cellH + 4);
    expect(inside(m!, box)).toBe(true);
    expect(m!.y + 40).toBeLessThanOrEqual(box.y + box.h);
    expect(box.y + box.h).toBeLessThanOrEqual(size.h);
  });

  it("puts a pointer just before the start beside the first cell, inside the box, with no label set left over it", () => {
    for (const label of ["a", "a long label above"]) {
      const { box, marks: [m] } = marks(row(6, [{ name: "j", at: -1 }]), G.wide, label);
      const first = cellAt(box, 0);
      expect(m!.x).toBe(first.x - box.cell! / 2);
      expect(m!.y).toBe(first.y + G.cellH + 4);
      expect(m!.x - box.cell! / 2).toBeGreaterThanOrEqual(box.x - 0.01);
    }
  });

  it("keeps the end pointer on the last row of a wrapped array too", () => {
    const { box, marks: [m] } = marks(row(26, [{ name: "i", at: 26 }]), G.narrow);
    const last = cellAt(box, 25);
    expect(m!.y).toBe(last.y + G.cellH + 4);
    expect(inside(m!, box)).toBe(true);
  });

  it("stacks the names of pointers on one cell, and makes the band tall enough for them", () => {
    const one = marks(row(8, [{ name: "lo", at: 7 }]));
    const three = marks(row(8, [{ name: "lo", at: 7 }, { name: "hi", at: 7 }, { name: "mid", at: 7 }]));
    expect(three.marks.map((m) => m.line)).toEqual([0, 1, 2]);
    expect(new Set(three.marks.map((m) => m.x)).size).toBe(1);
    expect(three.marks.map((m) => m.dx)).toEqual([-G.pointerSpread, 0, G.pointerSpread]);
    expect(three.box.row! - one.box.row!).toBe(2 * G.pointerLine);
    // Pointers on cells side by side with short names share a line.
    expect(marks(row(8, [{ name: "lo", at: 2 }, { name: "hi", at: 3 }])).marks.map((m) => m.line)).toEqual([0, 0]);
    // Long names on cells side by side do not.
    expect(marks(row(8, [{ name: "left", at: 2 }, { name: "right", at: 3 }])).marks.map((m) => m.line)).toEqual([0, 1]);
  });

  it("leaves a gap between one row's pointer names and the next row's index numbers", () => {
    const { box } = marks(row(26, [{ name: "lo", at: 3 }]), G.narrow);
    expect(box.per!).toBeLessThan(26);
    const nameBase = cellAt(box, 0).y + G.cellH + 4 + 40;
    const nextIndexBase = cellAt(box, box.per!).y - 5;
    expect(nextIndexBase - nameBase).toBeGreaterThanOrEqual(20);
  });
});

describe("layoutVisual", () => {
  it("lays a doc out for the wide stage and for a phone, and the guard accepts it", () => {
    const doc = layoutVisual({
      gen: "authored",
      alt: { en: "A" },
      layers: [{ id: "a", layer: "array" }, { id: "v", layer: "vars" }],
      frames: [{ step: "s", caption: { en: "c" }, state: { a: { t: "array", cells: [{ v: 1 }] }, v: { t: "vars", vars: [] } } }],
    });
    expect(doc.schema).toBe(VISUAL_FRAMES);
    expect(doc.size.w).toBe(G.wide);
    expect(doc.narrow?.size.w).toBe(G.narrow);
    expect(guardVisualDoc(doc).ok).toBe(true);
  });

  it("gives a doc with only variables and output the height of its variable boxes, and no narrow layout", () => {
    const vars = (n: number): VisualFrame => ({ step: "s", caption: { en: "c" }, state: { v: { t: "vars", vars: Array.from({ length: n }, (_, k) => ({ name: `x${k}`, v: k })) }, out: { t: "output", lines: [] } } });
    const doc = (n: number) => layoutVisual({ gen: "authored", alt: { en: "A" }, layers: [{ id: "v", layer: "vars" }, { id: "out", layer: "output" }], frames: [vars(1), vars(n)] });
    const two = doc(2);
    // 16 + label 32 + one row of boxes 66 + 16
    expect(two.size).toEqual({ w: G.wide, h: 130 });
    expect(two.narrow).toBeUndefined();
    expect(guardVisualDoc(two).ok).toBe(true);
    // Twelve boxes take two rows at 520.
    expect(doc(12).size.h).toBe(130 + 66 + 10);
    // Only output: the paper's padding, never 0.
    const out = layoutVisual({ gen: "authored", alt: { en: "A" }, layers: [{ id: "out", layer: "output" }], frames: [{ step: "s", caption: { en: "c" }, state: { out: { t: "output", lines: ["1"] } } }] });
    expect(out.size.h).toBe(32);
    expect(guardVisualDoc(out).ok).toBe(true);
  });
});

describe("buildAuthored", () => {
  const visual = {
    id: "two-pointers",
    kind: "dry-run",
    alt: "Two pointers walk in from both ends.",
    data: {
      schema: VISUAL_FRAMES,
      layers: [
        { id: "a", layer: "array", label: "a" },
        { id: "vars", layer: "vars", label: "pointers" },
        { id: "g", layer: "grid", label: "seen" },
        { id: "out", layer: "output", label: "output" },
      ],
      frames: [
        {
          step: "start",
          caption: "L and R start at the ends.",
          state: {
            a: { cells: [1, 3, 4, 6], active: 0, compare: [3], done: [0], muted: [9], pointers: [{ name: "L", at: 0, tone: "pen" }, { name: "R", at: 3 }] },
            vars: { vars: [{ name: "L", v: 0 }, { name: "R", v: 3 }] },
            g: { rows: [[1, 0], [0, 1]], active: [0, 1], path: [[0, 0], [0, 1]] },
            out: { lines: [] },
          },
        },
        { step: "i = 1", caption: "R moves left.", state: { a: { cells: [1, 3, 4, 6], active: [2] }, vars: { vars: [{ name: "L", v: 0 }, { name: "R", v: 2 }] }, out: { lines: ["0 2"] }, extra: { lines: [] } } },
      ],
    },
  };
  const hinglish = { alt: "Do pointer dono kinaron se aate hain.", data: { layers: [{ id: "vars", label: "pointer" }], frames: [{ caption: "L aur R kinaron par." }, { caption: "R baayein." }] } };

  it("turns the shorthand into a guarded doc with both languages", () => {
    const { doc, problems } = buildAuthored(visual, hinglish, { title: { en: "Two pointers" } });
    expect(doc).not.toBeNull();
    if (doc === null) return;
    expect(doc.gen).toBe("authored");
    expect(doc.title).toEqual({ en: "Two pointers" });
    expect(doc.alt).toEqual({ en: "Two pointers walk in from both ends.", "hi-Latn": "Do pointer dono kinaron se aate hain." });
    expect(doc.layers.find((l) => l.id === "vars")?.label).toEqual({ en: "pointers", "hi-Latn": "pointer" });
    expect(doc.layers.find((l) => l.id === "a")?.label).toEqual({ en: "a" });
    expect(doc.frames.map((f) => f.caption)).toEqual([
      { en: "L and R start at the ends.", "hi-Latn": "L aur R kinaron par." },
      { en: "R moves left.", "hi-Latn": "R baayein." },
    ]);
    expect(guardVisualDoc(doc).ok).toBe(true);
    expect(problems.map((p) => p.message)).toEqual([
      "visual two-pointers: frame 1, a: muted 9 is outside the 4 cells; left out",
      "visual two-pointers: frame 2: extra is not a layer; left out",
      "visual two-pointers: 2 frames: a dry run needs 3 to 20",
      // the array's and the grid's active cell (the grid carries over to frame 2)
      "visual two-pointers: frame 1: 2 active elements; one reads best (VISUAL-STYLE: one highlight a frame)",
      "visual two-pointers: frame 2: 2 active elements; one reads best (VISUAL-STYLE: one highlight a frame)",
    ]);
  });

  it("applies the marks with active first, then compare, done and muted, and defaults a pointer's tone", () => {
    const { doc } = buildAuthored(visual, hinglish);
    const a = doc!.frames[0]!.state.a!;
    expect(a).toEqual({
      t: "array",
      cells: [{ v: 1, s: "active" }, { v: 3 }, { v: 4 }, { v: 6, s: "compare" }],
      pointers: [{ name: "L", at: 0, tone: "pen" }, { name: "R", at: 3, tone: "pen" }],
    });
    expect(doc!.frames[0]!.state.g).toEqual({ t: "grid", rows: [[{ v: 1 }, { v: 0, s: "active" }], [{ v: 0 }, { v: 1 }]], path: [[0, 0], [0, 1]] });
  });

  it("works out which variables changed, carries a missing layer from the frame before, and marks the last frame done", () => {
    const { doc } = buildAuthored(visual, hinglish);
    const [first, second] = doc!.frames;
    expect(first!.state.vars).toEqual({ t: "vars", vars: [{ name: "L", v: 0, changed: true }, { name: "R", v: 3, changed: true }] });
    expect(second!.state.vars).toEqual({ t: "vars", vars: [{ name: "L", v: 0, changed: false }, { name: "R", v: 2, changed: true }] });
    expect(second!.state.g).toEqual(first!.state.g);
    expect(first!.done).toBeUndefined();
    expect(second!.done).toBe(true);
    expect(second!.step).toBe("i = 1");
  });

  it("builds without Hinglish, and says so when the mirror's frames do not line up", () => {
    const alone = buildAuthored(visual);
    expect(alone.doc?.frames[0]?.caption).toEqual({ en: "L and R start at the ends." });
    const short = buildAuthored(visual, { data: { frames: [{ caption: "ek" }] } });
    expect(short.problems.map((p) => p.message)).toContain("visual two-pointers: the Hinglish has 1 frames, the English 2");
    expect(short.problems.map((p) => p.message)).toContain("visual two-pointers: 1 of 2 captions have no Hinglish");
  });

  it("refuses what it cannot build, with the reason", () => {
    const message = (v: unknown) => buildAuthored(v).problems.map((p) => `${p.level}: ${p.message}`);
    expect(message({ id: "x", alt: "A", data: { schema: "parikshaa.visual/trace@1" } })).toEqual(['error: visual x: data.schema is "parikshaa.visual/trace@1", not parikshaa.visual/frames@1']);
    expect(message({ id: "x", data: { schema: VISUAL_FRAMES, layers: [], frames: [] } })).toEqual(["error: visual x: has no alt text"]);
    expect(message({ id: "x", alt: "A", data: { schema: VISUAL_FRAMES, layers: [{ id: "a", layer: "chart" }], frames: [{ caption: "c", state: {} }] } })).toEqual(["error: visual x: layer a: chart is not a layer type"]);
    expect(message({ id: "x", alt: "A", data: { schema: VISUAL_FRAMES, layers: [{ id: "a", layer: "array" }], frames: [{ caption: "c", state: { a: { cells: "1 2" } } }] } })).toEqual([
      "error: visual x: frame 1, a: the state cannot be read as a array layer",
    ]);
    expect(message({ id: "x", alt: "see [here](https://x)", data: { schema: VISUAL_FRAMES, layers: [{ id: "a", layer: "array" }], frames: [{ caption: "c", state: { a: { cells: [1] } } }] } })[0]).toMatch(
      /^error: visual x: the built doc is refused: doc.alt.en: holds a link/,
    );
  });
});

/* ---------------- the 112 launch lesson dry runs ---------------- */

const CONTENT = fileURLToPath(new URL("../../../content/launch", import.meta.url));

function itemFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...itemFiles(path));
    else if (name === "item.json") out.push(path);
  }
  return out;
}

interface Authored {
  readonly where: string;
  readonly visual: { readonly id: string; readonly data: { readonly frames: readonly unknown[] } };
  readonly hinglish: unknown;
}

function authoredVisuals(): Authored[] {
  const out: Authored[] = [];
  for (const file of itemFiles(CONTENT).sort()) {
    const item = JSON.parse(readFileSync(file, "utf8")) as { sections?: { visual?: Authored["visual"] & { data: { schema?: string } } }[]; translations?: { "hi-Latn"?: { sections?: { visual?: unknown }[] } } };
    (item.sections ?? []).forEach((section, k) => {
      if (section.visual?.data.schema !== VISUAL_FRAMES) return;
      out.push({ where: `${file.slice(CONTENT.length + 1)} §${k}`, visual: section.visual, hinglish: item.translations?.["hi-Latn"]?.sections?.[k]?.visual });
    });
  }
  return out;
}

describe("the S0–S5 lesson dry runs", () => {
  const all = authoredVisuals();
  const built = all.map((a) => ({ ...a, ...buildAuthored(a.visual, a.hinglish) }));

  it("are 112 docs with 909 frames, all with a Hinglish mirror", () => {
    expect(all).toHaveLength(112);
    expect(all.reduce((n, a) => n + a.visual.data.frames.length, 0)).toBe(909);
    expect(all.filter((a) => a.hinglish === undefined)).toEqual([]);
  });

  it("all build, with no runner, into docs the guard accepts and no errors", () => {
    const failed = built.filter((b) => b.doc === null || b.problems.some((p) => p.level === "error"));
    expect(failed.map((b) => `${b.where}: ${b.problems.filter((p) => p.level === "error").map((p) => p.message).join("; ")}`)).toEqual([]);
    for (const b of built) expect(guardVisualDoc(b.doc).ok, b.where).toBe(true);
  });

  it("carry English and Hinglish for every caption, label and alt", () => {
    const missing: string[] = [];
    for (const { where, doc } of built) {
      if (doc === null) continue;
      if (!doc.alt["hi-Latn"]) missing.push(`${where} alt`);
      doc.layers.forEach((l) => l.label !== undefined && !l.label["hi-Latn"] && missing.push(`${where} label ${l.id}`));
      doc.frames.forEach((f, k) => !f.caption["hi-Latn"] && missing.push(`${where} frame ${k + 1}`));
    }
    expect(missing).toEqual([]);
  });

  it("fit a 390 and a 320 px phone: the narrow layout is at most 310 wide, boxes tidy in both layouts", () => {
    for (const { where, doc } of built) {
      if (doc === null) continue;
      const inputs = doc.layers.map((l) => ({ id: l.id, layer: l.layer }));
      expectTidy(doc.size, Object.fromEntries(doc.layers.map((l) => [l.id, l.box])), inputs);
      expect(doc.size.w, where).toBe(G.wide);
      if (doc.narrow === undefined) {
        expect(doc.layers.some((l) => drawsOnStage(l.layer)), where).toBe(false);
        continue;
      }
      expect(doc.narrow.size.w, where).toBeLessThanOrEqual(G.narrow);
      expectTidy(doc.narrow.size, doc.narrow.boxes, inputs);
      // A 320 px phone gives the player about 270 px: the narrow stage is drawn at 0.85 or more, never sideways.
      expect(270 / doc.narrow.size.w, where).toBeGreaterThanOrEqual(0.85);
    }
  });

  it("draw every value whole: no S0–S5 cell, item or entry is cut, in either layout", () => {
    const cut: string[] = [];
    const check = (where: string, v: VisualVal, max: number) => cellText(v, max) !== valueText(v) && cut.push(`${where}: ${valueText(v)} → ${cellText(v, max)}`);
    for (const { where, doc } of built) {
      if (doc === null) continue;
      for (const layout of ["wide", "narrow"] as const) {
        const boxes: Record<string, VisualBox> = layout === "wide" ? Object.fromEntries(doc.layers.map((l) => [l.id, l.box])) : (doc.narrow?.boxes ?? {});
        for (const l of doc.layers) {
          const box = boxes[l.id];
          if (box === undefined || !drawsOnStage(l.layer)) continue;
          for (const f of doc.frames) {
            const st: VisualLayerState | undefined = f.state[l.id];
            if (st === undefined) continue;
            const at = `${where} ${layout} ${l.id}`;
            if (st.t === "array") st.cells.forEach((c) => check(at, c.v, cellChars(box.cell!)));
            else if (st.t === "queue") st.items.forEach((c) => check(at, c.v, cellChars(box.cell!)));
            else if (st.t === "stack") st.items.forEach((c) => check(at, c.v, cellChars(box.cell!, G.stackPad)));
            else if (st.t === "map")
              st.entries.forEach((e) => {
                check(at, e.k, cellChars(box.cell!));
                check(at, e.v, cellChars(Math.max(40, box.w - box.cell! - G.mapArrow)));
              });
            else if (st.t === "grid") st.rows.forEach((r) => r.forEach((c) => check(at, c.v, G.valueChars)));
          }
        }
      }
    }
    expect(cut).toEqual([]);
  });

  it("draw pointer names apart and inside their layer: none closer than their widths, in any frame or layout", () => {
    const close: string[] = [];
    for (const { where, doc } of built) {
      if (doc === null) continue;
      for (const layout of ["wide", "narrow"] as const) {
        for (const l of doc.layers) {
          const box = layout === "wide" ? l.box : doc.narrow?.boxes[l.id];
          if (box === undefined) continue;
          doc.frames.forEach((f, k) => {
            const st = f.state[l.id];
            if (st === undefined) return;
            const ms = pointerMarks(box, st);
            for (const m of ms) {
              const half = (m.name.length * G.pointerChar) / 2;
              if (m.x - half < box.x - 0.01 || m.x + half > box.x + box.w + 0.01) close.push(`${where} ${layout} frame ${k + 1}: ${m.name} outside ${l.id}`);
              // The name's baseline stays inside the row (the band below the cell).
              const rowTop = m.y - 4 - G.cellH - G.idx;
              if (m.y + 40 + m.line * G.pointerLine > rowTop + box.row!) close.push(`${where} ${layout} frame ${k + 1}: ${m.name} below its row`);
            }
            for (let a = 0; a < ms.length; a++)
              for (let b = a + 1; b < ms.length; b++) {
                const [p, q] = [ms[a]!, ms[b]!];
                const apart = Math.abs(p.x - q.x) >= ((p.name.length + q.name.length) * G.pointerChar) / 2;
                if (p.y === q.y && p.line === q.line && !apart) close.push(`${where} ${layout} frame ${k + 1}: ${p.name} and ${q.name}`);
              }
          });
        }
      }
    }
    expect(close).toEqual([]);
  });

  it("give every frame a full sentence for a screen reader, in both languages", () => {
    for (const { where, doc } of built as { where: string; doc: VisualDoc }[]) {
      doc.frames.forEach((f, k) => {
        const en = describeFrame(doc, k, { lang: "en", words: WORDS });
        expect(en.startsWith(`Step ${k + 1} of ${doc.frames.length}. `), where).toBe(true);
        expect(en, where).toContain(f.caption.en.trim().replace(/[.!?:]$/, ""));
        expect(describeFrame(doc, k, { lang: "hi-Latn", words: WORDS }), where).toContain(f.caption["hi-Latn"]!.trim().replace(/[.!?:]$/, ""));
      });
    }
  });
});
