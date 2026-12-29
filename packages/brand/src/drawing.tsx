import { memo } from "react";
import "./drawing.css";

/**
 * A drawing made with an answer in an AI interview (docs/HIRE-V2.md §10 B25; mock `ai-room`): boxes with words, arrows
 * between them, and lines by hand. Kept as these and drawn from them, for the candidate's page and the console's alike.
 */

export interface Drawing {
  readonly boxes: readonly { readonly x: number; readonly y: number; readonly text: string }[];
  /** From one box to another, by their places in `boxes`. */
  readonly arrows: readonly { readonly from: number; readonly to: number }[];
  /** Each `x, y, x, y, …`. */
  readonly lines: readonly (readonly number[])[];
}
export const EMPTY: Drawing = { boxes: [], arrows: [], lines: [] };
export const isEmpty = (d: Drawing): boolean => d.boxes.length === 0 && d.lines.length === 0;

export const WIDE = 800;
export const HIGH = 450;
export const BOX = { w: 150, h: 64 } as const;
const PER_LINE = 19;

/** The words in lines that fit the box: three at most. */
function wrapped(text: string): readonly string[] {
  const lines: string[] = [];
  for (const word of text.trim().split(/\s+/)) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= PER_LINE) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word.length > PER_LINE ? `${word.slice(0, PER_LINE - 1)}…` : word);
  }
  return lines.length <= 3 ? lines : [...lines.slice(0, 2), `${lines[2]!.slice(0, PER_LINE - 1)}…`];
}

/** Where the line between two boxes' middles leaves the first one. */
function edge(from: Drawing["boxes"][number], to: Drawing["boxes"][number]): readonly [number, number] {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const part = Math.min(dx === 0 ? Infinity : (BOX.w / 2 + 4) / Math.abs(dx), dy === 0 ? Infinity : (BOX.h / 2 + 4) / Math.abs(dy), 0.5);
  return [from.x + BOX.w / 2 + dx * part, from.y + BOX.h / 2 + dy * part];
}

export function ArrowShape({ from, to }: { readonly from: Drawing["boxes"][number]; readonly to: Drawing["boxes"][number] }) {
  const [x1, y1] = edge(from, to);
  const [x2, y2] = edge(to, from);
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (turn: number) => `${x2 - 11 * Math.cos(angle + turn)} ${y2 - 11 * Math.sin(angle + turn)}`;
  return <path className="dw-arrow" d={`M${x1} ${y1}L${x2} ${y2}M${head(0.45)}L${x2} ${y2}L${head(-0.45)}`} />;
}

export function BoxShape({ box }: { readonly box: Drawing["boxes"][number] }) {
  const lines = wrapped(box.text);
  return (
    <>
      <rect className="dw-box" x={box.x} y={box.y} width={BOX.w} height={BOX.h} rx={10} />
      {lines.map((line, i) => (
        <text key={i} className="dw-words" x={box.x + BOX.w / 2} y={box.y + BOX.h / 2 + 5 + (i - (lines.length - 1) / 2) * 18}>
          {line}
        </text>
      ))}
    </>
  );
}

export const LineShape = ({ points }: { readonly points: readonly number[] }) => (
  <path className="dw-line" d={points.reduce((d, v, i) => (i % 2 === 0 ? `${d}${i === 0 ? "M" : "L"}${v}` : `${d} ${v}`), "") + (points.length === 2 ? "h0.1" : "")} />
);

/** What is in it, for those who hear the page. */
export function described(d: Drawing): string {
  const name = (i: number) => d.boxes[i]?.text.trim() || `box ${i + 1}`;
  return [
    d.boxes.length === 0 ? null : `boxes: ${d.boxes.map((_, i) => name(i)).join(", ")}`,
    d.arrows.length === 0 ? null : `arrows: ${d.arrows.map((a) => `${name(a.from)} to ${name(a.to)}`).join(", ")}`,
    d.lines.length === 0 ? null : `${d.lines.length} ${d.lines.length === 1 ? "line" : "lines"} by hand`,
  ]
    .filter((part) => part !== null)
    .join("; ");
}

/** As it was drawn, to look at. Taken from React itself (`memo`), or a file with nothing else of it cuts the sites' first one in pieces. */
export default memo(function Picture({ drawing, label = "A drawing" }: { readonly drawing: Drawing; readonly label?: string }) {
  return (
    <svg className="dw" viewBox={`0 0 ${WIDE} ${HIGH}`} role="img" aria-label={`${label}. ${described(drawing)}`}>
      {drawing.lines.map((points, i) => (
        <LineShape key={i} points={points} />
      ))}
      {drawing.arrows.map((a, i) => {
        const from = drawing.boxes[a.from];
        const to = drawing.boxes[a.to];
        return from === undefined || to === undefined ? null : <ArrowShape key={i} from={from} to={to} />;
      })}
      {drawing.boxes.map((box, i) => (
        <BoxShape key={i} box={box} />
      ))}
    </svg>
  );
});
