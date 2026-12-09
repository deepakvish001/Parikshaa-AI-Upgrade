import { countedExit } from "@parikshaa/core/browser";
import type { EventDetail } from "./transport.ts";
import { clip80, type Report } from "./report.ts";

/**
 * Full screen for a proctored contest (docs/learn/CONTEST.md §6.2, §6.3; lane C2).
 *
 * The page asks for full screen with a click (a browser allows it only from a user's gesture), and in Chromium also
 * holds the Escape key, so leaving takes a long press. Each exit is reported (`fullscreen_exit { n, expected? }`), and
 * so is each return (`fullscreen_return { awayMs }`). While out, the contest page covers the workspace with an overlay
 * ("Full screen left (2/5)") and a button that asks again; the clock keeps running.
 *
 * An exit the page brought about itself (the screen-share picker or a permission prompt leaves full screen) is one
 * {@link FullscreenWatch.expectExit} said was coming: it is reported with `expected: true` and not counted, here or on
 * the server, by core's one rule ({@link countedExit}). With `autoSubmitAfter` set, the exit that reaches it submits the
 * contest (`auto_submit`), and the notice told the candidate so; an invigilator can reopen it. The count survives a
 * reload, and a reload made while in full screen is itself an exit.
 *
 * This is what the browser reports. A changed browser could stay quiet; the server's own observations and the screen
 * pictures are weighed apart, and a person decides.
 */

/** How long after {@link FullscreenWatch.expectExit} an exit is the expected one (§6.2). */
export const EXPECT_EXIT_MS = 5_000;
/** A viewport this much narrower or shorter than when full screen began, in full screen, is a split view (`resize`). */
export const RESIZE_SHARE = 0.15;
/** At most one `resize` this often. */
export const RESIZE_EVERY_MS = 10_000;

/** Where the page stands with full screen: the overlay reads this. */
export interface FullscreenState {
  /** In full screen now. */
  readonly inFullscreen: boolean;
  /** Exits that counted, this attempt (a reload keeps them). */
  readonly counted: number;
  /** The exit that submits the contest; null for none. */
  readonly limit: number | null;
  /** When the page left full screen (the page's clock); null while in it. */
  readonly outSince: number | null;
  /** Until when an exit is the expected one, and why. */
  readonly expectedUntil: number;
  readonly expectedReason: string | null;
  /** The contest was submitted for its exits. */
  readonly submitted: boolean;
}

/** One step's outcome: the state after it, what to report, and whether the contest is now to be submitted. */
export interface FullscreenStep {
  readonly state: FullscreenState;
  readonly events: readonly { readonly kind: "fullscreen_exit" | "fullscreen_return" | "auto_submit"; readonly detail: EventDetail }[];
  readonly submit: boolean;
}

export function fullscreenState(limit: number | null, counted = 0, inFullscreen = false, now = Date.now()): FullscreenState {
  return { inFullscreen, counted, limit, outSince: inFullscreen ? null : now, expectedUntil: 0, expectedReason: null, submitted: limit !== null && counted >= limit };
}

/** The next exit, within `ms`, is one the page brings about: reported, not counted. */
export function expectExitStep(state: FullscreenState, reason: string, now: number, ms = EXPECT_EXIT_MS): FullscreenState {
  return { ...state, expectedUntil: now + ms, expectedReason: clip80(reason) };
}

/**
 * Leaving full screen. `reason` says how, when the page knows ("reload"): the page was reloaded while in full screen,
 * which leaves it. The count follows core's rule, so the page and the server agree.
 */
