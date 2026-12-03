import {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  VISUAL_CODE_LANGS,
  VISUAL_CODE_NAMES,
  VISUAL_GEOMETRY as G,
  VISUAL_LIMITS,
  cellAt,
  cellChars,
  cellText,
  countFrameElements,
  describeFrame,
  drawsOnStage,
  guardVisualDoc,
  hasHinglish,
  labelFit,
  labelLines,
  markedText,
  pickText,
  pointerMarks,
  printedAt,
  valueText,
  varsText,
  wrapChars,
  type VisualBox,
  type VisualCellState,
  type VisualCodeLang,
  type VisualDoc,
  type VisualFrame,
  type VisualItem,
  type VisualLang,
  type VisualLayer,
  type VisualLayerState,
  type VisualTone,
  type VisualWords,
} from "@parikshaa/core/visual";
import { Seg, useMedia } from "./kit";
import { Dialog } from "./ui";

/**
 * The dry-run player (docs/learn/launch/F2-dryrun.md §3.7.1, amendments F2-A6
 * and F2-A7; PLAN P15), ported from the mock's `DryRun` (docs/learn/mock-v3/
 * app/src/ui/dryrun.tsx) to every layer the content uses: the paper grid, seeded
 * wobbly boxes that do not shake between frames, Kalam for words inside the
 * drawing, mono for values and indexes. One look for a cell's state on every
 * layer: active = marker hatch, thick ink and ▲; compare = dashed pen; done =
 * tick-soft and ✓; muted = sunk with a grey hatch. Every state also has a shape
 * or a word, never colour alone.
 *
 * The doc is guarded again here (`guardVisualDoc`): one that fails shows its
 * alt text only. Every word comes in through `words` (English by default, as
 * the kit does); captions, labels and the alt come in the doc in English and
 * Hinglish. Styles are in `dryrun.css`, which needs `tokens.css`, `learn.css`
 * and `kit.css` first. No language inside, no router, no fetch.
 *
 * A doc of one frame, or `still`, is a picture, not a player (an editorial's
 * example, STAGING-FINISH §6.1): the drawing, its caption and its words for a
 * screen reader, and no controls. `DryStage` is one frame's drawing alone (the
 * reviewer's contact sheet).
 *
 * Motion: only the elements a step changed move, at most 24 of them; the rest
 * snap. Above 150 drawn elements, on a small device, or when the reader asked
 * for reduced motion, nothing moves at all. Autoplay never starts by itself
 * (WCAG 2.2.2) and stops at the end, on any manual step, when the tab hides and
 * when the player leaves the screen. A manual step is announced; autoplay is
 * silent.
 */

/** The player's words; `VisualWords` builds the screen reader's sentence (`describeFrame`). */
export interface DryRunWords extends VisualWords {
  /** `aria-roledescription` of the figure. */
  readonly roledescription: string;
  /** The figure's name when the doc has no title. */
  readonly title: string;
  /** The step pill: "Step 4 / 11". */
  readonly step: string;
  readonly first: string;
  readonly prev: string;
  readonly play: string;
  readonly pause: string;
  readonly again: string;
  readonly next: string;
  readonly last: string;
  readonly speed: string;
  readonly captionLang: string;
  /** The caption language choices: short on the button, long as its name. */
  readonly langs: Readonly<Record<VisualLang, { readonly short: string; readonly long: string }>>;
  readonly table: string;
  readonly tableLabel: string;
  readonly columns: { readonly step: string; readonly what: string; readonly vars: string; readonly marked: string; readonly printed: string };
  readonly code: string;
  readonly line: string;
  /** "This step runs line 7". */
  readonly runsLine: (line: number) => string;
  /** The code box's name: "C++ code". */
  readonly codeOf: (language: string) => string;
  readonly expand: string;
  readonly close: string;
  readonly variables: string;
  readonly drawingScrolls: string;
  readonly scrollHint: string;
  /** Instead of a doc that cannot be trusted, when it has no alt text either. */
  readonly unavailable: string;
  /** "+3 more" below a stack or map drawn in part, "3 earlier lines" above printed output. */
  readonly more: (n: number) => string;
  readonly earlier: (n: number) => string;
  /** Words drawn on the stage, in the caption's language. */
  readonly drawing: Readonly<Record<VisualLang, { readonly top: string; readonly empty: string; readonly front: string }>>;
}

export const DRY_RUN_WORDS: DryRunWords = {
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
  roledescription: "dry run",
  title: "Dry run",
  step: "Step",
  first: "First step",
  prev: "Previous step",
  play: "Play",
  pause: "Pause",
  again: "Again",
  next: "Next step",
  last: "Last step",
  speed: "Speed",
  captionLang: "Caption language",
  langs: { en: { short: "EN", long: "English" }, "hi-Latn": { short: "HG", long: "Hinglish" } },
  table: "Table",
  tableLabel: "Every step as a table",
  columns: { step: "Step", what: "What happens", vars: "Variables", marked: "Marked", printed: "Printed" },
  code: "Code",
  line: "line",
  runsLine: (line) => `This step runs line ${line}`,
  codeOf: (language) => `${language} code`,
  expand: "Expand",
  close: "Close",
  variables: "Variables",
  drawingScrolls: "Drawing, scrolls sideways",
  scrollHint: "Scroll sideways to see all of it",
  unavailable: "This dry run cannot be shown.",
  more: (n) => `+${n} more`,
  earlier: (n) => `${n} earlier ${n === 1 ? "line" : "lines"}`,
  drawing: { en: { top: "top", empty: "empty", front: "front" }, "hi-Latn": { top: "top", empty: "khaali", front: "aage" } },
};

export interface DryRunProps {
  /** A frames@1 doc; anything else shows its alt text, or `words.unavailable`. */
  readonly doc: unknown;
  /** The caption language to start in (the reading language); English when a caption has no Hinglish. */
  readonly textLang?: VisualLang;
  /** Told when the learner switches this player's captions. */
  readonly onTextLang?: (lang: VisualLang) => void;
  /** Show the EN | HG switch (when the doc has Hinglish). Off where the language is set from outside. */
  readonly langSwitch?: boolean;
  /** The code language whose line follows the step: the learner's own (the Code pane's). */
  readonly codeLang?: VisualCodeLang;
  readonly words?: DryRunWords;
  /** The frame to open on. */
  readonly start?: number;
  /** Show that frame as a picture: no controls, no steps. A doc of one frame is always shown so. */
  readonly still?: boolean;
  readonly className?: string;
}

/* ---------------- small pieces ---------------- */

