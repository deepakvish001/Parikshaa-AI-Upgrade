import { memo, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Play, Pause, Table2, CodeXml, Maximize2 } from "lucide-react";
import { useT } from "../lib/core";
import { useTextLang, type TextLang } from "../lib/textlang";
import type { Bi, CellState, CodeLang, Frame, Layer, LayerState, Tone, VisualDoc } from "../lib/dryrun-docs";
import { Seg, Modal, tokenize } from "./kit";

/* The dry-run player (Learn launch F2 §3.7.1 + F2-A6, P01 mock). One look for every layer: the paper grid, seeded
   wobbly boxes, Kalam for labels inside the drawing only, JetBrains Mono for values and indexes. One element is
   "active" per frame (marker hatch + thick ink + ▲), "compare" is a dashed pen line, "done" is tick-soft + ✓,
   "muted" is sunk with grey hatch. Every state also has a shape or a word, never colour alone. The product version
   is packages/brand/src/dryrun.tsx (P15); words come in as props there, here they come from t(). */

const bi = (b: Bi | undefined, l: TextLang) => (b ? (l === "en" ? b.en : (b["hi-Latn"] ?? b.en)) : "");
const TONE: Record<Tone, string> = { pen: "var(--pen)", red: "var(--red)", tick: "var(--tick)", ai: "var(--ai)" };
const TONE_TEXT: Record<Tone, string> = { pen: "var(--pen-text)", red: "var(--red-text)", tick: "var(--tick-text)", ai: "var(--ai-text)" };

/** Seeded wobble: the same box draws the same way on every frame, so nothing shakes while stepping. */
function wobble(x: number, y: number, w: number, h: number, seed: number) {
  const j = (k: number) => ((Math.abs(Math.sin(seed * 12.9 + k * 78.2)) * 43758.5) % 1) * 1.6 - 0.8;
  return `M${(x + j(1)).toFixed(1)} ${(y + j(2)).toFixed(1)} L${(x + w + j(3)).toFixed(1)} ${(y + j(4)).toFixed(1)} L${(x + w + j(5)).toFixed(1)} ${(y + h + j(6)).toFixed(1)} L${(x + j(7)).toFixed(1)} ${(y + h + j(8)).toFixed(1)} Z`;
}

/* Words drawn inside the stage come in the caption language (product: the words prop, P15). */
const WORDS: Record<"top" | "empty" | "wall", Bi> = {
  top: { en: "top", "hi-Latn": "top" },
  empty: { en: "empty", "hi-Latn": "khaali" },
  wall: { en: "wall", "hi-Latn": "deewar" },
};

const STATE_WORD = (t: ReturnType<typeof useT>, s?: CellState) =>
  s === "active" ? t("now", "abhi", "अभी") : s === "compare" ? t("compared", "tulna", "तुलना") : s === "done" ? t("done", "ho gaya", "हो गया") : s === "muted" ? t("out", "bahar", "बाहर") : "";

/* ---------------- the drawing ---------------- */

