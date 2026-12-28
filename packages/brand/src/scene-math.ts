import type { SceneFrame, SceneName, SceneLang, SceneMark, ScenePanel, ScenePoint, SceneText } from "@parikshaa/core/scene";

/**
 * The scene player's sums (scene.tsx): ticks and numbers as a reader writes them, a frame with its marks in place, and
 * the frame between two frames. No React and no browser, so each is tested alone.
 */

export type Lang = SceneLang;

/** A panel with its marks in place of their numbers; `alpha` is how much of a mark is there (a new one fades in). */
export type DrawnMark = SceneMark & { readonly alpha?: number };
export type DrawnPlot = Omit<Extract<ScenePanel, { type: "plot" }>, "marks"> & { readonly marks: readonly DrawnMark[] };
export type DrawnPanel = DrawnPlot | Exclude<ScenePanel, { type: "plot" }>;

export const say = (text: SceneText | undefined, lang: Lang): string => (text === undefined ? "" : (text[lang] ?? text.en));
/** The language `say` answered in, for `lang` on the element that holds it. */
export const langOfText = (text: SceneText | undefined, lang: Lang): "en" | "en-IN" => (lang === "hi-Latn" && text?.["hi-Latn"] !== undefined ? "en-IN" : "en");

/** A name in the reading language: one of a string alone is that in both. */
export const nameIn = (name: SceneName | undefined, lang: Lang): string => (typeof name === "string" ? name : say(name, lang));
export const langOfName = (name: SceneName | undefined, lang: Lang): "en" | "en-IN" => (typeof name === "string" ? "en" : langOfText(name, lang));

export const drawn = (frame: SceneFrame, marks: readonly SceneMark[]): readonly DrawnPanel[] =>
  frame.panels.map((p) => (p.type === "plot" ? { ...p, marks: p.marks.map((i) => marks[i]!) } : p));

/** A number as it is written in a drawing: four digits at most, a real minus, thousands as k and M. */
export function short(v: number): string {
  const a = Math.abs(v);
  const cut = (x: number) => String(Number(x.toPrecision(4)));
  const text = a >= 1e6 ? `${cut(v / 1e6)}M` : a >= 1e4 ? `${cut(v / 1e3)}k` : a !== 0 && a < 1e-3 ? v.toExponential(1).replace("e-", "e-") : cut(v);
  return text.replace(/-/g, "−");
}

/** A number in full, as a statement writes it: 12500, 0.0004; at most `digits` that count. */
export function full(v: number, digits = 6): string {
  if (v === 0) return "0";
  const places = Math.max(0, Math.min(12, digits - 1 - Math.floor(Math.log10(Math.abs(v)))));
  const text = v.toFixed(places);
  return (text.includes(".") ? text.replace(/\.?0+$/, "") : text).replace(/^-/, "−");
}

/** Round steps (1, 2, 2.5 or 5 times a power of ten) from `lo` to `hi`, about `want` of them. */
export function ticks(lo: number, hi: number, want: number): number[] {
  const span = hi - lo;
  if (!(span > 0) || want < 1) return [];
  const raw = span / want;
  const base = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * base).find((s) => s >= raw * 0.999) ?? 10 * base;
  const out: number[] = [];
  for (let k = Math.ceil(lo / step - 1e-9); k * step <= hi + step * 1e-9 && out.length < 40; k++) out.push(Number((k * step).toPrecision(10)));
  return out;
}

const mix = (a: number, b: number, t: number): number => (a === b ? a : a + (b - a) * t);
const mixAll = <T extends readonly number[]>(a: T, b: T, t: number): T => b.map((v, i) => mix(a[i] ?? v, v, t)) as unknown as T;

/** Points on their way from `a` to `b`; a longer list grows out of where the shorter one ended. */
const mixPoints = (a: readonly ScenePoint[], b: readonly ScenePoint[], t: number): readonly ScenePoint[] => b.map((p, i) => mixAll(a[i] ?? a[a.length - 1] ?? p, p, t));

