import { describe, expect, it } from "vitest";
import { layoutVisual } from "./visual-layout.js";
import {
  countFrameElements,
  describeFrame,
  printedAt,
  guardVisualDoc,
  hasHinglish,
  lintVisualDoc,
  markedText,
  pickText,
  stripVizMarkers,
  varsText,
  VISUAL_LIMITS,
  type VisualDoc,
  type VisualFrame,
  type VisualWords,
} from "./visual.js";

const WORDS: VisualWords = {
  stepOf: (k, n) => `Step ${k} of ${n}`,
  at: (name, i) => `${name} at ${i}`,
  lineIn: (line, lang) => `Line ${line} in ${lang}`,
  count: (n) => `${n} values`,
  state: { active: "now", compare: "compared", done: "done", muted: "out" },
  empty: "empty",
  top: "top",
  front: "front",
  answer: "answer",
  printed: "Printed",
};

const frames: VisualFrame[] = [
  {
    step: "less",
    caption: { en: "a[0] + a[3] = 1 + 6 = 7, less than 10: L moves right.", "hi-Latn": "a[0] + a[3] = 7, 10 se kam: L daayein." },
    state: {
      a: { t: "array", cells: [{ v: 1, s: "active" }, { v: 3 }, { v: 4 }, { v: 6, s: "compare" }], pointers: [{ name: "L", at: 0, tone: "pen" }, { name: "R", at: 3, tone: "red" }] },
      v: { t: "vars", vars: [{ name: "L", v: 0, changed: true }, { name: "sum", v: 7, changed: true }] },
      out: { t: "output", lines: [] },
    },
  },
  {
    step: "found",
    caption: { en: "a[2] + a[3] = 10. Found it.", "hi-Latn": "a[2] + a[3] = 10. Mil gaya." },
    done: true,
    state: {
      a: { t: "array", cells: [{ v: 1, s: "muted" }, { v: 3, s: "muted" }, { v: 4, s: "done" }, { v: 6, s: "done" }], pointers: [{ name: "L", at: 2, tone: "pen" }, { name: "R", at: 3, tone: "red" }] },
      v: { t: "vars", vars: [{ name: "L", v: 2, changed: true }, { name: "sum", v: 10, changed: true }] },
      out: { t: "output", lines: ["2 3"] },
    },
  },
];

function pairDoc(): VisualDoc {
  return layoutVisual({
    gen: "trace:viz-harness@1",
    alt: { en: "Two pointers close in on a pair that adds to 10.", "hi-Latn": "Do pointer 10 wala pair dhoondhte hain." },
    title: { en: "Two pointers" },
    layers: [
      { id: "a", layer: "array", label: { en: "a" } },
      { id: "v", layer: "vars" },
      { id: "out", layer: "output", label: { en: "printed" } },
    ],
    frames,
    code: { cpp: { src: "int L = 0;\nwhile (L < R) {\n  sum = a[L] + a[R];\n  if (sum == t) break;\n}", lines: { less: 3, found: 4 } } },
    report: { test: "samples-1", hits: 2, kept: 2 },
  });
}

/** A doc as JSON text, changed by `edit`, then parsed again: how a tampered row or runner reply arrives. */
function tampered(edit: (doc: Record<string, any>) => void): unknown {
  const doc = JSON.parse(JSON.stringify(pairDoc()));
  edit(doc);
  return JSON.parse(JSON.stringify(doc));
}

