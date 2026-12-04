/**
 * Dry-run documents (docs/learn/launch/F2-dryrun.md §3.2.3, PLAN P04 core half,
 * amendments F2-A6/A7): the one shape every dry run reaches the player in,
 * `parikshaa.visual/frames@1`, whether it was traced from a reference by the
 * harness or written by hand in a lesson (`visual-layout.ts` builds those).
 *
 * Here: the types, the allow-list guard the API runs before storing a doc and
 * the player runs before drawing one, the lint, the sentence a screen reader
 * hears for a frame (`describeFrame`, words passed in, so it speaks the app's
 * language), and `stripVizMarkers` for the code a learner reads.
 *
 * Pure and free of node imports, so `browser.ts` exports it: the API, the web
 * and the console share one definition. A doc's hash stays in the API.
 */

/** A text in English, and in Hinglish when the content has it. */
export interface VisualText {
  readonly en: string;
  readonly "hi-Latn"?: string;
}

/** The caption languages a doc carries (F1: `en`, `hi-Latn`). */
export type VisualLang = "en" | "hi-Latn";

/** A value as the harness serialises it; integers beyond ±2^53 arrive as strings. */
export type VisualVal = string | number | boolean | null;

export const VISUAL_FRAMES = "parikshaa.visual/frames@1";
export const VISUAL_TRACE = "parikshaa.visual/trace@1";

export const VISUAL_CELL_STATES = ["active", "compare", "done", "muted"] as const;
export type VisualCellState = (typeof VISUAL_CELL_STATES)[number];

export const VISUAL_TONES = ["pen", "red", "tick", "ai"] as const;
export type VisualTone = (typeof VISUAL_TONES)[number];

/** v1 layers (F2-A10) plus the three P47 adds; tree, graph and list are shown in the table view (decision 24). */
export const VISUAL_LAYER_TYPES = ["array", "vars", "stack", "queue", "map", "grid", "tree", "graph", "list", "output", "text"] as const;
export type VisualLayerType = (typeof VISUAL_LAYER_TYPES)[number];

export const VISUAL_KINDS = ["dry-run", "array", "grid", "tree", "graph"] as const;
export type VisualKind = (typeof VISUAL_KINDS)[number];

export const VISUAL_CODE_LANGS = ["c", "cpp", "java", "python", "javascript"] as const;
export type VisualCodeLang = (typeof VISUAL_CODE_LANGS)[number];

/** How a code language is named to a learner: a name, so not translated. */
export const VISUAL_CODE_NAMES: Readonly<Record<VisualCodeLang, string>> = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" };

export interface VisualItem {
  readonly v: VisualVal;
  readonly s?: VisualCellState;
}

export interface VisualPointer {
  readonly name: string;
  readonly at: number;
  readonly tone: VisualTone;
}

export type VisualLayerState =
  | {
      readonly t: "array";
      readonly cells: readonly VisualItem[];
      /** The first index shown (0 or 1). */
      readonly base?: 0 | 1;
      readonly pointers?: readonly VisualPointer[];
      readonly window?: readonly (readonly [number, number])[];
    }
  | { readonly t: "vars"; readonly vars: readonly { readonly name: string; readonly v: VisualVal; readonly changed?: boolean }[] }
  | { readonly t: "stack" | "queue"; readonly items: readonly VisualItem[] }
  | { readonly t: "map"; readonly entries: readonly { readonly k: VisualVal; readonly v: VisualVal; readonly s?: VisualCellState }[] }
  | {
      readonly t: "grid";
      readonly rows: readonly (readonly VisualItem[])[];
      readonly rowLabels?: readonly string[];
      readonly colLabels?: readonly string[];
      readonly path?: readonly (readonly [number, number])[];
    }
  | {
      readonly t: "tree" | "graph";
      readonly nodes: readonly { readonly id: string; readonly v: VisualVal; readonly x?: number; readonly y?: number; readonly s?: VisualCellState }[];
      readonly edges: readonly { readonly a: string; readonly b: string; readonly w?: VisualVal; readonly dir?: boolean; readonly s?: "on" | "off" }[];
    }
  | {
      readonly t: "list";
      readonly nodes: readonly { readonly id: string; readonly v: VisualVal; readonly s?: VisualCellState }[];
      readonly pointers?: readonly { readonly name: string; readonly at: string; readonly tone: VisualTone }[];
    }
  | { readonly t: "output"; readonly lines: readonly string[] }
  | { readonly t: "text"; readonly text: VisualText };

/**
 * Where a layer sits on the stage, in stage units (`visual-layout.ts` fills it).
 * Beside the box: `top` is the label's height above the drawing, `left` the
 * width of a label set on the left, `cell` a cell's width (a grid's side, a
 * map's key column), `per` the cells in one row, `row` one row's height.
 */
export interface VisualBox {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly top?: number;
  readonly left?: number;
  readonly cell?: number;
  readonly per?: number;
  readonly row?: number;
}

export interface VisualLayer {
  readonly id: string;
  readonly layer: VisualLayerType;
  readonly label?: VisualText;
  readonly box: VisualBox;
}

export interface VisualFrame {
  /** The step's id from the trace, or the author's short step name. */
  readonly step: string;
  readonly caption: VisualText;
  /** The frame that shows the answer. */
  readonly done?: boolean;
  readonly state: Readonly<Record<string, VisualLayerState>>;
}

