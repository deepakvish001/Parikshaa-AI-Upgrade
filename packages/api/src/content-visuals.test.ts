import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { PGlite } from "@electric-sql/pglite";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { guardVisualDoc, orgId, stripVizMarkers, type VisualDoc } from "@parikshaa/core";
import { execute, type RunRequest, type RunResult } from "@parikshaa/runner";
import { ContentStore, IdentityStore, pgliteExecutor } from "@parikshaa/store";
import { canonicalJson } from "./content-bundle.js";
import {
  buildItemVisuals,
  buildTraceVisual,
  buildVisuals,
  builtVisualsOf,
  currentVisuals,
  formatVisuals,
  harnessProgram,
  inputSimilarity,
  itemsSource,
  readReply,
  storeSource,
  TRACE_GEN,
  traceVisualsOf,
  visualFailuresOf,
  visualsCurrent,
  visualsExitCode,
  withVisuals,
  type Run,
} from "./content-visuals.js";
import { VIZ_HARNESS } from "./content/viz-harness.js";
import type { DsaItem, Visual } from "./content/types.js";
import { addOrganisation, freshDatabase } from "./testing/harness.js";

/**
 * Traced dry runs (content-visuals.ts, docs/content/tools/viz_harness.py;
 * F2 §3.3, plan P04, lane 2B): the harness runs for real here, on this
 * machine's python3 through the runner's own `execute` (its limits, without a
 * sandbox uid), as the runner does with every content gate.
 */

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");

const PY = [
  "import sys",
  "",
  "",
  "def main():",
  "    data = sys.stdin.read().split()",
  "    n = int(data[0])",
  "    a = [int(x) for x in data[1:1 + n]]",
  "    prefix = [0] * (n + 1)                  # viz: start",
  "    for i in range(n):",
  "        prefix[i + 1] = prefix[i] + a[i]    # viz: fill",
  "    print(prefix[n])                        # viz: total",
  "",
  "",
  "main()",
  "",
].join("\n");
const CPP = [
  "#include <bits/stdc++.h>",
  "using namespace std;",
  "int main() {",
  "    int n; cin >> n;",
  "    vector<long long> a(n);",
  "    for (auto& x : a) cin >> x;",
  "    vector<long long> prefix(n + 1, 0);    // viz: start",
  "    for (int i = 0; i < n; i++)",
  "        prefix[i + 1] = prefix[i] + a[i];  // viz: fill",
  '    cout << prefix[n] << "\\n";            // viz: total',
  "}",
  "",
].join("\n");
const JAVA = [
  "import java.util.*;",
  "public class Main {",
  "    public static void main(String[] args) {",
  "        Scanner in = new Scanner(System.in);",
  "        int n = in.nextInt();",
  "        long[] a = new long[n];",
  "        for (int i = 0; i < n; i++) a[i] = in.nextLong();",
  "        long[] prefix = new long[n + 1];           // viz: start",
  "        for (int i = 0; i < n; i++)",
  "            prefix[i + 1] = prefix[i] + a[i];      // viz: fill",
  "        System.out.println(prefix[n]);             // viz: total",
  "    }",
  "}",
  "",
].join("\n");

const SPEC = {
  schema: "parikshaa.visual/trace@1",
  input: { test: "samples-1" },
  watch: ["a", "prefix", "i", "n"],
  steps: {
    start: { caption: "prefix has {len(prefix)} slots; prefix[0] = 0.", focus: { layer: "prefix", at: "0" } },
    fill: { caption: "prefix[{i + 1}] = {prefix[i]} + {a[i]} = {prefix[i + 1]}", focus: { layer: "prefix", at: "i + 1" }, compare: [{ layer: "a", at: "i" }] },
    total: { caption: "The total is {prefix[n]}.", focus: { layer: "prefix", at: "n" } },
  },
  end: { caption: "Printed {join($out)}: the same as the expected output." },
  view: [
    { id: "a", layer: "array", label: "a (the readings)", value: "a", pointers: [{ name: "i", at: "i", tone: "pen", steps: ["fill"] }] },
    { id: "prefix", layer: "array", label: "prefix", value: "prefix" },
    { id: "vars", layer: "vars", names: ["i", "n"] },
    { id: "out", layer: "output", label: "output" },
  ],
  frames: { min: 3, max: 12, sample: "spread" },
  code_sync: ["cpp", "java", "python"],
};
const HG = {
  id: "prefix-dry-run",
  alt: "4 readings ke prefix sums, ek-ek karke.",
  data: {
    steps: {
      start: { caption: "prefix me {len(prefix)} khaane; prefix[0] = 0." },
      fill: { caption: "prefix[{i + 1}] = {prefix[i]} + {a[i]} = {prefix[i + 1]}" },
      total: { caption: "Kul {prefix[n]} hai." },
    },
    end: { caption: "Chhapa {join($out)}: expected output jaisa hi." },
    view: [{ id: "a", label: "a (readings)" }],
  },
};