describe("guardVisualDoc", () => {
  it("accepts a laid-out doc and returns an equal, fresh copy", () => {
    const doc = pairDoc();
    const result = guardVisualDoc(doc);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.doc).toEqual(doc);
    expect(result.doc).not.toBe(doc);
    expect(result.doc.frames[0]).not.toBe(doc.frames[0]);
  });

  it("accepts the same doc after a JSON round trip (as it comes from the database)", () => {
    expect(guardVisualDoc(JSON.parse(JSON.stringify(pairDoc()))).ok).toBe(true);
  });

  it("accepts what the S0–S5 trace specs hold: ids named as in the code, matched tags, an alt of 718 characters", () => {
    // Layer ids from the traced references (`P`, `is_prime`, `crate_a`), and the tag-matching lesson's alt.
    const named = tampered((d) => {
      d.layers[0].id = "is_prime";
      d.layers[1].id = "P";
      for (const f of d.frames) {
        f.state.is_prime = f.state.a;
        f.state.P = f.state.v;
        delete f.state.a;
        delete f.state.v;
      }
      d.narrow.boxes.is_prime = d.narrow.boxes.a;
      d.narrow.boxes.P = d.narrow.boxes.v;
      delete d.narrow.boxes.a;
      delete d.narrow.boxes.v;
      d.alt.en =
        "The first sample. <sec> and <poem> are pushed, depth 2. </poem> matches the top and pops it. <ad> is pushed and </ad> pops it. </sec> pops the section, and the page is OK 2. On the second page <a> and <b> are pushed, and </a> meets b on top: BAD 3.";
      d.alt["hi-Latn"] = "x".repeat(718);
    });
    const result = guardVisualDoc(named);
    expect(result.ok ? "" : result.error).toBe("");
    if (result.ok) expect(markedText(result.doc, result.doc.frames[0]!, WORDS)).toBe("is_prime[0] = 1");
  });

  const refusals: [string, (doc: Record<string, any>) => void, RegExp][] = [
    ["an unknown top-level key", (d) => (d.html = "<b>x</b>"), /unknown key "html"/],
    ["an unknown key in a cell", (d) => (d.frames[0].state.a.cells[0].onclick = "x"), /unknown key "onclick"/],
    ["a state for a layer the doc does not have", (d) => (d.frames[0].state.ghost = { t: "output", lines: [] }), /unknown key "ghost"/],
    ["a state whose type is not its layer's", (d) => (d.frames[0].state.out = { t: "array", cells: [] }), /must be output/],
    ["an unknown cell state", (d) => (d.frames[0].state.a.cells[0].s = "hot"), /must be one of active, compare, done, muted/],
    ["an unknown pointer tone", (d) => (d.frames[0].state.a.pointers[0].tone = "blue"), /must be one of pen, red, tick, ai/],
    ["an unknown layer type", (d) => (d.layers[0].layer = "chart"), /must be one of array/],
    ["an unknown kind", (d) => (d.kind = "movie"), /doc.kind/],
    ["a wrong schema", (d) => (d.schema = "parikshaa.visual/trace@1"), /doc.schema/],
    ["a generator that is not authored or a trace", (d) => (d.gen = "hand"), /doc.gen/],
    ["a layer id with a dot", (d) => (d.layers[0].id = "a.b"), /is not an id/],
    ["a layer id longer than 40", (d) => (d.layers[0].id = "a".repeat(41)), /is not an id/],
    ["the layer id constructor", (d) => (d.layers[0].id = "constructor"), /is not an id/],
    ["a layer id Object.prototype answers for (toString)", (d) => (d.layers[0].id = "toString"), /is not an id/],
    ["a list node id hasOwnProperty", (d) => ((d.layers[0].layer = "list"), d.frames.forEach((f: Record<string, any>) => (f.state.a = { t: "list", nodes: [{ id: "hasOwnProperty", v: 1 }] }))), /is not an id/],
    ["a doubled layer id", (d) => (d.layers[1].id = "a"), /used twice/],
    ["a javascript: link in a caption", (d) => (d.frames[0].caption.en = "javascript:alert(1)"), /link, a marker/],
    ["a URL in a label", (d) => (d.layers[0].label.en = "see https://evil.example"), /link, a marker/],
    ["a Markdown link in the alt", (d) => (d.alt.en = "see [here](x)"), /link, a marker/],
    ["a marker in the Hinglish alt", (d) => (d.alt["hi-Latn"] = "[[visual:x]]"), /link, a marker/],
    ["a script tag in a caption", (d) => (d.frames[1].caption.en = "<script>alert(1)</script>"), /link, a marker, an active tag/],
    ["an img tag in the alt", (d) => (d.alt.en = 'the cells <img src=x onerror="alert(1)">'), /an active tag/],
    ["an iframe tag in a label", (d) => (d.layers[0].label.en = "<IFRAME src=x>"), /an active tag/],
    ["an alt longer than 2,000 characters", (d) => (d.alt.en = "x".repeat(VISUAL_LIMITS.alt + 1)), /longer than 2000/],
    ["a code span in a caption", (d) => (d.frames[1].caption.en = "run `rm`"), /link, a marker/],
    ["a newline in a value", (d) => (d.frames[0].state.v.vars[0].v = "a\nb"), /control character/],
    ["a caption too long", (d) => (d.frames[0].caption.en = "x ".repeat(VISUAL_LIMITS.caption)), /longer than/],
    ["a value too long", (d) => (d.frames[0].state.a.cells[0].v = "x".repeat(VISUAL_LIMITS.value + 1)), /longer than/],
    ["a box outside the stage", (d) => (d.layers[0].box.x = 99_999), /outside 0 to 4000/],
    ["a negative size", (d) => (d.size.w = -5), /outside/],
    ["a stage of no height (the store keeps none)", (d) => (d.size.h = 0), /doc.size.h: is outside 1 to 4000/],
    ["a narrow stage of no height", (d) => (d.narrow.size.h = 0), /doc.narrow.size.h: is outside 1/],
    ["a pointer at a fraction", (d) => (d.frames[0].state.a.pointers[0].at = 1.5), /whole number/],
    ["a step called __proto__", (d) => (d.frames[0].step = "__proto__"), /cannot be a name/],
    ["a code line for a step called constructor", (d) => (d.code.cpp.lines.constructor = 2), /cannot be a name/],
    ["a code line past the code's end", (d) => (d.code.cpp.lines.less = 99), /outside 1 to 5/],
    ["a code language that is not known", (d) => (d.code.rust = { src: "", lines: {} }), /unknown key "rust"/],
    ["no frames", (d) => (d.frames = []), /fewer than 1/],
    ["more than 20 frames", (d) => (d.frames = Array.from({ length: 21 }, () => d.frames[0])), /more than 20/],
    ["a done that is not true or false", (d) => (d.frames[1].done = "yes"), /not true or false/],
  ];
  for (const [what, edit, why] of refusals)
    it(`refuses ${what}`, () => {
      const result = guardVisualDoc(tampered(edit));
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.error).toMatch(why);
    });

  it("refuses a __proto__ key that JSON.parse made an own key", () => {
    const text = JSON.stringify(pairDoc()).replace('"state":{', '"state":{"__proto__":{"t":"output","lines":[]},');
    const result = guardVisualDoc(JSON.parse(text));
    expect(result).toEqual({ ok: false, error: expect.stringMatching(/unknown key "__proto__"/) });
    expect(({} as Record<string, unknown>).t).toBeUndefined();
  });

  it("refuses NaN and Infinity, which JSON cannot carry but an object can", () => {
    const doc = pairDoc();
    expect(guardVisualDoc({ ...doc, size: { w: Number.NaN, h: 10 } }).ok).toBe(false);
    expect(guardVisualDoc({ ...doc, size: { w: 10, h: Number.POSITIVE_INFINITY } }).ok).toBe(false);
  });

  it("refuses what is not plain data: a class instance, a cycle, a string, null", () => {
    class Doc {
      schema = "parikshaa.visual/frames@1";
    }
    expect(guardVisualDoc(new Doc()).ok).toBe(false);
    const cyclic: Record<string, unknown> = { ...pairDoc() };
    cyclic.self = cyclic;
    expect(guardVisualDoc(cyclic)).toEqual({ ok: false, error: "doc: is not plain data" });
    expect(guardVisualDoc("doc").ok).toBe(false);
    expect(guardVisualDoc(null).ok).toBe(false);
  });

  it("refuses more than 400 drawn elements in a frame, and a doc over 256 KB", () => {
    const many = tampered((d) => (d.frames[0].state.a.cells = Array.from({ length: 400 }, (_, k) => ({ v: k }))));
    expect(guardVisualDoc(many)).toEqual({ ok: false, error: expect.stringMatching(/draws \d+ elements, more than 400/) });
    const big = tampered((d) => (d.frames = Array.from({ length: 20 }, () => ({ ...d.frames[0], state: { ...d.frames[0].state, out: { t: "output", lines: Array.from({ length: 150 }, () => "x".repeat(100)) } } }))));
    expect(guardVisualDoc(big)).toEqual({ ok: false, error: expect.stringMatching(/bytes, more than 262144/) });
  });

  it("keeps less-than signs, braces and a tab where they are data or plain prose", () => {
    const ok = tampered((d) => {
      d.frames[0].caption.en = "1 < 3 and 4 > 2, so {1, 2} stays; a<b too.";
      d.frames[0].state.out.lines = ["list: H <-> 10\t<-> T"];
      d.frames[0].state.a.cells[1].v = "<b>";
    });
    expect(guardVisualDoc(ok).ok).toBe(true);
  });
});

