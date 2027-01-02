import { describe, expect, it } from "vitest";
import { onlyOnJudge, readWebCheck, runWebCheck, webCheckProblems, type WebCheck, type WebHost, type WebStep } from "./web-checks.js";
import { decodeWebFiles, encodeWebFiles, isWebPath, readWebSetup, submittedFiles, webFilesProblems, webSetupProblems, WEB_LIMITS, type WebSetup } from "./web-project.js";
import { webProbeSource, type WebProbeAnswer, type WebSeen } from "./web-probe.js";

const setup: WebSetup = { entry: "index.html", allowNew: false, files: [{ path: "index.html", content: "<p>", readOnly: true }, { path: "style.css", content: "p{}" }] };

describe("a web project's files", () => {
  it("takes plain names and one folder, and nothing that climbs or hides", () => {
    for (const ok of ["index.html", "css/style.css", "app.test.js", "a-b_c.svg"]) expect(isWebPath(ok), ok).toBe(true);
    for (const no of ["../x.js", "/x.js", "a/b/c.js", ".env", "x.php", "x", "a b.js", "X.JS", "__proto__", "a//b.js", "index.html\n"]) expect(isWebPath(no), no).toBe(false);
  });

  it("holds the limits, together too", () => {
    expect(webFilesProblems({ "index.html": "x".repeat(WEB_LIMITS.fileBytes + 1) })[0]).toContain("60 KB");
    expect(webFilesProblems(Object.fromEntries(Array.from({ length: 4 }, (_, i) => [`f${i}.js`, "x".repeat(50_000)])))).toEqual(["files: over 180 KB together"]);
    expect(webFilesProblems({})).toEqual(["files: at least one"]);
    expect(decodeWebFiles(encodeWebFiles({ "index.html": "é" }))).toEqual({ "index.html": "é" });
    for (const bad of ["", "[]", '{"files":{"a.js":1}}', '{"files":{"../a.js":"x"}}']) expect(decodeWebFiles(bad)).toBeNull();
  });

  it("reads a setup only when it is whole", () => {
    expect(readWebSetup(JSON.stringify(setup))).toEqual(setup);
    expect(webSetupProblems({ ...setup, entry: "style.css" })).toHaveLength(1);
    expect(readWebSetup("nope")).toBeNull();
  });

  it("puts read-only files back, fills what was not sent, and refuses a file the problem does not have", () => {
    expect(submittedFiles(setup, { "index.html": "<b>mine", "style.css": "b{}" })).toEqual({ files: { "index.html": "<p>", "style.css": "b{}" } });
    expect(submittedFiles(setup, {})).toEqual({ files: { "index.html": "<p>", "style.css": "p{}" } });
    expect(submittedFiles(setup, { "x.js": "" })).toEqual({ problem: "This problem has no file named x.js" });
    const open = { ...setup, allowNew: true };
    expect(submittedFiles(open, { "x.js": "1" })).toEqual({ files: { "index.html": "<p>", "x.js": "1" } });
  });
});

const seen = (over: Partial<WebSeen> = {}): WebSeen => ({ tag: "p", text: "hi", value: null, checked: null, disabled: false, visible: true, focused: false, name: "", attrs: {}, rect: { x: 0, y: 0, w: 100, h: 20 }, ...over });
const boxes = (...at: [number, number][]) => at.map(([x, y]) => seen({ rect: { x, y, w: 100, h: 20 } }));
const found = (all: readonly WebSeen[], styles: readonly string[] = []): WebProbeAnswer => ({ kind: "found", all, styles });
/** A host that gives its answers in turn, the last for ever. */
const host = (...answers: WebProbeAnswer[]): WebHost & { slept: number } => {
  let i = 0;
  return {
    slept: 0,
    probe: () => Promise.resolve(answers[Math.min(i++, answers.length - 1)]!),
    act: () => Promise.resolve(null),
    resize: () => Promise.resolve(),
    errors: () => [],
    left: () => null,
    async sleep(ms) {
      this.slept += ms;
    },
  };
};
const check = (...steps: WebStep[]): WebCheck => ({ title: { en: "t", hg: "t" }, steps });
const says = async (step: WebStep, ...answers: WebProbeAnswer[]) => {
  const out = await runWebCheck(check(step), host(...answers), { "a.js": "// innerHTML\nel.textContent = 'http://x';", "s.css": "/* float */ p { width: 300px }" }, 0);
  return out.ok ? "ok" : out.message!.en;
};

