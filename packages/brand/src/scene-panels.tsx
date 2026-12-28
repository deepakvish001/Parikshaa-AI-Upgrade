import { Fragment, useId, type CSSProperties, type ReactNode } from "react";
import type { ScenePanel, SceneTone } from "@parikshaa/core/scene";
import { full, langOfName, langOfText, nameIn, say, short, ticks, type DrawnMark, type DrawnPanel, type DrawnPlot, type Lang } from "./scene-math";

/**
 * The four panels of a scene (scene.tsx), each drawn for the width it has: one unit of the drawing is one CSS pixel, so
 * words and lines keep their size on a phone. A tone is never colour alone: a line has its own weight or dash, a dot
 * its own filling, a bar its own hatch, a cell or a box its own edge (and a tick or a cross for good and bad).
 */

type Cells = Extract<ScenePanel, { type: "cells" }>;
type Bars = Extract<ScenePanel, { type: "bars" }>;
type Net = Extract<ScenePanel, { type: "net" }>;

/** The width of a tick's or a label's words, near enough to keep them apart. */
const wide = (text: string, px = 6.3): number => text.length * px;
const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
const r1 = (v: number): number => Math.round(v * 10) / 10;

/** A tone's sign, beside a readout and in a cell's corner: the tone without its colour. */
export function ToneSign({ tone, size = 10 }: { readonly tone: SceneTone; readonly size?: number }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg className="sc-sign" data-tone={tone} width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      {tone === "main" ? <circle cx="6" cy="6" r="4.5" fill="currentColor" />
      : tone === "second" ? <circle cx="6" cy="6" r="4" {...line} />
      : tone === "third" ? <path d="M6 1.2 10.8 6 6 10.8 1.2 6z" fill="currentColor" />
      : tone === "good" ? <path d="M1.8 6.6 4.8 9.6 10.4 2.8" {...line} />
      : tone === "bad" ? <path d="M2.4 2.4 9.6 9.6M9.6 2.4 2.4 9.6" {...line} />
      : <path d="M2 6h8" {...line} />}
    </svg>
  );
}

/**
 * The room one place of a scene keeps, worked out over every frame of every control value (`slotOf`): its height, its
 * title's longest words, a plot's left margin, a table's column, a bar's names, a net's boxes. Each frame is laid out
 * by it, never by its own content, so nothing beside or under a panel moves while the scene plays.
 */
export interface Slot {
  readonly height: number;
  /** The longest titles, which keep its lines; none when no frame has one. */
  readonly titles: readonly string[];
  /** The width of the widest heat's key beside the title; 0 when no frame has one. */
  readonly key: number;
  readonly plot: { readonly strip: boolean; readonly left: number };
  readonly cells: CellRoom;
  readonly bars: BarRoom;
  readonly net: { readonly w: number; readonly h: number; readonly left: number; readonly right: number; readonly lo: number; readonly hi: number };
}

/* ---------------- plot ---------------- */

/** Dots on one level and what crosses it, no name on the y axis: a number line, which needs no height and no y axis. */
export function isStrip(p: { readonly yLabel?: unknown; readonly y: readonly [number, number]; readonly marks: readonly DrawnMark[] }): boolean {
  if (p.yLabel !== undefined) return false;
  const levels = new Set<number>();
  for (const m of p.marks) {
    if (m.type === "dots") for (const q of m.points) levels.add(q[1]);
    else if (m.type === "line" || m.type === "area" || m.type === "arrows") return false;
    else if (m.type === "rects") { if (m.boxes.some((b) => Math.min(b[1], b[3]) > p.y[0] || Math.max(b[1], b[3]) < p.y[1])) return false; }
    else if (m.type === "segments" && m.pairs.some((s) => s[0] !== s[2] && s[1] !== s[3])) return false;
  }
  return levels.size === 1;
}

/** How a panel writes its numbers. */
const written = (plain: boolean | undefined) => (plain === true ? full : short);
const hides = (p: DrawnPlot, axis: "x" | "y"): boolean => p.hideNumbers?.includes(axis) === true;
const plotLeft = (p: DrawnPlot): number => hides(p, "y") ? 14 : clamp(Math.max(...[2, 3, 4, 5, 6].flatMap((n) => ticks(p.y[0], p.y[1], n).map((v) => wide(written(p.plain)(v), 7.3))), 10) + 12, 28, p.plain === true ? 90 : 62);
const plotRoom = (p: DrawnPlot, room: Slot["plot"], w: number) => {
  return { left: room.strip ? 14 : room.left, right: 14, top: p.yLabel === undefined ? 10 : 26, bottom: (p.xLabel === undefined ? 24 : 40) - (hides(p, "x") ? 14 : 0), w };
};