export function exitStep(state: FullscreenState, now: number, reason?: string): FullscreenStep {
  if (!state.inFullscreen) return { state, events: [], submit: false };
  const expected = now <= state.expectedUntil;
  const draft: EventDetail = expected ? { expected: true, ...(state.expectedReason === null ? {} : { reason: state.expectedReason }) } : reason === undefined ? {} : { reason: clip80(reason) };
  const counts = countedExit({ kind: "fullscreen_exit", detail: draft });
  const counted = state.counted + (counts ? 1 : 0);
  const events: FullscreenStep["events"][number][] = [{ kind: "fullscreen_exit", detail: { n: counted, ...draft } }];
  const due = counts && state.limit !== null && counted >= state.limit && !state.submitted;
  if (due) events.push({ kind: "auto_submit", detail: { reason: "fullscreen_exits", n: counted } });
  return {
    state: { ...state, inFullscreen: false, counted, outSince: now, expectedUntil: expected ? 0 : state.expectedUntil, expectedReason: expected ? null : state.expectedReason, submitted: state.submitted || due },
    events,
    submit: due,
  };
}

/** Back in full screen: how long the page was out. */
export function returnStep(state: FullscreenState, now: number): FullscreenStep {
  if (state.inFullscreen) return { state, events: [], submit: false };
  const awayMs = state.outSince === null ? 0 : Math.max(0, now - state.outSince);
  return { state: { ...state, inFullscreen: true, outSince: null }, events: [{ kind: "fullscreen_return", detail: { awayMs } }], submit: false };
}

/** What the full-screen overlay shows. */
export interface FullscreenOverlay {
  readonly show: boolean;
  readonly counted: number;
  readonly limit: number | null;
  /** The next counted exit submits the contest. */
  readonly lastChance: boolean;
  /**
   * The exits reached the limit: the contest is to be submitted. The page submits it (and again when the network is
   * back, or after a reload, until the server says it is closed).
   */
  readonly submitted: boolean;
}

/** The overlay's words: "Full screen left (2/5)", whether the next exit submits the contest, and whether it is due. */
export function overlayOf(state: FullscreenState): FullscreenOverlay {
  return { show: !state.inFullscreen, counted: state.counted, limit: state.limit, lastChance: state.limit !== null && !state.submitted && state.counted === state.limit - 1, submitted: state.submitted };
}

// --- kept across a reload ---------------------------------------------------------------------------------------------

/** What a reload must not forget: the exits counted, and whether the page was in full screen. */
export interface ExitMemory {
  readonly counted: number;
  readonly inFullscreen: boolean;
}

const memoryKey = (attemptId: string) => `parikshaa.contest.${attemptId}.fullscreen`;

export function loadExits(storage: Storage | null, attemptId: string): ExitMemory | null {
  try {
    const raw = storage?.getItem(memoryKey(attemptId));
    if (raw === null || raw === undefined) return null;
    const value = JSON.parse(raw) as Partial<ExitMemory>;
    return typeof value.counted === "number" && Number.isInteger(value.counted) && value.counted >= 0 && typeof value.inFullscreen === "boolean" ? { counted: value.counted, inFullscreen: value.inFullscreen } : null;
  } catch {
    return null;
  }
}

export function saveExits(storage: Storage | null, attemptId: string, memory: ExitMemory): void {
  try {
    storage?.setItem(memoryKey(attemptId), JSON.stringify(memory));
  } catch {
    // Storage full or refused: the server counts the same exits.
  }
}

// --- the browser -------------------------------------------------------------------------------------------------------

interface KeyboardLock {
  lock?(keys?: string[]): Promise<void>;
  unlock?(): void;
}

const fullscreenElementOf = (doc: Document): Element | null => doc.fullscreenElement ?? null;

/**
 * Asks for full screen: call it from a click. In Chromium the Escape key is held too, so leaving needs it pressed and
 * held. True when the page is in full screen after.
 */
export async function enterFullscreen(doc: Document = document): Promise<boolean> {
  const root = doc.documentElement;
  if (fullscreenElementOf(doc) === null) {
    if (typeof root.requestFullscreen !== "function") return false;
    try {
      await root.requestFullscreen({ navigationUI: "hide" });
    } catch {
      return false;
    }
  }
  const keyboard = (doc.defaultView?.navigator as (Navigator & { keyboard?: KeyboardLock }) | undefined)?.keyboard;
  await keyboard?.lock?.(["Escape"]).catch(() => undefined);
  return fullscreenElementOf(doc) !== null;
}

