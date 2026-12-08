import type { Report, Stop } from "./report.ts";

/**
 * Developer tools opened during a proctored contest, as the window's size gives them away (docs/learn/CONTEST.md
 * §6.2; lane C2), with `devtools` on.
 *
 * In full screen the page should fill the screen. Developer tools docked at a side or the bottom take a slice of it, so
 * the page's viewport loses its screen's shape: narrower for a side, shorter for the bottom. That is measured every
 * {@link DEVTOOLS_EVERY_MS} as the gap between the viewport and the screen's shape at the viewport's own scale
 * ({@link devtoolsGap}), so the browser's zoom, the display's pixel ratio and pinch zoom change nothing: the spec's
 * `outerWidth − innerWidth` mixes device pixels with CSS pixels at any zoom but 100%, which would flag a candidate who
 * only zoomed in. A gap of {@link DEVTOOLS_GAP} CSS pixels or more at two checks running is reported once
 * (`devtools { how: "size", dw, dh }`) and {@link DevtoolsOptions.onFound} is called (a picture of the screen); it is
 * reported again only after it has closed.
 *
 * Only in full screen: outside it, side panels and window sizes are the candidate's business. Developer tools in a
 * window of their own (undocked) change nothing here: the screen pictures may show them. No `debugger` trap: it stops
 * the page, and that is hostile to an honest candidate.
 */

export const DEVTOOLS_GAP = 160;
export const DEVTOOLS_EVERY_MS = 2_000;
/** Checks in a row over the gap before it is reported. */
export const DEVTOOLS_CHECKS = 2;

export interface ViewSize {
  readonly innerWidth: number;
  readonly innerHeight: number;
  readonly screenWidth: number;
  readonly screenHeight: number;
}

/** How much narrower (dw) and shorter (dh) the viewport is than the screen's shape, in CSS pixels; 0 when it is not. */
export function devtoolsGap(view: ViewSize): { readonly dw: number; readonly dh: number } {
  const { innerWidth: w, innerHeight: h, screenWidth: sw, screenHeight: sh } = view;
  if (!(w > 0 && h > 0 && sw > 0 && sh > 0)) return { dw: 0, dh: 0 };
  const shape = sw / sh;
  return { dw: Math.max(0, Math.round(h * shape - w)), dh: Math.max(0, Math.round(w / shape - h)) };
}

/** The state of the check: how many checks in a row were over, and whether this opening was reported. */
export interface DevtoolsState {
  readonly over: number;
  readonly reported: boolean;
}

/** One check: the next state, and the gap to report when this check is the one that reports it. */
export function devtoolsStep(state: DevtoolsState, gap: { dw: number; dh: number }): { state: DevtoolsState; found: { dw: number; dh: number } | null } {
  const open = gap.dw >= DEVTOOLS_GAP || gap.dh >= DEVTOOLS_GAP;
  if (!open) return { state: { over: 0, reported: false }, found: null };
  const over = state.over + 1;
  if (over >= DEVTOOLS_CHECKS && !state.reported) return { state: { over, reported: true }, found: gap };
  return { state: { over, reported: state.reported }, found: null };
}

export interface DevtoolsOptions {
  readonly report: Report;
  /** Reported: a picture of the screen (trigger event:devtools). */
  readonly onFound?: () => void;
  readonly doc?: Document;
}

const viewOf = (win: Window): ViewSize => ({ innerWidth: win.innerWidth, innerHeight: win.innerHeight, screenWidth: win.screen.width, screenHeight: win.screen.height });

export function watchDevtools(options: DevtoolsOptions): Stop {
  const doc = options.doc ?? document;
  const win = doc.defaultView;
  if (win === null) return () => undefined;
  let state: DevtoolsState = { over: 0, reported: false };
  const timer = setInterval(() => {
    if (doc.fullscreenElement == null) {
      state = { over: 0, reported: state.reported };
      return;
    }
    const step = devtoolsStep(state, devtoolsGap(viewOf(win)));
    state = step.state;
    if (step.found !== null) {
      options.report("devtools", { how: "size", dw: step.found.dw, dh: step.found.dh });
      options.onFound?.();
    }
  }, DEVTOOLS_EVERY_MS);
  return () => clearInterval(timer);
}