function plotHeight(p: DrawnPlot, room: Slot["plot"], w: number, share: number): number {
  const m = plotRoom(p, room, w);
  const inner = w - m.left - m.right;
  if (room.strip) return 62 + m.top + m.bottom;
  if (p.equal === true) return clamp((inner * (p.y[1] - p.y[0])) / (p.x[1] - p.x[0]), 150, 320) + m.top + m.bottom;
  return clamp(w * (share > 1 ? 0.4 : 0.52), share > 1 ? 150 : 200, 300) + m.top + m.bottom - 24;
}

interface Box { readonly x: number; readonly y: number; readonly w: number; readonly h: number }
const hits = (a: Box, b: Box): boolean => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

function Plot({ p, room, w, h, lang, uid }: { readonly p: DrawnPlot; readonly room: Slot["plot"]; readonly w: number; readonly h: number; readonly lang: Lang; readonly uid: string }) {
  const strip = room.strip;
  const m = plotRoom(p, room, w);
  let x0 = m.left;
  let x1 = w - m.right;
  let y0 = h - m.bottom;
  let y1 = m.top;
  if (p.equal === true) {
    const unit = Math.min((x1 - x0) / (p.x[1] - p.x[0]), (y0 - y1) / (p.y[1] - p.y[0]));
    const spareX = x1 - x0 - unit * (p.x[1] - p.x[0]);
    const spareY = y0 - y1 - unit * (p.y[1] - p.y[0]);
    x0 += spareX / 2;
    x1 -= spareX / 2;
    y0 -= spareY / 2;
    y1 += spareY / 2;
  }
  const X = (v: number) => r1(x0 + ((v - p.x[0]) / (p.x[1] - p.x[0])) * (x1 - x0));
  // With `yDown` the smallest value, row 0, stands at the top; the x axis stays under the drawing.
  const [yLo, yHi] = p.yDown === true ? [y1, y0] : [y0, y1];
  const Y = (v: number) => r1(yLo + ((v - p.y[0]) / (p.y[1] - p.y[0])) * (yHi - yLo));
  const say4 = written(p.plain);
  // A number's room in full may be wide: fewer of them then.
  const every = p.plain === true ? Math.max(64, wide(full(p.x[1]), 7.3) + 22) : 64;
  const tx = hides(p, "x") ? [] : ticks(p.x[0], p.x[1], clamp((x1 - x0) / every, 2, 8));
  const ty = strip || hides(p, "y") ? [] : ticks(p.y[0], p.y[1], clamp((y0 - y1) / 40, 2, 6));
  const inX = (v: number) => p.x[0] < v && v < p.x[1];
  const inY = (v: number) => p.y[0] < v && v < p.y[1];
  // Labels are put where they cover no big dot and no other label.
  const taken: Box[] = [];
  for (const k of p.marks) if (k.type === "dots" && k.big === true) for (const q of k.points) taken.push({ x: X(q[0]) - 6, y: Y(q[1]) - 6, w: 12, h: 12 });
  if (p.yLabel !== undefined) taken.push({ x: Math.max(2, x0 - m.left + 4), y: Math.max(12, y1 - 12) - 11, w: wide(nameIn(p.yLabel, lang), 6.8), h: 14 });
  const place = (cx: number, cy: number, text: string, gap: number, own?: Box): { x: number; y: number } => {
    const ww = wide(text, 6.6);
    const spots = [[cx - ww / 2, cy - gap - 13], [cx - ww / 2, cy + gap], [cx + gap, cy - 7], [cx - gap - ww, cy - 7], [cx + gap - 2, cy - gap - 11], [cx - gap - ww + 2, cy - gap - 11]] as const;
    const free = spots.find(([x, y]) => {
      const b = { x, y, w: ww, h: 13 };
      return x >= x0 - 4 && x + ww <= x1 + 10 && y >= y1 - 6 && y + 13 <= y0 + 4 && !taken.some((o) => o !== own && hits(b, o));
    }) ?? spots[0];
    const at = { x: clamp(free[0], 2, w - ww - 2), y: free[1] };
    taken.push({ ...at, w: ww, h: 13 });
    return { x: at.x + ww / 2, y: at.y + 10 };
  };
  const clip = `sc-clip-${uid}`;
  const path = (points: readonly (readonly [number, number])[]) => points.map((q, i) => `${i === 0 ? "M" : "L"}${X(q[0])} ${Y(q[1])}`).join("");
  const words: ReactNode[] = [];

  const drawMark = (k: DrawnMark, i: number): ReactNode => {
    const g = { "data-tone": k.tone, className: `sc-mk sc-${k.type}`, ...(k.alpha === undefined ? {} : { opacity: k.alpha }) };
    if (k.type === "line") return <path key={i} {...g} className={`sc-mk sc-line${k.dashed === true ? " sc-dash" : ""}`} d={path(k.points)} />;
    if (k.type === "area") {
      const first = k.points[0]!;
      const end = k.points[k.points.length - 1]!;
      return <path key={i} {...g} d={`${path(k.points)}L${X(end[0])} ${yLo}L${X(first[0])} ${yLo}Z`} />;
    }
    if (k.type === "segments")
      return <path key={i} {...g} className={`sc-mk sc-segment${k.dashed === true ? " sc-dash" : ""}`} d={k.pairs.map((s) => `M${X(s[0])} ${Y(s[1])}L${X(s[2])} ${Y(s[3])}`).join("")} />;
    if ("pairs" in k)
      return (
        <g key={i} {...g}>
          {k.pairs.map((s, j) => <Arrow key={j} x1={X(s[0])} y1={Y(s[1])} x2={X(s[2])} y2={Y(s[3])} dashed={k.dashed === true} />)}
        </g>
      );
    if (k.type === "rects") {
      k.boxes.forEach((b, j) => {
        const text = k.labels?.[j];
        if (text === undefined || text === "") return;
        const bw = Math.abs(X(b[2]) - X(b[0]));
        const bh = Math.abs(Y(b[3]) - Y(b[1]));
        const cx = (X(b[0]) + X(b[2])) / 2;
        const cy = (Y(b[1]) + Y(b[3])) / 2;
        const fits = wide(text, 6.8) <= bw - 4 && bh >= 14;
        const at = fits ? { x: cx, y: cy + 4 } : place(cx, cy - bh / 2, text, 3);
        words.push(<text key={`r${i}-${j}`} className={fits ? "sc-label sc-in" : "sc-label"} data-tone={k.tone} x={r1(at.x)} y={r1(at.y)} textAnchor="middle" opacity={k.alpha}>{text}</text>);
      });
      return (
        <g key={i} {...g}>
          {k.boxes.map((b, j) => {
            const [xa, xb] = [X(b[0]), X(b[2])].sort((q, s) => q - s) as [number, number];
            const [ya, yb] = [Y(b[1]), Y(b[3])].sort((q, s) => q - s) as [number, number];
            return <rect key={j} x={xa} y={ya} width={Math.max(xb - xa, 0.5)} height={Math.max(yb - ya, 0.5)} rx={Math.min(3, (xb - xa) / 4)} />;
          })}
        </g>
      );
    }
    if (k.type === "words") {
      const text = say(k.text, lang);
      const ww = wide(text, 6.8);
      const x = clamp(X(k.at[0]), Math.min(ww / 2 + 2, w / 2), Math.max(w - ww / 2 - 2, w / 2));
      const y = clamp(Y(k.at[1]) + 4, 11, h - 4);
      taken.push({ x: x - ww / 2, y: y - 11, w: ww, h: 14 });
      words.push(<text key={`w${i}`} className="sc-label" data-tone={k.tone} x={r1(x)} y={r1(y)} textAnchor="middle" lang={langOfText(k.text, lang)} opacity={k.alpha}>{text}</text>);
      return null;
    }
    if (k.type !== "dots") return null;
    const size = k.big === true ? 6 : k.points.length > 60 ? 2.6 : 3.8;
    k.points.forEach((q, j) => {
      const text = k.labels?.[j];
      if (text === undefined || text === "" || q[0] < p.x[0] || q[0] > p.x[1] || q[1] < p.y[0] || q[1] > p.y[1]) return;
      const own = taken.find((o) => o.w === 12 && o.x === X(q[0]) - 6 && o.y === Y(q[1]) - 6);
      const at = place(X(q[0]), Y(q[1]), text, size + 3, own);
      words.push(<text key={`d${i}-${j}`} className="sc-label" data-tone={k.tone} x={r1(at.x)} y={r1(at.y)} textAnchor="middle" opacity={k.alpha}>{text}</text>);
    });
    return (
      <g key={i} {...g} className={`sc-mk sc-dots${k.shape === "cross" ? " sc-cross" : ""}`}>
        {k.points.map((q, j) => {
          const x = X(q[0]);
          const y = Y(q[1]);
          if (k.shape === "cross") { const c = size * 0.85; return <path key={j} d={`M${r1(x - c)} ${r1(y - c)}L${r1(x + c)} ${r1(y + c)}M${r1(x + c)} ${r1(y - c)}L${r1(x - c)} ${r1(y + c)}`} />; }
          if (k.shape === "square") return <rect key={j} x={r1(x - size * 0.9)} y={r1(y - size * 0.9)} width={r1(size * 1.8)} height={r1(size * 1.8)} rx="1.5" />;
          return <circle key={j} cx={x} cy={y} r={size} />;
        })}
      </g>
    );
  };
  // Boxes and areas under lines, lines under dots, as each list has them within its kind.
  const layer = (k: DrawnMark) => (k.type === "rects" || k.type === "area" ? 0 : k.type === "dots" ? 2 : 1);
  const order = p.marks.map((k, i) => [k, i] as const).sort((a, b) => layer(a[0]) - layer(b[0]) || a[1] - b[1]);
  const marks = order.filter(([k]) => k.type !== "dots").map(([k, i]) => drawMark(k, i));
  const dots = order.filter(([k]) => k.type === "dots").map(([k, i]) => drawMark(k, i));

  return (
    <svg className="sc-svg" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <clipPath id={clip}>
        <rect x={x0 - 2} y={y1 - 2} width={x1 - x0 + 4} height={y0 - y1 + 4} />
      </clipPath>
      {/* Dots at an edge keep their whole shape. */}
      <clipPath id={`${clip}-d`}>
        <rect x={x0 - 8} y={y1 - 8} width={x1 - x0 + 16} height={y0 - y1 + 16} />
      </clipPath>
      <g className="sc-grid">
        {tx.filter(inX).map((v) => <path key={`x${v}`} d={`M${X(v)} ${y1}V${y0}`} />)}
        {ty.filter(inY).map((v) => <path key={`y${v}`} d={`M${x0} ${Y(v)}H${x1}`} />)}
      </g>
      <g className="sc-axis">
        <path d={`M${x0} ${y0}H${x1}`} />
        {strip ? null : <path d={`M${x0} ${y1}V${y0}`} />}
        {!strip && inY(0) ? <path d={`M${x0} ${Y(0)}H${x1}`} /> : null}
        {!strip && inX(0) ? <path d={`M${X(0)} ${y1}V${y0}`} /> : null}
      </g>
      <g clipPath={`url(#${clip})`}>{marks}</g>
      <g clipPath={`url(#${clip}-d)`}>{dots}</g>
      <g className="sc-ticks">
        {/* In full, the last one may be wider than the margin: it stays inside. */}
        {tx.map((v) => <text key={v} x={p.plain === true ? Math.min(X(v), r1(w - wide(full(v), 7.3) / 2 - 1)) : X(v)} y={y0 + 16} textAnchor="middle">{say4(v)}</text>)}
        {ty.map((v) => <text key={v} x={x0 - 7} y={Y(v) + 3.5} textAnchor="end">{say4(v)}</text>)}
      </g>
      {p.xLabel === undefined ? null : <text className="sc-axis-name" x={(x0 + x1) / 2} y={y0 + (hides(p, "x") ? 19 : 33)} textAnchor="middle" lang={langOfName(p.xLabel, lang)}>{nameIn(p.xLabel, lang)}</text>}
      {p.yLabel === undefined ? null : <text className="sc-axis-name" x={Math.max(2, x0 - m.left + 4)} y={Math.max(12, y1 - 12)} lang={langOfName(p.yLabel, lang)}>{nameIn(p.yLabel, lang)}</text>}
      {words}
    </svg>
  );
}