export interface VisualCode {
  /** The reference with every `viz:` marker stripped from its lines' ends. */
  readonly src: string;
  /** Step id → 1-based line in `src`. */
  readonly lines: Readonly<Record<string, number>>;
}

export interface VisualDoc {
  readonly schema: typeof VISUAL_FRAMES;
  readonly kind: VisualKind;
  /** "authored", or "trace:<harness>@<version>". */
  readonly gen: string;
  readonly title?: VisualText;
  readonly alt: VisualText;
  /**
   * The stage in units, so a placeholder can keep its place before the doc loads: never 0 on either side. A doc
   * with nothing to draw (only variables and output) has the height of the variable boxes the player shows instead.
   */
  readonly size: { readonly w: number; readonly h: number };
  /** The same layers for a narrow box (≤ 310 wide), so a 320 px phone shows the whole drawing. */
  readonly narrow?: { readonly size: { readonly w: number; readonly h: number }; readonly boxes: Readonly<Record<string, VisualBox>> };
  readonly layers: readonly VisualLayer[];
  readonly code?: Readonly<Partial<Record<VisualCodeLang, VisualCode>>>;
  readonly frames: readonly VisualFrame[];
  readonly report?: { readonly test?: string; readonly hits: number; readonly kept: number };
}

/** One thing the lint or the build found; errors keep a doc out, warnings are for the author. */
export interface VisualProblem {
  readonly level: "error" | "warning";
  readonly message: string;
  /** 0-based frame, when the problem is in one. */
  readonly frame?: number;
  readonly layer?: string;
}

/* ---------------- limits ---------------- */

/** Caps the guard holds every doc to (F2 §3.3, §4.7), at the gate and again in the player. */
export const VISUAL_LIMITS = {
  frames: 20,
  layers: 12,
  /** Drawn elements in one frame: cells, items, entries, nodes, edges, pointers, variables, output lines. */
  elements: 400,
  bytes: 262_144,
  caption: 400,
  /** The same cap as the visual store's (migration 0081): the content's longest alt is 718 characters. */
  alt: 2_000,
  label: 160,
  step: 40,
  value: 200,
  line: 300,
  lines: 200,
  vars: 40,
  pointers: 8,
  gridSide: 40,
  code: 40_000,
  stage: 4_000,
} as const;

