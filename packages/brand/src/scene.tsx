import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { guardScene, type SceneControl, type SceneDoc, type SceneFrame, type SceneMark, type SceneTone } from "@parikshaa/core/scene";
import { Seg, useMedia } from "./kit";
import { between, drawn, full, langOfName, langOfText, nameIn, say, short, type DrawnPanel, type Lang } from "./scene-math";
import { Panel, slotOf, ToneSign } from "./scene-panels";

/**
 * The interactive picture under an ML problem's statement (docs/learn/ML-WEB-BUILD.md; the doc is
 * `parikshaa.visual/scene@1`, core's scene.ts). The doc holds every state, worked out when the problem was built: the
 * learner's controls pick a scene, Play and the step slider move through its frames, and this only draws the one
 * picked. No code comes with the content.
 *
 * - **Moves.** A mark that is in both frames glides from one to the other (scene-math.ts `between`); under
 *   prefers-reduced-motion, or while a tab is hidden, the next frame is simply there.
 * - **Room.** Every panel, the caption and the readouts keep the room of their largest frame, so nothing under the
 *   picture jumps while it plays.
 * - **Without the drawing.** The alt text, the caption and the readouts are words; "Show as a table" writes the frame's
 *   own numbers in place of the drawing. A step the learner takes is announced; Play is silent.
 * - **Keys.** On the figure itself: the arrows step, Home and End go to the ends, Space plays. Each control is a
 *   native slider or a radio group with its own keys.
 *
 * A scene of single frames has nothing to step through, so Play and the slider at the foot move its first slider
 * control instead.
 */

export interface SceneWords {
  readonly play: string;
  readonly pause: string;
  readonly again: string;
  readonly back: string;
  readonly next: string;
  readonly reset: string;
  readonly step: string;
  readonly of: (i: number, n: number) => string;
  readonly table: string;
  readonly drawing: string;
  readonly hint: string;
  readonly figure: string;
  readonly now: string;
  readonly scrolls: string;
  readonly tones: Readonly<Record<SceneTone, string>>;
  readonly what: string;
  readonly values: string;
  readonly from: string;
  readonly to: string;
  readonly boxes: string;
  /** The two ends of a line without an arrow. */
  readonly one: string;
  readonly other: string;
  /** A bar's value that is not known yet. */
  readonly unknown: string;
  /** Beside a y axis that grows downwards. */
  readonly down: string;
}

export const SCENE_WORDS: SceneWords = {
  play: "Play",
  pause: "Pause",
  again: "Play again",
  back: "Step back",
  next: "Step forward",
  reset: "Reset",
  step: "Step",
  of: (i, n) => `Step ${i} of ${n}`,
  table: "Show as a table",
  drawing: "Show the picture",
  hint: "Press Play, or drag to any step",
  figure: "Interactive picture",
  now: "Values now",
  scrolls: "(scrolls sideways)",
  tones: { main: "blue", second: "orange", third: "violet", good: "good", bad: "bad", mute: "grey" },
  what: "What",
  values: "Values",
  from: "From",
  to: "To",
  boxes: "Box",
  one: "One end",
  other: "Other end",
  unknown: "not known yet",
  down: "from the top down",
};

export interface SceneProps {
  /** As the API serves it: checked again here. */
  readonly doc: unknown;
  /** What it shows, in the reading language: read out first, and shown in its place when the doc cannot be drawn. */
  readonly alt: string;
  readonly lang?: Lang;
  readonly words?: SceneWords;
  /** Puts the controls where the page wants them (Learn: a portal to the box's head). Without it: above the drawing. */
  readonly place?: ((controls: ReactNode) => ReactNode) | undefined;
  readonly className?: string;
}