function Arrow({ x1, y1, x2, y2, dashed = false }: { readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number; readonly dashed?: boolean }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const long = Math.hypot(dx, dy);
  if (long < 2) return <circle className="sc-arrow-dot" cx={x1} cy={y1} r="2.5" />;
  const head = Math.min(9, long * 0.6);
  const ux = dx / long;
  const uy = dy / long;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const s = head * 0.48;
  return (
    <>
      <path className={dashed ? "sc-stem sc-dash" : "sc-stem"} d={`M${x1} ${y1}L${r1(bx + ux)} ${r1(by + uy)}`} />
      <path className="sc-head" d={`M${x2} ${y2}L${r1(bx - uy * s)} ${r1(by + ux * s)}L${r1(bx + uy * s)} ${r1(by - ux * s)}Z`} />
    </>
  );
}

/* ---------------- cells ---------------- */

const cellWords = (c: string | number | null): string => (c === null ? "" : typeof c === "number" ? short(c) : c);

/** The most any frame's table needs: letters in a cell, in a column's name, in a row's name, and rows. */
interface CellRoom {
  readonly longest: number;
  readonly heads: number;
  readonly names: number;
  readonly rows: number;
  /** The columns without a name that are empty in every frame: they keep two tables apart, and have no boxes. */
  readonly gaps: ReadonlySet<number>;
}
const cellsEmpty = (p: Cells, i: number): boolean => (p.colNames?.[i] ?? "") === "" && p.rows.every((row, r) => cellWords(row[i] ?? null) === "" && (p.tones?.[r]?.[i] ?? null) === null);
const most = (texts: readonly string[] | undefined): number => Math.max(...(texts ?? []).map((t) => t.length), 0);
const cellRoom = (all: readonly Cells[]): CellRoom => ({
  longest: Math.max(...all.map((p) => most(p.rows.flat().map(cellWords))), 0),
  heads: Math.max(...all.map((p) => most(p.colNames)), 0),
  names: Math.max(...all.map((p) => most(p.rowNames)), 0),
  rows: Math.max(...all.map((p) => p.rows.length), 0),
  gaps: new Set((all[0]?.rows[0] ?? []).map((_c, i) => i).filter((i) => all.every((p) => cellsEmpty(p, i)))),
});