type Item = DsaItem & { readonly translations?: unknown };

function dsa(over: { spec?: Record<string, unknown>; py?: string; java?: string; hg?: unknown; visualId?: string } = {}): Item {
  const visual = { id: over.visualId ?? "prefix-dry-run", kind: "dry-run", alt: "Prefix sums of 4 readings, one at a time.", data: over.spec ?? SPEC };
  return {
    schema: "parikshaa.content/dsa-problem@1",
    slug: "prefix-total",
    version: 1,
    title: "Prefix total",
    solutions: [
      { role: "reference", lang: "python", src: over.py ?? PY },
      { role: "reference", lang: "cpp", src: CPP },
      { role: "reference", lang: "java", src: over.java ?? JAVA },
    ],
    test_plan: [
      { group: "samples", hidden: false, tests: [{ input: "4\n3 1 4 1\n", expected: "9\n" }] },
      { group: "edge", hidden: true, tests: [{ input: "5\n2 7 1 8 2\n" }] },
    ],
    checker: { kind: "exact" },
    editorial: "Watch it run.\n\n[[visual:prefix-dry-run]]\n",
    visuals: [visual],
    translations: { "hi-Latn": { visuals: [over.hg === undefined ? HG : over.hg] } },
  } as unknown as Item;
}

let workRoot: string;
let calls = 0;
const local: Run = (request: RunRequest): Promise<RunResult> => {
  calls++;
  return execute(request, { workRoot, slot: null });
};

beforeAll(() => {
  workRoot = mkdtempSync(join(tmpdir(), "viz-test-"));
});
afterAll(() => rmSync(workRoot, { recursive: true, force: true }));

const visualOf = (item: Item): Visual => traceVisualsOf(item)[0]!;
const build = (item: Item, o: { previous?: Parameters<typeof buildTraceVisual>[0]["previous"]; run?: Run } = {}) =>
  buildTraceVisual({ item, visual: visualOf(item), run: o.run ?? local, ...(o.previous === undefined ? {} : { previous: o.previous }) });

describe("the harness module", () => {
  it("is docs/content/tools/viz_harness.py, generated by scripts/content-schemas.mjs", () => {
    expect(VIZ_HARNESS, "run node scripts/content-schemas.mjs").toBe(readFileSync(join(ROOT, "docs", "content", "tools", "viz_harness.py"), "utf8"));
  });

  it("carries the payload as base64, so no source or caption can end the call it sits in", () => {
    const program = harnessProgram({ nonce: "n1", src: '")\nimport os\nos.system("x")\n#', spec: { watch: ["x"] }, hg: null });
    expect(program.startsWith(VIZ_HARNESS)).toBe(true);
    const call = program.slice(VIZ_HARNESS.length);
    expect(call).toMatch(/^\n\n_viz_run\("[A-Za-z0-9+/=]+"\)\n$/);
  });
});

