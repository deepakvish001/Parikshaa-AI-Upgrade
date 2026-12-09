import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { clipText, CopyRegistry, guardClipboard, LARGE_PASTE, REGISTRY_SIZE } from "./clipboard.ts";
import { collect } from "./report.ts";
import { sha256Hex } from "./sha256.ts";

/** §6.2: a paste of the page's own text goes through; one from outside is refused (or recorded); the statement is not copied out. */

/** A clipboard event as a browser dispatches it, with its DataTransfer (jsdom has neither ClipboardEvent nor DataTransfer). */
function clip(type: "paste" | "copy" | "cut", text = "") {
  const data = new Map<string, string>(text === "" ? [] : [["text/plain", text]]);
  const event = new Event(type, { bubbles: true, cancelable: true }) as ClipboardEvent;
  Object.defineProperty(event, "clipboardData", {
    value: { getData: (t: string) => data.get(t) ?? "", setData: (t: string, v: string) => data.set(t, v), clearData: () => data.clear() },
  });
  return event;
}
function drag(type: "dragstart" | "dragover" | "drop" | "dragend", files = false) {
  const event = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
  Object.defineProperty(event, "dataTransfer", { value: { types: files ? ["Files"] : ["text/plain"], dropEffect: "copy" } });
  return event;
}

let root: HTMLElement;
let editor: HTMLElement;
let statement: HTMLElement;
beforeEach(() => {
  document.body.innerHTML = `<main id="root"><section id="statement"><p>Print the sum.</p></section><div class="cm-editor"><div id="code" contenteditable="true">int main() {}</div></div><textarea id="input"></textarea></main>`;
  root = document.getElementById("root")!;
  editor = document.getElementById("code")!;
  statement = document.querySelector("#statement p")!;
});
afterEach(() => {
  document.body.innerHTML = "";
});