function cellSizes(p: Cells, room: CellRoom, w: number) {
  const cols = p.rows[0]!.length;
  const names = p.rowNames === undefined ? 0 : clamp(room.names * 6.8 + 14, 24, 110);
  const space = (w - names) / cols;
  const plain = room.longest === 0;
  let font = 13;
  let need = plain ? 14 : room.longest * 7.9 + 12;
  if (need > space) {
    font = 11.5;
    need = plain ? 12 : room.longest * 7 + 8;
  }
  const cell = Math.max(need, Math.min(space, plain ? 34 : 64), Math.min(space, room.heads * 6.8 + 8));
  const high = plain ? clamp(cell, 14, 30) : room.rows > 8 ? 28 : 34;
  return { cell, high, names, font, total: names + cell * cols };
}

const cellsHeight = (p: Cells, room: CellRoom, w: number): number => {
  const s = cellSizes(p, room, w);
  return p.rows.length * s.high + (p.colNames === undefined ? 0 : 24) + (s.total > w + 1 ? 14 : 0) + 4;
};

/** How far a value is into its range: `p` 0 to 1, and which side of zero when the range crosses it. */
function heatOf(value: string | number | null, heat: readonly [number, number] | undefined): { readonly p: number; readonly low: boolean } | null {
  if (heat === undefined || value === null || value === "") return null;
  const v = typeof value === "number" ? value : Number(value.replace("−", "-").replace("%", ""));
  if (!Number.isFinite(v)) return null;
  const [lo, hi] = heat;
  if (lo < 0 && hi > 0) return { p: clamp(v >= 0 ? v / hi : v / lo, 0, 1), low: v < 0 };
  return { p: clamp((v - lo) / (hi - lo), 0, 1), low: false };
}