const Cell = memo(function Cell({ x, y, size, w: wide, v, s, seed, hatch, grey, wall, wallWord }: { x: number; y: number; size: number; w?: number; v: string; s?: CellState; seed: number; hatch: string; grey: string; wall?: boolean; wallWord?: string }) {
  const cw = wide ?? size;
  const d = wobble(x + 3, y + 3, cw - 6, size - 6, seed);
  const fill = s === "active" ? `url(#${hatch})` : s === "done" ? "var(--tick-soft)" : s === "muted" ? `url(#${grey})` : "var(--panel)";
  return (
    <g className={`dry-cell ${s ?? ""} ${wall ? "wall" : ""}`}>
      <path d={d} fill={fill} className="dry-fill" />
      {/* The step is on a wall: the active look wins (hatch, thick ink, ▲) and the cell says "wall" in words. */}
      {wall && s === "active" && <path d={d} fill={`url(#${grey})`} opacity=".45" />}
      <path
        d={d}
        fill="none"
        stroke={s === "compare" ? "var(--pen)" : s === "muted" ? "var(--ink-4)" : "var(--ink)"}
        strokeWidth={s === "active" ? 2.4 : 1.7}
        strokeDasharray={s === "compare" ? "5 4" : undefined}
        strokeLinejoin="round"
      />
      {!wall && (
        <text x={x + cw / 2} y={y + size / 2 + size * 0.12} textAnchor="middle" className="dry-val" fontSize={Math.round(size * (wide ? 0.5 : 0.34))}>
          {v}
        </text>
      )}
      {wall && s === "active" && wallWord && (
        <text x={x + cw / 2} y={y + size / 2 + 5} textAnchor="middle" className="dry-hand" fontSize={Math.max(12, Math.round(size * 0.24))} fontWeight="700">
          {wallWord}
        </text>
      )}
      {s === "active" && (
        <text x={x + cw - 8} y={y + 14} textAnchor="end" className="dry-mark" fontSize="10">
          ▲
        </text>
      )}
      {s === "done" && (
        <text x={x + cw - 8} y={y + 15} textAnchor="end" className="dry-ok" fontSize="12">
          ✓
        </text>
      )}
    </g>
  );
});

