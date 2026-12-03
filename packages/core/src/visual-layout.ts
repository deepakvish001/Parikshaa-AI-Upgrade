/**
 * Where a dry run's layers sit on the stage (F2 §3.3 "stacked layer boxes",
 * §3.7.1 the narrow layout), and the build of a hand-written `frames@1` visual
 * into a player-ready doc (`buildAuthored`, NEXT-UI slice 8): the 112 lesson dry
 * runs of S0–S5 in English and Hinglish, with no runner.
 *
 * Deterministic: the same layers and frames always give the same boxes, sized
 * on the union of every frame, so nothing jumps while stepping. The player
 * reads the boxes and draws with the same geometry (`VISUAL_GEOMETRY`), so the
 * two cannot disagree about where a cell is.
 *
 * Variables and printed output are not drawn on the stage: they are words of
 * any length, so the player lays them out as text below it (they wrap at 320 px
 * where a drawing cannot). Everything else is drawn: array, queue, stack, map,
 * grid, text; tree, graph and list as a row of nodes (their links are in the
 * table view, decision 24).
 */
import {
  VISUAL_CELL_STATES,
  VISUAL_FRAMES,
  VISUAL_KINDS,
  VISUAL_LAYER_TYPES,
  VISUAL_LIMITS,
  VISUAL_TONES,
  guardVisualDoc,
  lintVisualDoc,
  valueText,
  type VisualBox,
  type VisualCellState,
  type VisualDoc,
  type VisualFrame,
  type VisualItem,
  type VisualKind,
  type VisualLang,
  type VisualLayerState,
  type VisualLayerType,
  type VisualProblem,
  type VisualText,
  type VisualTone,
  type VisualVal,
} from "./visual.js";

/** Stage units the layout and the player share (one unit is one CSS pixel at scale 1). */
export const VISUAL_GEOMETRY = {
  /** The stage's width, and the narrow layout's (a 320 px phone shows it whole at 0.75 or more). */
  wide: 520,
  narrow: 310,
  pad: 10,
  gapX: 22,
  gapY: 16,
  /** Kalam labels: line height, average character width at 15 units, the gap below; a short label set left at 17. */
  labelLine: 20,
  labelChar: 7.6,
  labelGap: 6,
  leftChar: 8.6,
  /** The longest label set on the left of an array, in characters (both languages). */
  leftMax: 8,
  /**
   * Cells: height, smallest width, a mono character at 15 units, the room beside a value in a cell (a stack's
   * item), and the characters every value may have: a longer one is drawn whole when a phone's stage has room for
   * it, else cut with "…" (`cellChars`).
   */
  cellH: 40,
  cellMin: 40,
  valueChar: 9,
  cellPad: 16,
  stackPad: 24,
  valueChars: 14,
  /**
   * Bands of an array row: index numbers above, pointers below, or a small gap. The pointer band holds an arrow and
   * one name (16 units, bold Kalam, about `pointerChar` a character); names that would touch (pointers on one cell,
   * long names on cells side by side) go a line lower, and a row with a next row below it keeps a gap above that
   * row's index numbers. Arrows on one cell sit `pointerSpread` apart.
   */
  idx: 16,
  pointer: 46,
  pointerLine: 18,
  pointerGap: 10,
  pointerChar: 9,
  pointerSpace: 6,
  pointerSpread: 6,
  under: 10,
  /** The most rows an array wraps into. */
  rowsMax: 8,
  /** A queue's "front" word below its first cell. */
  tag: 20,
  stackItem: 32,
  stackMin: 64,
  stackTag: 40,
  /** The most stack items or map rows drawn; the rest are counted in a note. */
  stackShow: 16,
  mapRow: 30,
  mapShow: 24,
  mapArrow: 24,
  gridMin: 40,
  gridFloor: 22,
  more: 18,
} as const;

const G = VISUAL_GEOMETRY;

/** The layers drawn on the stage; `vars` and `output` are text below it. */
export const drawsOnStage = (type: VisualLayerType): boolean => type !== "vars" && type !== "output";

/** A value as a cell draws it: at most `max` characters (`valueChars` unless the cell says), then "…". */
export function cellText(v: VisualVal, max: number = G.valueChars): string {
  const s = valueText(v);
  const most = Math.max(2, Math.floor(max));
  return s.length > most ? `${s.slice(0, most - 1)}…` : s;
}

/**
 * How many characters of a value a cell `width` units wide draws, with `pad` units beside the text: the layout
 * makes a cell as wide as its longest value needs (up to what a phone's stage holds), so the player reads the
 * number back from the cell and never cuts a value the layout made room for.
 */
export const cellChars = (width: number, pad: number = G.cellPad): number => Math.max(2, Math.floor((width - pad + 0.01) / G.valueChar));