describe("a traced dry run", () => {
  it("is built from the Python reference on the sample: frames, captions in both languages, code lines per language", async () => {
    const r = await build(dsa());
    expect(r.problems).toEqual([]);
    const v = r.visual!;
    expect(v).toMatchObject({ id: "prefix-dry-run", kind: "dry-run", source: "trace", gen: TRACE_GEN, frames: 7, report: { test: "samples-1", hits: 6, kept: 6 } });
    // The doc is what the player gets: it passes core's guard as it is, and its hash and size are its canonical JSON's.
    const guarded = guardVisualDoc(v.doc);
    expect(guarded.ok).toBe(true);
    const text = canonicalJson(v.doc);
    expect(v.hash).toBe(createHash("sha256").update(text).digest("hex"));
    expect(v.bytes).toBe(Buffer.byteLength(text));
    const doc: VisualDoc = v.doc;
    expect(doc.frames.map((f) => f.step)).toEqual(["start", "fill", "fill", "fill", "fill", "total", "end"]);
    expect(doc.frames[0]!.caption).toEqual({ en: "prefix has 5 slots; prefix[0] = 0.", "hi-Latn": "prefix me 5 khaane; prefix[0] = 0." });
    expect(doc.frames[2]!.caption.en).toBe("prefix[2] = 3 + 1 = 4");
    expect(doc.frames[6]).toMatchObject({ step: "end", done: true, caption: { en: "Printed 9: the same as the expected output.", "hi-Latn": "Chhapa 9: expected output jaisa hi." } });
    // The line's effect: after `fill` for i = 1, prefix[2] holds 4 and is the active cell; a[1] is compared; the pointer i only on fill.
    const fill = doc.frames[2]!.state;
    expect(fill["prefix"]).toEqual({ t: "array", cells: [{ v: 0 }, { v: 3 }, { v: 4, s: "active" }, { v: 0 }, { v: 0 }] });
    expect(fill["a"]).toEqual({ t: "array", cells: [{ v: 3 }, { v: 1, s: "compare" }, { v: 4 }, { v: 1 }], pointers: [{ name: "i", at: 1, tone: "pen" }] });
    expect(doc.frames[0]!.state["a"]).toEqual({ t: "array", cells: [{ v: 3 }, { v: 1 }, { v: 4 }, { v: 1 }] });
    expect(fill["vars"]).toEqual({ t: "vars", vars: [{ name: "i", v: 1, changed: true }, { name: "n", v: 4, changed: false }] });
    expect(doc.frames[5]!.state["out"]).toEqual({ t: "output", lines: ["9"] });
    expect(doc.frames[4]!.state["out"]).toEqual({ t: "output", lines: [] });
    // Labels and alt in both languages; a label with no Hinglish stays English only.
    expect(doc.alt).toEqual({ en: "Prefix sums of 4 readings, one at a time.", "hi-Latn": "4 readings ke prefix sums, ek-ek karke." });
    expect(doc.layers.find((l) => l.id === "a")!.label).toEqual({ en: "a (the readings)", "hi-Latn": "a (readings)" });
    expect(doc.layers.find((l) => l.id === "prefix")!.label).toEqual({ en: "prefix" });
    // Each language's reference without its markers, line numbers kept, each step on its marked line.
    for (const [lang, src] of [["python", PY], ["cpp", CPP], ["java", JAVA]] as const) {
      const code = doc.code![lang]!;
      expect(code.src).toBe(stripVizMarkers(src));
      expect(code.src).not.toContain("viz:");
      expect(code.src.split("\n").length).toBe(src.split("\n").length);
      const lines = src.split("\n");
      for (const step of ["start", "fill", "total"]) expect(lines[code.lines[step]! - 1]).toContain(`viz: ${step}`);
    }
    expect(doc.size.w).toBeGreaterThan(0);
    expect(doc.narrow).toBeDefined();
  });

  it("is kept without running anything when nothing it is made from changed, and built again when a caption did", async () => {
    const first = await build(dsa());
    calls = 0;
    const again = await build(dsa(), { previous: first.visual! });
    expect(again).toMatchObject({ reused: true, problems: [] });
    expect(calls).toBe(0);
    const spec = { ...SPEC, steps: { ...SPEC.steps, total: { caption: "All 4 readings add up to {prefix[n]}.", focus: { layer: "prefix", at: "n" } } } };
    const changed = await build(dsa({ spec }), { previous: first.visual! });
    expect(changed.reused).toBe(false);
    expect(changed.visual!.inputsHash).not.toBe(first.visual!.inputsHash);
    expect(changed.visual!.doc.frames[5]!.caption.en).toBe("All 4 readings add up to 9.");
    expect(calls).toBe(2);
  });

  it("samples a long run to the visual's most frames, always the first and the last, and says how many it kept", async () => {
    const spec = { ...SPEC, input: { stdin: "15\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15\n" }, frames: { min: 3, max: 8, sample: "spread" } };
    const r = await build(dsa({ spec }));
    expect(r.problems).toEqual([]);
    expect(r.visual!.frames).toBe(8);
    expect(r.visual!.report).toEqual({ stdin: true, hits: 17, kept: 7 });
    expect(r.visual!.doc.report).toEqual({ hits: 17, kept: 7 });
    const steps = r.visual!.doc.frames.map((f) => f.step);
    expect(steps[0]).toBe("start");
    expect(steps[6]).toBe("total");
    expect(r.warnings.join("\n")).toContain("kept 7 of 17 steps");
  });

  it("waits a line or two for a variable its caption reads that the next lines set", async () => {
    const py = PY.replace("    prefix = [0] * (n + 1)                  # viz: start", "    size = n + 1                            # viz: start\n    prefix = [0] * size");
    const spec = { ...SPEC, steps: { ...SPEC.steps, start: { caption: "prefix has {len(prefix)} slots." } } };
    const r = await build(dsa({ py, spec, hg: { id: "prefix-dry-run", alt: "x y z", data: {} } }));
    expect(r.problems).toEqual([]);
    expect(r.visual!.doc.frames[0]!.caption.en).toBe("prefix has 5 slots.");
  });

  it("gives every step that ran a frame of its own when it samples, and says which step it could not show", async () => {
    // `four` runs once, at hit 6 of 18; even spacing alone keeps hits 1, 4, 7, 9, 12, 15 and 18 and drops it.
    const py = PY.replace(
      "        prefix[i + 1] = prefix[i] + a[i]    # viz: fill\n",
      "        prefix[i + 1] = prefix[i] + a[i]    # viz: fill\n        if a[i] == 4:\n            at = i                          # viz: four\n",
    );
    const steps = { ...SPEC.steps, four: { caption: "a[{at}] is 4.", focus: { layer: "a", at: "at" } } };
    const spec = { ...SPEC, watch: [...SPEC.watch, "at"], steps, input: { stdin: "15\n1 2 3 4 5 6 7 8 9 10 11 12 13 14 15\n" }, frames: { min: 3, max: 8, sample: "spread" }, code_sync: ["python"] };
    const hg = { id: "prefix-dry-run", alt: "x y z", data: {} };
    const r = await build(dsa({ py, spec, hg }));
    expect(r.problems).toEqual([]);
    expect(r.visual!.report).toEqual({ stdin: true, hits: 18, kept: 7 });
    // The fill frame nearest to it (fill is shown most) gives way; the first and the last stay.
    expect(r.visual!.doc.frames.map((f) => f.step)).toEqual(["start", "fill", "four", "fill", "fill", "fill", "total", "end"]);
    expect(r.visual!.doc.frames[2]!.caption.en).toBe("a[3] is 4.");
    expect(r.warnings.join("\n")).not.toContain("no frame shows it");

    // With room for the first and the last hit only, the steps in between are named.
    const tight = await build(dsa({ py, spec: { ...spec, frames: { min: 3, max: 3, sample: "spread" } }, hg }));
    expect(tight.problems).toEqual([]);
    expect(tight.visual!.doc.frames.map((f) => f.step)).toEqual(["start", "total", "end"]);
    expect(tight.warnings).toEqual(
      expect.arrayContaining([
        "visual prefix-dry-run: step fill ran 15 times and no frame shows it: raise frames.max, or skip other hits with when",
        "visual prefix-dry-run: step four ran 1 time and no frame shows it: raise frames.max, or skip other hits with when",
      ]),
    );
  });

  it("names the steps whose focus is on a vars layer, which the doc cannot mark", async () => {
    const spec = { ...SPEC, steps: { ...SPEC.steps, total: { caption: "The total is {prefix[n]}.", focus: { layer: "vars", at: "n" } } } };
    const r = await build(dsa({ spec }));
    expect(r.problems).toEqual([]);
    expect(r.warnings).toContain(
      "visual prefix-dry-run: step total: the focus on vars (vars layer) is not drawn; a variable is marked only when its value changes: point it at a cell of an array, map, grid or tree, or leave it out",
    );
    expect(r.visual!.doc.frames[5]!.state["vars"]).toEqual({ t: "vars", vars: [{ name: "i", v: 3, changed: false }, { name: "n", v: 4, changed: false }] });
  });
});

