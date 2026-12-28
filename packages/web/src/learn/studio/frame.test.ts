import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { openFrame, PageStuck, previewAddress, readMessage, STUCK_MS, readArrival } from "./frame.ts";

/** What Studio takes from a frame, and when it gives one up. The page itself runs in a real browser (docs/learn/WEB-STUDIO.md). */
describe("readMessage", () => {
  it("takes what the shim says, cut to size", () => {
    expect(readMessage({ p: "a", kind: "loaded", more: 1 }, "a")).toEqual({ kind: "loaded" });
    expect(readMessage({ p: "a", kind: "log", level: "warn", text: "x".repeat(9000) }, "a")).toEqual({ kind: "log", level: "warn", text: "x".repeat(4000) });
    expect(readMessage({ p: "a", kind: "crash", text: "t", file: "a.js", line: 3 }, "a")).toEqual({ kind: "crash", text: "t", file: "a.js", line: 3 });
    expect(readMessage({ p: "a", kind: "answer", n: 1, answer: { kind: "done" } }, "a")).toEqual({ kind: "answer", n: 1, answer: { kind: "done" } });
  });
  it("takes word of the page leaving, in the ways it is known here", () => {
    expect(readMessage({ p: "a", kind: "left", how: "form", to: "/in" }, "a")).toEqual({ kind: "left", how: "form", to: "/in" });
    expect(readMessage({ p: "a", kind: "left", how: "rocket", to: "" }, "a")).toBeNull();
  });

  it.each([null, "loaded", 3, [], { kind: "loaded" }, { p: "b", kind: "loaded" }, { p: "a", kind: "nav" }, { p: "a", kind: "log", level: "html", text: "" }, { p: "a", kind: "log", level: "log", text: {} }, { p: "a", kind: "crash", text: "t", file: "a.js", line: "3" }, { p: "a", kind: "answer", n: 1, answer: "yes" }, { p: "a", kind: "answer", n: 1.5, answer: { kind: "done" } }, { p: "a", kind: "open", path: 1 }])("refuses %j", (data) => {
    expect(readMessage(data, "a")).toBeNull();
  });
});

describe("previewAddress", () => {
  it("is this site's page until a domain is named, and only ever that page of it", () => {
    expect(previewAddress(undefined)).toBe("/studio-preview.html");
    expect(previewAddress("")).toBe("/studio-preview.html");
    expect(previewAddress("https://preview.example.in/other?x=1")).toBe("https://preview.example.in/studio-preview.html");
  });
});

describe("openFrame", () => {
  let box: HTMLElement;
  beforeEach(() => {
    vi.useFakeTimers();
    box = document.body.appendChild(document.createElement("div"));
  });
  afterEach(() => {
    vi.useRealTimers();
    box.remove();
  });
  const start = () => {
    const heard: unknown[] = [];
    const stuck = vi.fn();
    const frame = openFrame({ into: box, files: { "index.html": "<p>hi" }, entry: "index.html", title: "Preview", hear: (m) => heard.push(m), stuck });
    const el = box.querySelector("iframe")!;
    const sent: { kind: string; p?: string; n?: number; html?: string }[] = [];
    vi.spyOn(el.contentWindow!, "postMessage").mockImplementation(((m: (typeof sent)[number]) => void sent.push(m)) as never);
    const say = (data: unknown, source: unknown = el.contentWindow) => window.dispatchEvent(new MessageEvent("message", { data, source: source as Window }));
    return { heard, stuck, frame, el, sent, say };
  };

  it("is sandboxed with scripts and nothing else, and gets the page once it asks", async () => {
    const { el, sent, say, frame, heard } = start();
    expect(el.getAttribute("sandbox")).toBe("allow-scripts");
    expect(el.getAttribute("src")).toBe("/studio-preview.html");
    // Neither another window nor a wrong word gets it.
    say({ kind: "ready" }, window);
    say({ kind: "load" });
    expect(sent).toHaveLength(0);
    say({ kind: "ready" });
    expect(sent[0]!.html).toContain("<p>hi");
    say({ kind: "ready" });
    expect(sent).toHaveLength(1);
    const id = /"id":"([^"]+)"/.exec(sent[0]!.html!)![1]!;
    say({ p: id, kind: "log", level: "log", text: "not ours" }, window);
    say({ p: "guess", kind: "log", level: "log", text: "a guess" });
    say({ p: id, kind: "log", level: "log", text: "hello" });
    expect(heard).toEqual([{ kind: "log", level: "log", text: "hello" }]);
    say({ p: id, kind: "loaded" });
    await frame.loaded;
    const asked = frame.ask({ op: "page" });
    const n = sent.at(-1)!.n!;
    say({ p: id, kind: "answer", n: n + 5, answer: { kind: "done" } });
    say({ p: id, kind: "answer", n, answer: { kind: "page", scrollWidth: 1, clientWidth: 1, title: "" } });
    expect((await asked).kind).toBe("page");
    frame.close();
  });

  it("goes when the page stops answering, and fails what was asked of it", async () => {
    const { el, say, sent, stuck, frame } = start();
    say({ kind: "ready" });
    const id = /"id":"([^"]+)"/.exec(sent[0]!.html!)![1]!;
    say({ p: id, kind: "loaded" });
    vi.advanceTimersByTime(STUCK_MS);
    expect(sent.filter((m) => m.kind === "ping").length).toBeGreaterThan(1);
    say({ p: id, kind: "pong", n: 1 });
    vi.advanceTimersByTime(STUCK_MS - 500);
    expect(stuck).not.toHaveBeenCalled();
    const asked = frame.ask({ op: "page" });
    vi.advanceTimersByTime(3000);
    expect(stuck).toHaveBeenCalledOnce();
    expect(el.isConnected).toBe(false);
    await expect(asked).rejects.toBeInstanceOf(PageStuck);
    await expect(frame.ask({ op: "page" })).rejects.toBeInstanceOf(PageStuck);
  });
});

describe("readArrival", () => {
  it("takes an address's end and pairs of text, and nothing else", () => {
    expect(readArrival({ at: "?q=1#x", local: [["a", "1"], ["b", 2], "c", ["d"]], session: "no" })).toEqual({ at: "?q=1#x", local: [["a", "1"]], session: [] });
    expect(readArrival({ at: "https://x.example/" })).toEqual({ at: "", local: [], session: [] });
    expect(readArrival(null)).toEqual({ at: "", local: [], session: [] });
  });
  it("holds a page to a size", () => {
    const big = "x".repeat(150_000);
    expect(readArrival({ at: "", local: [["a", big], ["b", big]], session: [["c", "1"]] }).local.map(([k]) => k)).toEqual(["a"]);
  });
});