/** Words broken into lines of at most `maxChars` characters (a longer word is cut). */
export function wrapChars(text: string, maxChars: number): string[] {
  const limit = Math.max(1, Math.floor(maxChars));
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter((w) => w !== "")) {
    let rest = word;
    while (rest.length > limit) {
      if (line !== "") lines.push(line);
      line = "";
      lines.push(rest.slice(0, limit));
      rest = rest.slice(limit);
    }
    if (line === "") line = rest;
    else if (line.length + 1 + rest.length <= limit) line = `${line} ${rest}`;
    else {
      lines.push(line);
      line = rest;
    }
  }
  if (line !== "") lines.push(line);
  return lines;
}

/** How many label characters fit in `width` units (the layout and the player use this one rule). */
export const labelFit = (width: number, charWidth: number = G.labelChar): number => Math.max(1, Math.floor((width + 0.01) / charWidth));

/** A layer label's lines in a box, in the language asked for (falling back to English): what the player draws. */
export function labelLines(label: VisualText | undefined, lang: VisualLang, box: VisualBox): string[] {
  if (label === undefined) return [];
  const t = lang === "hi-Latn" && label["hi-Latn"] ? label["hi-Latn"] : label.en;
  if ((box.left ?? 0) > 0 && box.top === 0) return [t];
  return wrapChars(t, labelFit(box.w));
}

/** The top-left of cell `k` of an array-like layer (array, queue, tree, graph, list), in stage units. */
export function cellAt(box: VisualBox, k: number): { readonly x: number; readonly y: number } {
  const per = box.per ?? 1;
  const cell = box.cell ?? G.cellMin;
  const row = box.row ?? G.cellH;
  const r = Math.floor(Math.max(0, k) / per);
  const c = k < 0 ? -1 : k % per;
  return { x: box.x + (box.left ?? 0) + c * cell, y: box.y + (box.top ?? 0) + r * row + G.idx };
}

/** A pointer as the player draws it (`pointerMarks`). */
export interface VisualPointerMark {
  readonly name: string;
  readonly tone: VisualTone;
  /** Where it points, 0-based, from -1 (just before the first cell) to the count (just after the last). */
  readonly at: number;
  /** The middle of the slot it points at, and the top of the band below that cell's row, in stage units. */
  readonly x: number;
  readonly y: number;
  /** The arrow's offset from `x`, when pointers share a cell (their names stay in the middle). */
  readonly dx: number;
  /** The name's line under the arrow: 0 is the first; a name that would touch another goes lower. */
  readonly line: number;
}

/**
 * Where an array's or a list's pointers are drawn in `box`: under the cell they point at, a pointer just past the
 * end beside the last cell (on its row, never on a row below), one just before the start beside the first cell.
 * Names never touch: pointers on one cell stack their names, one per line, as do long names on cells side by side.
 */
export function pointerMarks(box: VisualBox, st: VisualLayerState): VisualPointerMark[] {
  const n = itemsOf(st).length;
  const raw: readonly { readonly name: string; readonly at: number; readonly tone: VisualTone }[] =
    st.t === "array" ? (st.pointers ?? []) : st.t === "list" ? (st.pointers ?? []).map((p) => ({ name: p.name, at: st.nodes.findIndex((x) => x.id === p.at), tone: p.tone })) : [];
  const cell = box.cell ?? G.cellMin;
  const slots = raw.map((p) => {
    const at = Math.max(-1, Math.min(n, p.at));
    const c = at < 0 ? { x: cellAt(box, 0).x - cell, y: cellAt(box, 0).y } : at >= n && n > 0 ? { x: cellAt(box, n - 1).x + cell, y: cellAt(box, n - 1).y } : cellAt(box, at);
    return { p, at, x: c.x + cell / 2, y: c.y + G.cellH + 4, w: p.name.length * G.pointerChar };
  });
  const placed: { x: number; y: number; w: number; line: number }[] = [];
  return slots.map((s) => {
    const same = slots.filter((o) => o.x === s.x && o.y === s.y);
    const dx = (same.indexOf(s) - (same.length - 1) / 2) * G.pointerSpread;
    let line = 0;
    while (placed.some((o) => o.y === s.y && o.line === line && Math.abs(o.x - s.x) < (o.w + s.w) / 2 + G.pointerSpace)) line++;
    placed.push({ x: s.x, y: s.y, w: s.w, line });
    return { name: s.p.name, tone: s.p.tone, at: s.at, x: s.x, y: s.y, dx, line };
  });
}

/* ---------------- measuring one layer ---------------- */

type Measure = Omit<VisualBox, "x" | "y">;