// Ids name layers and nodes as the code does (`a`, `is_prime`, `P`): letters, digits, `_` and `-`. A name that
// Object.prototype holds (`__proto__`, `constructor`, `toString`, …) is never one: ids become keys of plain objects.
const ID = /^[A-Za-z0-9_-]{1,40}$/;
const RESERVED: ReadonlySet<string> = new Set([...Object.getOwnPropertyNames(Object.prototype), "prototype"]);
const GEN = /^(authored|trace:[a-z0-9-]{1,40}@[0-9]{1,4})$/;
// A visual's words are prose: no Markdown links or markers, no URLs or code spans, no control characters (F2 §4.7,
// the F2-A13 row). They are only ever drawn as text, so a tag in them is shown, not run (a lesson on matching tags
// says `<a>` and `</b>`); only the tags that load or run something are refused, in case a page ever puts the words in
// HTML. Values, steps and output lines are data: only control characters are refused there (a tab is kept).
const PROSE_BAD =
  /\[\[|\]\(|`|[a-z][a-z0-9+.-]*:\/\/|\bwww\.|\b(?:javascript|vbscript):|\bdata:[a-z]+\/|<\/?(?:script|style|iframe|frame|object|embed|img|svg|math|link|meta|base|form|input|button|textarea)\b[^<>]*>|[\u0000-\u001f\u007f]/i;
const DATA_BAD = /[\u0000-\u0008\u000a-\u001f\u007f]/;

/* ---------------- the guard ---------------- */

class Refused extends Error {}

const refuse = (path: string, why: string): never => {
  throw new Refused(`${path}: ${why}`);
};

const isPlain = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};

/** An object with only these keys (each own and enumerable); the required ones present. */
function record(value: unknown, path: string, keys: readonly string[], required: readonly string[] = []): Record<string, unknown> {
  if (!isPlain(value)) return refuse(path, "is not an object");
  for (const key of Object.keys(value)) if (!keys.includes(key)) refuse(path, `unknown key ${JSON.stringify(key.slice(0, 40))}`);
  for (const key of required) if (!Object.hasOwn(value, key)) refuse(path, `${key} is missing`);
  return value;
}

function list(value: unknown, path: string, max: number, min = 0): readonly unknown[] {
  if (!Array.isArray(value)) return refuse(path, "is not a list");
  if (value.length > max) refuse(path, `has ${value.length} items, more than ${max}`);
  if (value.length < min) refuse(path, `has ${value.length} items, fewer than ${min}`);
  return value;
}

function num(value: unknown, path: string, lo: number, hi: number, int = false): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return refuse(path, "is not a finite number");
  if (int && !Number.isInteger(value)) refuse(path, "is not a whole number");
  if (value < lo || value > hi) refuse(path, `is outside ${lo} to ${hi}`);
  return value;
}

function prose(value: unknown, path: string, max: number): string {
  if (typeof value !== "string") return refuse(path, "is not text");
  if (value.length > max) refuse(path, `is longer than ${max} characters`);
  if (PROSE_BAD.test(value)) refuse(path, "holds a link, a marker, an active tag or a control character");
  return value;
}

function data(value: unknown, path: string, max: number): string {
  if (typeof value !== "string") return refuse(path, "is not text");
  if (value.length > max) refuse(path, `is longer than ${max} characters`);
  if (DATA_BAD.test(value)) refuse(path, "holds a control character");
  return value;
}

function id(value: unknown, path: string): string {
  if (typeof value !== "string" || !ID.test(value) || RESERVED.has(value)) return refuse(path, "is not an id (letters, digits, _ and -, up to 40)");
  return value;
}

/** A key of a record built from doc data (a step name): plain text, never one that reaches Object.prototype. */
function key(value: string, path: string): string {
  if (RESERVED.has(value)) refuse(path, `${JSON.stringify(value)} cannot be a name`);
  return data(value, path, VISUAL_LIMITS.step);
}

function oneOf<T extends string>(value: unknown, path: string, allowed: readonly T[]): T {
  if (typeof value !== "string" || !(allowed as readonly string[]).includes(value)) return refuse(path, `must be one of ${allowed.join(", ")}`);
  return value as T;
}

function text(value: unknown, path: string, max: number): VisualText {
  const r = record(value, path, ["en", "hi-Latn"], ["en"]);
  const en = prose(r.en, `${path}.en`, max);
  return r["hi-Latn"] === undefined ? { en } : { en, "hi-Latn": prose(r["hi-Latn"], `${path}.hi-Latn`, max) };
}

function val(value: unknown, path: string): VisualVal {
  if (value === null || typeof value === "boolean") return value;
  if (typeof value === "number") return num(value, path, -Number.MAX_VALUE, Number.MAX_VALUE);
  return data(value, path, VISUAL_LIMITS.value);
}

const withState = <T extends object>(base: T, s: unknown, path: string): T & { s?: VisualCellState } =>
  s === undefined ? base : { ...base, s: oneOf(s, path, VISUAL_CELL_STATES) };

function item(value: unknown, path: string): VisualItem {
  const r = record(value, path, ["v", "s"], ["v"]);
  return withState({ v: val(r.v, `${path}.v`) }, r.s, `${path}.s`);
}

function pair(value: unknown, path: string, max: number): readonly [number, number] {
  const p = list(value, path, 2, 2);
  return [num(p[0], `${path}[0]`, -1, max, true), num(p[1], `${path}[1]`, -1, max, true)];
}

function pointer(value: unknown, path: string): VisualPointer {
  const r = record(value, path, ["name", "at", "tone"], ["name", "at", "tone"]);
  return { name: data(r.name, `${path}.name`, VISUAL_LIMITS.step), at: num(r.at, `${path}.at`, -1, 1000, true), tone: oneOf(r.tone, `${path}.tone`, VISUAL_TONES) };
}

function box(value: unknown, path: string): VisualBox {
  const r = record(value, path, ["x", "y", "w", "h", "top", "left", "cell", "per", "row"], ["x", "y", "w", "h"]);
  const S = VISUAL_LIMITS.stage;
  const extra: { top?: number; left?: number; cell?: number; per?: number; row?: number } = {};
  if (r.top !== undefined) extra.top = num(r.top, `${path}.top`, 0, S);
  if (r.left !== undefined) extra.left = num(r.left, `${path}.left`, 0, S);
  if (r.cell !== undefined) extra.cell = num(r.cell, `${path}.cell`, 0, S);
  if (r.row !== undefined) extra.row = num(r.row, `${path}.row`, 0, S);
  if (r.per !== undefined) extra.per = num(r.per, `${path}.per`, 1, 1000, true);
  return { x: num(r.x, `${path}.x`, 0, S), y: num(r.y, `${path}.y`, 0, S), w: num(r.w, `${path}.w`, 0, S), h: num(r.h, `${path}.h`, 0, S), ...extra };
}

/** A stage's size: never 0 on either side, so a page can keep the doc's place (and the store's row takes it). */
function size(value: unknown, path: string): { w: number; h: number } {
  const r = record(value, path, ["w", "h"], ["w", "h"]);
  return { w: num(r.w, `${path}.w`, 1, VISUAL_LIMITS.stage), h: num(r.h, `${path}.h`, 1, VISUAL_LIMITS.stage) };
}

/** A key's value only when the object holds it itself (never one Object.prototype answers for). */
const own = (r: Record<string, unknown>, k: string): unknown => (Object.hasOwn(r, k) ? r[k] : undefined);

type Of<T extends VisualLayerType> = Extract<VisualLayerState, { t: T }>;

function layerState(value: unknown, path: string, type: VisualLayerType): VisualLayerState {
  if (!isPlain(value)) return refuse(path, "is not an object");
  if (value.t !== type) refuse(`${path}.t`, `must be ${type}, the layer's type`);
  const L = VISUAL_LIMITS;
  switch (type) {
    case "array": {
      const r = record(value, path, ["t", "cells", "base", "pointers", "window"], ["t", "cells"]);
      const cells = list(r.cells, `${path}.cells`, L.elements).map((c, k) => item(c, `${path}.cells[${k}]`));
      let out: Of<"array"> = { t: "array", cells };
      if (r.base !== undefined) out = { ...out, base: num(r.base, `${path}.base`, 0, 1, true) as 0 | 1 };
      if (r.pointers !== undefined) out = { ...out, pointers: list(r.pointers, `${path}.pointers`, L.pointers).map((p, k) => pointer(p, `${path}.pointers[${k}]`)) };
      if (r.window !== undefined) out = { ...out, window: list(r.window, `${path}.window`, 4).map((w, k) => pair(w, `${path}.window[${k}]`, 1000)) };
      return out;
    }
    case "vars": {
      const r = record(value, path, ["t", "vars"], ["t", "vars"]);
      const vars = list(r.vars, `${path}.vars`, L.vars).map((x, k) => {
        const v = record(x, `${path}.vars[${k}]`, ["name", "v", "changed"], ["name", "v"]);
        const base = { name: data(v.name, `${path}.vars[${k}].name`, L.step), v: val(v.v, `${path}.vars[${k}].v`) };
        if (v.changed === undefined) return base;
        if (typeof v.changed !== "boolean") return refuse(`${path}.vars[${k}].changed`, "is not true or false");
        return { ...base, changed: v.changed };
      });
      return { t: "vars", vars };
    }
    case "stack":
    case "queue": {
      const r = record(value, path, ["t", "items"], ["t", "items"]);
      return { t: type, items: list(r.items, `${path}.items`, L.elements).map((c, k) => item(c, `${path}.items[${k}]`)) };
    }
    case "map": {
      const r = record(value, path, ["t", "entries"], ["t", "entries"]);
      const entries = list(r.entries, `${path}.entries`, L.elements).map((e, k) => {
        const x = record(e, `${path}.entries[${k}]`, ["k", "v", "s"], ["k", "v"]);
        return withState({ k: val(x.k, `${path}.entries[${k}].k`), v: val(x.v, `${path}.entries[${k}].v`) }, x.s, `${path}.entries[${k}].s`);
      });
      return { t: "map", entries };
    }
    case "grid": {
      const r = record(value, path, ["t", "rows", "rowLabels", "colLabels", "path"], ["t", "rows"]);
      const rows = list(r.rows, `${path}.rows`, L.gridSide).map((row, i) => list(row, `${path}.rows[${i}]`, L.gridSide).map((c, j) => item(c, `${path}.rows[${i}][${j}]`)));
      let out: Of<"grid"> = { t: "grid", rows };
      const labels = (v: unknown, p: string) => list(v, p, L.gridSide).map((x, k) => data(x, `${p}[${k}]`, 12));
      if (r.rowLabels !== undefined) out = { ...out, rowLabels: labels(r.rowLabels, `${path}.rowLabels`) };
      if (r.colLabels !== undefined) out = { ...out, colLabels: labels(r.colLabels, `${path}.colLabels`) };
      if (r.path !== undefined) out = { ...out, path: list(r.path, `${path}.path`, L.elements).map((p, k) => pair(p, `${path}.path[${k}]`, L.gridSide)) };
      return out;
    }
    case "tree":
    case "graph": {
      const r = record(value, path, ["t", "nodes", "edges"], ["t", "nodes", "edges"]);
      const nodes = list(r.nodes, `${path}.nodes`, L.elements).map((n, k) => {
        const x = record(n, `${path}.nodes[${k}]`, ["id", "v", "x", "y", "s"], ["id", "v"]);
        let node: { id: string; v: VisualVal; x?: number; y?: number } = { id: id(x.id, `${path}.nodes[${k}].id`), v: val(x.v, `${path}.nodes[${k}].v`) };
        if (x.x !== undefined) node = { ...node, x: num(x.x, `${path}.nodes[${k}].x`, 0, L.stage) };
        if (x.y !== undefined) node = { ...node, y: num(x.y, `${path}.nodes[${k}].y`, 0, L.stage) };
        return withState(node, x.s, `${path}.nodes[${k}].s`);
      });
      const edges = list(r.edges, `${path}.edges`, L.elements).map((e, k) => {
        const x = record(e, `${path}.edges[${k}]`, ["a", "b", "w", "dir", "s"], ["a", "b"]);
        let edge: { a: string; b: string; w?: VisualVal; dir?: boolean; s?: "on" | "off" } = { a: id(x.a, `${path}.edges[${k}].a`), b: id(x.b, `${path}.edges[${k}].b`) };
        if (x.w !== undefined) edge = { ...edge, w: val(x.w, `${path}.edges[${k}].w`) };
        if (x.dir !== undefined) edge = { ...edge, dir: x.dir === true ? true : x.dir === false ? false : refuse(`${path}.edges[${k}].dir`, "is not true or false") };
        if (x.s !== undefined) edge = { ...edge, s: oneOf(x.s, `${path}.edges[${k}].s`, ["on", "off"] as const) };
        return edge;
      });
      return { t: type, nodes, edges };
    }
    case "list": {
      const r = record(value, path, ["t", "nodes", "pointers"], ["t", "nodes"]);
      const nodes = list(r.nodes, `${path}.nodes`, L.elements).map((n, k) => {
        const x = record(n, `${path}.nodes[${k}]`, ["id", "v", "s"], ["id", "v"]);
        return withState({ id: id(x.id, `${path}.nodes[${k}].id`), v: val(x.v, `${path}.nodes[${k}].v`) }, x.s, `${path}.nodes[${k}].s`);
      });
      let out: Of<"list"> = { t: "list", nodes };
      if (r.pointers !== undefined)
        out = {
          ...out,
          pointers: list(r.pointers, `${path}.pointers`, L.pointers).map((p, k) => {
            const x = record(p, `${path}.pointers[${k}]`, ["name", "at", "tone"], ["name", "at", "tone"]);
            return { name: data(x.name, `${path}.pointers[${k}].name`, L.step), at: id(x.at, `${path}.pointers[${k}].at`), tone: oneOf(x.tone, `${path}.pointers[${k}].tone`, VISUAL_TONES) };
          }),
        };
      return out;
    }
    case "output": {
      const r = record(value, path, ["t", "lines"], ["t", "lines"]);
      return { t: "output", lines: list(r.lines, `${path}.lines`, L.lines).map((x, k) => data(x, `${path}.lines[${k}]`, L.line)) };
    }
    case "text": {
      const r = record(value, path, ["t", "text"], ["t", "text"]);
      return { t: "text", text: text(r.text, `${path}.text`, L.caption) };
    }
  }
}

/** How many things a frame draws: what the element caps (and the player's motion budget) count. */
export function countFrameElements(frame: VisualFrame): number {
  let n = 0;
  for (const st of Object.values(frame.state)) {
    if (st.t === "array") n += st.cells.length + (st.pointers?.length ?? 0);
    else if (st.t === "vars") n += st.vars.length;
    else if (st.t === "stack" || st.t === "queue") n += st.items.length;
    else if (st.t === "map") n += st.entries.length;
    else if (st.t === "grid") n += st.rows.reduce((sum, row) => sum + row.length, 0);
    else if (st.t === "tree" || st.t === "graph") n += st.nodes.length + st.edges.length;
    else if (st.t === "list") n += st.nodes.length + (st.pointers?.length ?? 0);
    else if (st.t === "output") n += st.lines.length;
    else n += 1;
  }
  return n;
}

export type VisualGuardResult = { readonly ok: true; readonly doc: VisualDoc } | { readonly ok: false; readonly error: string };

/**
 * Checks that a value is a frames@1 doc and returns a fresh copy of it, or says
 * what is wrong. An allow-list (F2-A6): every key known, every enum one of its
 * values, every number finite, ids by pattern (never `__proto__`, `constructor`
 * or `prototype`), every string and list capped, prose with no links, markers
 * or tags, ≤ 20 frames, ≤ 400 drawn elements a frame, ≤ 256 KB in all. The doc
 * comes from the runner sandbox or a database row: neither is trusted here.
 */
export function guardVisualDoc(value: unknown): VisualGuardResult {
  try {
    return { ok: true, doc: guarded(value) };
  } catch (error) {
    if (error instanceof Refused) return { ok: false, error: error.message };
    return { ok: false, error: "doc: cannot be read" };
  }
}

function guarded(value: unknown): VisualDoc {
  const L = VISUAL_LIMITS;
  let bytes: number;
  try {
    bytes = JSON.stringify(value).length;
  } catch {
    return refuse("doc", "is not plain data");
  }
  if (bytes > L.bytes) refuse("doc", `is ${bytes} bytes, more than ${L.bytes}`);
  const r = record(value, "doc", ["schema", "kind", "gen", "title", "alt", "size", "narrow", "layers", "code", "frames", "report"], ["schema", "kind", "gen", "alt", "size", "layers", "frames"]);
  if (r.schema !== VISUAL_FRAMES) refuse("doc.schema", `must be ${VISUAL_FRAMES}`);
  const kind = oneOf(r.kind, "doc.kind", VISUAL_KINDS);
  if (typeof r.gen !== "string" || !GEN.test(r.gen)) refuse("doc.gen", 'must be "authored" or "trace:<name>@<version>"');
  const gen = r.gen as string;

  const types = new Map<string, VisualLayerType>();
  const layers = list(r.layers, "doc.layers", L.layers, 1).map((x, k) => {
    const p = `doc.layers[${k}]`;
    const l = record(x, p, ["id", "layer", "label", "box"], ["id", "layer", "box"]);
    const lid = id(l.id, `${p}.id`);
    if (types.has(lid)) refuse(`${p}.id`, `${lid} is used twice`);
    const layer = oneOf(l.layer, `${p}.layer`, VISUAL_LAYER_TYPES);
    types.set(lid, layer);
    const base = { id: lid, layer, box: box(l.box, `${p}.box`) };
    return l.label === undefined ? base : { ...base, label: text(l.label, `${p}.label`, L.label) };
  });

  const frames = list(r.frames, "doc.frames", L.frames, 1).map((x, k): VisualFrame => {
    const p = `doc.frames[${k}]`;
    const f = record(x, p, ["step", "caption", "done", "state"], ["step", "caption", "state"]);
    const st = record(f.state, `${p}.state`, [...types.keys()]);
    const state: Record<string, VisualLayerState> = {};
    for (const [lid, type] of types) if (own(st, lid) !== undefined) state[lid] = layerState(st[lid], `${p}.state.${lid}`, type);
    const base = { step: key(typeof f.step === "string" ? f.step : refuse(`${p}.step`, "is not text"), `${p}.step`), caption: text(f.caption, `${p}.caption`, L.caption), state };
    if (f.done === undefined) return base;
    if (typeof f.done !== "boolean") return refuse(`${p}.done`, "is not true or false");
    const frame = { ...base, done: f.done };
    return frame;
  });
  frames.forEach((f, k) => {
    const n = countFrameElements(f);
    if (n > L.elements) refuse(`doc.frames[${k}]`, `draws ${n} elements, more than ${L.elements}`);
  });

  let doc: VisualDoc = { schema: VISUAL_FRAMES, kind, gen, alt: text(r.alt, "doc.alt", L.alt), size: size(r.size, "doc.size"), layers, frames };
  if (r.title !== undefined) doc = { ...doc, title: text(r.title, "doc.title", L.label) };
  if (r.narrow !== undefined) {
    const n = record(r.narrow, "doc.narrow", ["size", "boxes"], ["size", "boxes"]);
    const b = record(n.boxes, "doc.narrow.boxes", [...types.keys()]);
    const boxes: Record<string, VisualBox> = {};
    for (const lid of types.keys()) if (own(b, lid) !== undefined) boxes[lid] = box(b[lid], `doc.narrow.boxes.${lid}`);
    doc = { ...doc, narrow: { size: size(n.size, "doc.narrow.size"), boxes } };
  }
  if (r.code !== undefined) {
    const c = record(r.code, "doc.code", VISUAL_CODE_LANGS);
    const code: Partial<Record<VisualCodeLang, VisualCode>> = {};
    for (const lang of VISUAL_CODE_LANGS) {
      if (own(c, lang) === undefined) continue;
      const p = `doc.code.${lang}`;
      const x = record(c[lang], p, ["src", "lines"], ["src", "lines"]);
      const src = typeof x.src === "string" && x.src.length <= L.code ? x.src : refuse(`${p}.src`, `is not text of at most ${L.code} characters`);
      if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(src)) refuse(`${p}.src`, "holds a control character");
      const count = src.split("\n").length;
      const lines: Record<string, number> = {};
      if (!isPlain(x.lines)) refuse(`${p}.lines`, "is not an object");
      for (const [step, line] of Object.entries(x.lines as Record<string, unknown>)) lines[key(step, `${p}.lines`)] = num(line, `${p}.lines.${step}`, 1, count, true);
      code[lang] = { src, lines };
    }
    doc = { ...doc, code };
  }
  if (r.report !== undefined) {
    const x = record(r.report, "doc.report", ["test", "hits", "kept"], ["hits", "kept"]);
    const base = { hits: num(x.hits, "doc.report.hits", 0, 1_000_000, true), kept: num(x.kept, "doc.report.kept", 0, L.frames, true) };
    doc = { ...doc, report: x.test === undefined ? base : { ...base, test: data(x.test, "doc.report.test", 60) } };
  }
  return doc;
}