function CellsPanel({ p, room, w, title, words }: { readonly p: Cells; readonly room: CellRoom; readonly w: number; readonly title: string; readonly words: { readonly scrolls: string } }) {
  const s = cellSizes(p, room, w);
  const scrolls = s.total > w + 1;
  const plain = room.longest === 0;
  return (
    <div className="sc-cells" style={{ "--cw": `${r1(s.cell)}px`, "--ch": `${s.high}px`, "--cf": `${s.font}px`, "--cn": `${s.names}px` } as CSSProperties} {...(scrolls ? { tabIndex: 0, role: "region", "aria-label": `${title} ${words.scrolls}`.trim() } : {})}>
      <table className={plain ? "sc-plain" : undefined} style={{ width: s.total }}>
        {title === "" ? null : <caption className="sc-sr">{title}</caption>}
        {p.colNames === undefined ? null : (
          <thead>
            <tr>
              {p.rowNames === undefined ? null : <td />}
              {p.colNames.map((n, i) => <th key={i} scope="col">{n}</th>)}
            </tr>
          </thead>
        )}
        <tbody>
          {p.rows.map((row, r) => (
            <tr key={r}>
              {p.rowNames === undefined ? null : <th scope="row">{p.rowNames[r]}</th>}
              {row.map((c, i) => {
                const tone = p.tones?.[r]?.[i] ?? null;
                const heat = tone === null ? heatOf(c, p.heat) : null;
                return (
                  <td
                    key={i}
                    className={`sc-cell${!plain && room.gaps.has(i) ? " sc-gap" : c === null ? " sc-none" : ""}${heat === null ? "" : " sc-heat"}`}
                    data-tone={tone ?? (heat?.low === true ? "second" : heat === null ? undefined : "main")}
                    data-toned={tone === null ? undefined : ""}
                    style={heat === null ? undefined : ({ "--p": `${Math.round(heat.p * 100)}` } as CSSProperties)}
                  >
                    {cellWords(c)}
                    {tone === "good" || tone === "bad" ? <ToneSign tone={tone} size={8} /> : null}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- bars ---------------- */

/** A bar's value: three digits, as its length shows no more. */
const tall = (v: number): string => short(Number(v.toPrecision(Math.abs(v) >= 1000 ? 4 : 3)));
/** What a bar says: the writer's own words for it, else its number; nothing for one not known yet. */
const barWords = (p: Bars, i: number): string => {
  const v = p.values[i];
  return v === null || v === undefined ? "" : p.shown?.[i] !== undefined && p.shown[i] !== "" ? p.shown[i].replace(/^-(?=[\d.])/, "−") : p.plain === true ? full(v) : tall(v);
};
/** The widest name and value of any frame's bars, and whether they all have room to stand. */
interface BarRoom {
  readonly up: boolean;
  readonly names: number;
  readonly values: number;
}
const ROW = 28;
const barRoom = (all: readonly Bars[], w: number): BarRoom => {
  const names = Math.max(...all.flatMap((p) => p.names.map((n) => wide(n, 6.8))), 0);
  const values = Math.max(...all.flatMap((p) => p.values.map((_v, i) => wide(barWords(p, i), 7.3))), 0);
  return { up: all.every((p) => (w - 24) / p.values.length >= Math.max(30, names + 6, values + 4)), names: clamp(names + 10, 20, w * 0.36), values: values + 8 };
};
const barsHeight = (p: Bars, room: BarRoom, w: number, share: number): number => (room.up ? clamp(w * 0.4, 150, share > 1 ? 180 : 230) : p.values.length * ROW + 8);

function BarsPanel({ p, room, w, h, uid }: { readonly p: Bars; readonly room: BarRoom; readonly w: number; readonly h: number; readonly uid: string }) {
  const [lo, hi] = p.range;
  const base = clamp(0, lo, hi);
  const { up, names, values } = room;
  const from = up ? h - 24 : names;
  const to = up ? 18 : w - values;
  const at = (v: number) => from + ((clamp(v, lo, hi) - lo) / (hi - lo)) * (to - from);
  const zero = at(base);
  const step = up ? (w - 16) / p.values.length : ROW;
  const thick = up ? Math.min(step * 0.66, 56) : 17;
  return (
    <svg className="sc-svg" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <Hatches uid={uid} />
      <g className="sc-axis">
        <path d={up ? `M8 ${r1(zero)}H${w - 8}` : `M${r1(zero)} 2V${h - 4}`} />
      </g>
      {p.values.map((v, i) => {
        const tone = p.tones?.[i] ?? "main";
        const mid = up ? 8 + step * (i + 0.5) : 4 + step * (i + 0.5);
        // Not known yet: its name, and an empty place where the bar will stand.
        if (v === null)
          return (
            <g key={i} className="sc-bar sc-bar-none">
              {up ? <path d={`M${r1(mid - thick / 2)} ${r1(zero)}v-10M${r1(mid + thick / 2)} ${r1(zero)}v-10`} /> : <path d={`M${r1(zero)} ${r1(mid - thick / 2)}h10M${r1(zero)} ${r1(mid + thick / 2)}h10`} />}
              {up ? <text className="sc-name" x={r1(mid)} y={h - 7} textAnchor="middle">{p.names[i]}</text> : <text className="sc-name" x={names - 8} y={mid + 4} textAnchor="end">{p.names[i]}</text>}
            </g>
          );
        const end = at(v);
        const box = up ? { x: mid - thick / 2, y: Math.min(end, zero), width: thick, height: Math.max(Math.abs(end - zero), 1) } : { x: Math.min(end, zero), y: mid - thick / 2, width: Math.max(Math.abs(end - zero), 1), height: thick };
        const shape = { x: r1(box.x), y: r1(box.y), width: r1(box.width), height: r1(box.height), rx: Math.min(4, box.width / 2, box.height / 2) };
        return (
          <g key={i} className="sc-bar" data-tone={tone}>
            <rect className="sc-bar-fill" {...shape} />
            {tone === "second" || tone === "third" || tone === "bad" ? <rect className="sc-bar-hatch" {...shape} fill={`url(#sc-${tone}-${uid})`} /> : null}
            {up ? (
              <>
                <text className="sc-value" x={r1(mid)} y={r1(v < base ? Math.max(end, zero) + 13 : Math.min(end, zero) - 5)} textAnchor="middle">{barWords(p, i)}</text>
                <text className="sc-name" x={r1(mid)} y={h - 7} textAnchor="middle">{p.names[i]}</text>
              </>
            ) : (
              <>
                <text className="sc-name" x={names - 8} y={mid + 4} textAnchor="end">{p.names[i]}</text>
                <text className="sc-value" x={r1(Math.max(end, zero) + 6)} y={mid + 4}>{barWords(p, i)}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** The hatch a bar's tone has over its colour. */
function Hatches({ uid }: { readonly uid: string }) {
  return (
    <defs className="sc-hatch">
      <pattern id={`sc-second-${uid}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" /></pattern>
      <pattern id={`sc-third-${uid}`} width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.2" /></pattern>
      <pattern id={`sc-bad-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8M0 0H8" /></pattern>
    </defs>
  );
}

/* ---------------- net ---------------- */

const NODE_H = 32;
const nodeWide = (text: string): number => Math.max(34, wide(text, 6.9) + 18);

/** The room a net needs, so that boxes on a line and lines of boxes do not touch, its boxes from `lo` to `hi`. */
function netNeeds(p: Net, w: number, sides: number, lo: number, hi: number): { readonly w: number; readonly h: number } {
  let needW = w;
  let needH = clamp(w * 0.5, 170, 260);
  for (const [i, a] of p.nodes.entries())
    for (const b of p.nodes.slice(i + 1)) {
      const dx = Math.abs(a.x - b.x) / (hi - lo);
      const dy = Math.abs(a.y - b.y);
      const half = (nodeWide(a.text) + nodeWide(b.text)) / 2;
      if (dx >= dy && dx > 0.02 && dy * 260 < NODE_H + 4) needW = Math.max(needW, (half + 14) / dx + sides);
      else if (dy > 0.02 && dx * needW < half) needH = Math.max(needH, (NODE_H + 14) / dy + NODE_H + 16);
    }
  return { w: Math.min(needW, Math.max(w, 960)), h: Math.min(needH, 460) };
}
/** One that fits stands where its writer put it; one that does not first spreads over the whole width, then shrinks a little, then scrolls. */
const netRoom = (all: readonly Net[], w: number): Slot["net"] => {
  const nodes = all.flatMap((p) => p.nodes);
  /** Half the widest box within `reach` of a place, which its edge of the drawing keeps free. */
  const beside = (x: number, reach: number) => Math.max(0, ...nodes.filter((n) => Math.abs(n.x - x) <= reach).map((n) => nodeWide(n.text))) / 2 + 4;
  const room = (lo: number, hi: number, reach: number) => {
    const left = beside(lo, reach);
    const right = beside(hi, reach);
    const needs = all.map((p) => netNeeds(p, w, left + right, lo, hi));
    return { w: Math.max(w, ...needs.map((n) => n.w)), h: Math.max(0, ...needs.map((n) => n.h)), left, right, lo, hi };
  };
  const asWritten = room(0, 1, 1);
  const lo = Math.min(...nodes.map((n) => n.x));
  const hi = Math.max(...nodes.map((n) => n.x));
  return asWritten.w > w && hi - lo > 0.2 ? room(lo, hi, (hi - lo) / 6) : asWritten;
};

/** Whether a net scrolls: one a little too wide is drawn smaller instead, its words still 11 px. */
const netScrolls = (room: Slot["net"], w: number): boolean => room.w * 0.85 > w;

function NetPanel({ p, room: s, w, title, words }: { readonly p: Net; readonly room: Slot["net"]; readonly w: number; readonly title: string; readonly words: { readonly scrolls: string } }) {
  const at = new Map(p.nodes.map((n) => [n.id, { x: s.left + ((n.x - s.lo) / (s.hi - s.lo)) * (s.w - s.left - s.right), y: NODE_H / 2 + 6 + n.y * (s.h - NODE_H - 12), w: nodeWide(n.text) }]));
  type Spot = { x: number; y: number; w: number };
  /** Where the line from a box's middle to a point leaves the box. */
  const leave = (n: Spot, x: number, y: number, gap: number) => {
    const dx = x - n.x;
    const dy = y - n.y;
    const k = Math.min((n.w / 2 + gap) / Math.max(Math.abs(dx), 0.001), (NODE_H / 2 + gap) / Math.max(Math.abs(dy), 0.001), 1);
    return { x: n.x + dx * k, y: n.y + dy * k };
  };
  const both = new Set(p.edges.map((e) => `${e.from}\n${e.to}`));
  const drawing = (
    <svg className="sc-svg" width={netScrolls(s, w) ? s.w : w} height={s.h} viewBox={`0 0 ${r1(s.w)} ${s.h}`} aria-hidden="true" focusable="false">
      {p.edges.map((e, i) => {
        const a = at.get(e.from)!;
        const b = at.get(e.to)!;
        const long = Math.hypot(b.x - a.x, b.y - a.y);
        if (e.from === e.to || long < 1) {
          const x = a.x + a.w / 2 - 8;
          return <g key={i} className="sc-edge" data-tone={e.tone ?? "mute"}><path className="sc-stem" d={`M${r1(x - 10)} ${r1(a.y - 16)}c-4 -20 30 -20 18 4`} /></g>;
        }
        const nx = -(b.y - a.y) / long;
        const ny = (b.x - a.x) / long;
        // A box on the way is gone round; two lines the other way about are kept apart.
        const inWay = p.nodes.some((n) => {
          if (n.id === e.from || n.id === e.to) return false;
          const o = at.get(n.id)!;
          const k = ((o.x - a.x) * (b.x - a.x) + (o.y - a.y) * (b.y - a.y)) / (long * long);
          return k > 0.08 && k < 0.92 && Math.abs((o.x - a.x) * nx + (o.y - a.y) * ny) < NODE_H / 2 + 2;
        });
        const bow = inWay ? Math.min(56, long * 0.24 + 22) * (a.y > s.h / 2 ? Math.sign(ny || 1) : -Math.sign(ny || 1)) : both.has(`${e.to}\n${e.from}`) ? 14 : 0;
        const cx = (a.x + b.x) / 2 + nx * bow;
        const cy = clamp((a.y + b.y) / 2 + ny * bow, 4, s.h - 4);
        const start = leave(a, cx, cy, 1);
        const end = leave(b, cx, cy, p.arrows === false ? 1 : 3);
        const back = Math.hypot(end.x - cx, end.y - cy) || 1;
        const ux = (end.x - cx) / back;
        const uy = (end.y - cy) / back;
        const tip = `M${r1(end.x)} ${r1(end.y)}L${r1(end.x - ux * 8 - uy * 4)} ${r1(end.y - uy * 8 + ux * 4)}L${r1(end.x - ux * 8 + uy * 4)} ${r1(end.y - uy * 8 - ux * 4)}Z`;
        return (
          <g key={i} className="sc-edge" data-tone={e.tone ?? "mute"}>
            <path className="sc-stem" d={`M${r1(start.x)} ${r1(start.y)}Q${r1(cx)} ${r1(cy)} ${r1(end.x - ux * (p.arrows === false ? 0 : 6))} ${r1(end.y - uy * (p.arrows === false ? 0 : 6))}`} />
            {p.arrows === false ? null : <path className="sc-head" d={tip} />}
          </g>
        );
      })}
      {p.nodes.map((n) => {
        const o = at.get(n.id)!;
        return (
          <g key={n.id} className="sc-node" data-tone={n.tone} transform={`translate(${r1(o.x)} ${r1(o.y)})`}>
            <rect x={-o.w / 2} y={-NODE_H / 2} width={o.w} height={NODE_H} rx="9" />
            <text y="4.5" textAnchor="middle">{n.text}</text>
            {n.tone === "good" || n.tone === "bad" ? <g transform={`translate(${o.w / 2 - 9} ${-NODE_H / 2 - 5})`}><circle className="sc-node-sign" cx="5" cy="5" r="7" /><ToneSign tone={n.tone} size={10} /></g> : null}
          </g>
        );
      })}
      {/* An edge's words last, and off its middle, so no line crosses them and two that cross keep both. */}
      {p.edges.map((e, i) => {
        if (e.text === undefined || e.text === "") return null;
        const a = at.get(e.from)!;
        const b = at.get(e.to)!;
        const k = p.edges.filter((x) => x.to === e.to).length > 1 ? 0.36 : 0.5;
        return <text key={i} className="sc-label sc-edge-t" data-tone={e.tone ?? "mute"} x={r1(a.x + (b.x - a.x) * k)} y={r1(a.y + (b.y - a.y) * k + 4)} textAnchor="middle">{e.text}</text>;
      })}
    </svg>
  );
  return netScrolls(s, w) ? <div className="sc-scroll" tabIndex={0} role="region" aria-label={`${title} ${words.scrolls}`.trim()}>{drawing}</div> : drawing;
}

/* ---------------- a panel, and the room it keeps ---------------- */

/** What a scene's `k`th place needs at `w` px, over all the panels it ever holds; `share` is how many are stacked. */
export function slotOf(all: readonly DrawnPanel[], w: number, share: number, lang: Lang): Slot {
  const of = <T extends DrawnPanel["type"]>(type: T) => all.filter((p): p is Extract<DrawnPanel, { type: T }> => p.type === type);
  const plots = of("plot");
  const plot = { strip: plots.length > 0 && plots.every(isStrip), left: Math.max(0, ...plots.map(plotLeft)) };
  const cells = cellRoom(of("cells"));
  const bars = barRoom(of("bars"), w);
  const net = netRoom(of("net"), w);
  const height = Math.max(
    0,
    ...all.map((p) => (p.type === "plot" ? plotHeight(p, plot, w, share) : p.type === "cells" ? cellsHeight(p, cells, w) : p.type === "bars" ? barsHeight(p, bars, w, share) : net.h + (netScrolls(net, w) ? 14 : 0))),
  );
  const titles = [...new Set(all.map((p) => say(p.title, lang)))].filter((t) => t !== "").sort((a, b) => b.length - a.length).slice(0, 8);
  return { height: Math.ceil(height), titles, key: Math.max(0, ...of("cells").map((p) => (p.heat === undefined ? 0 : Math.ceil(wide(short(p.heat[0]) + short(p.heat[1]), 7.4)) + 68))), plot, cells, bars, net };
}

/** One place's panel, or nothing in a frame that has none there: the place keeps its room. */
export function Panel({ p, slot, w, h, lang, words }: { readonly p: DrawnPanel | undefined; readonly slot: Slot; readonly w: number; readonly h: number; readonly lang: Lang; readonly words: { readonly scrolls: string } }) {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const title = say(p?.title, lang);
  return (
    <Fragment>
      {slot.titles.length === 0 && slot.key === 0 ? null : (
        <div className="sc-panel-h">
          <span className="sc-panel-t" lang={langOfText(p?.title, lang)}>
            {slot.titles.map((t) => <span key={t} className="sc-room" aria-hidden="true">{t}</span>)}
            <span>{title}</span>
          </span>
          {slot.key === 0 ? null : (
            <span className={p?.type === "cells" && p.heat !== undefined && p.heat[0] < 0 && p.heat[1] > 0 ? "sc-key sc-key-two" : "sc-key"} style={{ width: slot.key }} aria-hidden="true">
              {p?.type === "cells" && p.heat !== undefined ? (
                <>
                  {short(p.heat[0])}
                  <i />
                  {short(p.heat[1])}
                </>
              ) : null}
            </span>
          )}
        </div>
      )}
      <div className="sc-draw" style={{ height: h }}>
        {p === undefined ? null : p.type === "plot" ? <Plot p={p} room={slot.plot} w={w} h={h} lang={lang} uid={uid} /> : p.type === "bars" ? <BarsPanel p={p} room={slot.bars} w={w} h={h} uid={uid} /> : p.type === "cells" ? <CellsPanel p={p} room={slot.cells} w={w} title={title} words={words} /> : <NetPanel p={p} room={slot.net} w={w} title={title} words={words} />}
      </div>
    </Fragment>
  );
}