const textsOf = (label: VisualText | undefined): string[] => (label === undefined ? [] : [label.en, ...(label["hi-Latn"] === undefined ? [] : [label["hi-Latn"]])]);
const longest = (values: Iterable<string>): number => {
  let n = 0;
  for (const v of values) n = Math.max(n, v.length);
  return n;
};

/** A top label wrapped for a drawing `content` units wide: its height and the width its longest line needs. */
function topLabel(label: VisualText | undefined, content: number, W: number): { top: number; w: number } {
  const texts = textsOf(label);
  if (texts.length === 0) return { top: 0, w: 0 };
  const room = Math.min(W, Math.max(content, 180));
  const fit = labelFit(room);
  const wrapped = texts.map((t) => wrapChars(t, fit));
  const lines = Math.max(...wrapped.map((l) => l.length));
  const chars = longest(wrapped.flat());
  return { top: lines * G.labelLine + G.labelGap, w: Math.min(room, Math.ceil(chars * G.labelChar)) };
}

function itemsOf(st: VisualLayerState): readonly { readonly v: VisualVal }[] {
  switch (st.t) {
    case "array":
      return st.cells;
    case "stack":
    case "queue":
      return st.items;
    case "tree":
    case "graph":
    case "list":
      return st.nodes;
    default:
      return [];
  }
}

function measure(type: VisualLayerType, label: VisualText | undefined, states: readonly VisualLayerState[], W: number): Measure {
  const inner = W - 2 * G.pad;
  if (type === "text") {
    const texts = states.flatMap((s) => (s.t === "text" ? textsOf(s.text) : []));
    const wrapped = texts.map((t) => wrapChars(t, labelFit(inner)));
    const lines = Math.max(1, ...wrapped.map((l) => l.length));
    return { w: Math.ceil(Math.max(1, longest(wrapped.flat())) * G.labelChar), h: lines * G.labelLine, top: 0 };
  }
  // What a phone's stage holds beside a layer's other parts: the most characters a value may keep (never fewer than
  // `valueChars`), the same in both layouts, so a value reads the same on every screen.
  const phone = G.narrow - 2 * G.pad;
  if (type === "stack") {
    const all = states.flatMap(itemsOf);
    const most = Math.max(1, ...states.map((s) => itemsOf(s).length));
    const shown = Math.min(most, G.stackShow);
    const cap = Math.max(G.valueChars, cellChars(phone - 14 - G.stackTag, G.stackPad));
    const cell = Math.max(G.stackMin, Math.ceil(longest(all.map((x) => cellText(x.v, cap))) * G.valueChar + G.stackPad));
    const content = cell + 14 + G.stackTag;
    const lab = topLabel(label, content, inner);
    return { w: Math.max(content, lab.w), h: lab.top + shown * G.stackItem + 14 + (most > G.stackShow ? G.more : 0), top: lab.top, cell, row: G.stackItem, per: 1 };
  }
  if (type === "map") {
    const entries = states.flatMap((s) => (s.t === "map" ? s.entries : []));
    const most = Math.max(1, ...states.map((s) => (s.t === "map" ? s.entries.length : 0)));
    const room = phone - G.mapArrow;
    const keyW = Math.max(36, Math.ceil(longest(entries.map((e) => cellText(e.k, Math.max(G.valueChars, cellChars(room - 40))))) * G.valueChar + G.cellPad));
    const valW = Math.max(40, Math.ceil(longest(entries.map((e) => cellText(e.v, Math.max(G.valueChars, cellChars(room - keyW))))) * G.valueChar + G.cellPad));
    const content = keyW + G.mapArrow + valW;
    const lab = topLabel(label, content, inner);
    const shown = Math.min(most, G.mapShow);
    return { w: Math.max(content, lab.w), h: lab.top + shown * G.mapRow + (most > G.mapShow ? G.more : 0), top: lab.top, cell: keyW, row: G.mapRow, per: 1 };
  }
  if (type === "grid") {
    const grids = states.flatMap((s) => (s.t === "grid" ? [s] : []));
    const R = Math.max(1, ...grids.map((g) => g.rows.length));
    const C = Math.max(1, ...grids.flatMap((g) => g.rows.map((r) => r.length)));
    const rowNames = grids.flatMap((g) => g.rowLabels ?? []);
    const rowLab = Math.ceil(Math.max(longest(rowNames), String(R - 1).length) * 7 + 12);
    const chars = longest(grids.flatMap((g) => g.rows.flatMap((r) => r.map((c) => cellText(c.v)))));
    let cell = Math.max(G.gridMin, Math.ceil(chars * G.valueChar + 10));
    if (rowLab + C * cell > inner) cell = Math.max(G.gridFloor, Math.floor((inner - rowLab) / C));
    const content = rowLab + C * cell;
    const lab = topLabel(label, content, inner);
    return { w: Math.max(content, lab.w), h: lab.top + G.idx + R * cell, top: lab.top + G.idx, left: rowLab, cell, per: C, row: cell };
  }
  // array, queue, tree, graph, list: cells in rows
  const all = states.flatMap(itemsOf);
  const n = Math.max(1, ...states.map((s) => itemsOf(s).length));
  const texts = textsOf(label);
  const leftLabel = type !== "tree" && type !== "graph" && texts.length > 0 && longest(texts) <= G.leftMax ? Math.ceil(longest(texts) * G.leftChar + 16) : 0;
  // A pointer just before the first cell or just past the last needs one more cell of room on that side.
  const ends = states.flatMap((s) => pointerMarks({ x: 0, y: 0, w: 0, h: 0 }, s).map((p) => (p.at < 0 ? -1 : p.at >= itemsOf(s).length ? 1 : 0)));
  const before = ends.includes(-1);
  const after = ends.includes(1);
  // Values keep as many characters as a phone's rows hold (at most `rowsMax` rows), never fewer than `valueChars`.
  const slots = Math.ceil(n / G.rowsMax) + (before ? 1 : 0) + (after ? 1 : 0);
  const cap = Math.max(G.valueChars, cellChars((phone - leftLabel) / slots));
  const cell = Math.max(G.cellMin, Math.ceil(longest(all.map((x) => cellText(x.v, cap))) * G.valueChar + G.cellPad));
  const left = leftLabel + (before ? Math.max(0, cell - leftLabel) : 0);
  const tail = after ? cell : 0;
  // Rows of what fits, but at most `rowsMax` of them: a longer layer grows wide and the player scrolls it sideways.
  const per = Math.max(1, Math.min(n, Math.max(Math.floor((inner - left - tail) / cell), Math.ceil(n / G.rowsMax))));
  const rows = Math.ceil(n / per);
  // The pointer band: one name line, and one more for each name that would touch another (in any frame).
  const probe: VisualBox = { x: 0, y: 0, w: 0, h: 0, left, cell, per, row: G.idx + G.cellH + G.pointer };
  const pointerLines = Math.max(0, ...states.flatMap((s) => pointerMarks(probe, s).map((p) => p.line + 1)));
  const under = pointerLines > 0 ? G.pointer + (pointerLines - 1) * G.pointerLine + (rows > 1 ? G.pointerGap : 0) : type === "queue" ? G.tag : G.under;
  const row = G.idx + G.cellH + under;
  const content = left + per * cell + tail;
  const lab = leftLabel > 0 ? { top: 0, w: 0 } : topLabel(label, content, inner);
  return { w: Math.max(content, lab.w), h: lab.top + rows * row, top: lab.top, left, cell, per, row };
}

