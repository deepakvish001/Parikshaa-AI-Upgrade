/**
 * `@parikshaa/core/scene`: the interactive picture under an ML problem's statement (docs/learn/ML-WEB-BUILD.md).
 *
 * A scene is data, never code: every state the learner can reach is worked out when the problem is built, by the
 * writer's Python (`=== viz`, scripts/content-compact.mjs), and the page only picks a frame and draws it. Up to two
 * controls (a slider or a choice) pick a scene; Play and the step slider move through its frames.
 *
 * Kept off `browser.ts`, as `visuals.ts` is: it comes in with the lazily loaded player.
 */

export const SCENE_SCHEMA = "parikshaa.visual/scene@1";

export const SCENE_TONES = ["main", "second", "third", "good", "bad", "mute"] as const;
export type SceneTone = (typeof SCENE_TONES)[number];

/** English, and Hinglish where the words differ. */
export interface SceneText {
  readonly en: string;
  readonly "hi-Latn"?: string;
}

/** A name: English alone, or with its Hinglish. */
export type SceneName = string | SceneText;

export type SceneLang = "en" | "hi-Latn";

export type ScenePoint = readonly [x: number, y: number];

export type SceneMark =
  | { readonly type: "line" | "area"; readonly points: readonly ScenePoint[]; readonly tone: SceneTone; readonly dashed?: boolean }
  | { readonly type: "dots"; readonly points: readonly ScenePoint[]; readonly tone: SceneTone; readonly shape?: "circle" | "square" | "cross"; readonly big?: boolean; readonly labels?: readonly string[] }
  | { readonly type: "arrows" | "segments"; readonly pairs: readonly (readonly [x1: number, y1: number, x2: number, y2: number])[]; readonly tone: SceneTone; readonly dashed?: boolean }
  | { readonly type: "rects"; readonly boxes: readonly (readonly [x1: number, y1: number, x2: number, y2: number])[]; readonly tone: SceneTone; readonly labels?: readonly string[] }
  | { readonly type: "words"; readonly at: ScenePoint; readonly text: SceneText; readonly tone: SceneTone };

export type ScenePanel =
  /** Marks on axes. `equal`: one unit is as long on both. `yDown`: y grows downwards, as the rows of a photo or a matrix do. `hideNumbers`: axes whose numbers mean nothing. `plain`: numbers in full, never 12.5k or 4.0e-4. `marks` are places in the doc's `marks`. */
  | { readonly type: "plot"; readonly title?: SceneText; readonly x: readonly [lo: number, hi: number]; readonly y: readonly [lo: number, hi: number]; readonly xLabel?: SceneName; readonly yLabel?: SceneName; readonly equal?: boolean; readonly yDown?: boolean; readonly hideNumbers?: "x" | "y" | "xy"; readonly plain?: boolean; readonly marks: readonly number[] }
  /** A table of cells: numbers or short words. `heat` colours by value; `tones` colours cells by hand. */
  | { readonly type: "cells"; readonly title?: SceneText; readonly rows: readonly (readonly (string | number | null)[])[]; readonly rowNames?: readonly string[]; readonly colNames?: readonly string[]; readonly tones?: readonly (readonly (SceneTone | null)[])[]; readonly heat?: readonly [lo: number, hi: number] }
  | { readonly type: "bars"; readonly title?: SceneText; readonly names: readonly string[]; readonly values: readonly (number | null)[]; readonly range: readonly [lo: number, hi: number]; readonly tones?: readonly SceneTone[]; readonly shown?: readonly string[]; readonly plain?: boolean }
  /** Boxes joined by arrows, or by lines alone (`arrows: false`); `x` and `y` run from 0 to 1. */
  | { readonly type: "net"; readonly title?: SceneText; readonly nodes: readonly { readonly id: string; readonly x: number; readonly y: number; readonly text: string; readonly tone: SceneTone }[]; readonly edges: readonly { readonly from: string; readonly to: string; readonly text?: string; readonly tone?: SceneTone }[]; readonly arrows?: boolean };

export interface SceneFrame {
  readonly caption: SceneText;
  readonly readouts?: readonly { readonly label: SceneName; readonly value: string; readonly tone?: SceneTone }[];
  readonly panels: readonly ScenePanel[];
}

export interface SceneControl {
  readonly id: string;
  readonly kind: "slider" | "choice";
  readonly label: SceneText;
  readonly values: readonly SceneName[];
  readonly start: number;
}

