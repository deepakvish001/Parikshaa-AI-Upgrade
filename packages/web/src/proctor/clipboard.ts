import { sha256Hex } from "./sha256.ts";
import type { Report, Stop } from "./report.ts";

/**
 * Copying, pasting and dropping in a proctored contest (docs/learn/CONTEST.md §6.2; lane C2).
 *
 * The page remembers what was copied or cut inside it (its SHA-256, the last {@link REGISTRY_SIZE}; never the text),
 * so a paste can be told apart: one of the page's own (moving code about the editor, a sample's Copy button) or one
 * from outside.
 *
 * - `clipboard: "record"`: every paste goes through, reported `paste { chars, inside }`, and one from outside of
 *   {@link LARGE_PASTE} characters or more is also `large_paste { chars }`. Copies are reported `copy { chars }`.
 * - `clipboard: "block_outside"`: a paste from outside is refused (`paste_blocked { chars }`); one from inside goes
 *   through. Copying is allowed only from what the candidate writes (the editor, an input) and a sample marked
 *   `data-proctor-copy`, and only when the whole selection is in one of them: a selection that starts in a sample and
 *   runs on into the statement is refused too. So the statement cannot be copied out (`copy_blocked`), nor dragged out
 *   (`copy_blocked { drag: true }`).
 * - Dropping text or a file from outside is refused (`drop_blocked`) when pastes from outside are, or keys are blocked;
 *   moving text by dragging inside the editor still works. A file dropped anywhere never opens in place of the contest.
 *
 * The listeners sit on the workspace's root in the capture phase, so they decide before the editor (CodeMirror) sees
 * the event, and the editor is not changed. What is typed, an IME's composition and the editor's own completion are not
 * pastes and are not touched. A browser extension that inserts text without a paste event is not seen here: the
 * server's typing-speed check (`typing_burst`) and a reviewer are for that.
 */

export const LARGE_PASTE = 200;
export const REGISTRY_SIZE = 20;

/** Text as the clipboard may give it back: line endings differ by system, and a trailing newline or space by editor. */
export const clipText = (text: string): string => text.replace(/\r\n?/g, "\n").trimEnd();

/** What was copied inside the page, by hash, the newest {@link REGISTRY_SIZE}. */
export class CopyRegistry {
  readonly #hashes: string[] = [];