/* ---------------- placing the layers ---------------- */

export interface VisualLayerInput {
  readonly id: string;
  readonly layer: VisualLayerType;
  readonly label?: VisualText;
}

/**
 * Boxes for every layer in a stage `width` wide: drawn layers flow left to right
 * in their order and wrap to a new row when the next one does not fit; each row
 * is centred. Variables and output get an empty box (they are text below).
 */
export function layoutLayers(layers: readonly VisualLayerInput[], frames: readonly VisualFrame[], width: number): { size: { w: number; h: number }; boxes: Record<string, VisualBox> } {
  const boxes: Record<string, VisualBox> = {};
  const rows: { id: string; m: Measure }[][] = [];
  let row: { id: string; m: Measure }[] = [];
  let x = 0;
  const inner = width - 2 * G.pad;
  for (const l of layers) {
    if (!drawsOnStage(l.layer)) {
      boxes[l.id] = { x: 0, y: 0, w: 0, h: 0 };
      continue;
    }
    const states = frames.flatMap((f) => {
      const st = f.state[l.id];
      return st === undefined ? [] : [st];
    });
    const m = measure(l.layer, l.label, states, width);
    if (row.length > 0 && x + G.gapX + m.w > inner) {
      rows.push(row);
      row = [];
      x = 0;
    }
    x += (row.length > 0 ? G.gapX : 0) + m.w;
    row.push({ id: l.id, m });
  }
  if (row.length > 0) rows.push(row);
  let y = G.pad;
  let right = 0;
  for (const r of rows) {
    const used = r.reduce((sum, e) => sum + e.m.w, 0) + G.gapX * (r.length - 1);
    let cx = G.pad + Math.max(0, (inner - used) / 2);
    const h = Math.max(...r.map((e) => e.m.h));
    for (const e of r) {
      boxes[e.id] = { x: round(cx), y: round(y), ...e.m };
      cx += e.m.w + G.gapX;
      right = Math.max(right, cx - G.gapX);
    }
    y += h + G.gapY;
  }
  const h = rows.length === 0 ? 0 : Math.ceil(y - G.gapY + G.pad);
  return { size: { w: Math.max(width, Math.ceil(right + G.pad)), h }, boxes };
}