const Icon = ({ d, fill = false }: { readonly d: string; readonly fill?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={fill ? 1.5 : 2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const I = {
  play: "M7 4.5v15l12-7.5z",
  pause: "M7 5h3.2v14H7zM13.8 5H17v14h-3.2z",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  again: "M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.4M3.5 3.6v4.8h4.8",
  table: "M4 5h16v14H4zM4 10h16M4 14.5h16M10 10v9",
  picture: "M4 19V5M4 19h16M8 15l3.5-4 3 2.5L20 7",
} as const;

export function Scene({ doc, alt, lang = "en", words = SCENE_WORDS, place, className }: SceneProps) {
  const checked = useMemo(() => guardScene(doc), [doc]);
  if (!checked.ok) return <p className="sc-alt" lang={lang === "hi-Latn" ? "en-IN" : "en"}>{alt}</p>;
  return <Player doc={checked.doc} alt={alt} lang={lang} words={words} place={place} className={className} />;
}

/** The scene a control's picks name: the last control's values turn fastest (core's scene.ts). */
export const sceneAt = (controls: readonly SceneControl[], picks: readonly number[]): number => controls.reduce((at, c, i) => at * c.values.length + picks[i]!, 0);

/** Time on a frame while it plays: enough to read its caption. */
const stay = (frame: SceneFrame, lang: Lang): number => Math.max(1100, Math.min(2600, 700 + say(frame.caption, lang).length * 14));
const GLIDE = 380;
const SWEEP = 650;
const SIDE_BY_SIDE = 640;

const still = (): boolean => typeof requestAnimationFrame === "undefined" || typeof window.matchMedia !== "function" || document.hidden;

/** The panels as they are drawn now: `to`, or on the way to it from what was last drawn. */
function useGlide(to: readonly DrawnPanel[], calm: boolean): readonly DrawnPanel[] {
  const [shown, setShown] = useState(to);
  const now = useRef(to);
  useLayoutEffect(() => {
    const from = now.current;
    if (from === to) return undefined;
    const put = (p: readonly DrawnPanel[]) => {
      now.current = p;
      setShown(p);
    };
    if (calm || still()) {
      put(to);
      return undefined;
    }
    let id = 0;
    let start: number | null = null;
    const tick = (time: number) => {
      start ??= time;
      const t = Math.min(1, (time - start) / GLIDE);
      put(between(from, to, 1 - (1 - t) ** 3));
      if (t < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [to, calm]);
  return shown;
}

/** An element's inner width, in whole pixels; `first` until it is measured. */
function useWidth(first: number): readonly [(el: HTMLElement | null) => void, number] {
  const [width, setWidth] = useState(first);
  const observer = useRef<ResizeObserver | null>(null);
  const ref = useCallback((el: HTMLElement | null) => {
    observer.current?.disconnect();
    observer.current = null;
    if (el === null) return;
    // Hidden (its box is folded): keep the width it had.
    const measure = () => el.clientWidth > 0 && setWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    observer.current = new ResizeObserver(measure);
    observer.current.observe(el);
  }, []);
  return [ref, width];
}

/**
 * The readouts' columns: each as wide as its widest label or value in any frame, as many in a row as fit; so a value
 * that gains a digit moves nothing, and a second row is there from the start.
 */
export function readoutRoom(all: readonly SceneFrame[], width: number, lang: Lang): { readonly columns: string; readonly rows: number } | null {
  const needs: number[] = [];
  for (const f of all) f.readouts?.forEach((r, k) => (needs[k] = Math.max(needs[k] ?? 64, nameIn(r.label, lang).length * 7.8 + 20, r.value.length * 11.2)));
  if (needs.length === 0) return null;
  const GAP = 24;
  for (let per = needs.length; per > 0; per--) {
    const columns = Array.from({ length: per }, (_x, c) => Math.ceil(Math.max(...needs.filter((_n, k) => k % per === c))));
    if (per === 1 || columns.reduce((a, b) => a + b + GAP, -GAP) <= width) return { columns: columns.map((c) => `${per === 1 ? Math.min(c, width) : c}px`).join(" "), rows: Math.ceil(needs.length / per) };
  }
  return null;
}

function Range({ id, label, count, at, onPick, says, disabled = false }: { readonly id?: string; readonly label: string; readonly count: number; readonly at: number; readonly onPick: (i: number) => void; readonly says: string; readonly disabled?: boolean }) {
  return (
    <input
      type="range"
      className="sc-range"
      {...(id === undefined ? {} : { id })}
      min={0}
      max={count - 1}
      step={1}
      value={at}
      disabled={disabled}
      onChange={(e) => onPick(Number(e.target.value))}
      aria-label={label}
      aria-valuetext={says}
      style={{ "--at": `${count < 2 ? 0 : (at / (count - 1)) * 100}%` } as CSSProperties}
    />
  );
}

function Player({ doc, alt, lang, words, place, className }: { readonly doc: SceneDoc; readonly alt: string; readonly lang: Lang; readonly words: SceneWords; readonly place: SceneProps["place"]; readonly className: string | undefined }) {
  const first = useMemo(() => doc.controls.map((c) => c.start), [doc]);
  const [picks, setPicks] = useState(first);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [table, setTable] = useState(false);
  // Play says nothing; a step the learner takes is announced.
  const [loud, setLoud] = useState(false);
  const [doc0, setDoc0] = useState(doc);
  if (doc0 !== doc) {
    setDoc0(doc);
    setPicks(first);
    setStep(0);
    setPlaying(false);
  }
  const root = useRef<HTMLElement>(null);
  const [measure, width] = useWidth(520);
  const uid = useId();
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  const single = useMemo(() => doc.scenes.every((s) => s.frames.length === 1), [doc]);
  /** The control that Play moves when no scene has steps; -1 when there is none. */
  const swept = single ? doc.controls.findIndex((c) => c.kind === "slider") : -1;
  const safe = picks.length === doc.controls.length ? picks : first;
  const frames = (doc.scenes[sceneAt(doc.controls, safe)] ?? doc.scenes[0]!).frames;
  const i = Math.min(step, frames.length - 1);
  const frame = frames[i]!;
  const n = swept === -1 ? frames.length : doc.controls[swept]!.values.length;
  const at = swept === -1 ? i : safe[swept]!;
  const last = at >= n - 1;
  /** Some value of the controls has steps: the row to play them stays, shut, for one that has none. */
  const plays = n > 1 || doc.scenes.some((s) => s.frames.length > 1);

  const move = useCallback(
    (to: number) => {
      const k = Math.max(0, Math.min(n - 1, to));
      if (swept === -1) setStep(k);
      else setPicks((was) => was.map((v, j) => (j === swept ? k : v)));
    },
    [n, swept],
  );
  const go = (to: number) => {
    setPlaying(false);
    setLoud(true);
    move(to);
  };
  const toggle = () => {
    if (n < 2) return;
    setLoud(false);
    if (!playing && last) move(0);
    setPlaying(!playing);
  };
  const pick = (control: number, value: number) => {
    setLoud(true);
    setPicks(safe.map((v, j) => (j === control ? value : v)));
  };
  const reset = () => {
    setPlaying(false);
    setLoud(true);
    setPicks(first);
    setStep(0);
  };

  useEffect(() => {
    if (!playing) return undefined;
    if (last) {
      setPlaying(false);
      return undefined;
    }
    const timer = window.setTimeout(() => move(at + 1), swept === -1 ? stay(frame, lang) : SWEEP);
    return () => window.clearTimeout(timer);
  }, [playing, last, at, move, frame, lang, swept]);

  // It stops when the tab hides, or when the picture leaves the screen or is folded away.
  useEffect(() => {
    if (!playing) return undefined;
    const hide = () => document.hidden && setPlaying(false);
    document.addEventListener("visibilitychange", hide);
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((seen) => seen.some((e) => !e.isIntersecting) && setPlaying(false));
    if (root.current !== null) io?.observe(root.current);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      io?.disconnect();
    };
  }, [playing]);

  const onKey = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget || e.altKey || e.ctrlKey || e.metaKey || n < 2) return;
    if (e.key === "ArrowRight") go(at + 1);
    else if (e.key === "ArrowLeft") go(at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(n - 1);
    else if (e.key === " ") toggle();
    else return;
    e.preventDefault();
  };

  /* --- the room each part keeps ------------------------------------------------------------------------------------ */

  const target = useMemo(() => drawn(frame, doc.marks), [frame, doc]);
  const shown = useGlide(target, reduced);
  const all = useMemo(() => doc.scenes.flatMap((s) => s.frames), [doc]);
  const share = useMemo(() => Math.max(...all.map((f) => f.panels.length)), [all]);
  const beside = share > 1 && width >= SIDE_BY_SIDE;
  const each = Math.floor(beside ? (width - 20) / 2 : width);
  const slots = useMemo(
    () => Array.from({ length: share }, (_x, k) => slotOf(all.flatMap((f) => drawn(f, doc.marks).slice(k, k + 1)), each, beside ? 1 : share, lang)),
    [all, doc, each, beside, share, lang],
  );
  const tallest = Math.max(...slots.map((s) => s.height));
  const outs = useMemo(() => readoutRoom(all, width, lang), [all, width, lang]);
  /** The longest captions: which of them takes the most lines depends on where they break, so several keep the room. */
  const rooms = useMemo(() => [...new Set(all.map((f) => say(f.caption, lang)))].sort((a, b) => b.length - a.length).slice(0, 20), [all, lang]);

  const caption = say(frame.caption, lang);
  const la = langOfText(frame.caption, lang);
  const controls = doc.controls.map((c, k) => {
    if (k === swept) return null;
    const label = say(c.label, lang);
    const value = nameIn(c.values[safe[k]!], lang);
    return (
      <div key={c.id} className={`sc-control sc-control-${c.kind}`}>
        <span className="sc-control-l" lang={langOfText(c.label, lang)} aria-hidden="true">
          {label}
        </span>
        {c.kind === "choice" ? (
          <Seg<string> label={label} value={String(safe[k])} onChange={(v) => pick(k, Number(v))} items={c.values.map((v, j) => ({ id: String(j), label: nameIn(v, lang) }))} />
        ) : (
          <>
            <Range label={label} count={c.values.length} at={safe[k]!} onPick={(v) => pick(k, v)} says={value} />
            <output className="sc-control-v" style={{ minWidth: `${Math.max(...c.values.map((v) => nameIn(v, lang).length))}ch` }} aria-hidden="true">
              {value}
            </output>
          </>
        )}
      </div>
    );
  });
  const bar = controls.some((c) => c !== null) ? <div className="sc-controls">{controls}</div> : null;
  const sweptControl = swept === -1 ? undefined : doc.controls[swept]!;
  const stepWords = sweptControl === undefined ? words.of(at + 1, n) : nameIn(sweptControl.values[at], lang);
  const playWord = playing ? words.pause : last && n > 1 ? words.again : words.play;
  const moved = at !== (swept === -1 ? 0 : first[swept]) || safe.some((v, k) => v !== first[k]);

  return (
    <figure ref={root} className={`sc${beside ? " sc-beside" : ""}${className === undefined ? "" : ` ${className}`}`} tabIndex={plays ? 0 : undefined} aria-roledescription={words.figure} aria-label={words.figure} aria-describedby={`${uid}-alt`} onKeyDown={onKey}>
      <p id={`${uid}-alt`} className="sc-sr" lang={lang === "hi-Latn" ? "en-IN" : "en"}>
        {alt}
      </p>
      {bar === null ? null : place === undefined ? <div className="sc-bar-in">{bar}</div> : place(bar)}
      <div className="sc-body">
        <div className="sc-stage" ref={measure} data-content>
          {table ? (
            <FrameTable panels={target} lang={lang} words={words} />
          ) : (
            slots.map((slot, k) => (
              <div key={k} className="sc-panel">
                <Panel p={shown[k]} slot={slot} w={each} h={beside ? tallest : slot.height} lang={lang} words={words} />
              </div>
            ))
          )}
        </div>
        {outs === null ? null : (
          <dl className="sc-outs" style={{ gridTemplateColumns: outs.columns, gridTemplateRows: `repeat(${outs.rows}, 46px)` }} aria-label={words.now} data-content>
            {(frame.readouts ?? []).map((r, k) => (
              <div key={k} className="sc-out" data-tone={r.tone ?? "mute"}>
                <dt lang={langOfName(r.label, lang)}>
                  {r.tone === undefined || r.tone === "mute" ? null : <ToneSign tone={r.tone} />}
                  {nameIn(r.label, lang)}
                </dt>
                <dd>{r.value.replace(/(^|[\s(])-(?=[\d.])/g, "$1−")}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="sc-cap" lang={la} data-content>
          {/* The longest captions, unseen, keep the room; the one on show stands in the same place. */}
          {rooms.map((text) => (
            <p key={text} className="sc-room" aria-hidden="true">
              {text}
            </p>
          ))}
          <p className="sc-cap-now" aria-live={playing || !loud ? "off" : "polite"}>
            {caption}
          </p>
        </div>
      </div>
      <div className="sc-foot">
        {!plays ? null : (
          <div className="sc-steps">
            <button type="button" className="sc-play" onClick={toggle} disabled={n < 2}>
              {playing ? <Icon d={I.pause} fill /> : last && n > 1 ? <Icon d={I.again} /> : <Icon d={I.play} fill />}
              <span>{playWord}</span>
            </button>
            <button type="button" className="quiet sc-btn" onClick={() => go(at - 1)} disabled={at === 0} aria-label={words.back} title={words.back}>
              <Icon d={I.back} />
            </button>
            <button type="button" className="quiet sc-btn" onClick={() => go(at + 1)} disabled={last} aria-label={words.next} title={words.next}>
              <Icon d={I.next} />
            </button>
            <Range label={sweptControl === undefined ? words.step : say(sweptControl.label, lang)} count={n} at={at} onPick={go} says={stepWords} disabled={n < 2} />
            <span className="sc-count" aria-hidden="true">
              {sweptControl === undefined ? (
                <>
                  <b>{at + 1}</b> / {n}
                </>
              ) : (
                <>
                  {say(sweptControl.label, lang)} <b style={{ minWidth: `${Math.max(...sweptControl.values.map((v) => nameIn(v, lang).length))}ch` }}>{stepWords}</b>
                </>
              )}
            </span>
          </div>
        )}
        <div className="sc-more">
          {!plays ? null : <span className="sc-hint">{words.hint}</span>}
          <button type="button" className="quiet sc-link" onClick={reset} disabled={!moved}>
            <Icon d={I.again} />
            {words.reset}
          </button>
          <button type="button" className="quiet sc-link" onClick={() => setTable(!table)}>
            <Icon d={table ? I.picture : I.table} />
            {table ? words.drawing : words.table}
          </button>
        </div>
      </div>
    </figure>
  );
}

/* ---------------- the frame as a table ---------------- */

const pair = (x: number, y: number): string => `(${short(x)}, ${short(y)})`;
const MARK_NAMES: Readonly<Record<SceneMark["type"], string>> = { line: "Line", area: "Area", dots: "Points", arrows: "Arrows", segments: "Lines", rects: "Boxes", words: "Words" };

/** A mark in words: every point of a short list; of a long one its ends, its lowest and its highest. */
export function markWords(m: SceneMark, lang: Lang): string {
  if (m.type === "words") return `${say(m.text, lang)} ${pair(...m.at)}`;
  if (m.type === "rects") return m.boxes.slice(0, 24).map((b, i) => `${m.labels?.[i] ? `${m.labels[i]}: ` : ""}${pair(b[0], b[1])} to ${pair(b[2], b[3])}`).join("; ");
  if ("pairs" in m) return m.pairs.slice(0, 24).map((b) => `${pair(b[0], b[1])} to ${pair(b[2], b[3])}`).join("; ") + (m.pairs.length > 24 ? `; and ${m.pairs.length - 24} more` : "");
  const labels = m.type === "dots" ? m.labels : undefined;
  if (m.points.length <= 24) return m.points.map((q, i) => `${labels?.[i] ? `${labels[i]} ` : ""}${pair(...q)}`).join(", ");
  const low = m.points.reduce((a, b) => (b[1] < a[1] ? b : a));
  const high = m.points.reduce((a, b) => (b[1] > a[1] ? b : a));
  return `${m.points.length} points from ${pair(...m.points[0]!)} to ${pair(...m.points[m.points.length - 1]!)}; lowest ${pair(...low)}, highest ${pair(...high)}`;
}

function FrameTable({ panels, lang, words }: { readonly panels: readonly DrawnPanel[]; readonly lang: Lang; readonly words: SceneWords }) {
  const sheet = (k: number, title: string, head: readonly string[], rows: readonly (readonly ReactNode[])[]) => (
    <div key={k} className="sc-sheet" tabIndex={0} role="region" aria-label={title}>
      <table>
        <caption>{title}</caption>
        <thead>
          <tr>
            {head.map((x, i) => (
              <th key={i} scope="col">
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  const toned = (tone: SceneTone | null | undefined) => (tone === null || tone === undefined || tone === "mute" ? "" : ` (${words.tones[tone]})`);
  return (
    <>
      {panels.map((p, k) => {
        const name = say(p.title, lang) || `${words.values} ${k + 1}`;
        if (p.type === "plot") return sheet(k, name, [words.what, p.xLabel === undefined && p.yLabel === undefined && p.yDown !== true ? words.values : `(${nameIn(p.xLabel, lang) || "x"}, ${nameIn(p.yLabel, lang) || "y"}${p.yDown === true ? ` ${words.down}` : ""})`], p.marks.map((m) => [`${MARK_NAMES[m.type]}${toned(m.tone)}`, markWords(m, lang)]));
        if (p.type === "bars") return sheet(k, name, [words.what, words.values], p.values.map((v, i) => [`${p.names[i]}${toned(p.tones?.[i])}`, v === null ? words.unknown : (p.shown?.[i] ?? "") !== "" ? p.shown![i] : p.plain === true ? full(v) : short(v)]));
        if (p.type === "net") {
          const text = new Map(p.nodes.map((x) => [x.id, `${x.text}${toned(x.tone)}`]));
          const alone = p.nodes.filter((x) => !p.edges.some((e) => e.from === x.id || e.to === x.id));
          return sheet(k, name, p.arrows === false ? [words.one, words.other, words.values] : [words.from, words.to, words.values], [...p.edges.map((e) => [text.get(e.from)!, text.get(e.to)!, `${e.text ?? ""}${toned(e.tone)}`]), ...alone.map((x) => [text.get(x.id)!, "", ""])]);
        }
        return sheet(k, name, ["", ...(p.colNames ?? p.rows[0]!.map((_c, i) => String(i)))], p.rows.map((row, r) => [p.rowNames?.[r] ?? String(r), ...row.map((c, i) => `${c === null ? "" : typeof c === "number" ? short(c) : c}${toned(p.tones?.[r]?.[i])}`)]));
      })}
    </>
  );
}