  /** Remember text copied inside the page (or given to a sample's Copy button). Blank text is not remembered. */
  note(text: string): void {
    const clean = clipText(text);
    if (clean === "") return;
    const hash = sha256Hex(clean);
    const at = this.#hashes.indexOf(hash);
    if (at !== -1) this.#hashes.splice(at, 1);
    this.#hashes.push(hash);
    if (this.#hashes.length > REGISTRY_SIZE) this.#hashes.shift();
  }

  /** Whether this text was copied inside the page. Blank text is nobody's: it counts as inside. */
  has(text: string): boolean {
    const clean = clipText(text);
    return clean === "" || this.#hashes.includes(sha256Hex(clean));
  }

  get size(): number {
    return this.#hashes.length;
  }
}

/** Where the candidate's own text is: copying from here is allowed even when the statement may not be copied. */
export const OWN_TEXT = ".cm-editor, input, textarea, [contenteditable=''], [contenteditable='true'], [data-proctor-copy]";

const ownText = (target: EventTarget | null): boolean => {
  const element = target instanceof Element ? target : target instanceof Node ? target.parentElement : null;
  return element?.closest(OWN_TEXT) != null;
};

export interface ClipboardOptions {
  readonly report: Report;
  readonly mode: "record" | "block_outside";
  /** Refuse drops from outside (with blocked keys, or with pastes from outside refused). */
  readonly blockDrop: boolean;
  readonly registry?: CopyRegistry;
  /** Whether a copy from this element is the candidate's own text. */
  readonly ownText?: (target: EventTarget | null) => boolean;
}

/** Guards the clipboard on `root` (the workspace). Returns a function that takes the guard away. */
export function guardClipboard(root: HTMLElement, options: ClipboardOptions): Stop {
  const registry = options.registry ?? new CopyRegistry();
  const isOwn = options.ownText ?? ownText;
  const { report, mode } = options;
  const doc = root.ownerDocument;
  let copied: string | null = null;
  let draggingInside = false;

  /**
   * Whether a copy or a drag from `target` takes only the candidate's own text: the element is, and so is every range
   * of the selection, whole (its common ancestor). In an input or a textarea the selection is the control's own.
   */
  const ownCopy = (target: EventTarget | null): boolean => {
    if (!isOwn(target)) return false;
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return true;
    const selection = doc.getSelection();
    if (selection === null) return true;
    for (let i = 0; i < selection.rangeCount; i++) if (!isOwn(selection.getRangeAt(i).commonAncestorContainer)) return false;
    return true;
  };

  const refuse = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const onPaste = (event: ClipboardEvent) => {
    const text = event.clipboardData?.getData("text/plain") ?? "";
    if (text === "") return;
    const chars = text.length;
    const inside = registry.has(text);
    if (!inside && mode === "block_outside") {
      refuse(event);
      report("paste_blocked", { chars });
      return;
    }
    report("paste", { chars, inside });
    if (!inside && chars >= LARGE_PASTE) report("large_paste", { chars });
  };

  // Before the editor: refuse a copy of anything but the candidate's own text, and keep the selection in case the
  // editor's own handler does not let the event reach the root again.
  const onCopyFirst = (event: ClipboardEvent) => {
    if (mode === "block_outside" && !ownCopy(event.target)) {
      refuse(event);
      report("copy_blocked");
      copied = null;
      return;
    }
    copied = doc.getSelection()?.toString() ?? null;
    if (copied !== null) registry.note(copied);
  };
  // After the editor: what it put on the clipboard is what will come back on paste.
  const onCopyAfter = (event: ClipboardEvent) => {
    const put = event.clipboardData?.getData("text/plain") ?? "";
    const text = put !== "" ? put : (copied ?? "");
    copied = null;
    if (text === "") return;
    registry.note(text);
    report("copy", event.type === "cut" ? { chars: text.length, cut: true } : { chars: text.length });
  };

  // Dragging the statement out of the page is copying it out: refused as a copy is.
  const onDragStart = (event: DragEvent) => {
    if (mode === "block_outside" && !ownCopy(event.target)) {
      event.preventDefault();
      report("copy_blocked", { drag: true });
      return;
    }
    draggingInside = true;
  };
  const onDragEnd = () => {
    draggingInside = false;
  };
  // Let a drag from outside reach `drop`, where it is refused and reported (a drop the browser had refused at
  // dragover would never be seen).
  const onDragOver = (event: DragEvent) => {
    if (!draggingInside) event.preventDefault();
  };
  const onDrop = (event: DragEvent) => {
    if (draggingInside) {
      draggingInside = false;
      return;
    }
    refuse(event);
    if (options.blockDrop) report("drop_blocked");
  };

  root.addEventListener("paste", onPaste, true);
  root.addEventListener("copy", onCopyFirst, true);
  root.addEventListener("cut", onCopyFirst, true);
  root.addEventListener("copy", onCopyAfter);
  root.addEventListener("cut", onCopyAfter);
  root.addEventListener("dragstart", onDragStart, true);
  root.addEventListener("dragend", onDragEnd, true);
  if (options.blockDrop) {
    root.addEventListener("dragover", onDragOver, true);
    root.addEventListener("drop", onDrop, true);
  }
  // A file dropped outside the workspace would open in place of the contest: never.
  const keepPage = (event: DragEvent) => {
    if (event.dataTransfer?.types.includes("Files") === true) event.preventDefault();
  };
  doc.addEventListener("dragover", keepPage);
  doc.addEventListener("drop", keepPage);

  return () => {
    root.removeEventListener("paste", onPaste, true);
    root.removeEventListener("copy", onCopyFirst, true);
    root.removeEventListener("cut", onCopyFirst, true);
    root.removeEventListener("copy", onCopyAfter);
    root.removeEventListener("cut", onCopyAfter);
    root.removeEventListener("dragstart", onDragStart, true);
    root.removeEventListener("dragend", onDragEnd, true);
    root.removeEventListener("dragover", onDragOver, true);
    root.removeEventListener("drop", onDrop, true);
    doc.removeEventListener("dragover", keepPage);
    doc.removeEventListener("drop", keepPage);
  };
}
