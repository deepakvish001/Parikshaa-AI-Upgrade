import { useId, useRef, useState } from "react";
import { Dialog } from "@parikshaa/brand/ui";
import type { LearnView } from "./learn-mode.ts";

/**
 * "Choose how you learn" (TP1 L2b, #32): the list, or Focus mode (one item at a time, the next one ready), each with
 * a small drawing of what it looks like, and "Remember my choice" (this device; learn-mode.ts). The sheet asks on its
 * first opening and from its ⋯ menu; a course page can ask the same (lane L2a) by rendering this with its own words
 * for where Focus mode starts.
 *
 * Each option is a button that chooses at once; the sheet's own way (catalog `meta.opening`) has focus to begin with
 * and says it is the suggested one. Escape or the scrim keeps the list, and asks nothing again this time.
 */

export const FM = {
  title: "Choose how you learn",
  sub: "You can change this later from the sheet's menu.",
  list: "List",
  listBody: "Every item on one page. Pick what to do next, filter, and come back to it.",
  focus: "Focus mode",
  focusBody: "One item at a time. When you finish one, the next is ready, in the sheet's order.",
  suggested: "Suggested for this sheet",
  remember: "Remember my choice",
  rememberHint: "On this device only.",
  close: "Close",
} as const;

/** A list of rows: what List looks like. */
function ListPicture() {
  return (
    <svg className="fm-pic" viewBox="0 0 120 72" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="118" height="70" rx="8" className="fm-pic-frame" />
      {[12, 28, 44, 60].map((y) => (
        <g key={y}>
          <circle cx="14" cy={y} r="3.5" className="fm-pic-dot" />
          <rect x="24" y={y - 3} width={y === 28 ? 54 : 70} height="6" rx="3" className="fm-pic-line" />
          <rect x="100" y={y - 3} width="10" height="6" rx="3" className="fm-pic-soft" />
        </g>
      ))}
    </svg>
  );
}

/** One pane with the next one waiting: what Focus mode looks like. */
function FocusPicture() {
  return (
    <svg className="fm-pic" viewBox="0 0 120 72" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="118" height="70" rx="8" className="fm-pic-frame" />
      <rect x="12" y="12" width="70" height="8" rx="4" className="fm-pic-line" />
      <rect x="12" y="26" width="84" height="5" rx="2.5" className="fm-pic-soft" />
      <rect x="12" y="35" width="76" height="5" rx="2.5" className="fm-pic-soft" />
      <rect x="12" y="44" width="80" height="5" rx="2.5" className="fm-pic-soft" />
      <rect x="78" y="56" width="30" height="9" rx="4.5" className="fm-pic-accent" />
    </svg>
  );
}

export function ViewChooser({
  suggested,
  onChoose,
  onClose,
}: {
  /** The sheet's own way: has focus to begin with, marked suggested. */
  readonly suggested: LearnView;
  /** The learner's pick, and whether to keep it on this device. */
  readonly onChoose: (view: LearnView, remember: boolean) => void;
  /** Closed without a pick (Escape, the scrim, Close): the list stays. */
  readonly onClose: () => void;
}) {
  const id = useId();
  const [remember, setRemember] = useState(false);
  const first = useRef<HTMLButtonElement>(null);
  const option = (view: LearnView) => {
    const own = view === suggested;
    return (
      <button key={view} ref={own ? first : undefined} type="button" className={`fm-option${own ? " fm-suggested" : ""}`} aria-describedby={`${id}-${view}`} onClick={() => onChoose(view, remember)}>
        {view === "list" ? <ListPicture /> : <FocusPicture />}
        <span className="fm-name">{view === "list" ? FM.list : FM.focus}</span>
        <span className="fm-body" id={`${id}-${view}`}>
          {view === "list" ? FM.listBody : FM.focusBody}
          {own ? <span className="fm-tag"> {FM.suggested}</span> : null}
        </span>
      </button>
    );
  };
  return (
    <Dialog label={FM.title} onClose={onClose} className="fm-dialog" initialFocus={first}>
      <div className="fm-head">
        <h2 className="fm-title">{FM.title}</h2>
        <button type="button" className="ln-btn ln-btn-ghost ln-btn-sm" onClick={onClose}>
          {FM.close}
        </button>
      </div>
      <p className="fm-sub ln-faint">{FM.sub}</p>
      <div className="fm-options">{(["list", "focus"] as const).map(option)}</div>
      <p className="fm-remember">
        <label className="fm-remember-label">
          <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} aria-describedby={`${id}-hint`} />
          {FM.remember}
        </label>
        <span className="ln-faint" id={`${id}-hint`}>
          {FM.rememberHint}
        </span>
      </p>
    </Dialog>
  );
}