/** Icon paths after Lucide (ISC licence), drawn inline as the kit's are. */
function Icon({ children }: { readonly children: ReactNode }) {
  return (
    <svg className="kit-icon" viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}
const I = {
  first: (
    <Icon>
      <path d="m17 18-6-6 6-6" />
      <path d="M7 6v12" />
    </Icon>
  ),
  prev: (
    <Icon>
      <path d="m15 18-6-6 6-6" />
    </Icon>
  ),
  next: (
    <Icon>
      <path d="m9 18 6-6-6-6" />
    </Icon>
  ),
  last: (
    <Icon>
      <path d="m7 18 6-6-6-6" />
      <path d="M17 6v12" />
    </Icon>
  ),
  play: (
    <Icon>
      <path d="M6 3.5v17l14-8.5z" />
    </Icon>
  ),
  pause: (
    <Icon>
      <path d="M7 4h3v16H7zM14 4h3v16h-3z" />
    </Icon>
  ),
  again: (
    <Icon>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </Icon>
  ),
  table: (
    <Icon>
      <path d="M12 3v18" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18M3 15h18" />
    </Icon>
  ),
  code: (
    <Icon>
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </Icon>
  ),
  expand: (
    <Icon>
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </Icon>
  ),
  close: (
    <Icon>
      <path d="M18 6 6 18M6 6l12 12" />
    </Icon>
  ),
};

const cx = (...names: readonly (string | false | undefined)[]) => names.filter(Boolean).join(" ");
const TONE: Readonly<Record<VisualTone, string>> = { pen: "var(--pen)", red: "var(--red)", tick: "var(--tick)", ai: "var(--ai)" };
const TONE_TEXT: Readonly<Record<VisualTone, string>> = { pen: "var(--pen-text)", red: "var(--red-text)", tick: "var(--tick-text)", ai: "var(--ai-text)" };
/** The `lang` a caption carries (2D: Hinglish content is `en-IN`). */
const langAttr = (lang: VisualLang) => (lang === "hi-Latn" ? "en-IN" : "en");
const MOTION_MAX = 24;
const MOTION_ELEMENTS = 150;

/** Seeded wobble: the same box draws the same way on every frame, so nothing shakes while stepping. */
function wobble(x: number, y: number, w: number, h: number, seed: number): string {
  const j = (k: number) => ((Math.abs(Math.sin(seed * 12.9 + k * 78.2)) * 43758.5) % 1) * 1.6 - 0.8;
  const p = (a: number) => a.toFixed(1);
  return `M${p(x + j(1))} ${p(y + j(2))}L${p(x + w + j(3))} ${p(y + j(4))}L${p(x + w + j(5))} ${p(y + h + j(6))}L${p(x + j(7))} ${p(y + h + j(8))}Z`;
}

/** Wobble paths, computed once per doc and box (F2-A6). */
type Wobbles = (x: number, y: number, w: number, h: number, seed: number) => string;
function useWobbles(doc: unknown): Wobbles {
  return useMemo(() => {
    const cache = new Map<string, string>();
    return (x, y, w, h, seed) => {
      const key = `${x},${y},${w},${h},${seed}`;
      let d = cache.get(key);
      if (d === undefined) {
        d = wobble(x, y, w, h, seed);
        cache.set(key, d);
      }
      return d;
    };
  }, [doc]);
}

/** A small or busy device draws no motion (F2-A6). */
function lowEnd(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (nav.hardwareConcurrency ?? 8) <= 4 && (nav.deviceMemory ?? 4) <= 2;
}

/* ---------------- what moved between two frames ---------------- */

/** Keys of the elements whose value, state or place changed from `a` to `b`, at most `MOTION_MAX`. */
function movedKeys(doc: VisualDoc, a: VisualFrame | undefined, b: VisualFrame): ReadonlySet<string> {
  const out = new Set<string>();
  if (a === undefined || a === b) return out;
  const add = (k: string) => out.size < MOTION_MAX && out.add(k);
  const items = (id: string, x: readonly VisualItem[] | undefined, y: readonly VisualItem[]) =>
    y.forEach((c, k) => {
      const was = x?.[k];
      if (was === undefined || was.v !== c.v || was.s !== c.s) add(`${id}:${k}`);
    });
  for (const l of doc.layers) {
    const x = a.state[l.id];
    const y = b.state[l.id];
    if (y === undefined) continue;
    if (y.t === "array") {
      items(l.id, x?.t === "array" ? x.cells : undefined, y.cells);
      for (const p of y.pointers ?? []) if (x?.t !== "array" || x.pointers?.find((q) => q.name === p.name)?.at !== p.at) add(`${l.id}^${p.name}`);
    } else if (y.t === "stack" || y.t === "queue") items(l.id, x?.t === y.t ? x.items : undefined, y.items);
    else if (y.t === "map") items(l.id, x?.t === "map" ? x.entries.map((e) => ({ v: `${valueText(e.k)}=${valueText(e.v)}`, ...(e.s === undefined ? {} : { s: e.s }) })) : undefined, y.entries.map((e) => ({ v: `${valueText(e.k)}=${valueText(e.v)}`, ...(e.s === undefined ? {} : { s: e.s }) })));
    else if (y.t === "grid") y.rows.forEach((row, r) => items(`${l.id}:${r}`, x?.t === "grid" ? x.rows[r] : undefined, row));
    else if (y.t === "tree" || y.t === "graph" || y.t === "list") items(l.id, x?.t === y.t ? x.nodes : undefined, y.nodes);
  }
  return out;
}

/* ---------------- the drawing ---------------- */

interface Ink {
  readonly hatch: string;
  readonly grey: string;
  readonly still: boolean;
  readonly moved: ReadonlySet<string>;
  readonly wob: Wobbles;
  readonly lang: VisualLang;
  readonly words: DryRunWords;
}

const Cell = memo(function Cell({ x, y, w, h, text, s, d, hatch, grey, still, moved, size = 15 }: {
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  s: VisualCellState | undefined;
  d: string;
  hatch: string;
  grey: string;
  still: boolean;
  moved: boolean;
  size?: number;
}) {
  const base = s === "done" ? "var(--tick-soft)" : s === "muted" ? `url(#${grey})` : s === "active" && still ? `url(#${hatch})` : "var(--panel)";
  const stroke = s === "compare" ? "var(--pen)" : s === "muted" ? "var(--ink-4)" : "var(--ink)";
  const line = { stroke, strokeWidth: s === "active" ? 2.4 : 1.7, strokeDasharray: s === "compare" ? "5 4" : undefined, strokeLinejoin: "round" as const };
  return (
    <>
      {still ? (
        <path d={d} fill={base} className={cx("dry-box", s)} {...line} />
      ) : (
        <>
          <path d={d} fill={base} />
          {/* The hatch cross-fades in and out over the plain fill (F2-A6). */}
          <path d={d} fill={`url(#${hatch})`} className={cx("dry-hatch", moved && "dry-fade")} opacity={s === "active" ? 1 : 0} />
          <path d={d} fill="none" className={cx("dry-box", s)} {...line} />
        </>
      )}
      <text key={text} x={x + w / 2} y={y + h / 2 + size * 0.36} textAnchor="middle" className={cx("dry-val", moved && !still && "dry-pop")} fontSize={size}>
        {text}
      </text>
      {s === "active" && (
        <text x={x + w - 6} y={y + 12} textAnchor="end" className="dry-mark" fontSize={10}>
          ▲
        </text>
      )}
      {s === "done" && (
        <text x={x + w - 6} y={y + 13} textAnchor="end" className="dry-ok" fontSize={12}>
          ✓
        </text>
      )}
    </>
  );
});

function Label({ layer, box, lang }: { layer: VisualLayer; box: VisualBox; lang: VisualLang }) {
  const lines = labelLines(layer.label, lang, box);
  if (lines.length === 0) return null;
  if ((box.left ?? 0) > 0 && box.top === 0)
    return (
      <text x={box.x + (box.left ?? 0) - 10} y={box.y + G.idx + G.cellH / 2 + 6} textAnchor="end" className="dry-hand" fontSize={17}>
        {lines[0]}
      </text>
    );
  return (
    <text x={box.x} y={box.y + 15} className="dry-hand" fontSize={15}>
      {lines.map((line, k) => (
        <tspan key={k} x={box.x} dy={k === 0 ? 0 : G.labelLine}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

/** Array, queue, tree, graph and list: cells in rows, indexes above an array, pointers below. */
function Cells({ layer, box, st, ink }: { layer: VisualLayer; box: VisualBox; st: VisualLayerState; ink: Ink }) {
  const items: readonly (VisualItem & { id?: string })[] = st.t === "array" ? st.cells : st.t === "queue" ? st.items : st.t === "tree" || st.t === "graph" || st.t === "list" ? st.nodes : [];
  const cell = box.cell ?? G.cellMin;
  const per = box.per ?? Math.max(1, items.length);
  const base = st.t === "array" ? (st.base ?? 0) : 0;
  const busy = items.length > MOTION_ELEMENTS;
  // The characters the layout made room for (`cellChars`), so no value is cut that the cell can hold.
  const chars = cellChars(cell);
  return (
    <g>
      <Label layer={layer} box={box} lang={ink.lang} />
      {st.t === "array" &&
        (st.window ?? []).map(([lo, hi], k) => {
          const a = Math.max(0, Math.min(lo, hi));
          const b = Math.min(items.length - 1, Math.max(lo, hi));
          const bands: ReactNode[] = [];
          for (let s = a; s <= b; s = (Math.floor(s / per) + 1) * per) {
            const e = Math.min(b, (Math.floor(s / per) + 1) * per - 1);
            const p = cellAt(box, s);
            bands.push(<rect key={`${k}-${s}`} x={p.x - 2} y={p.y - 3} width={(e - s + 1) * cell + 4} height={G.cellH + 6} rx={8} className="dry-window" />);
          }
          return bands;
        })}
      {items.map((c, k) => {
        const p = cellAt(box, k);
        const moved = ink.moved.has(`${layer.id}:${k}`);
        return (
          <Fragment key={k}>
            {st.t === "array" && (!busy || k % 5 === 0 || c.s !== undefined) && (
              <text x={p.x + cell / 2} y={p.y - 5} textAnchor="middle" className="dry-idx" fontSize={11}>
                {k + base}
              </text>
            )}
            <Cell x={p.x} y={p.y} w={cell} h={G.cellH} text={cellText(c.v, chars)} s={c.s} d={ink.wob(p.x + 3, p.y + 3, cell - 6, G.cellH - 6, k + 1)} hatch={ink.hatch} grey={ink.grey} still={ink.still} moved={moved} />
          </Fragment>
        );
      })}
      {items.length === 0 && (
        <text x={box.x + (box.left ?? 0) + 4} y={cellAt(box, 0).y + G.cellH / 2 + 5} className="dry-idx" fontSize={12}>
          {ink.words.drawing[ink.lang].empty}
        </text>
      )}
      {st.t === "queue" && items.length > 0 && (
        <text x={cellAt(box, 0).x + cell / 2} y={cellAt(box, 0).y + G.cellH + 15} textAnchor="middle" className="dry-hand" fontSize={14} data-keep="">
          {ink.words.drawing[ink.lang].front}
        </text>
      )}
      {/* Each pointer under its cell (one past the end beside the last cell); names that would touch stack below. */}
      {pointerMarks(box, st).map((m) => {
        const moved = ink.moved.has(`${layer.id}^${m.name}`);
        return (
          <g key={m.name} className={cx("dry-ptr", moved && !ink.still && "dry-move")} style={{ transform: `translate(${m.x + m.dx}px, ${m.y}px)` }} data-keep="">
            <path d="M0 24L0 2M-5 8L0 1L5 8" stroke={TONE[m.tone]} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x={-m.dx} y={40 + m.line * G.pointerLine} textAnchor="middle" className="dry-hand" fill={TONE_TEXT[m.tone]} fontSize={16} fontWeight={700}>
              {m.name}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Stack({ layer, box, st, ink }: { layer: VisualLayer; box: VisualBox; st: Extract<VisualLayerState, { t: "stack" | "queue" }>; ink: Ink }) {
  const top = box.top ?? 0;
  const cell = box.cell ?? G.stackMin;
  const shown = st.items.slice(-G.stackShow);
  const hidden = st.items.length - shown.length;
  // The layout made room for the most items any frame holds (and maybe an 18-unit note, less than one item).
  const slots = Math.max(1, Math.floor((box.h - top - 14) / G.stackItem));
  const bottom = box.y + top + Math.min(G.stackShow, slots) * G.stackItem + 8;
  const x = box.x;
  const w = cell + 12;
  const words = ink.words.drawing[ink.lang];
  const chars = cellChars(cell, G.stackPad);
  return (
    <g>
      <Label layer={layer} box={box} lang={ink.lang} />
      <path d={`M${x} ${box.y + top}L${x + 1} ${bottom + 1}L${x + w - 1} ${bottom}L${x + w} ${box.y + top}`} fill="none" stroke="var(--ink)" strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
      {shown.map((it, k) => {
        const index = k + hidden;
        const y = bottom - (k + 1) * G.stackItem;
        const moved = ink.moved.has(`${layer.id}:${index}`);
        return (
          <g key={index} className={cx(moved && !ink.still && "dry-drop")}>
            <Cell x={x + 6} y={y + 2} w={cell} h={G.stackItem - 4} text={cellText(it.v, chars)} s={it.s} d={ink.wob(x + 7, y + 3, cell - 2, G.stackItem - 6, index + 40)} hatch={ink.hatch} grey={ink.grey} still={ink.still} moved={moved} />
            {k === shown.length - 1 && (
              <text x={x + w + 6} y={y + G.stackItem / 2 + 4} className="dry-idx" fontSize={11} data-keep="">
                {words.top}
              </text>
            )}
          </g>
        );
      })}
      {st.items.length === 0 && (
        <text x={x + w / 2} y={bottom - 10} textAnchor="middle" className="dry-idx" fontSize={12}>
          {words.empty}
        </text>
      )}
      {hidden > 0 && (
        <text x={x + w / 2} y={bottom + 16} textAnchor="middle" className="dry-idx" fontSize={11}>
          {ink.words.more(hidden)}
        </text>
      )}
    </g>
  );
}

function MapLayer({ layer, box, st, ink }: { layer: VisualLayer; box: VisualBox; st: Extract<VisualLayerState, { t: "map" }>; ink: Ink }) {
  const top = box.top ?? 0;
  const keyW = box.cell ?? 36;
  const valW = Math.max(40, box.w - keyW - G.mapArrow);
  const shown = st.entries.slice(0, G.mapShow);
  const keyChars = cellChars(keyW);
  const valChars = cellChars(valW);
  return (
    <g>
      <Label layer={layer} box={box} lang={ink.lang} />
      {shown.map((e, k) => {
        const y = box.y + top + k * G.mapRow;
        const moved = ink.moved.has(`${layer.id}:${k}`);
        const h = G.mapRow - 4;
        return (
          <g key={k}>
            <Cell x={box.x} y={y} w={keyW} h={h} text={cellText(e.k, keyChars)} s={e.s} d={ink.wob(box.x + 1, y + 1, keyW - 2, h - 2, k + 70)} hatch={ink.hatch} grey={ink.grey} still={ink.still} moved={moved} size={14} />
            <text x={box.x + keyW + G.mapArrow / 2} y={y + h / 2 + 5} textAnchor="middle" className="dry-idx" fontSize={13}>
              →
            </text>
            <Cell x={box.x + keyW + G.mapArrow} y={y} w={valW} h={h} text={cellText(e.v, valChars)} s={e.s === "active" ? undefined : e.s} d={ink.wob(box.x + keyW + G.mapArrow + 1, y + 1, valW - 2, h - 2, k + 90)} hatch={ink.hatch} grey={ink.grey} still={ink.still} moved={moved} size={14} />
          </g>
        );
      })}
      {st.entries.length === 0 && (
        <text x={box.x} y={box.y + top + 18} className="dry-idx" fontSize={12}>
          {ink.words.drawing[ink.lang].empty}
        </text>
      )}
      {st.entries.length > shown.length && (
        <text x={box.x} y={box.y + top + shown.length * G.mapRow + 14} className="dry-idx" fontSize={11}>
          {ink.words.more(st.entries.length - shown.length)}
        </text>
      )}
    </g>
  );
}

function Grid({ layer, box, st, ink }: { layer: VisualLayer; box: VisualBox; st: Extract<VisualLayerState, { t: "grid" }>; ink: Ink }) {
  const size = box.cell ?? G.gridMin;
  const x0 = box.x + (box.left ?? 0);
  const y0 = box.y + (box.top ?? 0);
  const cols = Math.max(0, ...st.rows.map((r) => r.length));
  const font = Math.max(11, Math.min(15, Math.round(size * 0.42)));
  return (
    <g>
      <Label layer={layer} box={box} lang={ink.lang} />
      {Array.from({ length: cols }, (_, c) => (
        <text key={c} x={x0 + c * size + size / 2} y={y0 - 5} textAnchor="middle" className="dry-idx" fontSize={11}>
          {st.colLabels?.[c] ?? c}
        </text>
      ))}
      {st.rows.map((row, r) => (
        <g key={r}>
          <text x={x0 - 6} y={y0 + r * size + size / 2 + 4} textAnchor="end" className="dry-idx" fontSize={11}>
            {st.rowLabels?.[r] ?? r}
          </text>
          {row.map((c, k) => (
            <Cell key={k} x={x0 + k * size} y={y0 + r * size} w={size} h={size} text={cellText(c.v)} s={c.s} d={ink.wob(x0 + k * size + 2, y0 + r * size + 2, size - 4, size - 4, r * 7 + k + 3)} hatch={ink.hatch} grey={ink.grey} still={ink.still} moved={ink.moved.has(`${layer.id}:${r}:${k}`)} size={font} />
          ))}
        </g>
      ))}
      {st.path !== undefined && st.path.length > 1 && (
        <polyline points={st.path.map(([r, c]) => `${x0 + c * size + size / 2},${y0 + r * size + size / 2}`).join(" ")} className="dry-path" fill="none" data-keep="" />
      )}
    </g>
  );
}

/** One frame as an SVG; named by `labelledBy`, or hidden from a screen reader when the page names it otherwise. */
function Stage({ doc, frame, boxes, size, labelledBy, ink }: { doc: VisualDoc; frame: VisualFrame; boxes: Readonly<Record<string, VisualBox>> | undefined; size: { w: number; h: number }; labelledBy: string | undefined; ink: Omit<Ink, "hatch" | "grey"> }) {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const full: Ink = { ...ink, hatch: `dh${uid}`, grey: `dg${uid}` };
  return (
    <svg
      viewBox={`0 0 ${size.w} ${size.h}`}
      width={size.w}
      height={size.h}
      className="dry-svg"
      role={labelledBy === undefined ? undefined : "img"}
      aria-labelledby={labelledBy}
      aria-hidden={labelledBy === undefined ? true : undefined}
      focusable="false"
    >
      <defs>
        <pattern id={full.hatch} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="var(--marker-soft)" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--coin)" strokeWidth="1.4" opacity=".6" />
        </pattern>
        <pattern id={full.grey} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="var(--sunk)" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink-4)" strokeWidth="1" opacity=".55" />
        </pattern>
      </defs>
      {doc.layers.map((layer) => {
        const st = frame.state[layer.id];
        if (st === undefined || !drawsOnStage(layer.layer)) return null;
        const box = boxes?.[layer.id] ?? layer.box;
        if (st.t === "stack") return <Stack key={layer.id} layer={layer} box={box} st={st} ink={full} />;
        if (st.t === "map") return <MapLayer key={layer.id} layer={layer} box={box} st={st} ink={full} />;
        if (st.t === "grid") return <Grid key={layer.id} layer={layer} box={box} st={st} ink={full} />;
        if (st.t === "text") {
          const lines = wrapChars(pickText(st.text, ink.lang).text, labelFit(Math.max(box.w, 40)));
          return (
            <text key={layer.id} x={box.x} y={box.y + 15} className="dry-hand" fontSize={16}>
              {lines.map((line, k) => (
                <tspan key={k} x={box.x} dy={k === 0 ? 0 : G.labelLine}>
                  {line}
                </tspan>
              ))}
            </text>
          );
        }
        return <Cells key={layer.id} layer={layer} box={box} st={st} ink={full} />;
      })}
    </svg>
  );
}

/* ---------------- words below the drawing: variables and output ---------------- */

function Vars({ doc, frame, lang, words, big, pulse }: { doc: VisualDoc; frame: VisualFrame; lang: VisualLang; words: DryRunWords; big: boolean; pulse: boolean }) {
  const groups = doc.layers.filter((l) => l.layer === "vars");
  return (
    <>
      {groups.map((l) => {
        const st = frame.state[l.id];
        if (st?.t !== "vars" || st.vars.length === 0) return null;
        const label = pickText(l.label, lang);
        return (
          <div key={l.id} className={cx("dry-vars", big && "big")}>
            {(big || groups.length > 1) && (
              <span className="dry-vars-l" lang={langAttr(label.lang)}>
                {label.text || words.variables}
              </span>
            )}
            {st.vars.map((v, k) => (
              <span key={`${k}-${v.name}-${valueText(v.v)}`} className={cx("dry-var", v.changed === true && "chg", v.changed === true && pulse && "dry-pulse")}>
                {big ? (
                  <>
                    <span className="dry-var-n">{v.name}</span>
                    <b>{valueText(v.v)}</b>
                  </>
                ) : (
                  <>
                    {v.name} = <b>{valueText(v.v)}</b>
                  </>
                )}
              </span>
            ))}
          </div>
        );
      })}
    </>
  );
}

const OUTPUT_SHOWN = 8;

function Output({ doc, frame, prev, lang, words }: { doc: VisualDoc; frame: VisualFrame; prev: VisualFrame | undefined; lang: VisualLang; words: DryRunWords }) {
  return (
    <>
      {doc.layers.map((l) => {
        if (l.layer !== "output") return null;
        const st = frame.state[l.id];
        if (st?.t !== "output" || st.lines.length === 0) return null;
        const was = prev?.state[l.id];
        const before = was?.t === "output" ? was.lines.length : st.lines.length;
        const from = Math.max(0, st.lines.length - OUTPUT_SHOWN);
        const label = pickText(l.label, lang);
        return (
          <div key={l.id} className="dry-out">
            <span className="dry-out-l" lang={langAttr(label.lang)}>
              {label.text || words.printed}
            </span>
            <div className="dry-out-lines">
              {from > 0 && <span className="dry-out-more">{words.earlier(from)}</span>}
              {st.lines.slice(from).map((line, k) => (
                <span key={from + k} className={cx("dry-out-line", from + k >= before && "new")}>
                  {line === "" ? " " : line}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}

/* ---------------- the player ---------------- */

type Speed = "0.5" | "1" | "2";
type Fit = "wide" | "narrow" | "scroll";

/**
 * The stage's padding on each side, as dryrun.css sets it: 12 px, and 6 px when the player's own box is 480 px or
 * less (its container query). The fit reads the drawing's room from the stage's outer box with these, never from
 * the stage's computed padding: that would depend on the fit and could flip it back and forth.
 */
const STAGE_PAD = 12;
const STAGE_PAD_SMALL = 6;
const SMALL_BOX = 480;

/** The drawing's fit to a stage box `box` px wide (F2 §3.7.1; P01: a 320 px phone shows the narrow layout whole). */
export function fitFor(doc: VisualDoc, box: number): Fit {
  const w = box - 2 * (box <= SMALL_BOX ? STAGE_PAD_SMALL : STAGE_PAD);
  if (w / doc.size.w >= 0.7) return "wide";
  if (doc.narrow !== undefined && w / doc.narrow.size.w >= 0.6) return "narrow";
  return "scroll";
}

const NOTHING_MOVED: ReadonlySet<string> = new Set();

/**
 * The dry-run player. Give it any value as `doc`: it is guarded first, and a
 * doc that fails shows its alt text (or `words.unavailable`) and nothing else.
 * A doc of one frame, or `still`, shows as a picture with its caption and no
 * controls.
 */
export function DryRun(props: DryRunProps) {
  const words = props.words ?? DRY_RUN_WORDS;
  const checked = useMemo(() => guardVisualDoc(props.doc), [props.doc]);
  // A new doc is a new player: its step, mode and fit start over.
  const generation = useRef({ doc: props.doc, n: 0 });
  if (generation.current.doc !== props.doc) generation.current = { doc: props.doc, n: generation.current.n + 1 };
  if (!checked.ok) return <Fallback doc={props.doc} lang={props.textLang ?? "en"} words={words} className={props.className} />;
  return <Player key={generation.current.n} {...props} doc={checked.doc} words={words} />;
}

function Fallback({ doc, lang, words, className }: { doc: unknown; lang: VisualLang; words: DryRunWords; className: string | undefined }) {
  // Only the alt, and only when it is plain short text: nothing else of a refused doc reaches the page.
  const alt = typeof doc === "object" && doc !== null && "alt" in doc && typeof doc.alt === "object" && doc.alt !== null ? (doc.alt as Record<string, unknown>) : undefined;
  const pick = (v: unknown) => (typeof v === "string" && v.length > 0 && v.length <= VISUAL_LIMITS.alt ? v : undefined);
  const hg = lang === "hi-Latn" ? pick(alt?.["hi-Latn"]) : undefined;
  const text = hg ?? pick(alt?.en);
  return (
    <figure className={cx("dry", "dry-fallback", className)} role="group" aria-roledescription={words.roledescription} aria-label={words.title}>
      <p lang={hg !== undefined ? "en-IN" : "en"}>{text ?? words.unavailable}</p>
    </figure>
  );
}

/** Props of `DryStage`. */
export interface DryStageProps {
  /** A frames@1 doc; it is guarded, and one that fails draws nothing. */
  readonly doc: unknown;
  /** The frame to draw (clamped to the doc's frames). */
  readonly frame?: number;
  /** The language of the words inside the drawing (labels; "top", "empty"). */
  readonly lang?: VisualLang;
  /** The id of the text that names the drawing; without one the drawing is hidden from a screen reader. */
  readonly labelledBy?: string;
  /** Draw the doc's narrow layout (≤ 310 wide), as on a phone. */
  readonly narrow?: boolean;
  readonly words?: DryRunWords;
}

/**
 * One frame of a doc as a still drawing, with no player around it: the
 * reviewer's contact sheet (the mock's `DryStage`). Nothing moves. A doc with
 * nothing to draw shows its variables as the player does.
 */
export function DryStage({ doc, frame = 0, lang = "en", labelledBy, narrow = false, words = DRY_RUN_WORDS }: DryStageProps) {
  const checked = useMemo(() => guardVisualDoc(doc), [doc]);
  const wob = useWobbles(doc);
  if (!checked.ok) return null;
  const d = checked.doc;
  const f = d.frames[Math.max(0, Math.min(d.frames.length - 1, Math.floor(frame)))]!;
  const ink = { still: true, moved: NOTHING_MOVED, wob, lang, words };
  if (!d.layers.some((l) => drawsOnStage(l.layer)))
    return (
      <div className="dry-stage dry-stage-vars" role={labelledBy === undefined ? undefined : "img"} aria-labelledby={labelledBy} aria-hidden={labelledBy === undefined ? true : undefined}>
        <Vars doc={d} frame={f} lang={lang} words={words} big pulse={false} />
      </div>
    );
  const lay = narrow && d.narrow !== undefined ? d.narrow : { size: d.size, boxes: undefined };
  return <Stage doc={d} frame={f} boxes={lay.boxes} size={lay.size} labelledBy={labelledBy} ink={ink} />;
}

function Player({ doc, words, textLang, onTextLang, langSwitch, codeLang, start = 0, still = false, className, inDialog = false }: Omit<DryRunProps, "doc" | "words"> & { doc: VisualDoc; words: DryRunWords; inDialog?: boolean }) {
  const n = doc.frames.length;
  // A picture, not a player: one frame (an editorial's example), or a frame the page asked to show still.
  const lone = still || n === 1;
  const [i, setI] = useState(() => Math.max(0, Math.min(n - 1, start)));
  const [play, setPlay] = useState(false);
  const [speed, setSpeed] = useState<Speed>("1");
  const [table, setTable] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [big, setBig] = useState(false);
  // The frame a manual step announced; autoplay announces nothing (its live region is off).
  const [sayAt, setSayAt] = useState<number | null>(null);
  const [capOwn, setCapOwn] = useState<VisualLang>(textLang ?? "en");
  useEffect(() => setCapOwn(textLang ?? "en"), [textLang]);
  const cap = capOwn;
  const setCap = (lang: VisualLang) => {
    setCapOwn(lang);
    onTextLang?.(lang);
  };
  const [fit, setFit] = useState<Fit>("wide");
  const [edges, setEdges] = useState({ l: false, r: false });
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tableBox = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const ids = { alt: `da${uid}`, desc: `dd${uid}`, code: `dc${uid}` };

  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const heavy = useMemo(() => Math.max(...doc.frames.map(countFrameElements)) > MOTION_ELEMENTS, [doc]);
  // Nothing moves: the reader asked, the doc is busy, the device is small, or it is a picture.
  const calm = reduced || heavy || lowEnd() || lone;
  const wob = useWobbles(doc);

  const frame = doc.frames[i]!;
  const last = i === n - 1;
  const drawn = doc.layers.some((l) => drawsOnStage(l.layer));
  const langs = VISUAL_CODE_LANGS.filter((l) => doc.code?.[l] !== undefined);
  const lang: VisualCodeLang | undefined = codeLang !== undefined && doc.code?.[codeLang] !== undefined ? codeLang : langs[0];
  const code = lang === undefined ? undefined : doc.code?.[lang];
  const line = code !== undefined && Object.hasOwn(code.lines, frame.step) ? code.lines[frame.step] : undefined;
  const sentence = useMemo(() => describeFrame(doc, i, { lang: cap, codeLang: lone ? undefined : lang, words, step: !lone }), [doc, i, cap, lang, words, lone]);
  const said = useMemo(() => (sayAt === null ? "" : sayAt === i ? sentence : describeFrame(doc, sayAt, { lang: cap, codeLang: lang, words })), [sayAt, i, sentence, doc, cap, lang, words]);
  const title = pickText(doc.title, cap).text || words.title;
  const caption = pickText(frame.caption, cap);

  // What moved since the frame drawn before: only those elements transition.
  const shown = useRef(i);
  const prevFrame = doc.frames[shown.current];
  const moved = useMemo(() => (calm ? NOTHING_MOVED : movedKeys(doc, prevFrame, frame)), [doc, prevFrame, frame, calm]);
  // A changed variable pulses once, on the step that changed it (not when the player first draws).
  const stepped = !calm && prevFrame !== undefined && prevFrame !== frame;
  useEffect(() => {
    shown.current = i;
  }, [i]);

  // A manual step stops autoplay and is announced; autoplay is silent (its live region is off).
  const go = useCallback(
    (k: number) => {
      const next = Math.max(0, Math.min(n - 1, k));
      setPlay(false);
      setI(next);
      setSayAt(next);
    },
    [n],
  );

  useEffect(() => {
    if (!play) return;
    if (i >= n - 1) {
      setPlay(false);
      return;
    }
    const timer = window.setTimeout(() => setI((x) => Math.min(n - 1, x + 1)), 1300 / Number(speed));
    return () => window.clearTimeout(timer);
  }, [play, i, n, speed]);

  // Autoplay stops when the tab hides or the player leaves the screen.
  useEffect(() => {
    if (!play) return;
    const hide = () => document.hidden && setPlay(false);
    document.addEventListener("visibilitychange", hide);
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => e !== undefined && !e.isIntersecting && setPlay(false));
    if (root.current !== null) io?.observe(root.current);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      io?.disconnect();
    };
  }, [play]);

  // The drawing's fit to its box: the wide layout at 0.7 or more, else the narrow one at 0.6 or more, else 0.75
  // of it in a box that scrolls sideways. Measured on the stage's outer box, whose width no fit changes (`fitFor`).
  useLayoutEffect(() => {
    const el = wrap.current;
    if (el === null || typeof ResizeObserver === "undefined") return;
    const measure = () => setFit(fitFor(doc, el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [doc, table, drawn]);

  const scroll = fit === "scroll";
  const useNarrow = fit !== "wide" && doc.narrow !== undefined;
  const lay = useNarrow && doc.narrow !== undefined ? doc.narrow : { size: doc.size, boxes: undefined };

  // Sideways: keep every marked element, pointer and stack in view, and fade the edge that hides more.
  const edgesOf = useCallback(() => {
    const el = stage.current;
    if (el !== null) setEdges({ l: el.scrollLeft > 2, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
  }, []);
  useEffect(() => {
    const el = stage.current;
    if (!scroll || el === null) return;
    // A pointer that moved is still on its way when this runs: read where it is going (its transform), not where it is.
    const svg = el.querySelector<SVGSVGElement>("svg.dry-svg");
    const sheet = svg?.getBoundingClientRect();
    const unit = svg !== null && sheet !== undefined && svg.viewBox.baseVal.width > 0 ? sheet.width / svg.viewBox.baseVal.width : 0;
    const keep = [...el.querySelectorAll<SVGElement>(".dry-box.active, .dry-box.compare, .dry-box.done, [data-keep]")]
      .map((x) => {
        const r = x.getBoundingClientRect();
        const to = x.classList.contains("dry-ptr") ? /translate\((-?[\d.]+)px/.exec(x.style.transform) : null;
        if (to === null || sheet === undefined || unit === 0) return { left: r.left, right: r.right, width: r.width };
        const mid = sheet.left + Number(to[1]) * unit;
        return { left: mid - r.width / 2, right: mid + r.width / 2, width: r.width };
      })
      .filter((r) => r.width > 0);
    if (keep.length > 0 && typeof el.scrollTo === "function") {
      const box = el.getBoundingClientRect();
      const lo = Math.min(...keep.map((r) => r.left));
      const hi = Math.max(...keep.map((r) => r.right));
      const left = hi - lo <= box.width - 16 ? el.scrollLeft + lo - box.left - (box.width - (hi - lo)) / 2 : el.scrollLeft + lo - box.left - 8;
      // "instant", not "auto": auto would take the stage's CSS scroll-behavior, which is smooth.
      el.scrollTo({ left, behavior: calm ? "instant" : "smooth" });
    }
    edgesOf();
  }, [i, scroll, edgesOf, calm]);

  // Table: the current row is scrolled into the table's own box, never the page.
  useEffect(() => {
    const box = tableBox.current;
    const row = box?.querySelector<HTMLElement>("tr[aria-current]");
    if (box == null || row == null) return;
    const head = box.querySelector("thead")?.getBoundingClientRect().height ?? 0;
    const r = row.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (r.top < b.top + head) box.scrollTop += r.top - b.top - head;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom;
  }, [i, table]);

  // Keys step the player only when the player itself has focus; on a control they do what the control does, and in
  // the code, the table or a sideways drawing they scroll that box (WCAG 2.1.1).
  const onKey = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight") go(i + 1);
    else if (e.key === "ArrowLeft") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(n - 1);
    else if (e.key === " " || e.key.toLowerCase() === "k") setPlay((p) => !p);
    else return;
    e.preventDefault();
  };

  // Swipe only on the caption strip, and not while the drawing scrolls sideways (its own swipe scrolls it).
  const swipeFrom = useRef<number | null>(null);
  const down = (e: ReactPointerEvent) => {
    if (e.pointerType === "touch" && !scroll) swipeFrom.current = e.clientX;
  };
  const up = (e: ReactPointerEvent) => {
    if (swipeFrom.current === null) return;
    const dx = e.clientX - swipeFrom.current;
    swipeFrom.current = null;
    if (Math.abs(dx) >= 40) go(dx < 0 ? i + 1 : i - 1);
  };

  const ink = { still: calm, moved, wob, lang: cap, words };
  const outputs = doc.layers.some((l) => l.layer === "output");
  const nodeLayers = doc.layers.filter((l) => l.layer === "tree" || l.layer === "graph" || l.layer === "list");
  const playWord = play ? words.pause : last ? words.again : words.play;
  const switchLang = langSwitch !== false && hasHinglish(doc);
  const altText = pickText(doc.alt, cap);

  const drawing = drawn ? (
    <div ref={wrap} className={cx("dry-stage-wrap", scroll && edges.l && "fade-l", scroll && edges.r && "fade-r")}>
      <div
        className={cx("dry-stage", scroll && "scroll")}
        ref={stage}
        onScroll={scroll ? edgesOf : undefined}
        tabIndex={scroll ? 0 : undefined}
        role={scroll ? "region" : undefined}
        aria-label={scroll ? words.drawingScrolls : undefined}
      >
        <div className="dry-canvas" style={{ width: scroll ? lay.size.w * 0.75 : undefined, maxWidth: scroll || inDialog ? undefined : lay.size.w * 1.15, aspectRatio: `${lay.size.w} / ${lay.size.h}` }}>
          <Stage doc={doc} frame={frame} boxes={lay.boxes} size={lay.size} labelledBy={ids.desc} ink={ink} />
        </div>
      </div>
      {scroll && (
        <p className="dry-scroll-hint" aria-hidden="true">
          ↔ {words.scrollHint}
        </p>
      )}
    </div>
  ) : (
    <div className="dry-stage dry-stage-vars" role="img" aria-labelledby={ids.desc}>
      <Vars doc={doc} frame={frame} lang={cap} words={words} big pulse={stepped} />
    </div>
  );
  const below = (
    <>
      {drawn && (
        <div className="dry-varbar" aria-hidden="true">
          <Vars doc={doc} frame={frame} lang={cap} words={words} big={false} pulse={stepped} />
        </div>
      )}
      <div className="dry-outbar" aria-hidden="true">
        <Output doc={doc} frame={frame} prev={lone ? undefined : prevFrame} lang={cap} words={words} />
      </div>
    </>
  );

  if (lone)
    return (
      <figure ref={root} className={cx("dry", "dry-lone", `fit-${fit}`, "dry-still", className)} role="group" aria-roledescription={words.roledescription} aria-label={title} aria-describedby={ids.alt}>
        <div className="dry-body">
          <p id={ids.alt} className="dry-sr" lang={langAttr(altText.lang)}>
            {altText.text}
          </p>
          <p id={ids.desc} className="dry-sr">
            {sentence}
          </p>
          {drawing}
          {below}
          {caption.text.trim() !== "" && (
            <div className="dry-cap">
              <span className="dry-capt" lang={langAttr(caption.lang)}>
                {caption.text}
              </span>
            </div>
          )}
        </div>
      </figure>
    );

  return (
    <figure
      ref={root}
      className={cx("dry", `fit-${fit}`, calm && "dry-still", inDialog && "in-dialog", className)}
      role="group"
      aria-roledescription={words.roledescription}
      aria-label={title}
      aria-describedby={ids.alt}
      tabIndex={0}
      onKeyDown={onKey}
    >
      <div className="dry-body">
        <p id={ids.alt} className="dry-sr" lang={langAttr(altText.lang)}>
          {altText.text}
        </p>
        <p id={ids.desc} className="dry-sr">
          {sentence}
        </p>
        <div className="dry-sr" aria-live={play ? "off" : "polite"}>
          {said}
        </div>
        {table ? (
          <div className="dry-table" ref={tableBox} tabIndex={0} role="region" aria-label={words.tableLabel}>
            <table>
              <caption className="dry-sr">{title}</caption>
              <thead>
                <tr>
                  <th scope="col">{words.columns.step}</th>
                  <th scope="col">{words.columns.what}</th>
                  <th scope="col">{words.columns.vars}</th>
                  <th scope="col">{words.columns.marked}</th>
                  {nodeLayers.map((l) => (
                    <th key={l.id} scope="col">
                      {pickText(l.label, cap).text || l.id}
                    </th>
                  ))}
                  {outputs && <th scope="col">{words.columns.printed}</th>}
                </tr>
              </thead>
              <tbody>
                {doc.frames.map((f, k) => {
                  const said = pickText(f.caption, cap);
                  // What this step printed, every line of it; nothing when it printed nothing.
                  const printed = printedAt(doc, k);
                  return (
                    <tr key={k} aria-current={k === i ? "step" : undefined} className={k === i ? "on" : undefined}>
                      <td className="dry-tstep">
                        {k === i && <span aria-hidden="true">▶ </span>}
                        {k + 1}
                      </td>
                      <td lang={langAttr(said.lang)}>{said.text}</td>
                      <td className="dry-mono">{varsText(f).join("  ")}</td>
                      <td className="dry-mono">{markedText(doc, f, words)}</td>
                      {nodeLayers.map((l) => {
                        const st = f.state[l.id];
                        const nodes = st?.t === "tree" || st?.t === "graph" || st?.t === "list" ? st : undefined;
                        const links = nodes !== undefined && "edges" in nodes ? nodes.edges.map((e) => `${e.a}→${e.b}`).join(", ") : "";
                        return (
                          <td key={l.id} className="dry-mono">
                            {nodes === undefined ? "" : nodes.nodes.map((x) => `${x.id}: ${valueText(x.v)}${x.s === undefined ? "" : ` (${words.state[x.s]})`}`).join(", ")}
                            {links !== "" && <span className="dry-links">{links}</span>}
                          </td>
                        );
                      })}
                      {outputs && (
                        <td className="dry-mono">
                          {printed.map((line, j) => (
                            <span key={j} className="dry-tline">
                              {line === "" ? " " : line}
                            </span>
                          ))}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          drawing
        )}
        {!table && below}
        <div className="dry-cap" onPointerDown={down} onPointerUp={up} onPointerCancel={() => (swipeFrom.current = null)}>
          <span className={cx("dry-step", frame.done === true && "ok")}>
            {words.step} {i + 1} / {n}
          </span>
          <span className="dry-capt" lang={langAttr(caption.lang)}>
            {caption.text}
          </span>
        </div>
        <div className="dry-ctrl">
          <div className="dry-btns">
            <button type="button" className="kit-icon-btn" onClick={() => go(0)} disabled={i === 0} aria-label={words.first} title={words.first}>
              {I.first}
            </button>
            <button type="button" className="kit-icon-btn" onClick={() => go(i - 1)} disabled={i === 0} aria-label={words.prev} title={words.prev}>
              {I.prev}
            </button>
            <button
              type="button"
              className="dry-play"
              onClick={() => {
                if (last && !play) {
                  setI(0);
                  setPlay(true);
                } else setPlay(!play);
              }}
              aria-label={playWord}
            >
              {play ? I.pause : last ? I.again : I.play}
              <span className="dry-play-l">{playWord}</span>
            </button>
            <button type="button" className="kit-icon-btn" onClick={() => go(i + 1)} disabled={last} aria-label={words.next} title={words.next}>
              {I.next}
            </button>
            <button type="button" className="kit-icon-btn" onClick={() => go(n - 1)} disabled={last} aria-label={words.last} title={words.last}>
              {I.last}
            </button>
          </div>
          <input type="range" className="dry-range" min={0} max={n - 1} value={i} onChange={(e) => go(Number(e.target.value))} aria-label={words.step} aria-valuetext={words.stepOf(i + 1, n)} disabled={n < 2} />
        </div>
        <div className="dry-opts">
          <Seg<Speed>
            label={words.speed}
            value={speed}
            onChange={setSpeed}
            items={[
              { id: "0.5", label: "0.5×" },
              { id: "1", label: "1×" },
              { id: "2", label: "2×" },
            ]}
          />
          {switchLang && (
            <Seg<VisualLang>
              label={words.captionLang}
              value={cap}
              onChange={setCap}
              items={(["en", "hi-Latn"] as const).map((l) => ({
                id: l,
                label: (
                  <>
                    {words.langs[l].short}
                    <span className="dry-sr"> ({words.langs[l].long})</span>
                  </>
                ),
              }))}
            />
          )}
          <span className="dry-grow" />
          {/* Table is a switch (aria-pressed); Code opens a panel (a disclosure: aria-expanded + aria-controls). */}
          <button type="button" className="quiet dry-opt" aria-pressed={table} onClick={() => setTable(!table)}>
            {I.table}
            {words.table}
          </button>
          {code !== undefined && lang !== undefined && (
            <button type="button" className="quiet dry-opt" onClick={() => setCodeOpen(!codeOpen)} aria-expanded={codeOpen} aria-controls={ids.code}>
              {I.code}
              {words.code}
              {line !== undefined && (
                <span className="dry-lnum">
                  · {words.line} {line}
                </span>
              )}
            </button>
          )}
          {!inDialog && (
            <button type="button" className="kit-icon-btn" onClick={() => setBig(true)} aria-label={words.expand} title={words.expand}>
              {I.expand}
            </button>
          )}
        </div>
        {code !== undefined && lang !== undefined && (
          <div className="dry-code" id={ids.code} hidden={!codeOpen}>
            {codeOpen && (
              <>
                <div className="dry-code-h">
                  <b>{VISUAL_CODE_NAMES[lang]}</b>
                  {line !== undefined && <span>{words.runsLine(line)}</span>}
                </div>
                <pre tabIndex={0} aria-label={words.codeOf(VISUAL_CODE_NAMES[lang])}>
                  {code.src.split("\n").map((text, k) => (
                    <span key={k} className={cx("dry-ln", k + 1 === line && "mark")}>
                      <span className="dry-no" aria-hidden="true">
                        {k + 1}
                      </span>
                      {text === "" ? " " : text}
                      {k + 1 === line && (
                        <span className="dry-tag">
                          ◀ {words.line} {line}
                        </span>
                      )}
                    </span>
                  ))}
                </pre>
              </>
            )}
          </div>
        )}
      </div>
      {big && !inDialog && (
        <Dialog label={title} onClose={() => setBig(false)} variant="full" className="dry-dialog">
          <div className="dry-dialog-h">
            <span className="dry-dialog-t">{title}</span>
            <button type="button" className="kit-icon-btn" onClick={() => setBig(false)} aria-label={words.close} title={words.close}>
              {I.close}
            </button>
          </div>
          <Player doc={doc} words={words} textLang={cap} onTextLang={setCap} langSwitch={langSwitch !== false} {...(lang === undefined ? {} : { codeLang: lang })} start={i} inDialog />
        </Dialog>
      )}
    </figure>
  );
}
