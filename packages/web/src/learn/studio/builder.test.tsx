import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Built, Compiler } from "@parikshaa/studio-kit";
import { BUILD_AFTER_MS, BUILD_MS, Builder, useBuild, type Build } from "./builder.ts";
import { serveBuilds, type BuildAsk, type BuildNews, type BuildParts } from "./compile-serve.ts";
import { ownLines } from "./frame.ts";
import { judgeErrors } from "./Results.tsx";

const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const plainBuild = (files: Readonly<Record<string, string>>): Built => ({ files, lines: {}, errors: [] });
const parts = () => {
  const compiler: Compiler = { build: vi.fn(plainBuild), check: vi.fn(() => []) };
  return { made: compiler, compiler: vi.fn(async () => compiler), types: vi.fn(async () => ({ "/lib/a.d.ts": "" })), reactTypes: vi.fn(async () => ({ "/node_modules/r.d.ts": "" })), react: vi.fn(async () => ({ "#react": "r", react: "f" })) } satisfies BuildParts & { made: Compiler };
};

describe("the worker's work", () => {
  it("builds, then checks; React and its types only for a project that uses it, each fetched once", async () => {
    const told: BuildNews[] = [];
    const p = parts();
    const serve = serveBuilds((news) => told.push(news), p);
    serve({ n: 1, files: { "a.ts": "1" } });
    await vi.waitFor(() => expect(told.map((x) => x.kind)).toEqual(["working", "built", "working", "checked"]));
    expect([p.react.mock.calls.length, p.reactTypes.mock.calls.length]).toEqual([0, 0]);
    serve({ n: 2, files: { "a.tsx": `import x from "react"` } });
    await vi.waitFor(() => expect(told).toHaveLength(8));
    const built = told.find((x) => x.kind === "built" && x.n === 2) as Extract<BuildNews, { kind: "built" }>;
    expect(built.modules.map(([name]) => name)).toContain("#react");
    expect(Object.keys((p.made.check as ReturnType<typeof vi.fn>).mock.calls[1]![1] as object)).toEqual(["/lib/a.d.ts", "/node_modules/r.d.ts"]);
    expect([p.compiler.mock.calls.length, p.types.mock.calls.length]).toEqual([1, 1]);
  });

  it("builds each project it is asked about, and checks the types of the newest alone", async () => {
    const told: BuildNews[] = [];
    const serve = serveBuilds((news) => told.push(news), parts());
    for (const n of [1, 2, 3]) serve({ n, files: { "a.ts": String(n) } });
    await vi.waitFor(() => expect(told.at(-1)).toMatchObject({ kind: "checked", n: 3 }));
    expect(told.filter((x) => x.kind === "built").map((x) => x.n)).toEqual([1, 2, 3]);
    expect(told.filter((x) => x.kind === "checked")).toHaveLength(1);
  });

  it("fetches nothing for a project without TypeScript or JSX, and tries again for what did not come", async () => {
    const told: BuildNews[] = [];
    let fails = true;
    const p = parts();
    const get = vi.fn(async () => {
      if (fails) throw new Error("offline");
      return p.made;
    });
    const serve = serveBuilds((news) => told.push(news), { ...p, compiler: get });
    serve({ n: 1, files: { "index.html": "", "a.js": "" } });
    await tick(5);
    expect(get).not.toHaveBeenCalled();
    serve({ n: 2, files: { "a.ts": "" } });
    await vi.waitFor(() => expect(told).toEqual([{ kind: "lost", n: 2 }]));
    fails = false;
    serve({ n: 3, files: { "a.ts": "" } });
    await vi.waitFor(() => expect(told.at(-1)).toMatchObject({ kind: "checked", n: 3 }));
  });
});

class Thread {
  static all: Thread[] = [];
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  asked: BuildAsk[] = [];
  terminate = vi.fn();
  constructor() {
    Thread.all.push(this);
  }
  postMessage(ask: BuildAsk) {
    this.asked.push(ask);
  }
  say(news: BuildNews) {
    this.onmessage?.({ data: news } as MessageEvent);
  }
}
const make = () => new Thread() as unknown as Worker;