const round = (n: number) => Math.round(n * 10) / 10;

export interface VisualDocInput {
  readonly kind?: VisualKind;
  readonly gen: string;
  readonly title?: VisualText;
  readonly alt: VisualText;
  readonly layers: readonly VisualLayerInput[];
  readonly frames: readonly VisualFrame[];
  readonly code?: VisualDoc["code"];
  readonly report?: VisualDoc["report"];
}

/**
 * The big variable boxes a doc with nothing to draw shows on its paper instead (dryrun.css `.dry-stage-vars`, CSS
 * pixels at the wide stage's width): padding, one box's height, its name and value at their sizes, the gaps, and a
 * group's label line.
 */
const VARS = { pad: 16, box: 66, minW: 64, side: 27, nameChar: 6.5, valueChar: 9.6, gapX: 12, gapY: 10, label: 32, group: 12 } as const;

/** How tall the paper of a doc with only variables and output is, so a page can keep its place (never 0). */
function varsStageHeight(layers: readonly VisualLayerInput[], frames: readonly VisualFrame[], width: number): number {
  let h = 2 * VARS.pad;
  let groups = 0;
  for (const l of layers) {
    if (l.layer !== "vars") continue;
    const sets = frames.flatMap((f) => {
      const st = f.state[l.id];
      return st?.t === "vars" ? [st.vars] : [];
    });
    const most = Math.max(0, ...sets.map((v) => v.length));
    if (most === 0) continue;
    const vars = sets.flat();
    const boxW = Math.max(VARS.minW, Math.max(longest(vars.map((v) => v.name)) * VARS.nameChar, longest(vars.map((v) => valueText(v.v))) * VARS.valueChar) + VARS.side);
    const per = Math.max(1, Math.floor((width - 2 * VARS.pad + VARS.gapX) / (boxW + VARS.gapX)));
    const rows = Math.ceil(most / per);
    h += (groups > 0 ? VARS.group : 0) + VARS.label + rows * VARS.box + (rows - 1) * VARS.gapY;
    groups++;
  }
  return Math.ceil(h);
}

/**
 * A doc with its stage laid out twice: `size` and boxes for the wide stage, `narrow` for a phone. A doc with only
 * variables and output draws nothing on the stage: its size is that of the variable boxes the player shows there.
 */
export function layoutVisual(input: VisualDocInput): VisualDoc {
  const wide = layoutLayers(input.layers, input.frames, G.wide);
  const drawn = input.layers.some((l) => drawsOnStage(l.layer));
  const narrow = drawn ? layoutLayers(input.layers, input.frames, G.narrow) : undefined;
  let doc: VisualDoc = {
    schema: VISUAL_FRAMES,
    kind: input.kind ?? "dry-run",
    gen: input.gen,
    alt: input.alt,
    size: { w: wide.size.w, h: drawn ? Math.max(1, wide.size.h) : varsStageHeight(input.layers, input.frames, G.wide) },
    layers: input.layers.map((l) => ({ ...l, box: wide.boxes[l.id] ?? { x: 0, y: 0, w: 0, h: 0 } })),
    frames: input.frames,
  };
  if (input.title !== undefined) doc = { ...doc, title: input.title };
  if (narrow !== undefined) doc = { ...doc, narrow: { size: narrow.size, boxes: narrow.boxes } };
  if (input.code !== undefined) doc = { ...doc, code: input.code };
  if (input.report !== undefined) doc = { ...doc, report: input.report };
  return doc;
}

/* ---------------- authored frames@1 → doc ---------------- */

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** What `buildAuthored` returns: the doc (none when an error keeps it out) and everything it found. */
export interface AuthoredBuild {
  readonly doc: VisualDoc | null;
  readonly problems: readonly VisualProblem[];
}

const MARKS = ["muted", "done", "compare", "active"] as const satisfies readonly VisualCellState[];

/**
 * Builds a hand-written visual (`{id, kind, alt, data: {schema: "parikshaa.
 * visual/frames@1", layers, frames}}`, F2 §3.2.2) into a doc, with its Hinglish
 * from the item's `translations["hi-Latn"]` mirror (`{alt, data: {layers: [{id,
 * label}], frames: [{caption}]}}`, frames by position, layers by id).
 *
 * The shorthand: cells, items and rows as plain values; `active`, `compare`,
 * `done` and `muted` as an index or a list of them (a grid's as `[r, c]` or a
 * list of those; when two apply, active wins, then compare, done, muted);
 * pointers `{name, at, tone}`; variables `{name, v}`, `changed` worked out from
 * the frame before; output `lines`. A frame without a layer keeps the layer's
 * state from the frame before. When no frame says `done`, the last one does:
 * it is where the run ends.
 */