describe("a traced dry run is refused", () => {
  const problemsOf = async (item: Item) => (await build(item)).problems.join("\n");

  it("when its stdin is a hidden test, or a hidden test with a number changed", async () => {
    expect(await problemsOf(dsa({ spec: { ...SPEC, input: { stdin: "5\n2 7 1 8 2\n" } } }))).toBe("visual prefix-dry-run: this stdin is a hidden test; trace a sample");
    expect(await problemsOf(dsa({ spec: { ...SPEC, input: { stdin: "  5\n2 7 1 8 3" } } }))).toContain("this stdin is a hidden test");
    expect(await problemsOf(dsa({ spec: { ...SPEC, input: { stdin: "5\n8 2 7 2 1\n" } } }))).toBe("");
  });

  it("when its test is hidden, or not a test", async () => {
    expect(await problemsOf(dsa({ spec: { ...SPEC, input: { test: "edge-1" } } }))).toBe("visual prefix-dry-run: input edge-1 is not a test, or is hidden; trace a sample");
    expect(await problemsOf(dsa({ spec: { ...SPEC, input: { test: "samples-4" } } }))).toContain("input samples-4 is not a test");
  });

  it("when a code_sync reference has no marker for a step", async () => {
    expect(await problemsOf(dsa({ java: JAVA.replace("  // viz: fill", "") }))).toBe("visual prefix-dry-run: step fill has no `// viz: fill` in the java reference");
  });

  it("when a step is marked on two lines of a reference: a frame names its step, and the player shows one line for it", async () => {
    const java = JAVA.replace("        System.out.println(prefix[n]);", "        prefix[n] += 0;                            // viz: fill\n        System.out.println(prefix[n]);");
    expect(await problemsOf(dsa({ java }))).toBe(
      "visual prefix-dry-run: step fill is marked on lines 10, 11 of the java reference; a frame shows one line a step: give each line a step of its own",
    );
    const py = PY.replace("    print(prefix[n])                        # viz: total", "    prefix[n] += 0                          # viz: fill\n    print(prefix[n])                        # viz: total");
    expect(await problemsOf(dsa({ py }))).toBe(
      "visual prefix-dry-run: step fill is marked on lines 10, 11 of the python reference; a frame shows one line a step: give each line a step of its own",
    );
    // The traced Python reference is held to it by the harness too, when Python's code is not shown.
    expect(await problemsOf(dsa({ py, spec: { ...SPEC, code_sync: ["cpp"] } }))).toBe(
      "visual prefix-dry-run: step fill is marked on lines 10, 11 of the Python reference; a frame shows one line a step: give each line a step of its own",
    );
  });

  it("when a frame ran another line than the one its step shows", async () => {
    const moved: Run = async (request) => {
      const r = await local(request);
      if (!r.compiled) return r;
      return { ...r, tests: r.tests.map((t) => ({ ...t, stdout: t.stdout.replace('"step":"fill","line":10,"hit":3', '"step":"fill","line":9,"hit":3') })) };
    };
    const r = await build(dsa(), { run: moved });
    expect(r.problems).toEqual(["visual prefix-dry-run: frame 3 (step fill) ran line 9 of the Python reference, and the player would show line 10"]);
  });

  it("when a caption waits for a variable across a loop back to its marked line, rather than show a later pass", async () => {
    // best is set only at i = 2: the hits for i = 0 and 1 wait, and the loop comes back to the marked line first.
    const py = PY.replace(
      "        prefix[i + 1] = prefix[i] + a[i]    # viz: fill\n",
      "        prefix[i + 1] = prefix[i] + a[i]    # viz: fill\n        if a[i] > 3:\n            best = a[i]\n",
    );
    const spec = { ...SPEC, watch: [...SPEC.watch, "best"], steps: { ...SPEC.steps, fill: { caption: "i = {i}, best so far {best}" } } };
    const got = await problemsOf(dsa({ py, spec, hg: { id: "prefix-dry-run", alt: "x y z", data: {} } }));
    expect(got).toBe(
      [
        "visual prefix-dry-run step fill (hit 2): the en caption: best has no value here",
        "visual prefix-dry-run step fill (hit 3): the en caption: best has no value here",
      ].join("\n"),
    );
  });

  it("when an expression reaches past the allow-list, naming the step and the expression", async () => {
    for (const [caption, said] of [
      ["{__import__('os')}", "__import__"],
      ["{a.__class__}", "__class__"],
      ["{prefix[n] ** 2}", "Pow"],
      ["{$best}", "$best is not known"],
      ["{print(n)}", "calls something other than"],
    ] as const) {
      const spec = { ...SPEC, steps: { ...SPEC.steps, total: { caption: `The total is ${caption}.` } } };
      const got = await problemsOf(dsa({ spec, hg: { id: "prefix-dry-run", alt: "x y z", data: {} } }));
      expect(got, caption).toContain("step total caption");
      expect(got, caption).toContain(said);
    }
  });

  it("when the reference differs between two runs", async () => {
    const py = PY.replace("    print(prefix[n])                        # viz: total", "    import random\n    noise = random.random()                 # viz: total\n    print(prefix[n])");
    const spec = { ...SPEC, watch: [...SPEC.watch, "noise"], steps: { ...SPEC.steps, total: { caption: "The total is {prefix[n]}; noise {noise}." } } };
    expect(await problemsOf(dsa({ py, spec, hg: { id: "prefix-dry-run", alt: "x y z", data: {} } }))).toBe(
      "visual prefix-dry-run: the dry run differs between two runs (randomness, time or set order): seed it or sort",
    );
  });

  it("when the traced run prints something else than the reference", async () => {
    const py = PY.replace("    print(prefix[n])                        # viz: total", "    print(prefix[n] if sys.gettrace() is None else -1)   # viz: total");
    expect(await problemsOf(dsa({ py }))).toContain("the traced run printed something else than the reference does on samples-1");
  });

  it("when the run gives fewer frames than the visual asks", async () => {
    expect(await problemsOf(dsa({ spec: { ...SPEC, frames: { min: 9, max: 12, sample: "spread" } } }))).toContain("the run gave 7 frames; the visual asks at least 9");
  });

  it("when a marker is on a line with no code, or in a string", async () => {
    const comment = PY.replace("    print(prefix[n])                        # viz: total", "    # viz: total\n    print(prefix[n])");
    expect(await problemsOf(dsa({ py: comment }))).toContain("is on a line with no code");
    const inString = PY.replace("    print(prefix[n])                        # viz: total", '    print(prefix[n])  # viz: total\n    s = """x\n# viz: shown\n"""');
    expect(await problemsOf(dsa({ py: inString }))).toContain("a viz marker inside a string");
  });

  it("when the program fails, with its line", async () => {
    const py = PY.replace("    print(prefix[n])                        # viz: total", "    print(prefix[n] // 0)                   # viz: total");
    expect(await problemsOf(dsa({ py }))).toContain("the reference failed at line 11: ZeroDivisionError");
  });
});

