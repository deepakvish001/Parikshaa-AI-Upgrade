import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { areaOf, browserOf, framesOf, KNOWN } from "../../brand/src/fault-report.ts";

/** What a page tells of its own fault (packages/brand/src/fault-report.ts). */

const SITE = "https://learn.example.in";
const chrome = `TypeError: Cannot read properties of undefined (reading 'title')
    at solve (${SITE}/assets/LearnProblems-abc.js:1:2345)
    at async ${SITE}/assets/index-abc.js:3:9
    at chrome-extension://abcdef/content.js:1:1
    at https://other.example/assets/x.js:1:1`;
const firefox = `solve@${SITE}/assets/LearnProblems-abc.js:1:2345\n@${SITE}/console/assets/index-abc.js:3:9\n`;

describe("a page's fault", () => {
  it("its places in our own files alone, as either engine writes them", () => {
    expect(framesOf(chrome, SITE)).toEqual([
      { fn: "solve", file: "/assets/LearnProblems-abc.js", line: 1, col: 2345 },
      { file: "/assets/index-abc.js", line: 3, col: 9 },
    ]);
    expect(framesOf(firefox, SITE)).toEqual([
      { fn: "solve", file: "/assets/LearnProblems-abc.js", line: 1, col: 2345 },
      { file: "/console/assets/index-abc.js", line: 3, col: 9 },
    ]);
    expect(framesOf(`Error: asha@example.in\n    at ${SITE}/practice/demo/u/asha:1:2`, SITE)).toEqual([]);
  });

  it("the screen without the site, a code or a name in the address", () => {
    const cases = { "/practice/demo/problems/two-sum": "practice/problems", "/practice/demo": "practice", "/practice/demo/u/asha": "practice/u", "/u/asha": "u", "/jobs/PKC-7K2M9Q.BE7K2M": "jobs", "/my/app_12345678/test": "my", "/": "", "/PKC-1": "", "/console/": "console" };
    for (const [path, area] of Object.entries(cases)) expect(areaOf(path), path).toBe(area);
  });

  it("the browser's name and version, no more of what it says of itself", () => {
    expect(browserOf("Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0")).toBe("Firefox 140");
    expect(browserOf("Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36 Edg/142.0.0.0")).toBe("Edge 142");
    expect(browserOf("Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/142.0.0.0 Mobile Safari/537.36")).toBe("Chrome 142");
    expect(browserOf("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1")).toBe("Safari 18");
    expect(browserOf("curl/8")).toBe("Other");
  });

  it("takes the sentences the server takes, and no others", () => {
    const server = readFileSync(resolve(import.meta.dirname, "../../api/src/client-errors.ts"), "utf8");
    const page = readFileSync(resolve(import.meta.dirname, "../../brand/src/fault-report.ts"), "utf8");
    const known = (source: string) => /export const KNOWN = [\s\S]*?\n\);/.exec(source)![0];
    expect(known(page)).toBe(known(server));
    for (const said of ["Cannot read properties of null (reading 'x')", "a.b.map is not a function", "undefined is not an object (evaluating 'a.b')", "e is undefined", "too much recursion"]) expect(KNOWN.test(said), said).toBe(true);
    for (const said of ["Unexpected token 'A', \"Asha\" is not valid JSON", "Failed to fetch", "asha@example.in is not defined", "Cannot read properties of null (reading 'Asha Rao')"]) expect(KNOWN.test(said), said).toBe(false);
  });
});

describe("telling it", () => {
  const sent: { url: string; body: Record<string, unknown> }[] = [];
  beforeEach(() => {
    sent.length = 0;
    vi.resetModules();
    vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit) => (sent.push({ url, body: JSON.parse(String(init.body)) as Record<string, unknown> }), new Response(null, { status: 204 }))));
  });
  afterEach(() => vi.unstubAllGlobals());
  const broken = (message: string, col: number) => Object.assign(new TypeError(message), { stack: `TypeError: ${message}\n    at f (${location.origin}/assets/a.js:1:${col})` });

  it("a fault the window hears of, and one a boundary caught; each once, five at most, a message with a value in it left out", async () => {
    const { fault, watchFaults } = await import("../../brand/src/faults.ts");
    fault(broken("before anyone listens", 1));
    watchFaults("web", () => import("../../brand/src/fault-report.ts"));
    window.dispatchEvent(new ErrorEvent("error", { error: broken("x is not a function", 1) }));
    await vi.waitFor(() => expect(sent).toHaveLength(1));
    expect(sent[0]).toMatchObject({ url: "/api/client-errors", body: { app: "web", type: "TypeError", said: "x is not a function", frames: [{ fn: "f", file: "/assets/a.js", line: 1, col: 1 }] } });
    fault(broken("Asha wrote this", 2));
    await vi.waitFor(() => expect(sent).toHaveLength(2));
    expect(JSON.stringify(sent[1])).not.toContain("Asha");
    fault(broken("x is not a function", 1));
    fault("a string");
    fault(undefined);
    fault(new Error("no place in our files"));
    for (let col = 3; col < 12; col += 1) fault(broken("y is not a function", col));
    await vi.waitFor(() => expect(sent).toHaveLength(5));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(sent).toHaveLength(5);
  });
});