describe("Studio's side of it", () => {
  beforeEach(() => {
    Thread.all = [];
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  it("stops a compiler that never ends, keeps the page it had made, and starts another for the next project", () => {
    const heard: Build[] = [];
    const builder = new Builder(make);
    const files = { "a.ts": "" };
    builder.build(files, (b) => heard.push(b));
    const [one] = Thread.all;
    // However long the download takes.
    vi.advanceTimersByTime(BUILD_MS * 10);
    expect(heard.map((b) => b.state)).toEqual(["loading"]);
    one!.say({ kind: "working", n: 1 });
    one!.say({ kind: "built", n: 1, built: plainBuild(files), modules: [] });
    one!.say({ kind: "working", n: 1 });
    vi.advanceTimersByTime(BUILD_MS);
    expect(heard.at(-1)).toMatchObject({ state: "slow", page: { files }, checked: false });
    expect(one!.terminate).toHaveBeenCalled();
    builder.build(files, (b) => heard.push(b));
    expect(Thread.all).toHaveLength(2);
    // The one that was stopped is heard no more.
    const n = heard.length;
    one!.say({ kind: "checked", n: 1, errors: [] });
    expect(heard).toHaveLength(n);
  });

  it("asks for the newest project once the typing stops, shows the last page while it does not build, and answers Run at once", async () => {
    const good = { "a.ts": "1" };
    const { result, rerender } = renderHook(({ files }) => useBuild(files, make), { initialProps: { files: good as Record<string, string> } });
    act(() => void vi.advanceTimersByTime(1));
    const [one] = Thread.all;
    act(() => one!.say({ kind: "built", n: 1, built: plainBuild(good), modules: [] }));
    expect(result.current.page?.files).toBe(good);
    const bad = { "a.ts": "(" };
    rerender({ files: { "a.ts": "x" } });
    rerender({ files: bad });
    act(() => void vi.advanceTimersByTime(BUILD_AFTER_MS));
    expect(one!.asked.map((a) => a.files)).toEqual([good, bad]);
    act(() => one!.say({ kind: "built", n: 2, built: { ...plainBuild(bad), errors: [{ file: "a.ts", line: 1, column: 1, text: "no", kind: "build" }] }, modules: [] }));
    expect([result.current.build.state, result.current.page?.files]).toEqual(["broken", good]);
    await expect(result.current.now(bad)).resolves.toBeNull();
    const next = { "a.ts": "2" };
    const page = result.current.now(next);
    expect(one!.asked).toHaveLength(3);
    act(() => one!.say({ kind: "built", n: 3, built: plainBuild(next), modules: [] }));
    await expect(page).resolves.toMatchObject({ files: next });
  });

  it("is not there for a plain project", async () => {
    const files = { "index.html": "", "a.js": "" };
    const { result } = renderHook(() => useBuild(files, make));
    vi.advanceTimersByTime(5000);
    expect([result.current.needed, result.current.page?.files, Thread.all.length]).toEqual([false, files, 0]);
    await expect(result.current.now(files)).resolves.toMatchObject({ files });
    vi.useRealTimers();
    await waitFor(() => undefined);
  });
});

describe("the learner's own lines", () => {
  const lines = { "app.tsx": [1, 5, 9] };
  it("stand in a crash and in a stack that is logged, of built files alone", () => {
    expect(ownLines({ kind: "crash", text: "x is not a function", file: "app.tsx", line: 2 }, lines)).toMatchObject({ line: 5 });
    expect(ownLines({ kind: "crash", text: "x", file: "b.js", line: 2 }, lines)).toMatchObject({ line: 2 });
    expect(ownLines({ kind: "log", level: "error", text: "Error: x\n    at f (app.tsx:3:14)\n    at react:9:1 at b.js:2:1 constructor.ts:1:1" }, lines)).toMatchObject({ text: "Error: x\n    at f (app.tsx:9)\n    at react:9:1 at b.js:2:1 constructor.ts:1:1" });
  });
  it("are read from the judge's list", () => {
    expect(judgeErrors("a.ts:2:7  One.\n  More.\nlib/b.tsx:1:1  Two.")).toEqual([
      { file: "a.ts", line: 2, column: 7, text: "One.\n  More." },
      { file: "lib/b.tsx", line: 1, column: 1, text: "Two." },
    ]);
    expect(judgeErrors("The project took too long to build.")).toEqual([]);
  });
});