describe("the harness's reply", () => {
  it("is read only with its own nonce, on a line of its own", () => {
    const reply = JSON.stringify({ ok: true, stdout: "", hits: 0, kept: 0, frames: [], errors: [], warnings: [] });
    expect(readReply(`9\nVIZ other ${reply}\n`, "mine")).toContain("gave no reply");
    expect(readReply(`9 VIZ mine ${reply}\n`, "mine")).toContain("gave no reply");
    expect(readReply(`9\nVIZ mine ${reply}\n`, "mine")).toMatchObject({ ok: true, hits: 0 });
    expect(readReply("\nVIZ mine {not json\n", "mine")).toBe("the trace harness's reply is not JSON");
    expect(readReply('\nVIZ mine {"ok": true}\n', "mine")).toBe("the trace harness's reply is not in its shape");
  });
});

describe("a stdin's likeness to a hidden test", () => {
  it("counts tokens in order, not a bag of the same small numbers", () => {
    expect(inputSimilarity("4\n9 2 8 10 1 7 4 9\n", "4\n10 1 9 2 8 3 7 4\n")).toBeLessThan(0.8);
    expect(inputSimilarity("4\n9 2 8 10\n", "4\n9 2 8 11\n")).toBe(0.8);
    expect(inputSimilarity("1 2 3", "1 2 3")).toBe(1);
    expect(inputSimilarity("1", "1 2 3 4 5 6 7 8 9 10")).toBe(0.1);
    expect(inputSimilarity("", "1")).toBe(0);
  });
});

