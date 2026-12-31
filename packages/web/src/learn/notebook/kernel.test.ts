import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { draws, learns, openKernel, type Kernel, type KernelState } from "./kernel.ts";
import KIT from "./python-kit.json";
import { NOTEBOOKS } from "./notebooks.ts";
import type { Output } from "./outputs.ts";

/** The page's side of a notebook's Python, with the frame's answers given here; the real Python is e2e learn-labs.spec.ts. */
const web = join(import.meta.dirname, "../../..");
let states: KernelState[];
let kernel: Kernel;
let sent: Record<string, unknown>[];
let into: HTMLElement;
let answer: (url: string) => Response;

const frame = () => into.querySelector("iframe");
const say = (data: unknown) => window.dispatchEvent(new MessageEvent("message", { data, source: frame()!.contentWindow }));
const last = () => states.at(-1)!;
const open = () => {
  kernel = openKernel({ into, data: [{ name: "mandi.csv", path: "/labs/mandi.csv" }], state: (s) => states.push(s) });
  sent = [];
  vi.spyOn(frame()!.contentWindow!, "postMessage").mockImplementation(((message: Record<string, unknown>) => void sent.push(message)) as never);
  say({ kind: "ready" });
};
const ready = async () => {
  open();
  await vi.waitFor(() => expect(last().at).toBe("starting"));
  say({ kind: "up", ms: 10 });
  expect(last().at).toBe("ready");
};

