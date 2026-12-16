import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/**
 * scripts/content-marker-patch.mjs (Kaam 3, prompt P4 of docs/learn/launch/CONTENT-PROMPTS.md): an outside AI writes
 * one patch.json per dry run whose step markers the trace harness refused; the script checks the patch's shape and
 * lines, applies it to a scratch copy, runs the trace harness (this machine's python3, --unsafe-local) and the
 * validator there, and writes the item only when both pass. The pack's own P4 examples apply to their real items, and
 * the blind test's finding holds: a step marked on a different number of lines in each reference cannot be split
 * into S and S-2 (the harness refuses it), while keeping only each reference's first marker passes.
 */

type Item = {
  slug: string;
  version: number;
  visuals?: { id: string; data: { steps: Record<string, unknown> } }[];
  translations?: Record<string, { visuals?: { id: string; data: { steps: Record<string, unknown> } }[] }>;
  solutions: { role: string; lang: string; src: { $file: string } }[];
};
type Edit = { file: string; line: number; before: string; after: string };
type Patch = { slug: string; version: number; visuals: unknown[]; hi_visuals: unknown[]; line_edits: Edit[] };
type MarkerPatch = {
  PATCH_KEYS: readonly string[];
  referenceFiles(item: Item): string[];
  checkPatch(patch: unknown, item: Item, sources: Record<string, string>): string[];
  applyPatch(patch: Patch, item: Item, sources: Record<string, string>): { item: Item; files: Record<string, string> };
  main(argv: readonly string[], options?: { out?: (s: string) => void; err?: (s: string) => void }): number;
};

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const LAUNCH = join(ROOT, "content", "launch");
const PROMPTS = join(ROOT, "docs", "learn", "launch", "CONTENT-PROMPTS.md");
let mp: MarkerPatch;
let tmp: string;
beforeAll(async () => {
  mp = (await import(new URL("../../../scripts/content-marker-patch.mjs", import.meta.url).href)) as MarkerPatch;
  tmp = mkdtempSync(join(tmpdir(), "marker-patch-"));
});
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

