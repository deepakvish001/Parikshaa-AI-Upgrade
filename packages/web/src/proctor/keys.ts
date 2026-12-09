import type { Report, Stop } from "./report.ts";

/**
 * Keys and menus a proctored contest refuses (docs/learn/CONTEST.md §6.2; lane C2), with `blockKeys` on:
 *
 * - the developer tools' keys (F12; Ctrl+Shift+I, J or C; on a Mac Cmd+Option+I, J or C): refused, `devtools_key`;
 * - view source, save and print (Ctrl or Cmd with U, S, P; on a Mac also Cmd+Option+U): refused, `key_blocked { key:
 *   "source" | "save" | "print" }` (the editor's Ctrl+U, undo of a selection, goes with it);
 * - the right-click menu: refused, `right_click`, at most one every {@link RIGHT_CLICK_EVERY_MS};
 * - printing from the browser's menu: cannot be refused, so `key_blocked { key: "print" }`, and the statement is not
 *   printed (the page marks it {@link HIDE_ON_PRINT}; the contest's stylesheet hides it in print);
 * - the PrintScreen key: cannot be refused (the system takes the picture), `print_screen`.
 *
 * A key held down is refused at every repeat but reported once. The system's own screenshot keys (Win+Shift+S,
 * Cmd+Shift+4) never reach a page: that is left, and said, as a risk the browser cannot close (§7.1).
 */

export const RIGHT_CLICK_EVERY_MS = 10_000;
/** A class for what must not print: the contest's stylesheet has `@media print { .ct-hide-print { display: none } }`. */
export const HIDE_ON_PRINT = "ct-hide-print";

export type KeyVerdict = { readonly kind: "devtools_key"; readonly combo: string } | { readonly kind: "key_blocked"; readonly key: "source" | "save" | "print" } | null;

/** What a key press is to the contest. By `code`, so a keyboard layout or Option's symbols on a Mac do not hide it. */
export function keyVerdict(event: Pick<KeyboardEvent, "code" | "key" | "ctrlKey" | "metaKey" | "shiftKey" | "altKey">): KeyVerdict {
  const code = event.code !== "" ? event.code : event.key;
  if (code === "F12" || event.key === "F12") return { kind: "devtools_key", combo: "F12" };
  const letter = /^Key([A-Z])$/.exec(code)?.[1] ?? (event.key.length === 1 ? event.key.toUpperCase() : "");
  const command = event.ctrlKey || event.metaKey;
  if ("IJC".includes(letter) && letter !== "") {
    if (command && event.shiftKey) return { kind: "devtools_key", combo: `${event.metaKey ? "Cmd" : "Ctrl"}+Shift+${letter}` };
    if (event.metaKey && event.altKey) return { kind: "devtools_key", combo: `Cmd+Option+${letter}` };
  }
  // A Mac's view source.
  if (letter === "U" && event.metaKey && event.altKey && !event.shiftKey) return { kind: "key_blocked", key: "source" };
  if (command && !event.shiftKey && !event.altKey) {
    if (letter === "U") return { kind: "key_blocked", key: "source" };
    if (letter === "S") return { kind: "key_blocked", key: "save" };
    if (letter === "P") return { kind: "key_blocked", key: "print" };
  }
  return null;
}

export interface KeysOptions {
  readonly report: Report;
  readonly win?: Window;
  readonly now?: () => number;
}

/** Refuses the keys above on `win`, in the capture phase, before anything on the page sees them. */
export function guardKeys(options: KeysOptions): Stop {
  const win = options.win ?? window;
  const now = options.now ?? Date.now;
  const { report } = options;
  let lastRightClick = -Infinity;

  const onKeyDown = (event: KeyboardEvent) => {
    const verdict = keyVerdict(event);
    if (verdict === null) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.repeat) return;
    if (verdict.kind === "devtools_key") report("devtools_key", { combo: verdict.combo });
    else report("key_blocked", { key: verdict.key });
  };
  const onKeyUp = (event: KeyboardEvent) => {
    if (event.code === "PrintScreen" || event.key === "PrintScreen") report("print_screen");
  };
  const onContextMenu = (event: MouseEvent) => {
    event.preventDefault();
    const t = now();
    if (t - lastRightClick < RIGHT_CLICK_EVERY_MS) return;
    lastRightClick = t;
    report("right_click");
  };
  // Printing from the menu (the key was refused above, so this is not it again).
  const onBeforePrint = () => report("key_blocked", { key: "print" });

  win.addEventListener("keydown", onKeyDown, true);
  win.addEventListener("keyup", onKeyUp, true);
  win.addEventListener("contextmenu", onContextMenu, true);
  win.addEventListener("beforeprint", onBeforePrint);
  return () => {
    win.removeEventListener("keydown", onKeyDown, true);
    win.removeEventListener("keyup", onKeyUp, true);
    win.removeEventListener("contextmenu", onContextMenu, true);
    win.removeEventListener("beforeprint", onBeforePrint);
  };
}