/* ---------------- the lint ---------------- */

/** Everything the frames get wrong that the guard lets through; also run on authored docs at the gate (F2 §3.4). */
export function lintVisualDoc(doc: VisualDoc): VisualProblem[] {
  const out: VisualProblem[] = [];
  const traced = doc.gen.startsWith("trace:");
  const n = doc.frames.length;
  if (doc.kind === "dry-run" && n < 3) out.push({ level: "error", message: `${n} frames: a dry run needs 3 to 20` });
  else if (doc.kind === "dry-run" && (n < 5 || n > 12)) out.push({ level: "warning", message: `${n} frames: a dry run reads best with 5 to 12` });
  let missingHg = 0;
  const someHg = doc.frames.some((f) => f.caption["hi-Latn"] !== undefined);
  doc.frames.forEach((f, k) => {
    if (f.caption.en.trim() === "") out.push({ level: "error", frame: k, message: `frame ${k + 1}: the caption is empty` });
    if (someHg && f.caption["hi-Latn"] === undefined) missingHg++;
    if (traced && /\{[^{}]*\}/.test(f.caption.en + (f.caption["hi-Latn"] ?? ""))) out.push({ level: "error", frame: k, message: `frame ${k + 1}: a caption still has a {…} that was not filled` });
    let active = 0;
    let compare = 0;
    for (const l of doc.layers) {
      const st = f.state[l.id];
      if (st === undefined) {
        out.push({ level: "error", frame: k, layer: l.id, message: `frame ${k + 1}: layer ${l.id} has no state; every frame holds every layer` });
        continue;
      }
      for (const s of statesOf(st)) {
        if (s === "active") active++;
        else if (s === "compare") compare++;
      }
      if (st.t === "array")
        for (const p of st.pointers ?? [])
          if (p.at < -1 || p.at > st.cells.length) out.push({ level: "warning", frame: k, layer: l.id, message: `frame ${k + 1}: pointer ${p.name} at ${p.at} is outside ${l.id}` });
    }
    if (active > 1) out.push({ level: "warning", frame: k, message: `frame ${k + 1}: ${active} active elements; one reads best (VISUAL-STYLE: one highlight a frame)` });
    if (compare > 3) out.push({ level: "warning", frame: k, message: `frame ${k + 1}: ${compare} compared elements; keep at most 3` });
  });
  if (missingHg > 0) out.push({ level: "warning", message: `${missingHg} of ${n} captions have no Hinglish` });
  for (const [lang, code] of Object.entries(doc.code ?? {}))
    for (const f of doc.frames)
      if (f.step !== "end" && code !== undefined && !Object.hasOwn(code.lines, f.step)) {
        out.push({ level: "warning", message: `step ${f.step} has no line in the ${VISUAL_CODE_NAMES[lang as VisualCodeLang]} code` });
        break;
      }
  return out;
}

