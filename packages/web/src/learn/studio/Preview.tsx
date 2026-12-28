import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PaneHead } from "@parikshaa/brand/kit";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import type { Building } from "./builder.ts";
import { openFrame, type PreviewFrame } from "./frame.ts";
import { Fit, Monitor, Reload, Smartphone, Tablet } from "./glyphs.tsx";
import type { Arrival, FromFrame } from "./shim.ts";
import { SW } from "./words.ts";

/** How long after the last change the preview is made again. */
export const REFRESH_MS = 400;
/** A page still loading after this long is shown as it is. */
const SHOW_MS = 800;

const SIZES = [
  ["fit", SW.fit, null, <Fit key="i" />],
  ["phone", SW.phone, 375, <Smartphone key="i" />],
  ["tablet", SW.tablet, 768, <Tablet key="i" />],
  ["desktop", SW.desktop, 1280, <Monitor key="i" />],
] as const;
type Size = (typeof SIZES)[number][0];

/**
 * The learner's page as it stands, beside its code. The console's lines go to `hear`; `fresh` says a new page has begun.
 * Where the code goes through the compiler, the page is the last one that built, and a strip says so when it is not the newest.
 */
export function Preview({ building, entry, fresh, hear, onProblems }: { readonly building: Building; readonly entry: string; readonly fresh: () => void; readonly hear: (message: Extract<FromFrame, { kind: "log" | "crash" }>) => void; readonly onProblems: () => void }) {
  const built = building.page;
  const { needed } = building;
  const { t } = useLearn();
  const [size, setSize] = useState<Size>("fit");
  const [page, setPage] = useState(entry);
  const [stuck, setStuck] = useState(false);
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const shown = useRef<PreviewFrame | null>(null);
  const making = useRef<PreviewFrame | null>(null);
  /** What came with the link just followed, for the page it opens; one made afresh begins with nothing. */
  const arrive = useRef<Arrival | undefined>(undefined);
  const remake = useRef<() => void>(() => undefined);
  const latest = useRef({ built, page, fresh, hear });
  latest.current = { built, page, fresh, hear };

  const make = useCallback(() => {
    const into = holder.current;
    const { built: now, page: at } = latest.current;
    if (into === null || now === null) return;
    setStuck(false);
    making.current?.close();
    latest.current.fresh();
    // The page before it stays until this one is there: no white flash at every key.
    const brought = arrive.current;
    arrive.current = undefined;
    const next = openFrame({
      into,
      arrive: brought,
      ...now,
      entry: Object.hasOwn(now.files, at) ? at : entry,
      title: t(SW.frame),
      hear: (message) => {
        if (making.current !== next && shown.current !== next) return;
        if (message.kind === "log" || message.kind === "crash") latest.current.hear(message);
        else if (message.kind === "open" && Object.hasOwn(latest.current.built?.files ?? {}, message.path)) {
          arrive.current = message.arrive;
          if (message.path === latest.current.page) remake.current();
          else setPage(message.path);
        }
      },
      stuck: () => {
        if (making.current !== next && shown.current !== next) return;
        making.current = null;
        shown.current?.close();
        shown.current = null;
        setStuck(true);
      },
    });
    making.current = next;
    const show = () => {
      if (making.current !== next) return;
      making.current = null;
      shown.current?.close();
      shown.current = next;
    };
    void next.loaded.then(show, () => undefined);
    setTimeout(show, SHOW_MS);
  }, [entry, t]);

  remake.current = make;
  const first = useRef(true);
  useEffect(() => {
    if (built === null) return;
    // What the compiler made has waited for the typing to stop already.
    const timer = setTimeout(make, first.current || needed ? 0 : REFRESH_MS);
    first.current = false;
    return () => clearTimeout(timer);
  }, [built, needed, page, make]);
  useEffect(
    () => () => {
      making.current?.close();
      shown.current?.close();
      making.current = shown.current = null;
    },
    [],
  );

  useLayoutEffect(() => {
    const el = stage.current;
    if (el === null || typeof ResizeObserver === "undefined") return;
    const watch = new ResizeObserver(() => setRoom({ w: el.clientWidth, h: el.clientHeight }));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  // The page is laid out at the screen's real width and drawn smaller where the pane is narrower.
  const width = SIZES.find(([id]) => id === size)![2];
  const scale = width === null || room.w === 0 ? 1 : Math.min(1, room.w / width);

  return (
    <>
      <PaneHead>
        <span className="sto-pane-n">{t(SW.preview)}</span>
        {page === entry || !Object.hasOwn(built?.files ?? {}, page) ? null : (
          <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost" onClick={() => setPage(entry)}>
            {fill(t(SW.backTo), { file: entry })}
          </button>
        )}
        <span className="ln-grow" />
        <div className="sto-sizes" role="group" aria-label={t(SW.size)}>
          {SIZES.map(([id, label, px, glyph]) => {
            const name = px === null ? t(label) : `${t(label)}, ${fill(t(SW.px), { n: px })}`;
            return (
              <button key={id} type="button" aria-pressed={size === id} aria-label={name} title={name} onClick={() => setSize(id)}>
                {glyph}
              </button>
            );
          })}
        </div>
        <button type="button" className="ln-icon-btn ln-sm" aria-label={t(SW.refresh)} title={t(SW.refresh)} onClick={make}>
          <Reload />
        </button>
      </PaneHead>
      {needed ? <BuildStrip building={building} onProblems={onProblems} /> : null}
      <div className={size === "fit" ? "sto-stage" : "sto-stage sto-device"} ref={stage}>
        {built === null && building.build.state === "broken" ? <p className="ln-faint sto-none">{t(SW.noPage)}</p> : null}
        {stuck ? (
          <div className="sto-stuck" role="alert">
            <p>{t(SW.stuck)}</p>
            <button type="button" className="ln-btn ln-btn-pri" onClick={make}>
              <Reload />
              {t(SW.startAgain)}
            </button>
          </div>
        ) : null}
        <div
          className="sto-screen"
          ref={holder}
          hidden={stuck || built === null}
          style={width === null ? {} : { width: `${width}px`, height: room.h === 0 ? "100%" : `${Math.round(room.h / scale)}px`, marginLeft: `${Math.max(0, (room.w - width * scale) / 2)}px`, transform: `scale(${scale})` }}
        />
        {width === null || room.w === 0 ? null : (
          <span className="sto-px" aria-hidden="true">
            {width} px{scale < 1 ? ` · ${Math.round(scale * 100)}%` : ""}
          </span>
        )}
      </div>
    </>
  );
}

/** What stands between the code and its page, over the page: the compiler on its way, a build that failed, one that never ended. */
function BuildStrip({ building: { build, page, again }, onProblems }: { readonly building: Building; readonly onProblems: () => void }) {
  const { t } = useLearn();
  const { state } = build;
  if (state === "loading")
    return (
      <p className="sto-strip" role="status">
        {t(SW.getting)}
      </p>
    );
  if (state === "ready" || state === "building") return null;
  return (
    <div className="sto-strip sto-bad" role="alert">
      <p>{state === "broken" ? <><b>{t(SW.noBuild)}.</b>{page === null ? "" : ` ${t(SW.lastPage)}`}</> : t(state === "slow" ? SW.tooSlow : SW.lost)}</p>
      <button type="button" className="ln-btn ln-btn-sm" onClick={state === "broken" ? onProblems : again}>
        {t(state === "broken" ? SW.seeProblems : SW.tryAgain)}
      </button>
    </div>
  );
}
