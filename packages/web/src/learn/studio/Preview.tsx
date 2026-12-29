import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useLearn } from "../context.tsx";
import type { Tri } from "../screens.ts";
import { fill } from "../text.ts";
import type { Building } from "./builder.ts";
import { openFrame, type PreviewFrame } from "./frame.ts";
import { Back, Fit, Forward, Monitor, Reload, Smartphone, Tablet } from "./glyphs.tsx";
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

/** A page of the project that was open, and what its link brought with it. */
interface Stop {
  readonly path: string;
  readonly arrive?: Arrival | undefined;
}
/** Most pages the back button remembers. */
const STOPS = 50;

/** The page of the project an address names (`/`, `/about.html?x=1`, `about.html`); null when it has none such. */
export function pageAt(address: string, entry: string, files: Readonly<Record<string, unknown>>): Stop | null {
  const [, name = "", at = ""] = /^\/?([^?#]*)(.*)$/s.exec(address.trim()) ?? [];
  const path = name === "" ? entry : name;
  return path.endsWith(".html") && Object.hasOwn(files, path) ? { path, arrive: { at, local: [], session: [] } } : null;
}

/**
 * The learner's page as it stands, beside its code, with a browser's bar over it: back, forward, reload, the address. The console's lines go to `hear`; `fresh` says a new page has begun.
 * Where the code goes through the compiler, the page is the last one that built, and a strip says so when it is not the newest.
 */
export function Preview({ building, entry, title = SW.frame, fresh, hear, onProblems }: { readonly title?: Tri; readonly building: Building; readonly entry: string; readonly fresh: () => void; readonly hear: (message: Extract<FromFrame, { kind: "log" | "crash" }>) => void; /** Null where the code shown is not the learner's to put right. */ readonly onProblems: (() => void) | null }) {
  const built = building.page;
  const { needed } = building;
  const { t } = useLearn();
  const [size, setSize] = useState<Size>("fit");
  const id = useId();
  const [trail, setTrail] = useState<{ readonly stops: readonly Stop[]; readonly i: number }>({ stops: [{ path: entry }], i: 0 });
  const page = trail.stops[trail.i]!.path;
  /** The end of the page's address (`?…#…`), until it is made afresh. */
  const [tail, setTail] = useState("");
  /** What is being typed in the address; null while nothing is. */
  const [typed, setTyped] = useState<string | null>(null);
  const [lost, setLost] = useState<string | null>(null);
  const [stuck, setStuck] = useState(false);
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const shown = useRef<PreviewFrame | null>(null);
  const making = useRef<PreviewFrame | null>(null);
  /** What came with the link just followed, for the page it opens; one made afresh begins with nothing. */
  const arrive = useRef<Arrival | undefined>(undefined);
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
    setTail(brought?.at ?? "");
    const next = openFrame({
      into,
      arrive: brought,
      ...now,
      entry: Object.hasOwn(now.files, at) ? at : entry,
      title: t(title),
      hear: (message) => {
        if (making.current !== next && shown.current !== next) return;
        if (message.kind === "log" || message.kind === "crash") latest.current.hear(message);
        else if (message.kind === "open" && Object.hasOwn(latest.current.built?.files ?? {}, message.path)) {
          visit.current({ path: message.path, arrive: message.arrive });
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
  }, [entry, t, title]);

  const go = (i: number, stops = trail.stops) => {
    arrive.current = stops[i]!.arrive;
    setTyped(null);
    setLost(null);
    setTrail({ stops, i });
  };
  const visit = useRef((_to: Stop) => undefined as void);
  visit.current = (to) => {
    const stops = [...trail.stops.slice(0, trail.i + 1), to].slice(-STOPS);
    go(stops.length - 1, stops);
  };
  const first = useRef(true);
  useEffect(() => {
    if (built === null) return;
    // What the compiler made has waited for the typing to stop already.
    const timer = setTimeout(make, first.current || needed ? 0 : REFRESH_MS);
    first.current = false;
    return () => clearTimeout(timer);
  }, [built, needed, make]);
  // Another page of the project comes at once.
  const shownTrail = useRef(trail);
  useEffect(() => {
    if (shownTrail.current === trail) return;
    shownTrail.current = trail;
    make();
  }, [trail, make]);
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

  const on = Object.hasOwn(built?.files ?? {}, page) ? page : entry;
  const address = `/${on === entry ? "" : on}${tail}`;
  const open = (event: FormEvent) => {
    event.preventDefault();
    const to = pageAt(typed ?? address, entry, built?.files ?? {});
    if (to === null) setLost((typed ?? address).trim());
    else visit.current(to);
  };

  return (
    <>
      <div className="sto-nav">
        <button type="button" className="ln-icon-btn ln-sm" aria-label={t(SW.back)} title={t(SW.back)} disabled={trail.i === 0} onClick={() => go(trail.i - 1)}>
          <Back />
        </button>
        <button type="button" className="ln-icon-btn ln-sm" aria-label={t(SW.forward)} title={t(SW.forward)} disabled={trail.i === trail.stops.length - 1} onClick={() => go(trail.i + 1)}>
          <Forward />
        </button>
        <button type="button" className="ln-icon-btn ln-sm" aria-label={t(SW.refresh)} title={t(SW.refresh)} onClick={make}>
          <Reload />
        </button>
        <form className="sto-address" onSubmit={open}>
          <input
            className="ln-input"
            aria-label={t(SW.address)}
            value={typed ?? address}
            maxLength={300}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            aria-invalid={lost !== null}
            {...(lost === null ? {} : { "aria-describedby": `${id}-lost` })}
            onChange={(event) => {
              setTyped(event.target.value);
              setLost(null);
            }}
            onBlur={() => {
              if (lost === null) setTyped(null);
            }}
          />
        </form>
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
      </div>
      {lost === null ? null : (
        <p className="sto-strip" role="alert" id={`${id}-lost`} data-content>
          {fill(t(SW.noSuchPage), { page: lost })}
        </p>
      )}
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
function BuildStrip({ building: { build, page, again }, onProblems }: { readonly building: Building; readonly onProblems: (() => void) | null }) {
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
      {state === "broken" && onProblems === null ? null : (
        <button type="button" className="ln-btn ln-btn-sm" onClick={state === "broken" ? onProblems! : again}>
          {t(state === "broken" ? SW.seeProblems : SW.tryAgain)}
        </button>
      )}
    </div>
  );
}