function* statesOf(st: VisualLayerState): Generator<VisualCellState | undefined> {
  if (st.t === "array") for (const c of st.cells) yield c.s;
  else if (st.t === "stack" || st.t === "queue") for (const c of st.items) yield c.s;
  else if (st.t === "map") for (const c of st.entries) yield c.s;
  else if (st.t === "grid") for (const row of st.rows) for (const c of row) yield c.s;
  else if (st.t === "tree" || st.t === "graph" || st.t === "list") for (const c of st.nodes) yield c.s;
}

/* ---------------- words ---------------- */

/** A text in the language asked for, falling back to English; `lang` is the one actually used. */
export function pickText(t: VisualText | undefined, lang: VisualLang): { readonly text: string; readonly lang: VisualLang } {
  if (t === undefined) return { text: "", lang: "en" };
  if (lang === "hi-Latn" && t["hi-Latn"] !== undefined && t["hi-Latn"] !== "") return { text: t["hi-Latn"], lang: "hi-Latn" };
  return { text: t.en, lang: "en" };
}

/** Whether any caption, label or alt of the doc has a Hinglish text. */
export const hasHinglish = (doc: VisualDoc): boolean =>
  doc.alt["hi-Latn"] !== undefined || doc.frames.some((f) => f.caption["hi-Latn"] !== undefined) || doc.layers.some((l) => l.label?.["hi-Latn"] !== undefined);