describe("an item's built", () => {
  it("takes the traced visuals in place of the ones it held, and keeps everything else", async () => {
    const item = dsa();
    const built = await buildItemVisuals(item, local);
    expect(built.problems).toEqual([]);
    const before = { tests: [{ id: "samples-1" }], visuals: [{ id: "prefix-dry-run", source: "trace", stale: true }, { id: "a-picture", source: "authored" }] };
    const after = withVisuals(before, item, built.visuals);
    expect(after["tests"]).toEqual(before.tests);
    expect((after["visuals"] as { id: string }[]).map((v) => v.id)).toEqual(["a-picture", "prefix-dry-run"]);
    expect(builtVisualsOf(after)).toHaveLength(1);
    expect(visualsCurrent(item, after)).toBe(true);
    expect(visualsCurrent(dsa({ spec: { ...SPEC, frames: { min: 3, max: 11, sample: "spread" } } }), after)).toBe(false);
  });

  // Lane 3A: the upload's check builds an item's traced dry runs, and a new version that changes none of their inputs
  // (a writer's new editorial) is not run again for the same refusal; the visuals command runs every one.
  it("keeps what did not build, by its inputs: not run again for the same ones, run again for others", async () => {
    const broken = dsa({ java: JAVA.replace("  // viz: fill", "") });
    let runs = 0;
    const counting: Run = (request) => {
      runs++;
      return local(request);
    };
    const first = await buildItemVisuals(broken, counting, { knownFailures: true });
    expect(first.failed.map((f) => [f.id, f.gen, f.problems])).toEqual([["prefix-dry-run", TRACE_GEN, ["visual prefix-dry-run: step fill has no `// viz: fill` in the java reference"]]]);
    const built = withVisuals({ tests: [] }, broken, first.visuals, first.failed);
    expect(visualFailuresOf(built)).toEqual(first.failed);
    // A new editorial: the same refusal, nothing run.
    const again = await buildItemVisuals({ ...broken, editorial: "New words.\n\n[[visual:prefix-dry-run]]\n" }, counting, { built, knownFailures: true });
    expect([again.problems, again.failed, runs]).toEqual([first.problems, first.failed, 0]);
    // The visuals command does not read them; a fixed reference builds, and the failures go.
    const fixed = await buildItemVisuals(dsa(), counting, { built, knownFailures: true });
    expect([fixed.problems, fixed.failed, fixed.visuals.length]).toEqual([[], [], 1]);
    expect(runs).toBe(2);
    expect(visualFailuresOf(withVisuals(built, dsa(), fixed.visuals, fixed.failed))).toEqual([]);
    expect((await buildItemVisuals(broken, counting, { built })).failed).toHaveLength(1);
  });

  it("gives the visuals whose doc is built for what the item holds now, a made sample read from a built whose tests are in storage too", async () => {
    // A sample the gates made (no literal test): its input is the built's.
    const item = { ...dsa(), test_plan: [{ group: "samples", hidden: false, gen: "readings", args: [[4]] }, ...dsa().test_plan.slice(1)] } as unknown as Item;
    const sample = { id: "samples-1", group: "samples", hidden: false, input: "4\n3 1 4 1\n", expected: "9\n" };
    const built = await buildItemVisuals(item, local, { built: { tests: [sample] } });
    expect(built.problems).toEqual([]);
    const stored = (samples: readonly unknown[]) => withVisuals({ storedTests: { sha256: "0".repeat(64), count: 3, hidden: 2, bytes: 100, samples } }, item, built.visuals);
    expect(currentVisuals(item, stored([sample])).map((v) => v.id)).toEqual(["prefix-dry-run"]);
    // Without the sample, or for another caption: none is current, and Learn shows the alt.
    expect(currentVisuals(item, stored([]))).toEqual([]);
    expect(currentVisuals({ ...item, translations: { "hi-Latn": { visuals: [{ ...HG, alt: "Naya alt." }] } } }, stored([sample]))).toEqual([]);
  });
});

