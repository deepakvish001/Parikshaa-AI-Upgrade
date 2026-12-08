import type { Report, Stop } from "./report.ts";

/**
 * Leaving the contest's tab or window (docs/learn/CONTEST.md §6.2; lane C2).
 *
 * - The tab hidden (another tab, the window minimised): `tab_hidden`, and on return `tab_visible { awayMs }`.
 * - The window losing focus without the tab hidden (another app in front, a popup): nothing for the first
 *   {@link SHORT_BLUR_MS}, which a share bar or an OS notification takes; past it `blur { awayMs }`, and on return
 *   `focus { awayMs }`. The server counts a window away longer than 2 seconds as a switch (core LONG_BLUR_MS).
 * - Switching tabs blurs the window too. So a span in which the tab was hidden sends no `blur`, and if one had gone
 *   already its `focus` says `hidden: true`: one switch is counted once, as core's counter expects.
 * - At {@link PHOTO_AFTER_MS} away, {@link FocusOptions.onAway} is called once, for a picture of the screen as it was
 *   (screen-snapshots.ts), whether the tab was hidden or not: the share keeps running behind another tab.
 *
 * Short blurs are not events, but the beat says whether the page has focus now (`focused()`), so the wall still sees it.
 */

export const SHORT_BLUR_MS = 1_500;
export const PHOTO_AFTER_MS = 2_000;

export interface FocusOptions {
  readonly report: Report;
  /** Away past {@link PHOTO_AFTER_MS}: once per time away. */
  readonly onAway?: () => void;
  /** Focus or visibility changed: for the beat. */
  readonly onChange?: () => void;
  readonly doc?: Document;
  readonly now?: () => number;
}

export interface FocusWatch {
  visible(): boolean;
  focused(): boolean;
  stop: Stop;
}

export function watchFocus(options: FocusOptions): FocusWatch {
  const doc = options.doc ?? document;
  const win = doc.defaultView;
  const now = options.now ?? Date.now;
  const { report } = options;

  let hiddenSince: number | null = null;
  let blurSince: number | null = null;
  let blurSent = false;
  let hiddenDuringBlur = false;
  let photoTaken = false;
  let blurTimer: ReturnType<typeof setTimeout> | undefined;
  let photoTimer: ReturnType<typeof setTimeout> | undefined;

  const clearTimers = () => {
    clearTimeout(blurTimer);
    clearTimeout(photoTimer);
  };
  const away = () => {
    if (photoTaken) return;
    photoTaken = true;
    options.onAway?.();
  };

  const onHidden = () => {
    if (hiddenSince !== null) return;
    hiddenSince = now();
    if (blurSince !== null) hiddenDuringBlur = true;
    report("tab_hidden");
    options.onChange?.();
  };
  const onVisible = () => {
    if (hiddenSince === null) return;
    const awayMs = Math.max(0, now() - hiddenSince);
    hiddenSince = null;
    report("tab_visible", { awayMs });
    options.onChange?.();
  };
  const onBlur = () => {
    if (blurSince !== null) return;
    blurSince = now();
    blurSent = false;
    hiddenDuringBlur = hiddenSince !== null;
    photoTaken = false;
    clearTimers();
    blurTimer = setTimeout(() => {
      if (blurSince === null || hiddenDuringBlur || hiddenSince !== null) return;
      blurSent = true;
      report("blur", { awayMs: Math.max(0, now() - blurSince) });
    }, SHORT_BLUR_MS);
    photoTimer = setTimeout(() => {
      if (blurSince !== null) away();
    }, PHOTO_AFTER_MS);
    options.onChange?.();
  };
  const onFocus = () => {
    if (blurSince === null) return;
    const awayMs = Math.max(0, now() - blurSince);
    clearTimers();
    if (blurSent) report("focus", hiddenDuringBlur ? { awayMs, hidden: true } : { awayMs });
    blurSince = null;
    blurSent = false;
    hiddenDuringBlur = false;
    options.onChange?.();
  };
  const onVisibility = () => (doc.visibilityState === "hidden" ? onHidden() : onVisible());

  // A contest that goes live while the candidate is elsewhere: that is time away from its start.
  if (doc.visibilityState === "hidden") onHidden();
  if (!doc.hasFocus()) onBlur();

  doc.addEventListener("visibilitychange", onVisibility);
  win?.addEventListener("blur", onBlur);
  win?.addEventListener("focus", onFocus);
  return {
    visible: () => hiddenSince === null,
    focused: () => blurSince === null,
    stop() {
      clearTimers();
      doc.removeEventListener("visibilitychange", onVisibility);
      win?.removeEventListener("blur", onBlur);
      win?.removeEventListener("focus", onFocus);
    },
  };
}