describe("lintVisualDoc", () => {
  it("passes a clean trace doc but for its frame count", () => {
    expect(lintVisualDoc(pairDoc())).toEqual([{ level: "error", message: "2 frames: a dry run needs 3 to 20" }]);
    const four = guardVisualDoc(tampered((d) => (d.frames = [d.frames[0], d.frames[0], d.frames[0], d.frames[1]])));
    if (!four.ok) throw new Error(four.error);
    expect(lintVisualDoc(four.doc)).toEqual([{ level: "warning", message: "4 frames: a dry run reads best with 5 to 12" }]);
  });

  it("warns on two active elements and on more than three compared", () => {
    const doc = guardVisualDoc(
      tampered((d) => {
        d.frames[0].state.a.cells = [{ v: 1, s: "active" }, { v: 2, s: "active" }, { v: 3, s: "compare" }, { v: 4, s: "compare" }, { v: 5, s: "compare" }, { v: 6, s: "compare" }];
      }),
    );
    if (!doc.ok) throw new Error(doc.error);
    const messages = lintVisualDoc(doc.doc).map((p) => `${p.level}: ${p.message}`);
    expect(messages).toContain("warning: frame 1: 2 active elements; one reads best (VISUAL-STYLE: one highlight a frame)");
    expect(messages).toContain("warning: frame 1: 4 compared elements; keep at most 3");
  });

  it("refuses an unfilled caption template in a traced doc, not braces in an authored one", () => {
    const traced = guardVisualDoc(tampered((d) => (d.frames[0].caption.en = "Day {i + 1}: done")));
    if (!traced.ok) throw new Error(traced.error);
    expect(lintVisualDoc(traced.doc)).toContainEqual({ level: "error", frame: 0, message: "frame 1: a caption still has a {…} that was not filled" });
    const authored = guardVisualDoc(
      tampered((d) => {
        d.gen = "authored";
        d.frames[0].caption.en = "Every permutation of {1, 2, 3}";
      }),
    );
    if (!authored.ok) throw new Error(authored.error);
    expect(lintVisualDoc(authored.doc).filter((p) => p.frame !== undefined)).toEqual([]);
  });

  it("refuses a frame missing a layer and an empty caption; counts captions with no Hinglish", () => {
    const doc = guardVisualDoc(
      tampered((d) => {
        delete d.frames[1].state.v;
        d.frames[1].caption = { en: " " };
      }),
    );
    if (!doc.ok) throw new Error(doc.error);
    const problems = lintVisualDoc(doc.doc);
    expect(problems).toContainEqual({ level: "error", frame: 1, layer: "v", message: "frame 2: layer v has no state; every frame holds every layer" });
    expect(problems).toContainEqual({ level: "error", frame: 1, message: "frame 2: the caption is empty" });
    expect(problems).toContainEqual({ level: "warning", message: "1 of 2 captions have no Hinglish" });
  });

  it("warns when a step has no line in a code language", () => {
    const doc = guardVisualDoc(tampered((d) => (d.code.cpp.lines = { less: 3 })));
    if (!doc.ok) throw new Error(doc.error);
    expect(lintVisualDoc(doc.doc)).toContainEqual({ level: "warning", message: "step found has no line in the C++ code" });
  });
});

