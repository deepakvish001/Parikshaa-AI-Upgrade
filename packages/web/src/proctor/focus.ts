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
 * One short blur is not an event (a share bar or an OS popup takes one now and then), and the beat says whether the page
 * has focus now (`focused()`). But short blurs that repeat are a pattern, not a popup: a candidate glancing at another
 * window again and again, each time for under {@link SHORT_BLUR_MS}. So once {@link SHORT_BLUR_REPEAT} short blurs come
 * within {@link SHORT_BLUR_WINDOW_MS}, they are reported, each as `blur { awayMs, short: true }` and its
 * `focus { awayMs, short: true }` (with `agoMs`, how long before the report it ended, for those that waited; the server
 * counts them as blurs, never as long ones), and so is every short blur
 * after, while they keep coming within that window of each other. While they do, the picture of the screen is asked
 * for {@link BURST_PHOTO_AFTER_MS} into each blur, not at {@link PHOTO_AFTER_MS}, so it can show what was looked at
 * (screen-snapshots.ts takes at most one every 10 seconds).
 */

export const SHORT_BLUR_MS = 1_500;
export const PHOTO_AFTER_MS = 2_000;
/** Short blurs this many within {@link SHORT_BLUR_WINDOW_MS} are reported. */
export const SHORT_BLUR_REPEAT = 3;
export const SHORT_BLUR_WINDOW_MS = 60_000;
export const BURST_PHOTO_AFTER_MS = 300;

export interface FocusOptions {
  readonly report: Report;
  /** Away past {@link PHOTO_AFTER_MS} (past {@link BURST_PHOTO_AFTER_MS} while short blurs repeat): once per time away. */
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
  /** Short blurs not reported yet: when each ended, and how long it was. */
  let shortBlurs: { readonly at: number; readonly ms: number }[] = [];
  /** When the last short blur reported ended: within the window of it, the next is reported at once. */
  let lastShortReported = -Infinity;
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
    const repeating = blurSince - lastShortReported <= SHORT_BLUR_WINDOW_MS;
    photoTimer = setTimeout(
      () => {
        if (blurSince !== null) away();
      },
      repeating ? BURST_PHOTO_AFTER_MS : PHOTO_AFTER_MS,
    );
    options.onChange?.();
  };
  /** One short blur, `agoMs` after it ended (those that waited for the pattern): when it was, for a reviewer. */
  const reportShort = (ms: number, agoMs: number) => {
    const detail = agoMs > 0 ? { awayMs: ms, short: true, agoMs } : { awayMs: ms, short: true };
    report("blur", detail);
    report("focus", detail);
  };
  /** A blur that ended before it was reported, with the tab never hidden: one more short blur. */
  const shortBlur = (ms: number) => {
    const t = now();
    if (t - lastShortReported <= SHORT_BLUR_WINDOW_MS) {
      lastShortReported = t;
      reportShort(ms, 0);
      return;
    }
    shortBlurs = [...shortBlurs.filter((b) => t - b.at <= SHORT_BLUR_WINDOW_MS), { at: t, ms }];
    if (shortBlurs.length < SHORT_BLUR_REPEAT) return;
    for (const b of shortBlurs) reportShort(b.ms, t - b.at);
    shortBlurs = [];
    lastShortReported = t;
  };

  const onFocus = () => {
    if (blurSince === null) return;
    const awayMs = Math.max(0, now() - blurSince);
    clearTimers();
    if (blurSent) report("focus", hiddenDuringBlur ? { awayMs, hidden: true } : { awayMs });
    else if (!hiddenDuringBlur && hiddenSince === null) shortBlur(awayMs);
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