export interface SceneDoc {
  readonly schema: typeof SCENE_SCHEMA;
  readonly controls: readonly SceneControl[];
  /** Marks, each once: panels name them by place, so a curve that never moves is stored once. */
  readonly marks: readonly SceneMark[];
  /** One a combination of the controls' values, the last control's turning fastest; one alone without controls. */
  readonly scenes: readonly { readonly frames: readonly SceneFrame[] }[];
}

export const SCENE_LIMITS = { bytes: 90_000, controls: 2, scenes: 60, frames: 40, panels: 2, marks: 1500, marksInPanel: 24, points: 160, rows: 12, cols: 16, bars: 24, nodes: 24, edges: 48, readouts: 4, caption: 180, label: 40, cell: 10 } as const;

export type SceneResult = { readonly ok: true; readonly doc: SceneDoc } | { readonly ok: false; readonly error: string };

class Refused extends Error {}
const refuse = (path: string, why: string): never => {
  throw new Refused(`${path} ${why}`);
};
type Rec = Readonly<Record<string, unknown>>;

const rec = (v: unknown, path: string, keys: readonly string[]): Rec => {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return refuse(path, "must be an object");
  for (const key of Object.keys(v)) if (!keys.includes(key)) refuse(`${path}.${key}`, "is not known");
  return v as Rec;
};
const arr = (v: unknown, path: string, lo: number, hi: number): readonly unknown[] => (Array.isArray(v) && v.length >= lo && v.length <= hi ? v : refuse(path, `must be a list of ${lo} to ${hi}`));
const num = (v: unknown, path: string): number => (typeof v === "number" && Number.isFinite(v) && Math.abs(v) < 1e9 ? v : refuse(path, "must be a finite number"));
const str = (v: unknown, path: string, max: number, min = 1): string => (typeof v === "string" && v.length >= min && v.length <= max && !/[<>\u0000-\u001f]/.test(v) ? v : refuse(path, `must be plain text of ${min} to ${max} characters`));
const flag = (v: unknown, path: string): void => void (v === undefined || typeof v === "boolean" || refuse(path, "must be true or false"));
const oneOf = (v: unknown, path: string, from: readonly string[]): void => void ((typeof v === "string" && from.includes(v)) || refuse(path, `must be one of ${from.join(", ")}`));
const tone = (v: unknown, path: string): void => oneOf(v, path, SCENE_TONES);
const text = (v: unknown, path: string, max: number): void => {
  const t = rec(v, path, ["en", "hi-Latn"]);
  str(t.en, `${path}.en`, max);
  if (t["hi-Latn"] !== undefined) {
    str(t["hi-Latn"], `${path}.hi-Latn`, max);
    if (/[\u0900-\u097f]/.test(t["hi-Latn"] as string)) refuse(`${path}.hi-Latn`, "is written in Latin script");
  }
};
const name = (v: unknown, path: string, max: number): void => void (typeof v === "string" ? str(v, path, max) : text(v, path, max));
const nums = (v: unknown, path: string, n: number): void => arr(v, path, n, n).forEach((x, i) => num(x, `${path}[${i}]`));
const range = (v: unknown, path: string): void => {
  nums(v, path, 2);
  const [lo, hi] = v as [number, number];
  if (lo >= hi) refuse(path, "must go up");
};
const L = SCENE_LIMITS;
const words = (v: unknown, path: string, n: number, max: number): void => arr(v, path, n, n).forEach((x, i) => str(x, `${path}[${i}]`, max, 0));