function ArrayLayer({ layer, st, lang, ids, still }: { layer: Layer; st: LayerState & { t: "array" }; lang: TextLang; ids: { hatch: string; grey: string }; still?: boolean }) {
  const n = st.cells.length;
  const size = Math.min(64, Math.floor(layer.box.w / n));
  const x0 = layer.box.x + (layer.box.w - n * size) / 2;
  const y = layer.box.y + 18;
  return (
    <g>
      {layer.label && (
        <text x={x0 - 10} y={y + size / 2 + 6} textAnchor="end" className="dry-hand" fontSize="17">
          {bi(layer.label, lang)}
        </text>
      )}
      {st.cells.map((c, k) => (
        <g key={k}>
          <text x={x0 + k * size + size / 2} y={y - 6} textAnchor="middle" className="dry-idx">
            {k}
          </text>
          <Cell x={x0 + k * size} y={y} size={size} v={String(c.v ?? "")} s={c.s} seed={k + 1} hatch={ids.hatch} grey={ids.grey} />
        </g>
      ))}
      {st.pointers?.map((p) => {
        const px = x0 + p.at * size + size / 2;
        const top = y + size + 4;
        return (
          <g key={p.name} className={`dry-ptr ${still ? "still" : ""}`} style={{ transform: `translateX(${px}px)` }} data-keep="">
            <path d={`M0 ${top + 26} L0 ${top + 2} M-6 ${top + 9} L0 ${top + 1} L6 ${top + 9}`} stroke={TONE[p.tone]} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="0" y={top + 44} textAnchor="middle" className="dry-hand" fill={TONE_TEXT[p.tone]} fontSize="17" fontWeight="700">
              {p.name}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function StackLayer({ layer, st, lang, ids }: { layer: Layer; st: LayerState & { t: "stack" }; lang: TextLang; ids: { hatch: string; grey: string } }) {
  const { x, y, w, h } = layer.box;
  const ih = 34;
  const bottom = y + h - 4;
  return (
    <g data-keep="">
      <text x={x + w / 2} y={y + 4} textAnchor="middle" className="dry-hand" fontSize="16">
        {bi(layer.label, lang)}
      </text>
      <path d={`M${x} ${y + 16} L${x + 1} ${bottom + 1} L${x + w - 1} ${bottom} L${x + w} ${y + 16}`} fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      {st.items.map((it, k) => (
        <g key={k} className="dry-push">
          <Cell x={x + 5} y={bottom - (k + 1) * ih - 1} size={ih} w={w - 10} v={String(it.v)} s={it.s} seed={k + 40} hatch={ids.hatch} grey={ids.grey} />
          {k === st.items.length - 1 && (
            <text x={x + w + 6} y={bottom - k * ih - 12} className="dry-idx">
              {bi(WORDS.top, lang)}
            </text>
          )}
        </g>
      ))}
      {st.items.length === 0 && (
        <text x={x + w / 2} y={bottom - 12} textAnchor="middle" className="dry-idx">
          {bi(WORDS.empty, lang)}
        </text>
      )}
    </g>
  );
}

function GridLayer({ layer, st, lang, ids }: { layer: Layer; st: LayerState & { t: "grid" }; lang: TextLang; ids: { hatch: string; grey: string } }) {
  const rows = st.rows.length;
  const cols = st.rows[0]?.length ?? 0;
  const size = Math.floor(Math.min((layer.box.w - 28) / cols, (layer.box.h - 18) / rows));
  const x0 = layer.box.x + 28;
  const y0 = layer.box.y + 18;
  return (
    <g>
      {layer.label && (
        <text x={layer.box.x} y={layer.box.y + 4} className="dry-hand" fontSize="17">
          {bi(layer.label, lang)}
        </text>
      )}
      {st.colLabels.map((c, k) => (
        <text key={c} x={x0 + k * size + size / 2} y={y0 - 5} textAnchor="middle" className="dry-idx">
          {c}
        </text>
      ))}
      {st.rows.map((row, r) => (
        <g key={r}>
          <text x={x0 - 8} y={y0 + r * size + size / 2 + 4} textAnchor="end" className="dry-idx">
            {st.rowLabels[r]}
          </text>
          {row.map((c, k) => (
            <Cell key={k} x={x0 + k * size} y={y0 + r * size} size={size} v={c.v === null ? "" : String(c.v)} s={c.s} wall={c.wall} wallWord={bi(WORDS.wall, lang)} seed={r * 7 + k + 3} hatch={ids.hatch} grey={ids.grey} />
          ))}
        </g>
      ))}
    </g>
  );
}

/** The layout a stage draws with: the doc's own, or its narrow one (layers stacked, ≤ 310 wide) on a small container. */
export function layoutOf(doc: VisualDoc, narrow?: boolean) {
  return narrow && doc.narrow ? doc.narrow : { size: doc.size, boxes: {} as Record<string, Layer["box"]> };
}

/** One frame as a still SVG: the stage of the player and the small frames of the reviewer's contact sheet. */
export function DryStage({ doc, frame, lang, still, labelledBy, narrow }: { doc: VisualDoc; frame: Frame; lang: TextLang; still?: boolean; labelledBy?: string; narrow?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const ids = { hatch: `h${uid}`, grey: `g${uid}` };
  const lay = layoutOf(doc, narrow);
  return (
    <svg viewBox={`0 0 ${lay.size.w} ${lay.size.h}`} width={lay.size.w} height={lay.size.h} className="dry-svg" role={labelledBy ? "img" : undefined} aria-labelledby={labelledBy} aria-hidden={labelledBy ? undefined : true}>
      <defs>
        <pattern id={ids.hatch} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="var(--marker-soft)" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--coin)" strokeWidth="1.4" opacity=".6" />
        </pattern>
        <pattern id={ids.grey} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="var(--sunk)" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink-4)" strokeWidth="1" opacity=".55" />
        </pattern>
      </defs>
      {doc.layers.map((base) => {
        const st = frame.state[base.id];
        if (!st) return null;
        const l = lay.boxes[base.id] ? { ...base, box: lay.boxes[base.id] } : base;
        if (st.t === "array") return <ArrayLayer key={l.id} layer={l} st={st} lang={lang} ids={ids} still={still} />;
        if (st.t === "stack") return <StackLayer key={l.id} layer={l} st={st} lang={lang} ids={ids} />;
        if (st.t === "grid") return <GridLayer key={l.id} layer={l} st={st} lang={lang} ids={ids} />;
        if (st.t === "text")
          return (
            <text key={l.id} x={l.box.x} y={l.box.y + 16} className="dry-hand" fontSize="16">
              {bi(st.text, lang)}
            </text>
          );
        if (st.t === "output" && st.lines.length)
          return (
            <g key={l.id} className="dry-outg" data-keep="">
              <text x={l.box.x} y={l.box.y + 17} className="dry-hand" fontSize="15">
                {bi(l.label, lang)}:
              </text>
              <rect x={l.box.x + 62} y={l.box.y} width={Math.max(46, st.lines[0].length * 11 + 20)} height={l.box.h} rx="6" fill="var(--tick-soft)" stroke="var(--tick-line)" />
              <text x={l.box.x + 72} y={l.box.y + 18} className="dry-val" fontSize="15">
                {st.lines[0]}
              </text>
            </g>
          );
        return null;
      })}
    </svg>
  );
}

/* ---------------- words a screen reader and the table use ---------------- */

function markedOf(doc: VisualDoc, f: Frame, t: ReturnType<typeof useT>) {
  for (const l of doc.layers) {
    const st = f.state[l.id];
    if (st?.t === "array") {
      const k = st.cells.findIndex((c) => c.s === "active");
      if (k >= 0) return `${l.id}[${k}] = ${st.cells[k].v}`;
    }
    if (st?.t === "stack" && st.items.length && st.items[st.items.length - 1].s === "active") {
      const v = st.items[st.items.length - 1].v;
      return t(`stack top ${v}`, `stack ka top ${v}`, `स्टैक का ऊपर ${v}`);
    }
    if (st?.t === "grid") {
      for (let r = 0; r < st.rows.length; r++) {
        const c = st.rows[r].findIndex((x) => x.s === "active");
        if (c >= 0) return `${l.id}[${r}][${c}]${st.rows[r][c].wall ? ` (${t("wall", "deewar", "दीवार")})` : ` = ${st.rows[r][c].v}`}`;
      }
    }
  }
  return f.done ? t("answer", "jawab", "उत्तर") : "—";
}

function varsOf(f: Frame) {
  const v = Object.values(f.state).find((s) => s.t === "vars") as (LayerState & { t: "vars" }) | undefined;
  return v?.vars ?? [];
}

/* Whole sentences per language, never English word order glued together (product: word functions in the words prop,
   P15): "Kadam 1, 5 me se", "L 0 par", "C++ me line 7". */
const stepOf = (t: ReturnType<typeof useT>, k: number, n: number) => t(`Step ${k} of ${n}`, `Kadam ${k}, ${n} me se`, `${n} में से चरण ${k}`);
const atOf = (t: ReturnType<typeof useT>, p: string, i: number) => t(`${p} at ${i}`, `${p} ${i} par`, `${p} ${i} पर`);
const lineOf = (t: ReturnType<typeof useT>, l: number, lang: string) => t(`Line ${l} in ${lang}`, `${lang} me line ${l}`, `${lang} में पंक्ति ${l}`);

/** The sentence a screen reader hears on a manual step (F2: describeFrame, in the learner's language). */
export function describeFrame(doc: VisualDoc, i: number, lang: TextLang, codeLang: CodeLang, t: ReturnType<typeof useT>) {
  const f = doc.frames[i];
  const parts = [`${stepOf(t, i + 1, doc.frames.length)}.`, bi(f.caption, lang)];
  for (const l of doc.layers) {
    const st = f.state[l.id];
    if (st?.t === "array") parts.push(`${l.id}: ${st.cells.map((c) => `${c.v}${c.s ? ` (${STATE_WORD(t, c.s)})` : ""}`).join(", ")}.${st.pointers?.length ? ` ${st.pointers.map((p) => atOf(t, p.name, p.at)).join(", ")}.` : ""}`);
    if (st?.t === "stack") parts.push(`${t("stack", "stack", "स्टैक")}: ${st.items.length ? st.items.map((x) => x.v).join(", ") : t("empty", "khaali", "खाली")}.`);
    if (st?.t === "grid") parts.push(`${t("marked", "chuna hua", "चिह्नित")}: ${markedOf(doc, f, t)}.`);
  }
  const vars = varsOf(f);
  if (vars.length) parts.push(vars.map((v) => `${v.name} = ${v.v}`).join(", ") + ".");
  const line = doc.code[codeLang].lines[f.step];
  if (line) parts.push(`${lineOf(t, line, codeLang)}.`);
  return parts.join(" ");
}

/* ---------------- the player ---------------- */

type Speed = "0.5" | "1" | "2";

export function DryRun({
  doc,
  codeLang = "C++",
  start = 0,
  table: tableStart = false,
  codeOpen: codeStart = false,
  expanded = false,
  inDialog,
  cap: capFixed,
  narrow: allowNarrow = true,
}: {
  doc: VisualDoc;
  codeLang?: CodeLang;
  start?: number;
  table?: boolean;
  codeOpen?: boolean;
  /** Opens in the expand dialog (mock switch dryx=open, for screenshots). */
  expanded?: boolean;
  inDialog?: boolean;
  /** Caption language set from outside (the console's preview); the player's own EN | HG is then hidden. */
  cap?: TextLang;
  /** Use the doc's narrow layout on a small container (mock switch dryn=off shows the sideways-scroll fallback). */
  narrow?: boolean;
}) {
  const t = useT();
  const [textLang] = useTextLang();
  const [capOwn, setCap] = useState<TextLang>(textLang);
  useEffect(() => setCap(textLang), [textLang]);
  const cap = capFixed ?? capOwn;
  const n = doc.frames.length;
  const [i, setI] = useState(Math.min(start, n - 1));
  useEffect(() => setI(Math.min(start, doc.frames.length - 1)), [doc, start]);
  const [play, setPlay] = useState(false);
  const [speed, setSpeed] = useState<Speed>("1");
  const [table, setTable] = useState(tableStart);
  const [code, setCode] = useState(codeStart);
  const [big, setBig] = useState(expanded);
  const [say, setSay] = useState("");
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tableBox = useRef<HTMLDivElement>(null);
  // fit: "wide" (the doc's layout), "narrow" (its layers stacked) or "scroll" (0.75 in a box that scrolls sideways)
  const [fit, setFit] = useState<"wide" | "narrow" | "scroll">("wide");
  const [edges, setEdges] = useState({ l: false, r: false });
  const uid = useId().replace(/:/g, "");
  const f = doc.frames[i];
  const last = i === n - 1;
  const useNarrow = fit === "narrow" || (fit === "scroll" && allowNarrow && !!doc.narrow);
  const lay = layoutOf(doc, useNarrow);

  // Manual steps stop autoplay and are announced; autoplay is silent (aria-live off while playing).
  const go = useCallback(
    (k: number) => {
      const next = Math.max(0, Math.min(n - 1, k));
      setPlay(false);
      setI(next);
      setSay(describeFrame(doc, next, cap, codeLang, t));
    },
    [n, doc, cap, codeLang, t],
  );

  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setI((x) => (x >= n - 1 ? (setPlay(false), x) : x + 1)), 1300 / Number(speed));
    return () => window.clearInterval(id);
  }, [play, speed, n]);

  // Autoplay stops when the tab is hidden or the player scrolls out of view.
  useEffect(() => {
    if (!play) return;
    const vis = () => document.hidden && setPlay(false);
    document.addEventListener("visibilitychange", vis);
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && setPlay(false));
    if (root.current) io.observe(root.current);
    return () => {
      document.removeEventListener("visibilitychange", vis);
      io.disconnect();
    };
  }, [play]);

  // Below 0.6 of the doc's width the layers reflow into the narrow layout (array above stack and output), so the
  // whole drawing stays in view on a 320 px phone. Only a doc without one, or a box too small even for that, falls
  // back to 0.75 in a sideways-scrolling box (F2 §3.7.1).
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const pad = parseFloat(getComputedStyle(el).paddingLeft) + parseFloat(getComputedStyle(el).paddingRight);
      const w = el.clientWidth - pad;
      if (w / doc.size.w >= 0.6) setFit("wide");
      else if (allowNarrow && doc.narrow && w / doc.narrow.size.w >= 0.6) setFit("narrow");
      else setFit("scroll");
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [doc, allowNarrow, table]);

  // Sideways fallback: keep every marked element, every pointer and the stack/output in view, and show which edge
  // hides more of the drawing (a --panel fade) so the learner knows it scrolls.
  const scroll = fit === "scroll";
  const edgesOf = useCallback(() => {
    const el = stage.current;
    if (el) setEdges({ l: el.scrollLeft > 2, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
  }, []);
  useEffect(() => {
    const el = stage.current;
    if (!scroll || !el) return;
    const keep = [...el.querySelectorAll(".dry-cell.active, .dry-cell.compare, .dry-cell.done, [data-keep]")].map((x) => x.getBoundingClientRect()).filter((r) => r.width > 0);
    if (keep.length) {
      const box = el.getBoundingClientRect();
      const lo = Math.min(...keep.map((r) => r.left));
      const hi = Math.max(...keep.map((r) => r.right));
      const left = hi - lo <= box.width - 16 ? el.scrollLeft + lo - box.left - (box.width - (hi - lo)) / 2 : el.scrollLeft + lo - box.left - 8;
      el.scrollTo({ left });
    }
    edgesOf();
  }, [i, scroll, edgesOf]);

  // Table view: the current step's row is scrolled into the table's own box (never the page).
  useEffect(() => {
    const box = tableBox.current;
    const row = box?.querySelector<HTMLElement>("tr[aria-current]");
    if (!box || !row) return;
    const head = box.querySelector("thead")?.getBoundingClientRect().height ?? 0;
    const r = row.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (r.top < b.top + head) box.scrollTop += r.top - b.top - head;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom;
  }, [i, table]);

  // Keys step the player only when the player itself has focus: in the code panel, the table or the sideways
  // drawing the arrows scroll that box (WCAG 2.1.1), and on a button or slider they do what that control does.
  const onKey = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") go(i + 1);
    else if (e.key === "ArrowLeft") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(n - 1);
    else if (e.key === " " || e.key.toLowerCase() === "k") setPlay((p) => !p);
    else return;
    e.preventDefault();
  };

  // Swipe only on the caption strip, and not while the drawing itself scrolls sideways.
  const sx = useRef<number | null>(null);
  const down = (e: PointerEvent) => {
    if (e.pointerType === "touch" && !scroll) sx.current = e.clientX;
  };
  const up = (e: PointerEvent) => {
    if (sx.current === null) return;
    const dx = e.clientX - sx.current;
    sx.current = null;
    if (Math.abs(dx) >= 40) go(dx < 0 ? i + 1 : i - 1);
  };

  const codeDoc = doc.code[codeLang];
  const line = codeDoc.lines[f.step];
  const vars = varsOf(f);
  const descId = `dd${uid}`;
  const codeId = `dc${uid}`;
  const label = bi(doc.title, cap);
  const capLang = cap === "en" ? "en" : "en-IN";

  return (
    <figure className={`dry dry2 ${inDialog ? "in-dialog" : ""} fit-${fit}`} ref={root} role="group" aria-roledescription={t("dry run", "dry run", "ड्राई रन")} aria-label={label} tabIndex={0} onKeyDown={onKey}>
      <p id={descId} className="sr-only">
        {describeFrame(doc, i, cap, codeLang, t)}
      </p>
      <div className="sr-only" aria-live={play ? "off" : "polite"}>
        {say}
      </div>
      {table ? (
        <div className="tbl-wrap dry-table" ref={tableBox} tabIndex={0} role="region" aria-label={t("Every step as a table", "Har kadam ek table me", "हर चरण तालिका में")}>
          <table className="tbl dense">
            <caption className="sr-only">{label}</caption>
            <thead>
              <tr>
                <th scope="col">{t("Step", "Kadam", "चरण")}</th>
                <th scope="col">{t("What happens", "Kya hota hai", "क्या होता है")}</th>
                <th scope="col">{t("Variables", "Variables", "चर")}</th>
                <th scope="col">{t("Marked", "Chuna hua", "चिह्नित")}</th>
              </tr>
            </thead>
            <tbody>
              {doc.frames.map((fr, k) => (
                <tr key={k} aria-current={k === i ? "step" : undefined} className={k === i ? "on" : ""}>
                  <td className="num dry-tstep">
                    {/* the current row: a ▶ and a bold number, not only its colour */}
                    {k === i && <span aria-hidden="true">▶ </span>}
                    {k + 1}
                  </td>
                  <td lang={capLang}>{bi(fr.caption, cap)}</td>
                  <td className="mono tiny">{varsOf(fr).map((v) => `${v.name}=${v.v}`).join("  ")}</td>
                  <td className="mono tiny">{markedOf(doc, fr, t)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={`dry-stage-wrap ${scroll && edges.l ? "fade-l" : ""} ${scroll && edges.r ? "fade-r" : ""}`}>
          <div
            className={`dry-stage paper-grid ${scroll ? "scroll" : ""}`}
            ref={stage}
            onScroll={scroll ? edgesOf : undefined}
            tabIndex={scroll ? 0 : undefined}
            role={scroll ? "region" : undefined}
            aria-label={scroll ? t("Drawing, scrolls sideways", "Drawing, side me scroll hoti hai", "चित्र, बगल में स्क्रॉल") : undefined}
          >
            <div className="dry-canvas" style={{ width: scroll ? lay.size.w * 0.75 : undefined, aspectRatio: `${lay.size.w} / ${lay.size.h}` }}>
              <DryStage doc={doc} frame={f} lang={cap} labelledBy={descId} narrow={useNarrow} />
            </div>
          </div>
          {scroll && (
            <p className="dry-scroll-hint tiny" aria-hidden="true">
              ↔ {t("Scroll sideways to see all of it", "Poora dekhne ke liye side me scroll karo", "पूरा देखने के लिए बगल में स्क्रॉल करें")}
            </p>
          )}
        </div>
      )}
      {vars.length > 0 && !table && (
        <div className="dry-vars2 mono" aria-hidden="true">
          {vars.map((v) => (
            <span key={`${v.name}-${i}`} className={v.changed ? "chg" : ""}>
              {v.name} = <b>{String(v.v)}</b>
            </span>
          ))}
        </div>
      )}
      <div className="dry-cap" onPointerDown={down} onPointerUp={up}>
        <span className={`dry-step ${f.done ? "ok" : ""}`}>
          {t("Step", "Kadam", "चरण")} {i + 1} / {n}
        </span>
        <span className="grow" lang={capLang}>
          {bi(f.caption, cap)}
        </span>
      </div>
      <div className="dry-ctrl2">
        <div className="dry-btns">
          <button className="icon-btn" onClick={() => go(0)} disabled={i === 0} aria-label={t("First step", "Pehla kadam", "पहला चरण")} data-tip={t("First step", "Pehla kadam", "पहला चरण")}>
            <ChevronFirst />
          </button>
          <button className="icon-btn" onClick={() => go(i - 1)} disabled={i === 0} aria-label={t("Previous step", "Pichhla kadam", "पिछला चरण")} data-tip={t("Previous step", "Pichhla kadam", "पिछला चरण")}>
            <ChevronLeft />
          </button>
          <button
            className="btn sm pri dry-play"
            onClick={() => {
              if (last) {
                setI(0);
                setPlay(true);
              } else setPlay(!play);
            }}
            aria-label={play ? t("Pause", "Roko", "रोकें") : last ? t("Again", "Phir se", "फिर से") : t("Play", "Chalao", "चलाएँ")}
          >
            {play ? <Pause /> : <Play />}
            <span className="dry-play-l">{play ? t("Pause", "Roko", "रोकें") : last ? t("Again", "Phir se", "फिर से") : t("Play", "Chalao", "चलाएँ")}</span>
          </button>
          <button className="icon-btn" onClick={() => go(i + 1)} disabled={last} aria-label={t("Next step", "Agla kadam", "अगला चरण")} data-tip={t("Next step", "Agla kadam", "अगला चरण")}>
            <ChevronRight />
          </button>
          <button className="icon-btn" onClick={() => go(n - 1)} disabled={last} aria-label={t("Last step", "Aakhri kadam", "आख़िरी चरण")} data-tip={t("Last step", "Aakhri kadam", "आख़िरी चरण")}>
            <ChevronLast />
          </button>
        </div>
        <input
          type="range"
          className="dry-range"
          min={0}
          max={n - 1}
          value={i}
          onChange={(e) => go(+e.target.value)}
          aria-label={t("Step", "Kadam", "चरण")}
          aria-valuetext={stepOf(t, i + 1, n)}
        />
      </div>
      <div className="dry-opts">
        <Seg
          label={t("Speed", "Raftaar", "गति")}
          value={speed}
          onChange={setSpeed}
          items={[
            { id: "0.5", label: "0.5×" },
            { id: "1", label: "1×" },
            { id: "2", label: "2×" },
          ]}
        />
        {!capFixed && (
          <Seg
            label={t("Caption language", "Caption ki bhasha", "कैप्शन की भाषा")}
            value={cap}
            onChange={setCap}
            items={[
              { id: "en", label: "EN", aria: "EN: English" },
              { id: "hi-Latn", label: "HG", aria: "HG: Hinglish" },
            ]}
          />
        )}
        <span className="grow" />
        {/* Table is a switch (aria-pressed); Code opens a panel (a disclosure: aria-expanded + aria-controls). */}
        <button className="btn sm ghost dry-opt" aria-pressed={table} onClick={() => setTable(!table)}>
          <Table2 />
          {t("Table", "Table", "तालिका")}
        </button>
        <button className="btn sm ghost dry-opt" onClick={() => setCode(!code)} aria-expanded={code} aria-controls={codeId}>
          <CodeXml />
          {t("Code", "Code", "कोड")}
          {line && <span className="dry-lnum">· {t("line", "line", "पंक्ति")} {line}</span>}
        </button>
        {!inDialog && (
          <button className="icon-btn" onClick={() => setBig(true)} aria-label={t("Expand", "Bada karo", "बड़ा करें")} data-tip={t("Expand", "Bada karo", "बड़ा करें")}>
            <Maximize2 />
          </button>
        )}
      </div>
      <div className="dry-code" id={codeId} hidden={!code}>
        {code && (
          <>
            <div className="dry-code-h tiny">
              <b>{codeLang}</b>
              {line && (
                <span className="faint">
                  {t("this step runs line", "ye kadam line chalata hai", "यह चरण पंक्ति चलाता है")} {line}
                </span>
              )}
            </div>
            <pre className="code" tabIndex={0} aria-label={`${codeLang} ${t("code", "code", "कोड")}`}>
              {codeDoc.src.split("\n").map((l, k) => (
                <span key={k} className={`ln ${k + 1 === line ? "mark" : ""}`}>
                  {tokenize(l)}
                  {l === "" ? " " : null}
                  {k + 1 === line && <span className="dry-tag">◀ {t("line", "line", "पंक्ति")} {line}</span>}
                </span>
              ))}
            </pre>
          </>
        )}
      </div>
      {!inDialog && (
        <Modal open={big} onClose={() => setBig(false)} title={label} wide className="full">
          <DryRun doc={doc} codeLang={codeLang} start={i} inDialog codeOpen={code} cap={capFixed} />
        </Modal>
      )}
    </figure>
  );
}
