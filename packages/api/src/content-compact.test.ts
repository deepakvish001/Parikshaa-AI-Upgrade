import { readFileSync } from "node:fs";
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
  checkpointsOf(name: string, slugs: Map<number, string>): { id: string; minutes: number; sets: string[][] }[];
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
});