/** A value as a learner reads it: `null` as a dash, a boolean as true or false. */
export const valueText = (v: VisualVal): string => (v === null ? "—" : String(v));

/**
 * The words a frame's sentence is built from, whole phrases per language
 * (DESIGN-SYSTEM: "Kadam 1, 5 me se", never English word order glued together).
 */
export interface VisualWords {
  /** "Step 4 of 11". */
  readonly stepOf: (k: number, n: number) => string;
  /** "i at 3". */
  readonly at: (name: string, index: number) => string;
  /** "Line 7 in C++". */
  readonly lineIn: (line: number, language: string) => string;
  /** "400 values". */
  readonly count: (n: number) => string;
  /** How each state is said beside a value: now, compared, done, out. */
  readonly state: Readonly<Record<VisualCellState, string>>;
  readonly empty: string;
  /** A stack's top, a queue's front. */
  readonly top: string;
  readonly front: string;
  /** What a frame with nothing marked shows in the table when it holds the answer. */
  readonly answer: string;
  /** The output so far: "printed". */
  readonly printed: string;
}

const MANY = 20;

function itemsText(items: readonly { v: VisualVal; s?: VisualCellState }[], words: VisualWords, indexed = false, base = 0): string {
  if (items.length === 0) return words.empty;
  const said = (c: { v: VisualVal; s?: VisualCellState }) => `${valueText(c.v)}${c.s === undefined ? "" : ` (${words.state[c.s]})`}`;
  if (items.length <= MANY) return items.map(said).join(", ");
  const marked = items.map((c, k) => [c, k] as const).filter(([c]) => c.s !== undefined);
  return [words.count(items.length), ...marked.slice(0, 6).map(([c, k]) => (indexed ? `${words.at(said(c), k + base)}` : said(c)))].join("; ");
}