const lengthOf = (m: SceneMark): number => ("points" in m ? m.points.length : "boxes" in m ? m.boxes.length : "pairs" in m ? m.pairs.length : 1);
/** What must be the same for two marks to be one mark that moved. */
const kindOf = (m: SceneMark): string => `${m.type} ${m.tone} ${"shape" in m ? (m.shape ?? "") : ""} ${"dashed" in m && m.dashed === true ? "-" : ""}`;

function mixMark(a: SceneMark, b: SceneMark, t: number): DrawnMark {
  if ((b.type === "line" || b.type === "area") && a.type === b.type) return { ...b, points: mixPoints(a.points, b.points, t) };
  if (b.type === "dots" && a.type === "dots") return { ...b, points: a.points.length === b.points.length ? mixPoints(a.points, b.points, t) : b.points.map((p, i) => (a.points[i] === undefined ? p : mixAll(a.points[i], p, t))) };
  if (b.type === "rects" && a.type === "rects") return { ...b, boxes: b.boxes.map((v, i) => (a.boxes[i] === undefined ? v : mixAll(a.boxes[i], v, t))) };
  if ((b.type === "arrows" || b.type === "segments") && a.type === b.type) return { ...b, pairs: b.pairs.map((v, i) => (a.pairs[i] === undefined ? v : mixAll(a.pairs[i], v, t))) };
  if (b.type === "words" && a.type === "words") return { ...b, at: mixAll(a.at, b.at, t) };
  return b;
}

/** Each new mark beside the one it was: the same place in the list first, else the first of its kind not taken. */
function matched(a: readonly SceneMark[], b: readonly SceneMark[]): readonly (SceneMark | undefined)[] {
  const taken = new Set<number>();
  // One that did not change stays itself, wherever it stands.
  const out: (SceneMark | undefined)[] = b.map((m) => {
    const k = a.indexOf(m);
    if (k === -1 || taken.has(k)) return undefined;
    taken.add(k);
    return a[k];
  });
  return out.map((was, i) => {
    if (was !== undefined) return was;
    const m = b[i]!;
    const fits = (k: number) => a[k] !== undefined && !taken.has(k) && kindOf(a[k]) === kindOf(m);
    const k = fits(i) ? i : a.findIndex((x, j) => fits(j) && lengthOf(x) === lengthOf(m));
    const at = k !== -1 ? k : a.findIndex((_x, j) => fits(j));
    if (at === -1) return undefined;
    taken.add(at);
    return a[at];
  });
}

/** The picture `t` of the way from `a` to `b` (0 to 1). What cannot move is drawn as it is in `b`. */
export function between(a: readonly DrawnPanel[], b: readonly DrawnPanel[], t: number): readonly DrawnPanel[] {
  if (t >= 1) return b;
  return b.map((to, i): DrawnPanel => {
    const from = a[i];
    if (from === undefined || from === to) return to;
    if (to.type === "plot" && from.type === "plot") {
      const before = matched(from.marks, to.marks);
      return {
        ...to,
        x: mixAll(from.x, to.x, t),
        y: mixAll(from.y, to.y, t),
        marks: to.marks.map((m, k) => {
          const was = before[k];
          return was === undefined ? { ...m, alpha: t } : was === m ? m : mixMark(was, m, t);
        }),
      };
    }
    if (to.type === "bars" && from.type === "bars" && from.values.length === to.values.length) return { ...to, range: mixAll(from.range, to.range, t), values: to.values.map((v, k) => (v === null || from.values[k] == null ? v : mix(from.values[k], v, t))) };
    if (to.type === "net" && from.type === "net") {
      const old = new Map(from.nodes.map((n) => [n.id, n]));
      return { ...to, nodes: to.nodes.map((n) => { const was = old.get(n.id); return was === undefined ? n : { ...n, x: mix(was.x, n.x, t), y: mix(was.y, n.y, t) }; }) };
    }
    return to;
  });
}