function mark(v: unknown, path: string): void {
  const type = (v as Rec | null)?.type;
  if (type === "line" || type === "area") {
    const m = rec(v, path, ["type", "points", "tone", "dashed"]);
    arr(m.points, `${path}.points`, 2, L.points).forEach((p, i) => nums(p, `${path}.points[${i}]`, 2));
    tone(m.tone, `${path}.tone`);
    flag(m.dashed, `${path}.dashed`);
  } else if (type === "dots") {
    const m = rec(v, path, ["type", "points", "tone", "shape", "big", "labels"]);
    const points = arr(m.points, `${path}.points`, 1, L.points);
    points.forEach((p, i) => nums(p, `${path}.points[${i}]`, 2));
    tone(m.tone, `${path}.tone`);
    if (m.shape !== undefined) oneOf(m.shape, `${path}.shape`, ["circle", "square", "cross"]);
    flag(m.big, `${path}.big`);
    if (m.labels !== undefined) words(m.labels, `${path}.labels`, points.length, L.cell * 2);
  } else if (type === "arrows" || type === "segments") {
    const m = rec(v, path, ["type", "pairs", "tone", "dashed"]);
    arr(m.pairs, `${path}.pairs`, 1, L.points).forEach((p, i) => nums(p, `${path}.pairs[${i}]`, 4));
    tone(m.tone, `${path}.tone`);
    flag(m.dashed, `${path}.dashed`);
  } else if (type === "rects") {
    const m = rec(v, path, ["type", "boxes", "tone", "labels"]);
    const boxes = arr(m.boxes, `${path}.boxes`, 1, L.points);
    boxes.forEach((p, i) => nums(p, `${path}.boxes[${i}]`, 4));
    tone(m.tone, `${path}.tone`);
    if (m.labels !== undefined) words(m.labels, `${path}.labels`, boxes.length, L.cell * 2);
  } else if (type === "words") {
    const m = rec(v, path, ["type", "at", "text", "tone"]);
    nums(m.at, `${path}.at`, 2);
    text(m.text, `${path}.text`, L.label);
    tone(m.tone, `${path}.tone`);
  } else refuse(`${path}.type`, "is not a mark");
}

function panel(v: unknown, path: string, marks: number): void {
  const type = (v as Rec | null)?.type;
  const title = (p: Rec): void => void (p.title === undefined || text(p.title, `${path}.title`, L.label));
  if (type === "plot") {
    const p = rec(v, path, ["type", "title", "x", "y", "xLabel", "yLabel", "equal", "yDown", "hideNumbers", "plain", "marks"]);
    title(p);
    range(p.x, `${path}.x`);
    range(p.y, `${path}.y`);
    for (const key of ["xLabel", "yLabel"]) if (p[key] !== undefined) name(p[key], `${path}.${key}`, L.label);
    flag(p.equal, `${path}.equal`);
    flag(p.yDown, `${path}.yDown`);
    if (p.hideNumbers !== undefined) oneOf(p.hideNumbers, `${path}.hideNumbers`, ["x", "y", "xy"]);
    flag(p.plain, `${path}.plain`);
    arr(p.marks, `${path}.marks`, 1, L.marksInPanel).forEach((m, i) => (Number.isInteger(m) && (m as number) >= 0 && (m as number) < marks) || refuse(`${path}.marks[${i}]`, "names no mark"));
  } else if (type === "cells") {
    const p = rec(v, path, ["type", "title", "rows", "rowNames", "colNames", "tones", "heat"]);
    title(p);
    const rows = arr(p.rows, `${path}.rows`, 1, L.rows);
    const cols = arr(rows[0], `${path}.rows[0]`, 1, L.cols).length;
    rows.forEach((row, r) => arr(row, `${path}.rows[${r}]`, cols, cols).forEach((c, i) => void (c === null || (typeof c === "number" ? num(c, `${path}.rows[${r}][${i}]`) : str(c, `${path}.rows[${r}][${i}]`, L.cell, 0)))));
    if (p.rowNames !== undefined) words(p.rowNames, `${path}.rowNames`, rows.length, 14);
    if (p.colNames !== undefined) words(p.colNames, `${path}.colNames`, cols, 14);
    if (p.tones !== undefined) arr(p.tones, `${path}.tones`, rows.length, rows.length).forEach((row, r) => arr(row, `${path}.tones[${r}]`, cols, cols).forEach((t, i) => void (t === null || tone(t, `${path}.tones[${r}][${i}]`))));
    if (p.heat !== undefined) range(p.heat, `${path}.heat`);
  } else if (type === "bars") {
    const p = rec(v, path, ["type", "title", "names", "values", "range", "tones", "shown", "plain"]);
    title(p);
    const values = arr(p.values, `${path}.values`, 1, L.bars);
    values.forEach((x, i) => void (x === null || num(x, `${path}.values[${i}]`)));
    if (p.shown !== undefined) words(p.shown, `${path}.shown`, values.length, L.cell);
    flag(p.plain, `${path}.plain`);
    words(p.names, `${path}.names`, values.length, 14);
    range(p.range, `${path}.range`);
    if (p.tones !== undefined) arr(p.tones, `${path}.tones`, values.length, values.length).forEach((t, i) => tone(t, `${path}.tones[${i}]`));
  } else if (type === "net") {
    const p = rec(v, path, ["type", "title", "nodes", "edges", "arrows"]);
    title(p);
    flag(p.arrows, `${path}.arrows`);
    const ids = new Set<unknown>();
    arr(p.nodes, `${path}.nodes`, 1, L.nodes).forEach((n, i) => {
      const at = `${path}.nodes[${i}]`;
      const node = rec(n, at, ["id", "x", "y", "text", "tone"]);
      str(node.id, `${at}.id`, 24);
      if (ids.has(node.id)) refuse(`${at}.id`, "is there twice");
      ids.add(node.id);
      for (const key of ["x", "y"]) if (num(node[key], `${at}.${key}`) < 0 || (node[key] as number) > 1) refuse(`${at}.${key}`, "must be from 0 to 1");
      str(node.text, `${at}.text`, 16);
      tone(node.tone, `${at}.tone`);
    });
    arr(p.edges, `${path}.edges`, 0, L.edges).forEach((e, i) => {
      const at = `${path}.edges[${i}]`;
      const edge = rec(e, at, ["from", "to", "text", "tone"]);
      for (const key of ["from", "to"]) if (!ids.has(edge[key])) refuse(`${at}.${key}`, "names no node");
      if (edge.text !== undefined) str(edge.text, `${at}.text`, 16, 0);
      if (edge.tone !== undefined) tone(edge.tone, `${at}.tone`);
    });
  } else refuse(`${path}.type`, "is not a panel");
}