export interface FullscreenWatch {
  state(): FullscreenState;
  /** The next exit, within 5 seconds, is the page's own doing (a share picker, a permission prompt). */
  expectExit(reason: string, ms?: number): void;
  /** Ask again, from a click. */
  enter(): Promise<boolean>;
  stop(): void;
}

export interface FullscreenOptions {
  readonly report: Report;
  /** `fullscreen.autoSubmitAfter`. */
  readonly limit: number | null;
  /** The attempt, so the count outlives a reload; null keeps it in memory only. */
  readonly attemptId?: string | null;
  readonly storage?: Storage | null;
  /** Each change, for the overlay. */
  readonly onChange?: (state: FullscreenState) => void;
  /**
   * The exit that reaches the limit: submit the contest (the page posts it). Called again on a load that finds the
   * limit reached already: the last load may have closed before its submit reached the server (offline, or reloaded at
   * once). A submit the server has already is refused as closed, which changes nothing.
   */
  readonly onAutoSubmit?: () => void;
  readonly doc?: Document;
  readonly now?: () => number;
}

/**
 * Watches full screen from the moment the contest is live. A page loaded out of full screen that the last load left
 * in it was reloaded from full screen: that counts as an exit.
 */
export function watchFullscreen(options: FullscreenOptions): FullscreenWatch {
  const doc = options.doc ?? document;
  const win = doc.defaultView;
  const now = options.now ?? Date.now;
  const storage = options.storage ?? null;
  const attemptId = options.attemptId ?? null;
  const memory = attemptId === null ? null : loadExits(storage, attemptId);
  const inNow = fullscreenElementOf(doc) !== null;
  let state = fullscreenState(options.limit, memory?.counted ?? 0, memory?.inFullscreen ?? inNow, now());
  // The last load reached the limit: its submit may not have gone.
  const owed = state.submitted;
  let base: { w: number; h: number } | null = null;
  let lastResize = -Infinity;

  const apply = (step: FullscreenStep) => {
    state = step.state;
    for (const e of step.events) options.report(e.kind, e.detail);
    if (attemptId !== null) saveExits(storage, attemptId, { counted: state.counted, inFullscreen: state.inFullscreen });
    options.onChange?.(state);
    if (step.submit) options.onAutoSubmit?.();
  };
  const viewport = () => ({ w: win?.innerWidth ?? 0, h: win?.innerHeight ?? 0 });

  const onChange = () => {
    if (fullscreenElementOf(doc) === null) apply(exitStep(state, now()));
    else {
      base = viewport();
      apply(returnStep(state, now()));
    }
  };
  const onResize = () => {
    if (!state.inFullscreen || base === null) return;
    const v = viewport();
    const shrunk = v.w < base.w * (1 - RESIZE_SHARE) || v.h < base.h * (1 - RESIZE_SHARE);
    const t = now();
    if (shrunk && t - lastResize >= RESIZE_EVERY_MS) {
      lastResize = t;
      options.report("resize", { w: v.w, h: v.h });
    }
    base = v;
  };

  // A reload from full screen: the last load was in it, this one is not.
  if (memory?.inFullscreen === true && !inNow) apply(exitStep(state, now(), "reload"));
  else if (!state.inFullscreen && inNow) apply(returnStep(state, now()));
  else {
    // Remembered from the start: a reload before any change (in full screen since the lobby) is an exit too.
    if (attemptId !== null) saveExits(storage, attemptId, { counted: state.counted, inFullscreen: state.inFullscreen });
    options.onChange?.(state);
  }
  if (inNow) base = viewport();
  if (owed) options.onAutoSubmit?.();

  doc.addEventListener("fullscreenchange", onChange);
  win?.addEventListener("resize", onResize);
  return {
    state: () => state,
    expectExit(reason, ms = EXPECT_EXIT_MS) {
      state = expectExitStep(state, reason, now(), ms);
    },
    enter: () => enterFullscreen(doc),
    stop() {
      doc.removeEventListener("fullscreenchange", onChange);
      win?.removeEventListener("resize", onResize);
    },
  };
}