/**
 * The lines frame `index` printed, across every output layer: what it added to
 * the output of the frame before (all of its lines when they do not start with
 * that output, as when a run starts over). None when the step printed nothing.
 */
export function printedAt(doc: VisualDoc, index: number): string[] {
  const f = doc.frames[index];
  if (f === undefined) return [];
  const before = doc.frames[index - 1];
  const out: string[] = [];
  for (const l of doc.layers) {
    const st = f.state[l.id];
    if (st?.t !== "output") continue;
    const was = before?.state[l.id];
    const prev = was?.t === "output" ? was.lines : [];
    const kept = prev.length <= st.lines.length && prev.every((line, k) => st.lines[k] === line);
    out.push(...(kept ? st.lines.slice(prev.length) : st.lines));
  }
  return out;
}

/**
 * The sentence a screen reader hears for frame `index` (F2 §3.7.1): "Step 4 of
 * 11. Day 3: prefix[3] = 200. prefix: 0, 120, 200 (now). i at 2. i = 2, x = 0.
 * Printed: 200. Line 8 in C++." Labels and captions in `lang`, falling back to
 * English; the rest from `words`. Long layers say only how many and the marked
 * ones. "Printed" names every line this step printed (none, none said), since
 * the output panel is drawn for the eye only. `step: false` leaves out "Step 4
 * of 11" (a still picture of one frame).
 */
