import { afterEach, describe, expect, it, vi } from "vitest";
import { guardKeys, keyVerdict, RIGHT_CLICK_EVERY_MS } from "./keys.ts";
import { collect } from "./report.ts";

/** §6.2: the developer tools', source, save and print keys refused and reported; right-click refused, reported sparingly. */

const key = (init: KeyboardEventInit & { code: string }) => new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init });

afterEach(() => vi.useRealTimers());

describe("what a key is", () => {
  it("knows the developer tools' keys on Windows, Linux and a Mac, by code", () => {
    expect(keyVerdict(key({ code: "F12", key: "F12" }))).toEqual({ kind: "devtools_key", combo: "F12" });
    expect(keyVerdict(key({ code: "KeyI", key: "I", ctrlKey: true, shiftKey: true }))).toEqual({ kind: "devtools_key", combo: "Ctrl+Shift+I" });
    expect(keyVerdict(key({ code: "KeyJ", key: "J", ctrlKey: true, shiftKey: true }))).toMatchObject({ kind: "devtools_key" });
    expect(keyVerdict(key({ code: "KeyC", key: "C", metaKey: true, shiftKey: true }))).toEqual({ kind: "devtools_key", combo: "Cmd+Shift+C" });
    // Option turns the letter into a symbol on a Mac; the code still says I.
    expect(keyVerdict(key({ code: "KeyI", key: "ˆ", metaKey: true, altKey: true }))).toEqual({ kind: "devtools_key", combo: "Cmd+Option+I" });
  });

  it("knows view source, save and print, and leaves the editor's keys alone", () => {
    expect(keyVerdict(key({ code: "KeyU", key: "u", ctrlKey: true }))).toEqual({ kind: "key_blocked", key: "source" });
    expect(keyVerdict(key({ code: "KeyU", key: "¨", metaKey: true, altKey: true }))).toEqual({ kind: "key_blocked", key: "source" });
    expect(keyVerdict(key({ code: "KeyS", key: "s", metaKey: true }))).toEqual({ kind: "key_blocked", key: "save" });
    expect(keyVerdict(key({ code: "KeyP", key: "p", ctrlKey: true }))).toEqual({ kind: "key_blocked", key: "print" });
    for (const k of [
      { code: "KeyC", key: "c", ctrlKey: true },
      { code: "KeyV", key: "v", ctrlKey: true },
      { code: "KeyZ", key: "z", ctrlKey: true, shiftKey: true },
      { code: "KeyK", key: "K", ctrlKey: true, shiftKey: true },
      { code: "Slash", key: "/", ctrlKey: true },
      { code: "KeyI", key: "i", ctrlKey: true },
      { code: "KeyA", key: "a" },
    ]) {
      expect(keyVerdict(key(k))).toBeNull();
    }
  });
});

describe("guarding the keys", () => {
  it("refuses each before the page sees it, reporting a held key once", () => {
    const report = collect();
    const stop = guardKeys({ report });
    let pageSaw = 0;
    document.body.addEventListener("keydown", () => pageSaw++);
    const f12 = key({ code: "F12", key: "F12" });
    document.body.dispatchEvent(f12);
    document.body.dispatchEvent(key({ code: "F12", key: "F12", repeat: true }));
    const save = key({ code: "KeyS", key: "s", ctrlKey: true });
    document.body.dispatchEvent(save);
    document.body.dispatchEvent(key({ code: "KeyA", key: "a" }));
    expect(f12.defaultPrevented).toBe(true);
    expect(save.defaultPrevented).toBe(true);
    expect(pageSaw).toBe(1);
    document.body.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, code: "PrintScreen", key: "PrintScreen" }));
    window.dispatchEvent(new Event("beforeprint"));
    expect(report.seen).toEqual([
      { kind: "devtools_key", detail: { combo: "F12" } },
      { kind: "key_blocked", detail: { key: "save" } },
      { kind: "print_screen" },
      { kind: "key_blocked", detail: { key: "print" } },
    ]);
    stop();
    document.body.dispatchEvent(key({ code: "F12", key: "F12" }));
    expect(report.seen).toHaveLength(4);
  });

  it("refuses every right-click, reporting one every ten seconds", () => {
    vi.useFakeTimers({ now: 0 });
    const report = collect();
    const stop = guardKeys({ report });
    const clicks = () => {
      const click = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
      document.body.dispatchEvent(click);
      return click.defaultPrevented;
    };
    expect([clicks(), clicks(), clicks()]).toEqual([true, true, true]);
    vi.setSystemTime(RIGHT_CLICK_EVERY_MS);
    clicks();
    expect(report.seen).toEqual([{ kind: "right_click" }, { kind: "right_click" }]);
    stop();
  });
});