/** Whether `value` is a scene the page can draw: known keys only, within the limits, plain text, finite numbers. */
export function guardScene(value: unknown): SceneResult {
  try {
    const bytes = JSON.stringify(value)?.length ?? 0;
    if (bytes > L.bytes) refuse("scene", `is ${bytes} bytes, more than ${L.bytes}: fewer control values, frames or points`);
    const doc = rec(value, "scene", ["schema", "controls", "marks", "scenes"]);
    if (doc.schema !== SCENE_SCHEMA) refuse("scene.schema", `must be ${SCENE_SCHEMA}`);
    let many = 1;
    arr(doc.controls, "scene.controls", 0, L.controls).forEach((v, i) => {
      const at = `scene.controls[${i}]`;
      const c = rec(v, at, ["id", "kind", "label", "values", "start"]);
      str(c.id, `${at}.id`, 24);
      oneOf(c.kind, `${at}.kind`, ["slider", "choice"]);
      text(c.label, `${at}.label`, 24);
      const values = arr(c.values, `${at}.values`, 2, c.kind === "choice" ? 5 : L.scenes);
      values.forEach((x, k) => name(x, `${at}.values[${k}]`, 16));
      if (!Number.isInteger(c.start) || (c.start as number) < 0 || (c.start as number) >= values.length) refuse(`${at}.start`, "is not a place in values");
      many *= values.length;
    });
    const marks = arr(doc.marks, "scene.marks", 0, L.marks);
    marks.forEach((m, i) => mark(m, `scene.marks[${i}]`));
    if (many > L.scenes) refuse("scene.scenes", `would be ${many}, more than ${L.scenes}`);
    let most = 0;
    arr(doc.scenes, "scene.scenes", many, many).forEach((v, s) => {
      const frames = arr(rec(v, `scene.scenes[${s}]`, ["frames"]).frames, `scene.scenes[${s}].frames`, 1, L.frames);
      most = Math.max(most, frames.length);
      frames.forEach((f, i) => {
        const at = `scene.scenes[${s}].frames[${i}]`;
        const frame = rec(f, at, ["caption", "readouts", "panels"]);
        text(frame.caption, `${at}.caption`, L.caption);
        if (frame.readouts !== undefined)
          arr(frame.readouts, `${at}.readouts`, 1, L.readouts).forEach((r, k) => {
            const out = rec(r, `${at}.readouts[${k}]`, ["label", "value", "tone"]);
            name(out.label, `${at}.readouts[${k}].label`, 24);
            str(out.value, `${at}.readouts[${k}].value`, 24);
            if (out.tone !== undefined) tone(out.tone, `${at}.readouts[${k}].tone`);
          });
        arr(frame.panels, `${at}.panels`, 1, L.panels).forEach((p, k) => panel(p, `${at}.panels[${k}]`, marks.length));
      });
    });
    if (most === 1 && many < 4) refuse("scene", "has nothing to move: give it frames to play, or a control with four values or more");
    return { ok: true, doc: value as SceneDoc };
  } catch (error) {
    if (error instanceof Refused) return { ok: false, error: error.message };
    throw error;
  }
}
