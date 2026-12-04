import { useEffect, useRef, useState, type ReactNode } from "react";
import { Dialog } from "./ui.tsx";

/**
 * A picture in learner content (DESIGN-SYSTEM §8 "Figure", plan P14, F3 §3.8):
 * on a paper mat (`--figure-mat`), so a drawing made on white reads in the
 * dark theme too; its width and height from the API, so the page does not
 * jump; the right rendition for the screen (`srcSet`, 800w and 1600w); loaded
 * only near the screen. The whole picture is one button that enlarges it in
 * a dialog (Escape closes it, focus comes back). While it loads, a skeleton
 * the picture's shape; when it fails, a dashed box with its alt and "Try
 * again"; hidden by staff, its alt in italics. Words are in the picture's
 * caption, not in it: the caption is translated, a picture is not. Styles in
 * `figure.css`; Learn loads both lazily, with the pages that have pictures.
 */

/** The page's words (the buttons, the states); the alt and caption are the content's. English unless given. */
export interface FigureWords {
  readonly enlarge: string;
  readonly title: string;
  readonly close: string;
  readonly failed: string;
  readonly retry: string;
}

const WORDS: FigureWords = { enlarge: "Enlarge picture", title: "Picture", close: "Close", failed: "The picture did not load", retry: "Try again" };

export interface FigureProps {
  readonly src: string;
  /** The renditions for `srcset`, as `"… 800w, … 1600w"`; the browser picks one by `sizes`. */
  readonly srcSet?: string;
  readonly sizes?: string;
  readonly width: number;
  readonly height: number;
  /** What the picture shows (never the answer it leads to), in the reading language. */
  readonly alt: string;
  readonly caption?: ReactNode;
  /** The reading language of the alt and caption (`en`, or `en-IN` for Hinglish); the buttons stay in the page's. */
  readonly lang?: string;
  /** Hidden by staff: the alt, in italics, in the picture's place. */
  readonly hidden?: boolean;
  /** After a failure: fetch the picture again (a signed address that ran out gets a fresh `src`). Without it, the same `src` is tried again. */
  readonly onRetry?: () => void;
  readonly words?: Partial<FigureWords>;
}

type State = "loading" | "ok" | "error";

/** Two arrows out to the corners: the picture can be made bigger. */
function Zoom() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

export function Figure({ src, srcSet, sizes = "(max-width: 860px) 100vw, 800px", width, height, alt, caption, lang, hidden = false, onRetry, words }: FigureProps) {
  const w = { ...WORDS, ...words };
  const [state, setState] = useState<State>("loading");
  const [attempt, setAttempt] = useState(0);
  const [open, setOpen] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // A new address, or another try: loading again. A picture the browser already has may be done before React listens.
  useEffect(() => {
    const el = img.current;
    setState(el !== null && el.complete && el.naturalWidth > 0 ? "ok" : "loading");
  }, [src, attempt]);
  if (hidden) {
    return (
      <p className="fig-alt" lang={lang}>
        {alt}
      </p>
    );
  }
  const retry = () => {
    setState("loading");
    if (onRetry === undefined) setAttempt((n) => n + 1);
    else onRetry();
  };
  return (
    <figure className="fig" data-state={state}>
      {state === "error" ? (
        <div className="fig-fail" style={{ aspectRatio: `${width} / ${height}` }}>
          <b>{w.failed}</b>
          <span lang={lang}>{alt}</span>
          <button type="button" className="secondary" onClick={retry}>
            {w.retry}
          </button>
        </div>
      ) : (
        <button type="button" className="fig-btn" onClick={() => setOpen(true)}>
          <span className="fig-sr">{w.enlarge}: </span>
          <span className="fig-mat">
            <img
              key={`${src} ${attempt}`}
              ref={img}
              src={src}
              srcSet={srcSet}
              sizes={srcSet === undefined ? undefined : sizes}
              width={width}
              height={height}
              alt={alt}
              lang={lang}
              loading="lazy"
              decoding="async"
              onLoad={() => setState("ok")}
              onError={() => setState("error")}
            />
          </span>
          <span className="fig-zoom">
            <Zoom />
          </span>
        </button>
      )}
      {caption === undefined ? null : <figcaption lang={lang}>{caption}</figcaption>}
      {open ? (
        <Dialog label={w.title} variant="full" className="fig-dialog" onClose={() => setOpen(false)}>
          <div className="fig-dialog-head">
            <b>{w.title}</b>
            <button type="button" className="quiet" onClick={() => setOpen(false)}>
              {w.close}
            </button>
          </div>
          <span className="fig-mat fig-big">
            <img src={src} srcSet={srcSet} sizes={srcSet === undefined ? undefined : "100vw"} width={width} height={height} alt={alt} lang={lang} />
          </span>
          {caption === undefined ? null : (
            <p className="fig-cap-big" lang={lang}>
              {caption}
            </p>
          )}
        </Dialog>
      ) : null}
    </figure>
  );
}