/** A problem of the launch content: its folder (relative to the stage), item and reference sources. */
const ITEMS: Record<string, string> = {
  "prime-check-flag": "S1/break-continue-do-while/problems/prime-check-flag",
  "armstrong-number-check": "S1/digit-problems/problems/armstrong-number-check",
  "test-case-budget": "S3/constraints-to-algorithm/problems/test-case-budget",
};
const load = (slug: string) => {
  const dir = join(LAUNCH, ITEMS[slug]!);
  const item = JSON.parse(readFileSync(join(dir, "item.json"), "utf8")) as Item;
  const sources = Object.fromEntries(mp.referenceFiles(item).map((f) => [f, readFileSync(join(dir, f), "utf8")]));
  return { dir, item, sources };
};
/** The P4 examples of CONTENT-PROMPTS.md: each "### FILE: markers/<slug>/patch.json" and its JSON. */
const packExamples = () =>
  [...readFileSync(PROMPTS, "utf8").matchAll(/^### FILE: markers\/([a-z0-9-]+)\/patch\.json\n`````json\n([\s\S]*?)\n`````$/gm)].map((m) => ({ slug: m[1]!, patch: JSON.parse(m[2]!) as Patch }));

const lineOf = (src: string, n: number) => src.split("\n")[n - 1]!;

describe("dry-run marker patches", () => {
  it("check a patch's keys, version, visual ids and line edits", () => {
    const item: Item = {
      slug: "toy",
      version: 3,
      visuals: [{ id: "toy-run", data: { steps: { s: {} } } }],
      translations: { "hi-Latn": { visuals: [{ id: "toy-run", data: { steps: { s: {} } } }] } },
      solutions: [{ role: "reference", lang: "cpp", src: { $file: "solutions/reference.cpp" } }],
    };
    const sources = { "solutions/reference.cpp": "a = 1;      // viz: s\nb = 2;      // viz: s\n" };
    const good: Patch = { slug: "toy", version: 4, visuals: item.visuals!, hi_visuals: item.translations!["hi-Latn"]!.visuals!, line_edits: [{ file: "solutions/reference.cpp", line: 2, before: "b = 2;      // viz: s", after: "b = 2;" }] };
    expect(mp.checkPatch(good, item, sources)).toEqual([]);
    const applied = mp.applyPatch(good, item, sources);
    expect(applied.item.version).toBe(4);
    expect(applied.files["solutions/reference.cpp"]).toBe("a = 1;      // viz: s\nb = 2;\n");
    // A rename is a marker change too.
    expect(mp.checkPatch({ ...good, line_edits: [{ ...good.line_edits[0]!, after: "b = 2;      // viz: s-2" }] }, item, sources)).toEqual([]);

    const errors = (patch: unknown) => mp.checkPatch(patch, item, sources).join("\n");
    expect(errors({ ...good, note: "x" })).toContain("not allowed: note");
    expect(errors({ ...good, version: 3 })).toContain("the item is version 3, so the patch says 4");
    expect(errors({ ...good, visuals: [] })).toContain("visuals: the item's whole visuals array, with the ids toy-run");
    expect(errors({ ...good, line_edits: [{ ...good.line_edits[0]!, before: "b = 2; // viz: s" }] })).toContain('reads "b = 2;      // viz: s", not "before"');
    expect(errors({ ...good, line_edits: [{ ...good.line_edits[0]!, after: "b = 3;" }] })).toContain("changes more than the line's viz marker");
    expect(errors({ ...good, line_edits: [{ ...good.line_edits[0]!, after: "b = 2;   " }] })).toContain("ends with spaces");
    expect(errors({ ...good, line_edits: [{ ...good.line_edits[0]!, file: "solutions/brute.py" }] })).toContain("is not a Python, C++ or Java reference");
    expect(errors({ ...good, line_edits: [good.line_edits[0]!, good.line_edits[0]!] })).toContain("is edited twice");
  });

  it("apply the pack's own P4 examples to their real items, line for line", () => {
    const examples = packExamples();
    expect(examples.map((e) => e.slug)).toEqual(["prime-check-flag", "test-case-budget"]);
    for (const { slug, patch } of examples) {
      const { item, sources } = load(slug);
      expect(mp.checkPatch(patch, item, sources), slug).toEqual([]);
    }
  });

  it("pass the gates on a scratch copy and write only with --write; refuse S-2 where the references mark a step on different numbers of lines", () => {
    // A content folder with the three items (and their stages' manifests), and a delivery with three patches.
    const root = join(tmp, "launch");
    for (const rel of Object.values(ITEMS)) {
      const stage = rel.split("/")[0]!;
      mkdirSync(join(root, stage), { recursive: true });
      cpSync(join(LAUNCH, stage, "manifest.json"), join(root, stage, "manifest.json"));
      cpSync(join(LAUNCH, rel), join(root, rel), { recursive: true });
    }
    const markers = join(tmp, "delivery", "markers");
    const save = (slug: string, patch: Patch) => {
      mkdirSync(join(markers, slug), { recursive: true });
      writeFileSync(join(markers, slug, "patch.json"), JSON.stringify(patch, null, 2));
    };
    for (const { slug, patch } of packExamples()) save(slug, patch);

    // armstrong-number-check marks print on python 27, cpp 29 and 31, java 28 and 30: fix kind 1b.
    const arm = load("armstrong-number-check");
    const cpp = "solutions/reference.cpp";
    const java = "solutions/reference.java";
    const drop = (file: string, line: number): Edit => {
      const before = lineOf(arm.sources[file]!, line);
      return { file, line, before, after: before.replace(/[ \t]*\/\/ viz: print$/, "") };
    };
    const hi = arm.item.translations!["hi-Latn"]!.visuals!;
    const kind1b: Patch = { slug: arm.item.slug, version: arm.item.version + 1, visuals: arm.item.visuals!, hi_visuals: hi, line_edits: [drop(cpp, 31), drop(java, 30)] };
    save("armstrong-number-check", kind1b);

    let out = "";
    const run = (argv: string[]) => mp.main(argv, { out: (s) => (out += s), err: (s) => (out += s) });
    expect(run([join(tmp, "delivery"), "--unsafe-local", "--root", root]), out).toBe(0);
    expect(out).toContain("PASS armstrong-number-check v1 -> v2: 8 frames, 2 line edits\n");
    expect(out).toContain("PASS prime-check-flag v1 -> v2: 11 frames, 3 line edits\n");
    expect(out).toContain("PASS test-case-budget v1 -> v2: 6 frames, 0 line edits\n");
    expect(out).toContain("3/3 patches pass (a check only");
    const version = (slug: string) => (JSON.parse(readFileSync(join(root, ITEMS[slug]!, "item.json"), "utf8")) as Item).version;
    expect(version("prime-check-flag")).toBe(1);

    out = "";
    expect(run([markers, "--write", "--unsafe-local", "--root", root]), out).toBe(0);
    expect(version("prime-check-flag")).toBe(2);
    expect(version("test-case-budget")).toBe(2);
    expect(lineOf(readFileSync(join(root, ITEMS["armstrong-number-check"]!, cpp), "utf8"), 31)).toBe('        cout << "NO\\n";');

    // The rule P4 had first, S-2 on the second marked line, cannot work when python marks print once.
    const fresh = load("armstrong-number-check");
    cpSync(fresh.dir, join(root, ITEMS["armstrong-number-check"]!), { recursive: true });
    const rename = (file: string, line: number): Edit => {
      const before = lineOf(fresh.sources[file]!, line);
      return { file, line, before, after: before.replace(/viz: print$/, "viz: print-2") };
    };
    const twice = <T>(v: T) => JSON.parse(JSON.stringify(v)) as T;
    const visuals = twice(fresh.item.visuals!);
    visuals[0]!.data.steps["print-2"] = visuals[0]!.data.steps["print"];
    const hiVisuals = twice(fresh.item.translations!["hi-Latn"]!.visuals!);
    hiVisuals[0]!.data.steps["print-2"] = hiVisuals[0]!.data.steps["print"];
    const kind1: Patch = { ...kind1b, visuals, hi_visuals: hiVisuals, line_edits: [rename(cpp, 31), rename(java, 30)] };
    const one = join(tmp, "kind1", "patch.json");
    mkdirSync(dirname(one), { recursive: true });
    writeFileSync(one, JSON.stringify(kind1));
    out = "";
    expect(run([one, "--write", "--unsafe-local", "--root", root])).toBe(1);
    expect(out).toContain("FAIL armstrong-number-check v1 -> v2\n  trace harness: ");
    expect(out).toContain("step print-2 has no `# viz: print-2` in the python reference");
    // Nothing was written for the patch that failed.
    expect(version("armstrong-number-check")).toBe(1);
  }, 60_000);

  it("refuse what it cannot do", () => {
    let err = "";
    expect(mp.main([], { out: () => {}, err: (s) => (err += s) })).toBe(2);
    expect(err).toContain("say which folder holds the patches");
    expect(mp.main([join(tmp, "nowhere")], { out: () => {}, err: () => {} })).toBe(2);
    expect(mp.main([tmp, "--force"], { out: () => {}, err: () => {} })).toBe(2);
  });
});
