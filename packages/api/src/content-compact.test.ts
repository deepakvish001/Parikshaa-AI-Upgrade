import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";
import { schemaProblems } from "./content-bundle.js";
import { ruleProblems } from "./content-rules.js";

/**
 * scripts/content-compact.mjs (tracker row 148): one short file becomes a whole DSA item. The example the writers copy
 * passes the upload's schema and rules, its starters lose the answer, and a mistake is named, not published.
 */

type Compact = {
  make(text: string, place: { module: string; base: number }, options?: { runSamples?: boolean }): { slug: string; files: Record<string, string> };
  split(lang: string, code: string, where: string): { reference: string; starter: string };
  patched(source: string, body: string, where: string): string;
  card(chapter: string): { stage: string; module: string; base: number; problems: number };
  shortCard(chapter: string): string;
  pool(name: string): { module: string; base: number; tests: { id: string }[]; slots: { level: string; set: number }[] } | null;
  tooEasy(level: string, plan: { group: string; tests?: unknown[]; args?: unknown[] }[], solutions: { role: string; expect?: string }[]): string | null;
  relatedOf(chapters: string[], level: string): string[];
  checkpointsOf(name: string, slugs: Map<number, string>): { id: string; minutes: number; kind?: string; sets: string[][] }[];
  manifest(stage: string): { manifest: { bundle_id: string; tracks: { modules: string[]; translations: Record<string, { modules: string[] }> }[] } };
};

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const PLACE = { module: "Binary trees", base: 0 };
let compact: Compact;
let example: string;
beforeAll(async () => {
  compact = (await import(new URL("../../../scripts/content-compact.mjs", import.meta.url).href)) as Compact;
  example = readFileSync(join(ROOT, "docs", "content", "compact-example.txt"), "utf8");
});

/** An item with every `$file` read, as the bundle reader gives it to the gates. */
function inlined(files: Record<string, string>): Record<string, unknown> {
  return JSON.parse(files["item.json"]!, (_key, value: unknown) => {
    const file = typeof value === "object" && value !== null ? (value as { $file?: unknown }).$file : undefined;
    return typeof file === "string" ? files[file] : value;
  }) as Record<string, unknown>;
}