describe("a check as data", () => {
  it("says what is wrong with one", () => {
    expect(webCheckProblems(check({ expect: "count", on: { css: "p" } }))).toEqual([]);
    expect(webCheckProblems(check({ do: "click", on: { css: "p" } }))).toEqual(["steps: nothing is expected"]);
    expect(webCheckProblems({ ...check({ expect: "fits" }), width: 10 })).toHaveLength(1);
    const bad = (step: unknown) => webCheckProblems({ title: { en: "t", hg: "t" }, steps: [step, { expect: "fits" }] });
    for (const step of [{ do: "eval", on: { css: "p" } }, { do: "click", on: {} }, { do: "click", on: { css: "p" }, at: 1 }, { do: "press", key: "Ctrl+W" }, { expect: "text", on: { css: "p" } }, { expect: "arranged", on: { css: "p" }, as: "grid" }, { expect: "source", file: "../x.js", has: "a" }, { do: "wait", ms: 99_999 }, { expect: "toString" }]) {
      expect(bad(step).length, JSON.stringify(step)).toBeGreaterThan(0);
    }
    expect(readWebCheck("{}")).toBeNull();
    expect(onlyOnJudge(check({ do: "hover", on: { css: "p" } }, { expect: "fits" }))).toBe(true);
  });

  it("takes a pointer's press in order, and leaves it to the judge", () => {
    const on = { css: "li" };
    const drag = check({ do: "pointerDown", on }, { do: "pointerMove", to: { css: "ul" }, at: "bottom", steps: 5 }, { expect: "visible", on }, { do: "pointerMove", to: { css: "ul" }, x: 4, y: 9 }, { do: "pointerUp" }, { expect: "visible", on });
    expect(webCheckProblems(drag)).toEqual([]);
    expect(onlyOnJudge(drag)).toBe(true);
    const bad = (...steps: unknown[]) => webCheckProblems({ title: { en: "t", hg: "t" }, steps: [...steps, { expect: "fits" }] }).length;
    for (const steps of [[{ do: "pointerUp" }], [{ do: "pointerMove", to: on }], [{ do: "pointerDown", on }, { do: "click", on }], [{ do: "pointerDown", on }, { do: "pointerMove", to: on, x: 1 }], [{ do: "pointerDown", on }, { do: "pointerMove", to: on, at: "left" }], [{ do: "pointerDown", on }, { do: "pointerMove", to: on, x: 1, y: 1, at: "top" }], [{ do: "pointerDown", on }, { do: "pointerMove" }]]) {
      expect(bad(...steps), JSON.stringify(steps)).toBeGreaterThan(0);
    }
  });

  it("gives an expectation time to come true, and no more", async () => {
    const late = host(found([]), found([]), found([seen()]));
    expect(await runWebCheck(check({ expect: "visible", on: { css: "p" } }), late, {})).toEqual({ ok: true });
    expect(late.slept).toBe(100);
    const never = host(found([]));
    expect(await runWebCheck(check({ expect: "visible", on: { css: "p" } }), never, {})).toMatchObject({ ok: false, step: 0 });
    expect(never.slept).toBe(1000);
  });

  it("stops at the first step that fails, in the author's words when there are some", async () => {
    const out = await runWebCheck(check({ expect: "count", on: { css: "p" } }, { expect: "text", on: { css: "p" }, is: "bye", say: { en: "Say bye.", hg: "Bye likho." } }, { expect: "fits" }), host(found([seen()])), {}, 0);
    expect(out).toEqual({ ok: false, step: 1, message: { en: "Say bye.", hg: "Bye likho." } });
  });

  it("holds that the page stays: a moment is given for it to leave, and what it did is not taken back by waiting", async () => {
    const page = host(found([seen()]));
    expect(await runWebCheck(check({ expect: "stays" }), page, {})).toEqual({ ok: true });
    expect(page.slept).toBe(200);
    const gone = { ...host(found([seen()])), left: () => ({ how: "form" as const, to: "" }) };
    expect((await runWebCheck(check({ expect: "stays" }), gone, {})).message?.en).toContain("preventDefault()");
    expect(webCheckProblems(check({ expect: "stays" }))).toEqual([]);
  });

  it("reads texts, styles, rows, columns, grids and gaps", async () => {
    const on = { css: "p" };
    expect(await says({ expect: "text", on, is: "bye" }, found([seen()]))).toBe('`p`: expected "bye", got "hi".');
    expect(await says({ expect: "text", on, has: "H" }, found([seen()]))).toBe("ok");
    expect(await says({ expect: "style", on, prop: "color", is: "RGB(1,2,3)" }, found([seen()], ["rgb(1, 2, 3)"]))).toBe("ok");
    expect(await says({ expect: "style", on, prop: "padding-top", min: 8 }, found([seen()], ["4px"]))).toBe("`p` padding-top: expected at least 8, got 4px.");
    const row = found(boxes([0, 0], [110, 0], [220, 0]));
    const grid = found(boxes([0, 0], [110, 0], [0, 30], [110, 30], [0, 60]));
    expect(await says({ expect: "arranged", on, as: "row", gap: [10, 10] }, row)).toBe("ok");
    expect(await says({ expect: "arranged", on, as: "row", gap: [16, 16] }, row)).toBe("`p` (gap): expected 16px, got 10px.");
    expect(await says({ expect: "arranged", on, as: "grid", columns: 2, gap: [10, 10] }, grid)).toBe("ok");
    expect(await says({ expect: "arranged", on, as: "grid", columns: 3 }, grid)).toBe("`p`: expected 3 columns, got 2.");
    expect(await says({ expect: "arranged", on, as: "column" }, grid)).toContain("one below the other");
    expect(await says({ expect: "placed", on, to: { css: "main" }, as: "centeredX" }, found(boxes([50, 0])), found([seen({ rect: { x: 0, y: 0, w: 200, h: 90 } })]))).toBe("ok");
    expect(await says({ expect: "fits" }, { kind: "page", scrollWidth: 500, clientWidth: 360, title: "" })).toContain("500px wide on a 360px screen");
  });

  it("looks in a file without its comments, and not into a string", async () => {
    expect(await says({ expect: "source", file: "a.js", lacks: "innerHTML" }, found([]))).toBe("ok");
    expect(await says({ expect: "source", file: "a.js", has: "'http://x'" }, found([]))).toBe("ok");
    expect(await says({ expect: "source", file: "s.css", lacks: "300PX" }, found([]))).toBe("s.css should not use 300PX.");
    expect(await says({ expect: "source", file: "a.js", lacks: " el " }, found([]))).toBe("ok");
    expect(await says({ expect: "source", file: "a.js", has: "@ts-ignore" }, found([]))).toBe("a.js should use @ts-ignore.");
    expect((await runWebCheck(check({ expect: "source", file: "b.ts", lacks: "@ts-ignore" }), host(), { "b.ts": "// @ts-ignore\nx" }, 0)).ok).toBe(false);
    expect((await runWebCheck(check({ expect: "source", file: "b.ts", lacks: " as " }), host(), { "b.ts": "const last = lassi; class A {}" }, 0)).ok).toBe(true);
    expect(await says({ expect: "source", file: "s.css", lacks: "float" }, found([]))).toBe("ok");
  });

  it("compares a style and a file of any length in a moment", { timeout: 5_000 }, async () => {
    const on = { css: "p" };
    const style = (is: string, got: string) => says({ expect: "style", on, prop: "font-family", is }, found([seen()], [got]));
    expect(await style("Arial", `"${" ".repeat(1_000_000)}x"`)).toContain("expected Arial, got");
    expect(await style("arial,serif", ' "Arial"  ,   Serif ')).toBe("ok");
    expect(await style("a, , b", "a , ,b")).toBe("ok");
    for (const [file, open, close] of [["a.html", "<!--", "-->"], ["a.css", "/*", "*/"]] as const) {
      const lacks = async (text: string) => (await runWebCheck(check({ expect: "source", file, lacks: "float" }), host(), { [file]: text }, 0)).ok;
      expect(await lacks(open.repeat(200_000))).toBe(true);
      expect(await lacks(`a ${open} float ${close} b ${open}${close}`)).toBe(true);
      expect(await lacks(`a ${open} ${close} float ${open} x`)).toBe(false);
    }
  });

  it("sends a probe that can stand in a script and holds nothing of the check", () => {
    expect(webProbeSource()).not.toMatch(/<\/script/i);
    // Whole by itself: made anew from its text, it runs far enough to find there is no document here.
    const probe = new Function(`return ${webProbeSource()}`)() as (op: unknown) => WebProbeAnswer;
    expect(probe({ op: "page" })).toMatchObject({ kind: "error", detail: expect.stringContaining("document") as string });
  });
});

it("a project with too many files is told so at once, and none of them is read", () => {
  const files = Object.fromEntries(Array.from({ length: 60_000 }, (_, i) => [`f${i}`, 0]));
  const start = performance.now();
  expect(webFilesProblems(files)).toEqual(["files: at most 12"]);
  expect(webFilesProblems(files, "next")).toHaveLength(1);
  expect(performance.now() - start).toBeLessThan(1_000);
});