export function describeFrame(doc: VisualDoc, index: number, opts: { readonly lang: VisualLang; readonly codeLang?: VisualCodeLang | undefined; readonly words: VisualWords; readonly step?: boolean }): string {
  const { lang, words } = opts;
  const f = doc.frames[Math.max(0, Math.min(doc.frames.length - 1, index))];
  if (f === undefined) return "";
  const k = doc.frames.indexOf(f);
  const end = (s: string) => (/[.!?:]$/.test(s) ? s : `${s}.`);
  const parts = opts.step === false ? [] : [end(words.stepOf(k + 1, doc.frames.length))];
  const caption = pickText(f.caption, lang).text.trim();
  if (caption !== "") parts.push(end(caption));
  const vars: string[] = [];
  for (const l of doc.layers) {
    const st = f.state[l.id];
    if (st === undefined) continue;
    const name = pickText(l.label, lang).text || l.id;
    if (st.t === "array") {
      parts.push(end(`${name}: ${itemsText(st.cells, words, true, st.base ?? 0)}`));
      if (st.pointers !== undefined && st.pointers.length > 0) parts.push(end(st.pointers.map((p) => words.at(p.name, p.at + (st.base ?? 0))).join(", ")));
    } else if (st.t === "stack" || st.t === "queue") {
      const items = st.t === "stack" ? [...st.items].reverse() : st.items;
      const head = items[0];
      parts.push(end(`${name}: ${itemsText(items, words)}${head === undefined ? "" : `; ${st.t === "stack" ? words.top : words.front} ${valueText(head.v)}`}`));
    } else if (st.t === "map") {
      const shown = st.entries.length > MANY ? st.entries.filter((e) => e.s !== undefined).slice(0, 6) : st.entries;
      const said = shown.map((e) => `${valueText(e.k)} → ${valueText(e.v)}${e.s === undefined ? "" : ` (${words.state[e.s]})`}`);
      parts.push(end(`${name}: ${st.entries.length === 0 ? words.empty : [...(st.entries.length > MANY ? [words.count(st.entries.length)] : []), ...said].join(", ")}`));
    } else if (st.t === "grid") {
      const marked: string[] = [];
      st.rows.forEach((row, r) => row.forEach((c, j) => c.s !== undefined && marked.push(`[${r}][${j}] ${valueText(c.v)} (${words.state[c.s]})`)));
      parts.push(end(`${name}: ${marked.length > 0 ? marked.slice(0, 8).join(", ") : words.count(st.rows.reduce((s, row) => s + row.length, 0))}`));
    } else if (st.t === "tree" || st.t === "graph" || st.t === "list") {
      parts.push(end(`${name}: ${itemsText(st.nodes, words)}`));
    } else if (st.t === "vars") {
      for (const v of st.vars) vars.push(`${v.name} = ${valueText(v.v)}`);
    } else if (st.t === "text") {
      const said = pickText(st.text, lang).text.trim();
      if (said !== "") parts.push(end(said));
    }
  }
  if (vars.length > 0) parts.push(end(vars.join(", ")));
  // Blank lines are not said; a step that prints a whole table says how many lines and the last few.
  const printed = printedAt(doc, k).filter((line) => line.trim() !== "");
  const lines = printed.length > MANY ? [words.count(printed.length), ...printed.slice(-6)] : printed;
  if (lines.length > 0) parts.push(end(`${words.printed}: ${lines.join("; ")}`));
  const code = opts.codeLang === undefined ? undefined : doc.code?.[opts.codeLang];
  const line = code !== undefined && Object.hasOwn(code.lines, f.step) ? code.lines[f.step] : undefined;
  if (line !== undefined && opts.codeLang !== undefined) parts.push(end(words.lineIn(line, VISUAL_CODE_NAMES[opts.codeLang])));
  return parts.join(" ");
}

/** The marked elements of a frame, as code would name them (`a[3] = 7`): the table view's "Marked" column. */
export function markedText(doc: VisualDoc, frame: VisualFrame, words: Pick<VisualWords, "answer" | "top" | "front">): string {
  const out: string[] = [];
  for (const l of doc.layers) {
    const st = frame.state[l.id];
    if (st === undefined) continue;
    if (st.t === "array") st.cells.forEach((c, k) => c.s === "active" && out.push(`${l.id}[${k + (st.base ?? 0)}] = ${valueText(c.v)}`));
    else if (st.t === "stack" || st.t === "queue")
      st.items.forEach((c, k) => {
        if (c.s !== "active") return;
        const end = st.t === "stack" ? k === st.items.length - 1 : k === 0;
        out.push(end ? `${l.id} ${st.t === "stack" ? words.top : words.front} = ${valueText(c.v)}` : `${l.id}[${k}] = ${valueText(c.v)}`);
      });
    else if (st.t === "map") st.entries.forEach((e) => e.s === "active" && out.push(`${l.id}[${valueText(e.k)}] = ${valueText(e.v)}`));
    else if (st.t === "grid") st.rows.forEach((row, r) => row.forEach((c, j) => c.s === "active" && out.push(`${l.id}[${r}][${j}] = ${valueText(c.v)}`)));
    else if (st.t === "tree" || st.t === "graph" || st.t === "list") st.nodes.forEach((c) => c.s === "active" && out.push(`${l.id} ${c.id} = ${valueText(c.v)}`));
  }
  if (out.length > 0) return out.join("; ");
  return frame.done === true ? words.answer : "—";
}

/** Every variable a frame shows, `name = value`, across its vars layers. */
export function varsText(frame: VisualFrame): string[] {
  const out: string[] = [];
  for (const st of Object.values(frame.state)) if (st.t === "vars") for (const v of st.vars) out.push(`${v.name} = ${valueText(v.v)}`);
  return out;
}

/* ---------------- code ---------------- */

/**
 * A line's trailing marker from its `//` or `#` on. The spaces and tabs before it are walked back by hand: a pattern
 * that opens with `[ \t]*` is tried from each character of a long run of them, quadratic on a line of 50,000 tabs.
 */
const MARKER = /(?:\/\/|#) viz: [a-z0-9_-]+[ \t]*$/;

/** `line` without a trailing marker and the spaces and tabs before it, in time linear in the line. */
function withoutMarker(line: string): string {
  const marker = MARKER.exec(line);
  if (marker === null) return line;
  let start = marker.index;
  while (start > 0 && (line[start - 1] === " " || line[start - 1] === "\t")) start--;
  return line.slice(0, start);
}

/**
 * The reference as a learner reads it: each line's trailing `// viz: <id>` or
 * `# viz: <id>` marker removed, nothing else (line numbers stay; `#include`,
 * other comments and strings are left alone).
 */
export function stripVizMarkers(src: string): string {
  return src
    .split("\n")
    .map((line) => {
      const cr = line.endsWith("\r");
      const body = cr ? line.slice(0, -1) : line;
      const stripped = withoutMarker(body);
      return cr ? `${stripped}\r` : stripped;
    })
    .join("\n");
}