beforeEach(() => {
  states = [];
  into = document.createElement("div");
  document.body.append(into);
  answer = () => new Response(new Uint8Array([1, 2, 3]));
  vi.stubGlobal("fetch", vi.fn(async (url: string) => answer(url)));
});
afterEach(() => {
  kernel.close();
  into.remove();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("a notebook's Python, from the page", () => {
  it("brings every file from this site, without matplotlib, to a frame that is nobody's", async () => {
    await ready();
    expect(frame()!.getAttribute("sandbox")).toBe("allow-scripts");
    expect(frame()!.getAttribute("src")).toBe("/notebook-frame.html");
    const asked = vi.mocked(fetch).mock.calls.map(([url]) => String(url));
    expect(asked.every((u) => u.startsWith("/"))).toBe(true);
    expect(asked.some((u) => u.includes("matplotlib"))).toBe(false);
    expect(sent[0]).toMatchObject({ kind: "start", packages: ["pandas"] });
    expect(states[0]).toEqual({ at: "loading", part: 0 });
  });

  it("runs one cell at a time, and hears only the one that runs", async () => {
    await ready();
    const heard: Output[] = [];
    const ran = kernel.run("1 + 1", (o) => heard.push(o));
    expect(last()).toEqual({ at: "running", n: 1 });
    expect(await kernel.run("2", () => undefined)).toBeNull();
    say({ kind: "say", n: 1, what: { kind: "value", text: "2" } });
    say({ kind: "say", n: 9, what: { kind: "value", text: "another's" } });
    say({ kind: "say", n: 1, what: { kind: "html", text: "<b>" } });
    window.dispatchEvent(new MessageEvent("message", { data: { kind: "done", n: 1, fine: true }, source: window }));
    say({ kind: "done", n: 1, fine: true, ms: 4, variables: [["x", "int", "2"]] });
    expect(await ran).toEqual({ n: 1, fine: true, ms: 4, variables: [{ name: "x", type: "int", shape: "2" }] });
    expect(heard).toEqual([{ kind: "value", text: "2" }]);
    expect(last().at).toBe("ready");
  });

  it("fetches matplotlib for the first cell that draws, once", async () => {
    await ready();
    const first = kernel.run("df.plot()", () => undefined);
    expect(last()).toEqual({ at: "fetching", what: "charts", n: 1 });
    await vi.waitFor(() => expect(sent.at(-1)).toMatchObject({ kind: "add", packages: ["matplotlib"] }));
    say({ kind: "added" });
    await vi.waitFor(() => expect(sent.at(-1)).toMatchObject({ kind: "run", n: 1 }));
    say({ kind: "done", n: 1, fine: true, ms: 1, variables: [] });
    await first;
    void kernel.run("df.plot()", () => undefined);
    expect(last()).toEqual({ at: "running", n: 2 });
    expect(["import matplotlib.pyplot as plt", "x.hist()", "plt.show()"].every(draws)).toBe(true);
    expect(["df.head()", "plot = 1", "explode(x)"].some(draws)).toBe(false);
  });

  it("fetches scikit-learn for the first cell that uses it, and both where a cell also draws", async () => {
    await ready();
    void kernel.run("from sklearn.linear_model import Ridge\nplt.show()", () => undefined);
    expect(last()).toEqual({ at: "fetching", what: "charts", n: 1 });
    await vi.waitFor(() => expect(sent.at(-1)).toMatchObject({ kind: "add", packages: ["matplotlib"] }));
    say({ kind: "added" });
    await vi.waitFor(() => expect(sent.at(-1)).toMatchObject({ kind: "add", packages: ["scikit-learn"] }));
    expect(last()).toEqual({ at: "fetching", what: "learn", n: 1 });
    say({ kind: "added" });
    await vi.waitFor(() => expect(sent.at(-1)).toMatchObject({ kind: "run", n: 1 }));
    expect(["import scipy", "from sklearn import tree"].every(learns)).toBe(true);
    expect(["learn = 1", "mysklearn"].some(learns)).toBe(false);
  });

  it("Stop ends the cell, forgets the variables and starts again, counting from one", async () => {
    await ready();
    const ran = kernel.run("while True: pass", () => undefined);
    kernel.restart();
    expect(await ran).toMatchObject({ fine: false, stopped: "asked", variables: [] });
    expect(sent.at(-1)).toEqual({ kind: "stop" });
    expect(last().at).toBe("starting");
    say({ kind: "up", ms: 1 });
    void kernel.run("1", () => undefined);
    expect(sent.at(-1)).toMatchObject({ kind: "run", n: 1 });
  });

  it("starts again when Python falls in a cell, and gives up when it falls as it starts", async () => {
    await ready();
    const ran = kernel.run("x", () => undefined);
    say({ kind: "down", why: "memory" });
    expect(await ran).toMatchObject({ stopped: "down" });
    expect(last().at).toBe("starting");
    say({ kind: "down", why: "memory" });
    expect(last()).toEqual({ at: "failed", why: "browser" });
    expect(frame()).toBeNull();
  });

  it("says why it could not start: no such file on this site, or no network", async () => {
    answer = (url) => (url.startsWith("/python/") ? new Response("<html>", { headers: { "content-type": "text/html" } }) : new Response(""));
    open();
    await vi.waitFor(() => expect(last()).toEqual({ at: "failed", why: "missing" }));
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new TypeError("offline"))));
    open();
    await vi.waitFor(() => expect(last()).toEqual({ at: "failed", why: "network" }));
  });
});

describe("the kit", () => {
  it("names each file once, with its hash, all from one version of Pyodide", () => {
    expect(new Set(KIT.files.map((f) => f.name)).size).toBe(KIT.files.length);
    expect(KIT.files.every((f) => /^[0-9a-f]{64}$/.test(f.sha256) && /^[\w.-]+$/.test(f.name) && ["python", "pandas", "charts", "learn"].includes(f.set))).toBe(true);
    expect(KIT.from).toBe(`https://cdn.jsdelivr.net/pyodide/v${KIT.version}/full/`);
  });

  it("every notebook's table is on the site, with the rows and columns the page tells of", () => {
    for (const { data } of NOTEBOOKS) {
      const file = join(web, "public", data.path);
      expect(existsSync(file), data.path).toBe(true);
      const lines = readFileSync(file, "utf8").trimEnd().split("\n");
      expect(lines[0]).toBe(data.columns.map(([name]) => name).join(","));
      expect(lines.length - 1).toBe(data.rows);
    }
  });
});