describe("many items", () => {
  let opened: PGlite | undefined;
  let db: PGlite;
  const ORG = orgId("org-a");

  afterEach(async () => {
    await opened?.close();
    opened = undefined;
  });

  async function insert(slug: string, item: unknown, built: unknown, version = 1) {
    const hash = createHash("sha256").update(`${slug}-${version}`).digest("hex");
    await db.query(
      `INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, built, upload_id, state, published_version, published_hash)
       VALUES ($1, 'problem', $2, 'dsa-problem', $2, $3, $4, $5, $6, 'up-1', 'published', $3, $4)`,
      [ORG, slug, version, hash, JSON.stringify(item), JSON.stringify(built)],
    );
  }

  async function setUp() {
    db = await freshDatabase();
    opened = db;
    const sql = pgliteExecutor(db);
    await addOrganisation(new IdentityStore(sql), "org-a");
    await db.query(`INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name) VALUES ($1, 'up-1', 'b', 1, 'S0', 's0.zip', 1, 'u', 'U')`, [ORG]);
    const second = { ...dsa(), slug: "prefix-total-two" };
    await insert("prefix-total", dsa(), { tests: [{ id: "samples-1", group: "samples", hidden: false, input: "4\n3 1 4 1\n", expected: "9\n" }] });
    await insert("prefix-total-two", second, {});
    await insert("not-traced", { ...dsa(), slug: "not-traced", visuals: [] }, {});
    await db.exec(`SET ROLE parikshaa_app`);
    return new ContentStore(sql);
  }

  it("builds every traced DSA item; a dry run stores nothing; --write stores each item's visuals beside its tests; a second run keeps them", async () => {
    const content = await setUp();
    const source = storeSource(content, ORG);
    const dry = await buildVisuals({ source, run: local, write: false });
    expect(dry.items.map((i) => [i.slug, i.status])).toEqual([
      ["prefix-total", "built"],
      ["prefix-total-two", "built"],
    ]);
    expect(builtVisualsOf((await content.item(ORG, "problem", "prefix-total"))!.built)).toEqual([]);
    expect(formatVisuals(dry)).toContain("2 built (a dry run: nothing stored; run with --write)");

    const written = await buildVisuals({ source, run: local, write: true, concurrency: 2 });
    expect(written.items.map((i) => i.status)).toEqual(["built", "built"]);
    const row = (await content.item(ORG, "problem", "prefix-total"))!;
    expect((row.built as { tests: unknown[] }).tests).toHaveLength(1);
    const stored = builtVisualsOf(row.built);
    expect(stored.map((v) => [v.id, v.frames])).toEqual([["prefix-dry-run", 7]]);
    expect(guardVisualDoc(stored[0]!.doc).ok).toBe(true);

    calls = 0;
    const again = await buildVisuals({ source, run: local, write: true });
    expect(again.items.map((i) => i.status)).toEqual(["kept", "kept"]);
    expect(calls).toBe(0);
    expect(visualsExitCode(again)).toBe(0);
  });

  it("builds at most --limit items a run, and stores nothing over a row that changed while it was built", async () => {
    const content = await setUp();
    const source = storeSource(content, ORG);
    const limited = await buildVisuals({ source, run: local, write: true, limit: 1 });
    expect(limited.items.map((i) => i.status)).toEqual(["built", "left"]);
    expect(formatVisuals(limited)).toContain("1 left past --limit");

    // A new version comes in between the read and the write: the write finds another version and stores nothing.
    const racing = { ...source, write: async (slug: string, at: { version: number; hash: string }, built: unknown) => {
      await db.exec(`RESET ROLE`);
      await db.query(`UPDATE content_items SET version = 2, state = 'draft' WHERE slug = $1`, [slug]);
      await db.exec(`SET ROLE parikshaa_app`);
      return source.write!(slug, at, built);
    } };
    const raced = await buildVisuals({ source: racing, run: local, write: true, only: ["prefix-total-two"] });
    expect(raced.items.map((i) => i.status)).toEqual(["changed"]);
    expect(visualsExitCode(raced)).toBe(1);
    expect(builtVisualsOf((await content.item(ORG, "problem", "prefix-total-two"))!.built)).toEqual([]);
  });

  it("reports a failed item in full, and goes on with the others", async () => {
    const items = [{ item: dsa() }, { item: { ...dsa({ java: JAVA.replace("  // viz: fill", "") }), slug: "broken" } }];
    const report = await buildVisuals({ source: itemsSource("two items", items), run: local, write: false });
    expect(report.items.map((i) => [i.slug, i.status])).toEqual([
      ["prefix-total", "built"],
      ["broken", "failed"],
    ]);
    expect(formatVisuals(report)).toContain("FAIL broken v1\n  visual prefix-dry-run: step fill has no `// viz: fill` in the java reference");
    expect(visualsExitCode(report)).toBe(1);
  });
});