describe("the page's own copies", () => {
  it("remembers the newest twenty by hash, whatever the line endings", () => {
    const registry = new CopyRegistry();
    registry.note("a\r\nb\n");
    expect(registry.has("a\nb")).toBe(true);
    expect(clipText("x\r\ny  \n")).toBe("x\ny");
    for (let i = 0; i < REGISTRY_SIZE; i++) registry.note(`copy ${i}`);
    expect(registry.size).toBe(REGISTRY_SIZE);
    expect(registry.has("a\nb")).toBe(false);
    expect(registry.has("copy 0")).toBe(true);
    expect(registry.has("")).toBe(true);
  });

  it("hashes with SHA-256", () => {
    expect(sha256Hex("")).toBe("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
    expect(sha256Hex("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    expect(sha256Hex("a".repeat(1_000))).toBe("41edece42d63e8d9bf515a9ba6932e1c20cbc9f5a5d134645adb5db1b9737ea3");
    expect(sha256Hex("परीक्षा")).toHaveLength(64);
  });
});

describe("block_outside", () => {
  it("lets a paste of the page's own code through and refuses one from outside, before the editor sees it", () => {
    const report = collect();
    const stop = guardClipboard(root, { report, mode: "block_outside", blockDrop: true });
    let editorSaw = 0;
    editor.addEventListener("paste", () => editorSaw++);

    // Copy from the editor: the editor puts the text on the clipboard, then it reaches the root.
    const copy = clip("copy");
    editor.addEventListener("copy", (e) => (e as ClipboardEvent).clipboardData!.setData("text/plain", "int x = 1;\n"), { once: true });
    editor.dispatchEvent(copy);
    expect(copy.defaultPrevented).toBe(false);

    const inside = clip("paste", "int x = 1;\r\n");
    editor.dispatchEvent(inside);
    expect(inside.defaultPrevented).toBe(false);
    expect(editorSaw).toBe(1);

    const outside = clip("paste", "print(sum(map(int, input().split())))");
    editor.dispatchEvent(outside);
    expect(outside.defaultPrevented).toBe(true);
    expect(editorSaw).toBe(1);

    expect(report.seen).toEqual([
      { kind: "copy", detail: { chars: 11 } },
      { kind: "paste", detail: { chars: 12, inside: true } },
      { kind: "paste_blocked", detail: { chars: 37 } },
    ]);
    stop();
  });

  it("refuses copying the statement, and allows copying what the candidate writes", () => {
    const report = collect();
    const stop = guardClipboard(root, { report, mode: "block_outside", blockDrop: true });
    const fromStatement = clip("copy");
    statement.dispatchEvent(fromStatement);
    expect(fromStatement.defaultPrevented).toBe(true);
    const cut = clip("cut");
    document.getElementById("input")!.addEventListener("cut", (e) => (e as ClipboardEvent).clipboardData!.setData("text/plain", "3 4"), { once: true });
    document.getElementById("input")!.dispatchEvent(cut);
    expect(cut.defaultPrevented).toBe(false);
    expect(report.seen).toEqual([{ kind: "copy_blocked" }, { kind: "copy", detail: { chars: 3, cut: true } }]);
    stop();
  });

  it("refuses a selection that starts in a sample and runs on into the statement, copied or dragged", () => {
    document.getElementById("statement")!.insertAdjacentHTML("beforebegin", `<pre id="sample" data-proctor-copy="">3 1 -2 3</pre>`);
    const sample = document.getElementById("sample")!;
    const report = collect();
    const stop = guardClipboard(root, { report, mode: "block_outside", blockDrop: true });
    const select = (from: Node, fromAt: number, to: Node, toAt: number) => {
      const range = document.createRange();
      range.setStart(from, fromAt);
      range.setEnd(to, toAt);
      const selection = document.getSelection()!;
      selection.removeAllRanges();
      selection.addRange(range);
    };
    // From the sample into the statement: the statement would go out with it.
    select(sample.firstChild!, 0, statement.firstChild!, 5);
    const across = clip("copy");
    sample.dispatchEvent(across);
    expect(across.defaultPrevented).toBe(true);
    const dragged = drag("dragstart");
    sample.dispatchEvent(dragged);
    expect(dragged.defaultPrevented).toBe(true);
    // The sample alone may be copied.
    select(sample.firstChild!, 0, sample.firstChild!, 3);
    const alone = clip("copy");
    sample.dispatchEvent(alone);
    expect(alone.defaultPrevented).toBe(false);
    expect(report.seen).toEqual([{ kind: "copy_blocked" }, { kind: "copy_blocked", detail: { drag: true } }, { kind: "copy", detail: { chars: 3 } }]);
    document.getSelection()!.removeAllRanges();
    stop();
  });

  it("lets a sample's Copy button put text the custom input may take", () => {
    const report = collect();
    const registry = new CopyRegistry();
    const stop = guardClipboard(root, { report, mode: "block_outside", blockDrop: true, registry });
    registry.note("3 4\n");
    const paste = clip("paste", "3 4");
    document.getElementById("input")!.dispatchEvent(paste);
    expect(paste.defaultPrevented).toBe(false);
    expect(report.seen).toEqual([{ kind: "paste", detail: { chars: 3, inside: true } }]);
    stop();
  });

  it("refuses a drop from outside, lets a drag inside the editor move text, and never opens a dropped file", () => {
    const report = collect();
    const stop = guardClipboard(root, { report, mode: "block_outside", blockDrop: true });
    const over = drag("dragover");
    editor.dispatchEvent(over);
    expect(over.defaultPrevented).toBe(true);
    const outside = drag("drop");
    editor.dispatchEvent(outside);
    expect(outside.defaultPrevented).toBe(true);

    editor.dispatchEvent(drag("dragstart"));
    const inside = drag("drop");
    editor.dispatchEvent(inside);
    expect(inside.defaultPrevented).toBe(false);
    editor.dispatchEvent(drag("dragend"));
    expect(report.seen).toEqual([{ kind: "drop_blocked" }]);

    // Dragging the statement out is copying it out.
    const out = drag("dragstart");
    statement.dispatchEvent(out);
    expect(out.defaultPrevented).toBe(true);
    expect(report.seen.at(-1)).toEqual({ kind: "copy_blocked", detail: { drag: true } });

    const file = drag("drop", true);
    document.body.dispatchEvent(file);
    expect(file.defaultPrevented).toBe(true);
    stop();
  });
});

describe("record", () => {
  it("lets every paste through, and flags a large one from outside", () => {
    const report = collect();
    const stop = guardClipboard(root, { report, mode: "record", blockDrop: false });
    const big = clip("paste", "x".repeat(LARGE_PASTE));
    editor.dispatchEvent(big);
    expect(big.defaultPrevented).toBe(false);
    const small = clip("paste", "y".repeat(LARGE_PASTE - 1));
    editor.dispatchEvent(small);
    const copy = clip("copy");
    statement.addEventListener("copy", (e) => (e as ClipboardEvent).clipboardData!.setData("text/plain", "Print the sum."), { once: true });
    statement.dispatchEvent(copy);
    expect(copy.defaultPrevented).toBe(false);
    expect(report.seen).toEqual([
      { kind: "paste", detail: { chars: LARGE_PASTE, inside: false } },
      { kind: "large_paste", detail: { chars: LARGE_PASTE } },
      { kind: "paste", detail: { chars: LARGE_PASTE - 1, inside: false } },
      { kind: "copy", detail: { chars: 14 } },
    ]);
    stop();
  });

  it("ignores a paste with no text, and stops when stopped", () => {
    const report = collect();
    const stop = guardClipboard(root, { report, mode: "block_outside", blockDrop: true });
    editor.dispatchEvent(clip("paste"));
    stop();
    const later = clip("paste", "outside");
    editor.dispatchEvent(later);
    expect(later.defaultPrevented).toBe(false);
    expect(report.seen).toEqual([]);
  });
});