export function buildAuthored(visual: unknown, hinglish?: unknown, opts: { readonly title?: VisualText } = {}): AuthoredBuild {
  const problems: VisualProblem[] = [];
  const vid = isObj(visual) && typeof visual.id === "string" ? visual.id : "?";
  const err = (message: string, frame?: number, layer?: string): AuthoredBuild => {
    problems.push({ level: "error", message: `visual ${vid}: ${message}`, ...(frame === undefined ? {} : { frame }), ...(layer === undefined ? {} : { layer }) });
    return { doc: null, problems };
  };
  const warn = (message: string, frame?: number, layer?: string) =>
    problems.push({ level: "warning", message: `visual ${vid}: ${message}`, ...(frame === undefined ? {} : { frame }), ...(layer === undefined ? {} : { layer }) });

  if (!isObj(visual) || !isObj(visual.data)) return err("is not a visual with data");
  const data = visual.data;
  if (data.schema !== VISUAL_FRAMES) return err(`data.schema is ${JSON.stringify(data.schema)}, not ${VISUAL_FRAMES}`);
  if (typeof visual.alt !== "string" || visual.alt.trim() === "") return err("has no alt text");
  if (!Array.isArray(data.layers) || data.layers.length === 0) return err("has no layers");
  if (!Array.isArray(data.frames) || data.frames.length === 0) return err("has no frames");

  const hg = isObj(hinglish) ? hinglish : undefined;
  const hgData = hg !== undefined && isObj(hg.data) ? hg.data : undefined;
  const hgLabels = new Map<string, string>();
  if (hgData !== undefined && Array.isArray(hgData.layers))
    for (const l of hgData.layers) if (isObj(l) && typeof l.id === "string" && typeof l.label === "string") hgLabels.set(l.id, l.label);
  const hgFrames = hgData !== undefined && Array.isArray(hgData.frames) ? hgData.frames : [];
  if (hg !== undefined && hgFrames.length !== data.frames.length) warn(`the Hinglish has ${hgFrames.length} frames, the English ${data.frames.length}`);
  const bi = (en: string, hi: unknown): VisualText => (typeof hi === "string" && hi.trim() !== "" ? { en, "hi-Latn": hi } : { en });

  const layers: VisualLayerInput[] = [];
  for (const [k, raw] of data.layers.entries()) {
    if (!isObj(raw) || typeof raw.id !== "string" || typeof raw.layer !== "string") return err(`layer ${k + 1} needs an id and a layer type`);
    if (!(VISUAL_LAYER_TYPES as readonly string[]).includes(raw.layer)) return err(`layer ${raw.id}: ${raw.layer} is not a layer type`);
    if (layers.some((l) => l.id === raw.id)) return err(`layer ${raw.id} is listed twice`);
    const label = typeof raw.label === "string" && raw.label.trim() !== "" ? bi(raw.label, hgLabels.get(raw.id)) : undefined;
    layers.push({ id: raw.id, layer: raw.layer as VisualLayerType, ...(label === undefined ? {} : { label }) });
  }

  const frames: VisualFrame[] = [];
  const last: Record<string, VisualLayerState> = {};
  for (const [k, raw] of data.frames.entries()) {
    if (!isObj(raw)) return err(`frame ${k + 1} is not an object`, k);
    if (typeof raw.caption !== "string" || raw.caption.trim() === "") return err(`frame ${k + 1} has no caption`, k);
    let step = typeof raw.step === "string" || typeof raw.step === "number" ? String(raw.step).trim() : "";
    if (step === "") step = `step-${k + 1}`;
    if (step.length > VISUAL_LIMITS.step) {
      warn(`frame ${k + 1}: the step name is cut to ${VISUAL_LIMITS.step} characters`, k);
      step = step.slice(0, VISUAL_LIMITS.step);
    }
    const hgFrame = hgFrames[k];
    const caption = bi(raw.caption, isObj(hgFrame) ? hgFrame.caption : undefined);
    const stateIn = isObj(raw.state) ? raw.state : {};
    for (const key of Object.keys(stateIn)) if (!layers.some((l) => l.id === key)) warn(`frame ${k + 1}: ${key} is not a layer; left out`, k);
    const state: Record<string, VisualLayerState> = {};
    for (const l of layers) {
      const given = stateIn[l.id];
      if (given === undefined) {
        const before = last[l.id];
        state[l.id] = before ?? emptyState(l.layer);
        if (before === undefined) warn(`frame ${k + 1}: layer ${l.id} has no state; drawn empty`, k, l.id);
        continue;
      }
      const at = (message: string) => warn(`frame ${k + 1}, ${l.id}: ${message}`, k, l.id);
      const st = shorthand(l.layer, given, at, last[l.id]);
      if (st === null) return err(`frame ${k + 1}, ${l.id}: the state cannot be read as a ${l.layer} layer`, k, l.id);
      state[l.id] = st;
    }
    Object.assign(last, state);
    frames.push({ step, caption, state, ...(raw.done === true ? { done: true } : {}) });
  }
  if (!frames.some((f) => f.done === true)) frames[frames.length - 1] = { ...frames[frames.length - 1]!, done: true };

  const kind = typeof visual.kind === "string" && (VISUAL_KINDS as readonly string[]).includes(visual.kind) ? (visual.kind as VisualKind) : "dry-run";
  const doc = layoutVisual({
    kind,
    gen: "authored",
    alt: bi(visual.alt, hg?.alt),
    layers,
    frames,
    ...(opts.title === undefined ? {} : { title: opts.title }),
  });
  const checked = guardVisualDoc(doc);
  if (!checked.ok) return err(`the built doc is refused: ${checked.error}`);
  problems.push(...lintVisualDoc(checked.doc).map((p) => ({ ...p, message: `visual ${vid}: ${p.message}` })));
  return { doc: checked.doc, problems };
}