describe("describeFrame", () => {
  it("says the step, the caption, every layer, the pointers, the variables and the code line, as whole sentences", () => {
    expect(describeFrame(pairDoc(), 0, { lang: "en", codeLang: "cpp", words: WORDS })).toBe(
      "Step 1 of 2. a[0] + a[3] = 1 + 6 = 7, less than 10: L moves right. a: 1 (now), 3, 4, 6 (compared). L at 0, R at 3. L = 0, sum = 7. Line 3 in C++.",
    );
    expect(describeFrame(pairDoc(), 1, { lang: "en", words: WORDS })).toBe(
      "Step 2 of 2. a[2] + a[3] = 10. Found it. a: 1 (out), 3 (out), 4 (done), 6 (done). L at 2, R at 3. L = 2, sum = 10. Printed: 2 3.",
    );
  });

  it("speaks the caption in Hinglish when asked, and falls back to English where there is none", () => {
    expect(describeFrame(pairDoc(), 0, { lang: "hi-Latn", words: WORDS })).toContain("a[0] + a[3] = 7, 10 se kam: L daayein.");
    const enOnly = guardVisualDoc(tampered((d) => delete d.frames[0].caption["hi-Latn"]));
    if (!enOnly.ok) throw new Error(enOnly.error);
    expect(describeFrame(enOnly.doc, 0, { lang: "hi-Latn", words: WORDS })).toContain("less than 10: L moves right.");
  });

  it("says every line a step printed, nothing on a step that printed none, and all of a new run's output", () => {
    const out = (lines: string[]): VisualFrame => ({ step: "s", caption: { en: `${lines.length} lines` }, state: { out: { t: "output", lines } } });
    const doc = layoutVisual({
      gen: "authored",
      alt: { en: "Printing" },
      layers: [{ id: "out", layer: "output" }],
      frames: [out(["a 3"]), out(["a 3", "b 1", "", "n 2"]), out(["a 3", "b 1", "", "n 2"]), out(["fresh"]), out(Array.from({ length: 30 }, (_, k) => `row ${k}`))],
    });
    expect(printedAt(doc, 1)).toEqual(["b 1", "", "n 2"]);
    expect(printedAt(doc, 2)).toEqual([]);
    expect(printedAt(doc, 3)).toEqual(["fresh"]);
    const said = (k: number) => describeFrame(doc, k, { lang: "en", words: WORDS });
    expect(said(0)).toBe("Step 1 of 5. 1 lines. Printed: a 3.");
    expect(said(1)).toBe("Step 2 of 5. 4 lines. Printed: b 1; n 2.");
    expect(said(2)).toBe("Step 3 of 5. 4 lines.");
    expect(said(3)).toBe("Step 4 of 5. 1 lines. Printed: fresh.");
    expect(said(4)).toBe("Step 5 of 5. 30 lines. Printed: 30 values; row 24; row 25; row 26; row 27; row 28; row 29.");
    expect(describeFrame(doc, 0, { lang: "en", words: WORDS, step: false })).toBe("1 lines. Printed: a 3.");
  });

  it("clamps the frame index and says a long layer by its count and its marked cells", () => {
    const long = layoutVisual({
      gen: "authored",
      alt: { en: "Many" },
      layers: [{ id: "a", layer: "array", label: { en: "a" } }],
      frames: [{ step: "s", caption: { en: "Look" }, state: { a: { t: "array", cells: Array.from({ length: 300 }, (_, k) => (k === 17 ? { v: k, s: "active" as const } : { v: k })) } } }],
    });
    expect(describeFrame(long, 9, { lang: "en", words: WORDS })).toBe("Step 1 of 1. Look. a: 300 values; 17 (now) at 17.");
  });

  it("names a stack's top, a queue's front, a map's entries and a grid's marked cells", () => {
    const doc = layoutVisual({
      gen: "authored",
      alt: { en: "Layers" },
      layers: [
        { id: "st", layer: "stack", label: { en: "stack" } },
        { id: "q", layer: "queue", label: { en: "queue" } },
        { id: "m", layer: "map", label: { en: "seen" } },
        { id: "g", layer: "grid", label: { en: "dp" } },
        { id: "note", layer: "text" },
      ],
      frames: [
        {
          step: "s",
          caption: { en: "Look" },
          state: {
            st: { t: "stack", items: [{ v: "(" }, { v: "[", s: "active" }] },
            q: { t: "queue", items: [{ v: 4 }, { v: 9 }] },
            m: { t: "map", entries: [{ k: "a", v: 2, s: "done" }] },
            g: { t: "grid", rows: [[{ v: 1 }, { v: 2, s: "active" }]] },
            note: { t: "text", text: { en: "target = 10" } },
          },
        },
      ],
    });
    expect(describeFrame(doc, 0, { lang: "en", words: WORDS })).toBe("Step 1 of 1. Look. stack: [ (now), (; top [. queue: 4, 9; front 4. seen: a → 2 (done). dp: [0][1] 2 (now). target = 10.");
    expect(markedText(doc, doc.frames[0]!, WORDS)).toBe("st top = [; g[0][1] = 2");
  });
});

