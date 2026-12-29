import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowShape, BOX, BoxShape, EMPTY, HIGH, LineShape, WIDE, type Drawing } from "@parikshaa/brand/drawing";
import { Button } from "../hire/kit.tsx";
import { cx } from "./room-kit.tsx";
import "./drawing-pad.css";

/**
 * The drawing side of the canvas in an AI interview (mock `ai-room`): boxes with words, arrows between them, and a pen.
 * Everything but the pen works from the keyboard: a box is added by its button, moved with the arrow keys, removed with
 * Delete, and joined to another by choosing the two.
 */

type Tool = "move" | "arrow" | "pen";
const MOST = { boxes: 30, arrows: 60, lines: 200, points: 4_000 } as const;
const HELP: Readonly<Record<Tool, string>> = {
  move: "Drag a box, or choose it and use the arrow keys. Delete removes it.",
  arrow: "Choose the box the arrow leaves, then the one it goes to.",
  pen: "Draw by hand with the mouse or your finger.",
};
const inside = (v: number, most: number) => Math.round(Math.min(Math.max(v, 0), most));

export default function DrawingPad({ drawing, disabled, onDrawing }: { readonly drawing: Drawing | null; readonly disabled: boolean; readonly onDrawing: (drawing: Drawing | null) => void }) {
  const d = drawing ?? EMPTY;
  const [tool, setTool] = useState<Tool>("move");
  const [at, setAt] = useState<number | null>(null);
  const [line, setLine] = useState<readonly number[] | null>(null);
  const [said, setSaid] = useState("");
  const past = useRef<(Drawing | null)[]>([]);
  const held = useRef<{ readonly i: number; moved: boolean; readonly dx: number; readonly dy: number } | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const words = useRef<HTMLInputElement>(null);
  const help = useId();

  /** `step`: one that Undo takes back; the many of a drag or of typing are one. */
  const change = (next: Drawing, step = true) => {
    if (step) past.current = [...past.current.slice(-49), drawing];
    onDrawing(next.boxes.length === 0 && next.lines.length === 0 ? null : next);
  };
  const undo = () => {
    const before = past.current.pop();
    if (before === undefined) return;
    onDrawing(before);
    setAt(null);
    setSaid("Undone");
  };

  const add = () => {
    // The first free place, row by row.
    const n = Array.from({ length: 12 }, (_, i) => i).find((i) => !d.boxes.some((b) => Math.abs(b.x - (40 + (i % 4) * 190)) < 90 && Math.abs(b.y - (50 + Math.floor(i / 4) * 130)) < 60)) ?? d.boxes.length % 12;
    change({ ...d, boxes: [...d.boxes, { x: 40 + (n % 4) * 190, y: 50 + Math.floor(n / 4) * 130, text: "" }] });
    setTool("move");
    setAt(d.boxes.length);
    requestAnimationFrame(() => words.current?.focus());
  };
  const put = (i: number, part: Partial<Drawing["boxes"][number]>, step = true) => change({ ...d, boxes: d.boxes.map((b, x) => (x === i ? { ...b, ...part } : b)) }, step);
  const remove = (i: number) => {
    const moved = (n: number) => (n > i ? n - 1 : n);
    change({ ...d, boxes: d.boxes.filter((_, x) => x !== i), arrows: d.arrows.filter((a) => a.from !== i && a.to !== i).map((a) => ({ from: moved(a.from), to: moved(a.to) })) });
    setAt(null);
    setSaid("Box removed");
  };
  const choose = (i: number) => {
    if (tool !== "arrow" || at === null || at === i) return setAt(i);
    if (d.arrows.length < MOST.arrows && !d.arrows.some((a) => a.from === at && a.to === i)) {
      change({ ...d, arrows: [...d.arrows, { from: at, to: i }] });
      setSaid(`Arrow from ${nameOf(at)} to ${nameOf(i)}`);
    }
    setAt(null);
  };
  const nameOf = (i: number) => d.boxes[i]!.text.trim() || `box ${i + 1}`;

  const spot = (event: PointerEvent): readonly [number, number] => {
    const r = svg.current!.getBoundingClientRect();
    return [((event.clientX - r.left) / (r.width || WIDE)) * WIDE, ((event.clientY - r.top) / (r.height || HIGH)) * HIGH];
  };
  /** Followed outside the drawing too; a finger lifted already cannot be. */
  const hold = (pointer: number) => {
    try {
      svg.current?.setPointerCapture?.(pointer);
    } catch {
      // It ends at the edge then.
    }
  };
  const down = (event: PointerEvent<SVGSVGElement>) => {
    if (disabled || tool !== "pen" || d.lines.length >= MOST.lines) return;
    hold(event.pointerId);
    const [x, y] = spot(event);
    setLine([inside(x, WIDE), inside(y, HIGH)]);
  };
  const move = (event: PointerEvent<SVGSVGElement>) => {
    const [x, y] = spot(event);
    if (line !== null) {
      const [px, py] = line.slice(-2) as [number, number];
      if (Math.hypot(x - px, y - py) >= 4 && line.length < MOST.points) setLine([...line, inside(x, WIDE), inside(y, HIGH)]);
    } else if (held.current !== null) {
      const { i, dx, dy, moved } = held.current;
      held.current.moved = true;
      put(i, { x: inside(x - dx, WIDE - BOX.w), y: inside(y - dy, HIGH - BOX.h) }, !moved);
    }
  };
  const up = () => {
    held.current = null;
    if (line === null) return;
    change({ ...d, lines: [...d.lines, line] });
    setLine(null);
  };
  const grab = (event: PointerEvent<SVGGElement>, i: number) => {
    if (disabled || tool === "pen") return;
    choose(i);
    if (tool !== "move") return;
    const [x, y] = spot(event);
    held.current = { i, moved: false, dx: x - d.boxes[i]!.x, dy: y - d.boxes[i]!.y };
    hold(event.pointerId);
  };
  const key = (event: KeyboardEvent, i: number) => {
    if (disabled) return;
    const by = ({ ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] } as Record<string, readonly [number, number]>)[event.key];
    if (by !== undefined) put(i, { x: inside(d.boxes[i]!.x + by[0], WIDE - BOX.w), y: inside(d.boxes[i]!.y + by[1], HIGH - BOX.h) });
    else if (event.key === "Enter" || event.key === " ") choose(i);
    else if (event.key === "Delete" || event.key === "Backspace") remove(i);
    else return;
    event.preventDefault();
  };
  const box = at === null ? undefined : d.boxes[at];

  return (
    <div className="hr-pad">
      <div className="hr-tools" role="toolbar" aria-label="Drawing">
        <Button size="s" disabled={disabled || d.boxes.length >= MOST.boxes} onClick={add}>
          Add a box
        </Button>
        {(["move", "arrow", "pen"] as const).map((t) => (
          <Button key={t} size="s" aria-pressed={tool === t} disabled={disabled} onClick={() => (setTool(t), setAt(null))}>
            {t === "move" ? "Move" : t === "arrow" ? "Arrow" : "Pen"}
          </Button>
        ))}
        <span className="hj-grow" />
        <Button size="s" disabled={disabled || past.current.length === 0} onClick={undo}>
          Undo
        </Button>
        <Button size="s" disabled={disabled || drawing === null} onClick={() => (change(EMPTY), setAt(null), setSaid("Cleared"))}>
          Clear
        </Button>
      </div>
      <div className="hr-page">
        <svg ref={svg} className={cx("dw hr-drawing", `hr-with-${tool}`)} viewBox={`0 0 ${WIDE} ${HIGH}`} role="group" aria-label="Your drawing" aria-describedby={help} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          {[...d.lines, ...(line === null ? [] : [line])].map((points, i) => (
            <LineShape key={i} points={points} />
          ))}
          {d.arrows.map((a, i) => (
            <ArrowShape key={i} from={d.boxes[a.from]!} to={d.boxes[a.to]!} />
          ))}
          {d.boxes.map((b, i) => (
            <g key={i} role="button" tabIndex={disabled ? -1 : 0} aria-pressed={at === i} aria-label={nameOf(i)} onPointerDown={(event) => grab(event, i)} onKeyDown={(event) => key(event, i)}>
              <BoxShape box={b} />
            </g>
          ))}
        </svg>
      </div>
      <div className="hr-box-words">
        {box === undefined || at === null || tool !== "move" ? (
          <p id={help} className="hj-mut">
            {d.boxes.length === 0 && tool !== "pen" ? "Add a box to begin, or take the pen." : HELP[tool]}
          </p>
        ) : (
          <>
            <label>
              <span>Words in the box</span>
              <input ref={words} value={box.text} maxLength={80} disabled={disabled} autoComplete="off" onChange={(event) => put(at, { text: event.target.value }, false)} />
            </label>
            <Button size="s" disabled={disabled} onClick={() => remove(at)}>
              Remove
            </Button>
          </>
        )}
        <span className="hj-vh" role="status">
          {said}
        </span>
      </div>
    </div>
  );
}