function emptyState(type: VisualLayerType): VisualLayerState {
  switch (type) {
    case "array":
      return { t: "array", cells: [] };
    case "vars":
      return { t: "vars", vars: [] };
    case "stack":
    case "queue":
      return { t: type, items: [] };
    case "map":
      return { t: "map", entries: [] };
    case "grid":
      return { t: "grid", rows: [] };
    case "tree":
    case "graph":
      return { t: type, nodes: [], edges: [] };
    case "list":
      return { t: "list", nodes: [] };
    case "output":
      return { t: "output", lines: [] };
    case "text":
      return { t: "text", text: { en: "" } };
  }
}

function val(v: unknown, warn: (m: string) => void): VisualVal {
  if (v === null || typeof v === "string" || typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : String(v);
  if (v === undefined) return null;
  warn("a value that is a list or an object is shown as text");
  return JSON.stringify(v);
}

/** Indexes from `3` or `[3, 5]`. */
function indexes(v: unknown, warn: (m: string) => void, name: string): number[] {
  const list = Array.isArray(v) ? v : [v];
  const out: number[] = [];
  for (const x of list) {
    if (typeof x === "number" && Number.isInteger(x)) out.push(x);
    else warn(`${name}: ${JSON.stringify(x)} is not an index`);
  }
  return out;
}

/** Grid cells from `[r, c]` or `[[r, c], …]`. */
function cellsOf(v: unknown, warn: (m: string) => void, name: string): [number, number][] {
  const isPair = (x: unknown): x is [number, number] => Array.isArray(x) && x.length === 2 && x.every((n) => typeof n === "number" && Number.isInteger(n));
  if (isPair(v)) return [v];
  if (Array.isArray(v) && v.every(isPair)) return v;
  warn(`${name}: ${JSON.stringify(v)} is not a cell [row, column] or a list of them`);
  return [];
}

/** Items from plain values or `{v, s}`, with the marks applied (active wins, then compare, done, muted). */
function marked(values: readonly unknown[], src: Record<string, unknown>, warn: (m: string) => void): VisualItem[] {
  const items: { v: VisualVal; s?: VisualCellState }[] = values.map((x) => {
    if (isObj(x) && "v" in x) {
      const s = typeof x.s === "string" && (VISUAL_CELL_STATES as readonly string[]).includes(x.s) ? (x.s as VisualCellState) : undefined;
      return s === undefined ? { v: val(x.v, warn) } : { v: val(x.v, warn), s };
    }
    return { v: val(x, warn) };
  });
  for (const mark of MARKS) {
    if (src[mark] === undefined) continue;
    for (const i of indexes(src[mark], warn, mark)) {
      const it = items[i];
      if (it === undefined) warn(`${mark} ${i} is outside the ${items.length} cells; left out`);
      else it.s = mark;
    }
  }
  return items;
}

const KNOWN: Readonly<Record<VisualLayerType, readonly string[]>> = {
  array: ["cells", "base", "pointers", "window", ...MARKS],
  vars: ["vars"],
  stack: ["items", ...MARKS],
  queue: ["items", ...MARKS],
  map: ["entries", ...MARKS],
  grid: ["rows", "rowLabels", "colLabels", "path", ...MARKS],
  tree: ["nodes", "edges"],
  graph: ["nodes", "edges"],
  list: ["nodes", "pointers"],
  output: ["lines"],
  text: ["text"],
};

function shorthand(type: VisualLayerType, raw: unknown, warn: (m: string) => void, before: VisualLayerState | undefined): VisualLayerState | null {
  if (!isObj(raw)) return null;
  for (const key of Object.keys(raw)) if (key !== "t" && !KNOWN[type].includes(key)) warn(`${key} is not part of a ${type} layer; left out`);
  switch (type) {
    case "array": {
      if (!Array.isArray(raw.cells)) return null;
      const cells = marked(raw.cells, raw, warn);
      let out: Extract<VisualLayerState, { t: "array" }> = { t: "array", cells };
      if (raw.base === 1 || raw.base === 0) out = { ...out, base: raw.base };
      if (Array.isArray(raw.pointers)) {
        const pointers = raw.pointers.flatMap((p) => {
          if (!isObj(p) || typeof p.name !== "string" || typeof p.at !== "number" || !Number.isInteger(p.at)) {
            warn(`pointer ${JSON.stringify(p)} needs a name and a whole-number at`);
            return [];
          }
          const tone: VisualTone = typeof p.tone === "string" && (VISUAL_TONES as readonly string[]).includes(p.tone) ? (p.tone as VisualTone) : "pen";
          return [{ name: p.name, at: p.at, tone }];
        });
        out = { ...out, pointers };
      }
      if (raw.window !== undefined) out = { ...out, window: cellsOf(raw.window, warn, "window") };
      return out;
    }
    case "vars": {
      if (!Array.isArray(raw.vars)) return null;
      const prev = before?.t === "vars" ? before.vars : undefined;
      const vars = raw.vars.flatMap((x) => {
        if (!isObj(x) || typeof x.name !== "string") {
          warn(`variable ${JSON.stringify(x)} needs a name`);
          return [];
        }
        const v = val(x.v, warn);
        return [{ name: x.name, v, changed: !(prev ?? []).some((p) => p.name === x.name && p.v === v) }];
      });
      return { t: "vars", vars };
    }
    case "stack":
    case "queue":
      return Array.isArray(raw.items) ? { t: type, items: marked(raw.items, raw, warn) } : null;
    case "map": {
      const list: unknown[] = Array.isArray(raw.entries) ? raw.entries : isObj(raw.entries) ? Object.entries(raw.entries) : [];
      if (!Array.isArray(raw.entries) && !isObj(raw.entries)) return null;
      const pairs = list.map((e) => (Array.isArray(e) ? { k: e[0], v: e[1] } : isObj(e) ? { k: e.k, v: e.v, s: e.s } : { k: e, v: null }));
      const items = marked(pairs.map((p) => ({ v: p.v, ...(p.s === undefined ? {} : { s: p.s }) })), raw, warn);
      return { t: "map", entries: items.map((it, k) => ({ k: val(pairs[k]!.k, warn), ...it })) };
    }
    case "grid": {
      if (!Array.isArray(raw.rows) || !raw.rows.every(Array.isArray)) return null;
      const rows: { v: VisualVal; s?: VisualCellState }[][] = (raw.rows as unknown[][]).map((row) => row.map((x) => ({ v: val(x, warn) })));
      for (const mark of MARKS) {
        if (raw[mark] === undefined) continue;
        for (const [r, c] of cellsOf(raw[mark], warn, mark)) {
          const cell = rows[r]?.[c];
          if (cell === undefined) warn(`${mark} [${r}, ${c}] is outside the grid; left out`);
          else cell.s = mark;
        }
      }
      let out: Extract<VisualLayerState, { t: "grid" }> = { t: "grid", rows };
      const names = (v: unknown) => (Array.isArray(v) ? v.map((x) => String(x)) : undefined);
      const rowLabels = names(raw.rowLabels);
      const colLabels = names(raw.colLabels);
      if (rowLabels !== undefined) out = { ...out, rowLabels };
      if (colLabels !== undefined) out = { ...out, colLabels };
      if (raw.path !== undefined) out = { ...out, path: cellsOf(raw.path, warn, "path") };
      return out;
    }
    case "output": {
      const lines = Array.isArray(raw.lines) ? raw.lines.map((x) => valueText(val(x, warn))) : typeof raw.lines === "string" ? raw.lines.split("\n") : null;
      return lines === null ? null : { t: "output", lines };
    }
    case "text":
      return typeof raw.text === "string" ? { t: "text", text: { en: raw.text } } : null;
    case "tree":
    case "graph":
    case "list":
      // Never written by hand in S0–S5; the full form passes to the guard as it is.
      return { t: type, ...raw } as unknown as VisualLayerState;
  }
}