describe("the small readers", () => {
  it("markedText names the active cells, or the answer on a done frame, or a dash", () => {
    const doc = pairDoc();
    expect(markedText(doc, doc.frames[0]!, WORDS)).toBe("a[0] = 1");
    expect(markedText(doc, doc.frames[1]!, WORDS)).toBe("answer");
    expect(markedText(doc, { ...doc.frames[1]!, done: false }, WORDS)).toBe("—");
  });

  it("varsText, countFrameElements, pickText and hasHinglish", () => {
    const doc = pairDoc();
    expect(varsText(doc.frames[0]!)).toEqual(["L = 0", "sum = 7"]);
    expect(countFrameElements(doc.frames[0]!)).toBe(4 + 2 + 2);
    expect(pickText({ en: "a", "hi-Latn": "b" }, "hi-Latn")).toEqual({ text: "b", lang: "hi-Latn" });
    expect(pickText({ en: "a", "hi-Latn": "" }, "hi-Latn")).toEqual({ text: "a", lang: "en" });
    expect(pickText(undefined, "en")).toEqual({ text: "", lang: "en" });
    expect(hasHinglish(doc)).toBe(true);
  });
});

describe("stripVizMarkers", () => {
  it("removes both marker forms at a line's end, ids with underscores too, and keeps the line count", () => {
    const src = ["#include <bits/stdc++.h>", "int x = 0;  // viz: start", "for (...) {   // viz: fill_2 ", "x = y # viz: ask", "\tprint(x)\t# viz: end-1"].join("\n");
    expect(stripVizMarkers(src)).toBe(["#include <bits/stdc++.h>", "int x = 0;", "for (...) {", "x = y", "\tprint(x)"].join("\n"));
  });

  it("leaves ordinary comments, strings and look-alikes alone, and keeps CRLF", () => {
    const src = ['print("# viz: x")', "// vizier: not a marker", "y = 1  # viz:", "z = 2  # viz: A", "a = 1 // viz: b\r", "b = 2\r"].join("\n");
    expect(stripVizMarkers(src)).toBe(['print("# viz: x")', "// vizier: not a marker", "y = 1  # viz:", "z = 2  # viz: A", "a = 1\r", "b = 2\r"].join("\n"));
  });

  // CodeQL js/polynomial-redos (PR #137): the marker pattern opened with `[ \t]*`, tried from every character of a run
  // of tabs (2 s on 50,000 of them). Now its spaces are walked back by hand.
  it("takes time in proportion to the line: 50,000 tabs or spaces, with and without a marker after them", () => {
    const lines = ["\t".repeat(50_000) + "x", "a" + "\t".repeat(50_000), " \t".repeat(25_000) + "# viz", "x" + "\t".repeat(50_000) + "// viz: end" + "\t".repeat(50_000)];
    const start = performance.now();
    const out = lines.map((line) => stripVizMarkers(line));
    expect(performance.now() - start).toBeLessThan(250);
    expect(out).toEqual([lines[0], lines[1], lines[2], "x"]);
  });

  it("strips what the old pattern stripped, on random lines of the characters that matter", () => {
    const OLD = /[ \t]*(?:\/\/|#) viz: [a-z0-9_-]+[ \t]*$/;
    const parts = [" ", "\t", "//", "#", " viz: ", "viz:", "a", "b-1", "_", "/", "x = 1", "\r", "A"];
    let seed = 20261204;
    const next = () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31;
    for (let n = 0; n < 20_000; n++) {
      let line = "";
      for (let k = Math.floor(next() * 10); k > 0; k--) line += parts[Math.floor(next() * parts.length)];
      const body = line.endsWith("\r") ? line.slice(0, -1) : line;
      const want = body.replace(OLD, "") + (line.endsWith("\r") ? "\r" : "");
      expect(stripVizMarkers(line), JSON.stringify(line)).toBe(want);
    }
  });
});
