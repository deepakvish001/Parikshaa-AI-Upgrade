import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PaneHead } from "@parikshaa/brand/kit";
import type { WebFiles } from "@parikshaa/core/web";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import { openFrame, type PreviewFrame } from "./frame.ts";
import { Fit, Monitor, Reload, Smartphone, Tablet } from "./glyphs.tsx";
import type { FromFrame } from "./shim.ts";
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

/** The learner's page as it stands, beside its code. The console's lines go to `hear`; `fresh` says a new page has begun. */
export function Preview({ files, entry, fresh, hear }: { readonly files: WebFiles; readonly entry: string; readonly fresh: () => void; readonly hear: (message: Extract<FromFrame, { kind: "log" | "crash" }>) => void }) {
  const { t } = useLearn();
  const [size, setSize] = useState<Size>("fit");
  const [page, setPage] = useState(entry);
  const [stuck, setStuck] = useState(false);
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const shown = useRef<PreviewFrame | null>(null);
  const making = useRef<PreviewFrame | null>(null);
  const latest = useRef({ files, page, fresh, hear });
  latest.current = { files, page, fresh, hear };

  const make = useCallback(() => {
    const into = holder.current;
    if (into === null) return;
    setStuck(false);
    making.current?.close();
    const { files: now, page: at } = latest.current;
    latest.current.fresh();
    // The page before it stays until this one is there: no white flash at every key.
    const next = openFrame({
      into,
      files: now,
      entry: Object.hasOwn(now, at) ? at : entry,
      title: t(SW.frame),
      hear: (message) => {
        if (making.current !== next && shown.current !== next) return;
        if (message.kind === "log" || message.kind === "crash") latest.current.hear(message);
        else if (message.kind === "open" && Object.hasOwn(latest.current.files, message.path)) setPage(message.path);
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

  const first = useRef(true);
  useEffect(() => {
    const timer = setTimeout(make, first.current ? 0 : REFRESH_MS);
    first.current = false;
    return () => clearTimeout(timer);
  }, [files, page, make]);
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
        {page === entry || !Object.hasOwn(files, page) ? null : (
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
      <div className={size === "fit" ? "sto-stage" : "sto-stage sto-device"} ref={stage}>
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
          hidden={stuck}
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