describe("the compact form of a DSA problem", () => {
  it("makes the example an item the upload's schema and rules take", () => {
    const { slug, files } = compact.make(example, PLACE, { runSamples: false });
    expect(slug).toBe("village-phone-tree-late-house");
    const item = inlined(files);
    expect(schemaProblems("dsa-problem", item)).toEqual([]);
    expect(ruleProblems("dsa-problem", item).errors).toEqual([]);
    expect(item["placement"]).toEqual([{ track: "dsa-cp", module: "Binary trees", position: 3 }]);
  });

  it("gives the learner a starter without the answer, and the reference without the marks", () => {
    const { files } = compact.make(example, PLACE, { runSamples: false });
    for (const [name, text] of Object.entries(files)) {
      if (name.startsWith("starters/")) expect(text, name).not.toMatch(/\+ 1|viz:/);
      if (name.startsWith("starters/") || name.startsWith("solutions/")) expect(text, name).not.toMatch(/^\s*(#|\/\/)[<>]/m);
    }
    expect(files["starters/starter.c"]).toContain("    /* TODO: your code here */\n    *last_minute = 0;\n    return 0;");
    expect(files["starters/starter.java"]).toMatch(/^import java\.io\.\*;[\s\S]*class In \{/);
    expect(files["gen.py"]).toContain("def parents(");
    expect(files["gen.py"]).not.toContain("def level_order(");
  });

  it("names what is wrong in place of making a broken item", () => {
    const make = (text: string) => () => compact.make(text, PLACE, { runSamples: false });
    expect(make(example.replace("=== hints.hg", "=== hint.hg"))).toThrow("hint.hg");
    expect(make(example.replace(/^slug: .*$/m, ""))).toThrow('no "slug:"');
    expect(make(example.replace("if (minute[house] > minute[best]) best\n---", "if (minute[home] > 0) best\n---"))).toThrow("0 times");
    expect(() => compact.split("python", "print(1)", "py")).toThrow("mark what the learner writes");
    expect(() => compact.patched("a a", "<<<\na\n---\nb\n>>>", "wrong x")).toThrow("2 times");
  });

  it("asks for a picture in a problem of ML and of Web Problems, and in no other language chapter", async () => {
    const text = readFileSync(join(ROOT, "docs", "content", "compact-example-ml.txt"), "utf8").replace(/^=== viz\n[\s\S]*?(?=^=== )/m, "");
    const place = (family?: string) => ({ ...PLACE, language: "python", library: "numpy", of: { prefix: "ml-", ...(family === undefined ? {} : { family }) } });
    for (const family of ["ml", "web"]) expect(() => compact.make(text, place(family), { runSamples: false }), family).toThrow('no "=== viz" part');
    expect(compact.make(text, place(), { runSamples: false }).slug).toBe("ml-upi-alarm-cheapest-line");
  });

  it("makes an LLD problem in its four languages, with the class diagram in both editorials", async () => {
    const text = readFileSync(join(ROOT, "docs", "content", "compact-example-lld.txt"), "utf8");
    const { languageChapter } = (await import(new URL("../../../scripts/content-compact.mjs", import.meta.url).href)) as { languageChapter(name: string): object };
    const place = languageChapter("lld-polymorphism") as typeof PLACE;
    const { files } = compact.make(text, place, { runSamples: false });
    const item = inlined(files);
    expect(schemaProblems("dsa-problem", item)).toEqual([]);
    expect(ruleProblems("dsa-problem", item).errors).toEqual([]);
    expect(item["languages"]).toEqual(["java", "python", "cpp", "javascript"]);
    expect(Object.keys(files).filter((f) => f.startsWith("starters/")).sort()).toEqual(["starters/starter.cpp", "starters/starter.java", "starters/starter.js", "starters/starter.py"]);
    for (const f of ["editorial.md", "editorial.hg.md"]) expect(files[f]).toContain("```text\n        «interface»");
    // The starter's stub is one line in the source, and code with air between its classes and methods for the learner.
    expect(files["starters/starter.py"]).toContain("        return 0\n\n\nclass PercentOff(Discount):\n    def __init__(self, percent, cap):\n        pass  # TODO\n\n    def amount_off(self, total):");
    expect(files["starters/starter.java"]).toContain("    public long amountOff(long total) { return 0; }\n}\n\nclass Bill {");
    // C has no classes, a diagram is asked for, and three languages are not four.
    expect(() => compact.make(`${text}\n=== c\nint main() {}\n`, place, { runSamples: false })).toThrow("this track is in java, python, cpp, javascript");
    expect(() => compact.make(text.replace(/^=== classes\n[\s\S]*?(?=^=== )/m, ""), place, { runSamples: false })).toThrow("=== classes");
    expect(ruleProblems("dsa-problem", { ...item, languages: ["java", "python", "cpp"] }).errors).toEqual(["languages: java, python, cpp; an LLD problem is in cpp, java, javascript, python, or in one of them"]);
    // A C++ problem with threads has the memory they need on the learners' judge.
    const threads = { ...item, languages: ["cpp"], tags: { topics: ["concurrency"], patterns: [] } };
    expect(ruleProblems("dsa-problem", threads).errors).toEqual(["limits.memory_mb: 256; a C++ problem with threads needs 1024"]);
    expect(ruleProblems("dsa-problem", { ...threads, limits: { ...(item["limits"] as object), memory_mb: 1024 } }).errors).toEqual([]);
  });

  it("makes an HLD simulator problem: one simulator for the program and the checker, and any design that holds is right", async () => {
    const text = readFileSync(join(ROOT, "docs", "content", "compact-example-hld-sim.txt"), "utf8");
    const { languageChapter } = (await import(new URL("../../../scripts/content-compact.mjs", import.meta.url).href)) as { languageChapter(name: string): object };
    const place = languageChapter("hld-sim-read-path") as typeof PLACE;
    const { files } = compact.make(text, place, { runSamples: false });
    const item = inlined(files);
    expect(schemaProblems("dsa-problem", item)).toEqual([]);
    expect(ruleProblems("dsa-problem", item).errors).toEqual([]);
    expect(item["checker"]).toMatchObject({ kind: "custom" });
    for (const f of ["checker.py", "starters/starter.py", "solutions/brute.py", "gen.py"]) expect(files[f]!.match(/^def simulate\(need, design\):/gm), f).toHaveLength(1);
    expect(Object.values(files).join("\n")).not.toContain("#@ sim");

    // The judge's side: the design is run again, whatever the program said of it.
    const box = mkdtempSync(join(tmpdir(), "hld-"));
    try {
      const judge = (lines: string[]) => {
        const sample = (item["test_plan"] as { tests: { input: string; expected: string }[] }[])[0]!.tests[0]!;
        const paths = [["checker.py", files["checker.py"]!], ["in", sample.input], ["want", sample.expected], ["got", `${lines.join("\n")}\n`]].map(([name, body]) => {
          writeFileSync(join(box, name!), body!);
          return join(box, name!);
        });
        const r = spawnSync("python3", paths, { encoding: "utf8" });
        return r.status === 0 ? "right" : r.stdout.trim();
      };
      const none = ["null", "no design"];
      expect(judge(['{"servers": 9, "cache_gb": 16, "replicas": 0}', "x", ...none])).toBe("right");
      expect(judge(['{"servers": 9, "cache_gb": 8, "replicas": 2}', "x", ...none])).toBe("right");
      expect(judge(['{"servers": 90, "cache_gb": 16, "replicas": 0}', "servers:ok database:ok read_time:ok cost:ok", ...none])).toBe("case 1: does not hold: cost");
      expect(judge([...none, ...none])).toBe("case 1: a design exists");
      expect(judge(['{"servers": true, "cache_gb": 16, "replicas": 0}', "x", ...none])).toBe("case 1: does not hold: design");
      expect(judge(["{", "x", ...none])).toBe("case 1: the design is not JSON");
      expect(judge(none)).toBe("two lines for each case: 4, not 2");
    } finally {
      rmSync(box, { recursive: true, force: true });
    }
    expect(() => compact.make(`${text}\n=== checker\npass\n`, place, { runSamples: false })).toThrow("brings its own checker");
  });

  it("an HLD problem has Python, or the four languages of LLD Problems with its Python brute and the note for the others", async () => {
    const langs = (await import(new URL("../../../scripts/content-langs.mjs", import.meta.url).href)) as {
      program(lang: string, source: string): string;
      noted(statement: string, lang: string, note: string): string;
    };
    const { languageChapter } = (await import(new URL("../../../scripts/content-compact.mjs", import.meta.url).href)) as { languageChapter(name: string): object };
    const text = readFileSync(join(ROOT, "docs", "content", "compact-example-hld.txt"), "utf8");
    const item = inlined(compact.make(text, languageChapter("hld-retry-and-breaker-code") as typeof PLACE, { runSamples: false }).files);
    const example = join(ROOT, "docs", "content", "examples", "hld-langs", "hld-breaker-for-sms-gateway");
    const more = [["java", "Main.java"], ["cpp", "main.cpp"], ["javascript", "main.js"]] as const;
    const of = (part: "reference" | "starter") => Object.fromEntries(more.map(([lang, file]) => [lang, langs.program(lang, compact.split(lang, readFileSync(join(example, file), "utf8"), file)[part])]));
    const references = of("reference");
    const four = {
      ...item,
      languages: ["python", "java", "cpp", "javascript"],
      starters: { ...(item["starters"] as object), ...of("starter") },
      limits: { ...(item["limits"] as object), time_ms: { python: 3000, java: 2000, cpp: 1000, javascript: 2000 } },
      solutions: [...(item["solutions"] as object[]), ...more.map(([lang]) => ({ role: "reference", lang, src: references[lang] }))],
    };
    expect(schemaProblems("dsa-problem", four)).toEqual([]);
    expect(ruleProblems("dsa-problem", four as never).errors).toEqual([]);
    expect(ruleProblems("dsa-problem", { ...four, languages: ["python", "java"] } as never).errors).toEqual(["languages: python, java; an HLD problem is in cpp, java, javascript, python, or in one of them"]);
    // The kits stand in for their marks, and the note is put once however often it is built.
    expect(langs.program("java", "//@ json\nclass A {}\n")).toMatch(/^import java\.io\.\*;[\s\S]*class Json \{[\s\S]*class A \{\}/);
    expect(langs.program("cpp", "//@ frac\n")).toContain("struct Frac {");
    const once = langs.noted("The task.\n", "en", "- `null` for `None`.\n");
    expect(once).toBe("The task.\n\n**In Java, C++ and JavaScript.**\n\n- `null` for `None`.\n");
    expect(langs.noted(once, "en", "- `null` for `None`.")).toBe(once);
    expect(() => langs.noted("x", "en", "words")).toThrow("one to six bullets");
  });

  it("holds an HLD problem's written tests to the number of lines their first line gives", async () => {
    const text = readFileSync(join(ROOT, "docs", "content", "compact-example-hld.txt"), "utf8");
    const { languageChapter } = (await import(new URL("../../../scripts/content-compact.mjs", import.meta.url).href)) as { languageChapter(name: string): object };
    const place = languageChapter("hld-retry-and-breaker-code") as typeof PLACE;
    const item = inlined(compact.make(text, place, { runSamples: false }).files);
    expect(ruleProblems("dsa-problem", item).errors).toEqual([]);
    expect(() => compact.make(text.replace("# one message, no answer yet\n2\n", "# one message, no answer yet\n3\n"), place, { runSamples: false })).toThrow("minimal 1: the first line says 3, and 2 lines follow");
  });

  it("reads a chapter's card, and names a stage's modules in both languages", () => {
    expect(compact.card("heap-internals")).toMatchObject({ stage: "S6", module: "Binary trees" });
    expect(compact.shortCard("heap-internals")).not.toMatch(/lesson sections|quiz/);
    const { tracks, bundle_id } = compact.manifest("S7").manifest;
    expect(bundle_id).toBe("dsa-cp-s7");
    expect(tracks[0]!.modules).toHaveLength(4);
    expect(tracks[0]!.translations["hi-Latn"]!.modules).toHaveLength(4);
  });

  it("makes a timed test's problem reserved and in no chapter, at its slot's level", () => {
    const place = compact.pool("checkpoints-s6")!;
    const { files } = compact.make(example.replace(/^n: .*/m, "n: 1"), place, { runSamples: false });
    const item = inlined(files);
    expect(item).toMatchObject({ reserved: true });
    expect(item).not.toHaveProperty("placement");
    expect(schemaProblems("dsa-problem", item)).toEqual([]);
    expect(ruleProblems("dsa-problem", item).errors).toEqual([]);
    expect(() => compact.make(example.replace(/^n: .*/m, "n: 2"), place, { runSamples: false })).toThrow("asks for L2");
    expect(() => compact.make(example.replace(/^n: .*/m, "n: 23"), place, { runSamples: false })).toThrow("not a slot");
    expect(compact.pool("heap-internals")).toBeNull();
  });

  it("has the curriculum's 164 slots, and gives every test a first try and a retake with other problems", () => {
    const stages = ["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((s) => `checkpoints-${s}`);
    // DSA-CP.md §8, the reserved pool of S0 to S8.
    expect(stages.map((s) => compact.pool(s)!.slots.length)).toEqual([20, 24, 20, 14, 18, 16, 22, 14, 16]);
    for (const name of stages) {
      const slugs = new Map(compact.pool(name)!.slots.map((_, i) => [i + 1, `p-${i + 1}`]));
      const tests = compact.checkpointsOf(name, slugs);
      expect(tests.flatMap((t) => t.sets.flat()).sort()).toEqual([...slugs.values()].sort());
      for (const t of tests) expect(t.sets.map((set) => set.length)).toEqual([t.sets[0]!.length, t.sets[0]!.length]);
      expect(() => compact.checkpointsOf(name, new Map([[1, "p-1"]]))).toThrow("no problem at n 2");
    }
  });

  it("holds S9 and up, and every contest, to more and harder tests", () => {
    for (const [name, hard] of [["checkpoints-s8", false], ["checkpoints-s9", true], ["contests-s3", true]] as const) expect(compact.pool(name)).toMatchObject({ hard });
    expect(compact.card("fenwick-tree")).toMatchObject({ stage: "S10", hard: true });
    expect(() => compact.make(example.replace(/^n: .*/m, "n: 4"), compact.pool("contests-s3")!, { runSamples: false })).toThrow("too few or too easy for L1");
    const args = (group: string, n: number) => ({ group, args: Array.from({ length: n }, () => [1]) });
    const plan = [args("random_small", 22), args("random_large", 6), args("anti", 6), args("edge", 16)];
    const wrong = [{ role: "wrong", expect: "WA" }, { role: "wrong", expect: "WA" }, { role: "wrong", expect: "WA" }];
    expect(compact.tooEasy("L3", plan, [...wrong, { role: "wrong", expect: "TLE" }])).toBeNull();
    expect(compact.tooEasy("L3", plan, [...wrong, wrong[0]!])).toContain("too slow");
    expect(compact.tooEasy("L4", plan, wrong)).toMatch(/random_small 22 of 26.*anti 6 of 8.*50 tests of 60.*3 wrong solutions of 4/);
  });

  it("has the practice contests' 424 slots, one set each, and finds the practice problems of the chapters one tests", () => {
    const stages = ["s3", "s4", "s5", "s6", "s7", "s9", "s10", "s11", "s12"].map((s) => `contests-${s}`);
    // DSA-CP.md §10, the contest pool.
    expect(stages.map((s) => compact.pool(s)!.slots.length)).toEqual([20, 20, 20, 20, 20, 60, 111, 131, 22]);
    const slugs = new Map(compact.pool("contests-s3")!.slots.map((_, i) => [i + 1, `p-${i + 1}`]));
    expect(compact.checkpointsOf("contests-s3", slugs).every((t) => t.kind === "contest" && t.sets.length === 1)).toBe(true);
    expect(compact.relatedOf(["ladder-800", "time-complexity-big-o"], "L1").length).toBeGreaterThanOrEqual(2);
    expect(() => compact.relatedOf(["no-such-chapter"], "L1")).toThrow("no chapter no-such-chapter");
  });
});
