import { spawn, spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { fileURLToPath } from "node:url";
import { crc32, deflateSync } from "node:zlib";
import { strToU8, Zip, ZipPassThrough, zipSync } from "fflate";
import { describe, expect, it } from "vitest";
import { contentTypeOf, manifestLanguages, manifestProblems, readBundle, schemaProblems } from "./content-bundle.js";
import { ruleProblems } from "./content-rules.js";
import { dsaItem, mcqItem } from "./testing/content-fixtures.js";
import { bilingualDsa, bilingualLesson, bilingualMcq, DSA_CP_TRACK_V11, FIGURE_FILES, LIBRARY_PICTURE, MANIFEST_CHECKPOINTS, pictureMcq } from "./testing/content-v11-fixtures.js";
import { samplesZip } from "./testing/samples.js";

/** A grey PNG of one shade (8-bit greyscale, no filter), written byte by byte: a picture the header checks take. */
function grey(width: number, height: number, shade: number): Uint8Array {
  const chunk = (type: string, data: Buffer) => {
    const head = Buffer.alloc(4);
    head.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([head, body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr.set([8, 0, 0, 0, 0], 8);
  const rows = Buffer.concat(Array.from({ length: height }, () => Buffer.concat([Buffer.from([0]), Buffer.alloc(width, shade)])));
  return new Uint8Array(Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(rows)), chunk("IEND", Buffer.alloc(0))]));
}

/**
 * The content kit's validator (scripts/content-validate.mjs, plan row 141, P02a): the samples meet the schemas and
 * the rule gates, which are the upload's own code (the same verdict as `schemaProblems` and `ruleProblems` here), and
 * a small item is run on the real runner: a right one passes, a broken one fails for the reasons the gates name. A
 * bundle's code runs only in a sandbox unless --unsafe-local is given. The full sample run (every reference in five
 * languages) is a developer's step, in the sandbox:
 *
 *   npm run build && node scripts/content-validate.mjs content/samples
 */

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const SCRIPT = join(ROOT, "scripts", "content-validate.mjs");
const FAKE_DOCKER = fileURLToPath(new URL("./testing/fake-docker.mjs", import.meta.url));
const validate = (...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd: ROOT, encoding: "utf8", timeout: 120_000 });
const validateWith = (env: NodeJS.ProcessEnv, ...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd: ROOT, encoding: "utf8", timeout: 120_000, env });

/** A PATH whose `docker` is testing/fake-docker.mjs, writing its calls into the returned folder. */
function fakeDocker(extra: NodeJS.ProcessEnv = {}): { env: NodeJS.ProcessEnv; calls: () => string[][] } {
  const dir = mkdtempSync(join(tmpdir(), "content-kit-docker-"));
  const bin = join(dir, "bin");
  mkdirSync(bin);
  writeFileSync(join(bin, "docker"), `#!/bin/sh\nexec "${process.execPath}" "${FAKE_DOCKER}" "$@"\n`);
  chmodSync(join(bin, "docker"), 0o755);
  return {
    env: { ...process.env, PATH: `${bin}${delimiter}${process.env.PATH ?? ""}`, FAKE_DOCKER_STATE: dir, ...extra },
    calls: () =>
      readFileSync(join(dir, "calls.log"), "utf8")
        .trim()
        .split("\n")
        .map((l) => JSON.parse(l) as string[]),
  };
}

const quant = (correct: number, solverAnswer: string) => ({
  schema: "parikshaa.content/mcq@1",
  slug: "apt-test-percent",
  version: 1,
  title: "Test: a percentage",
  tier: "public",
  text_language: "en",
  difficulty: "easy",
  section: "aptitude-quant",
  topic: "percentages",
  tags: { topics: ["percentages"] },
  authoring: { author: "Test", generated_with: "human", originality: "Written for this test by the Parikshaa team." },
  kind: "mcq",
  stem: "What is 20% of 150?",
  options: ["20", "30", "45", "50"],
  correct,
  explanation: "### Understand\nA share of 150.\n\n### Plan\nMultiply by 20/100.\n\n### Solve\n150 × 0.2 = 30.\n\n### Check\n10% is 15, so 20% is 30.",
  time_target_sec: 30,
  solver: `import json, sys\njson.load(sys.stdin)\nprint(json.dumps({"answer": "${solverAnswer}"}))`,
});

const lesson = (expected: string) => ({
  schema: "parikshaa.content/lesson@1",
  slug: "lang-python-test",
  version: 1,
  title: "Test lesson",
  tier: "public",
  text_language: "en",
  course: "lang-python",
  difficulty: "easy",
  tags: { topics: ["basics"] },
  authoring: { author: "Test", generated_with: "human", originality: "Written for this test by the Parikshaa team." },
  est_minutes: 5,
  outcomes: ["can print a sum in Python", "can read a number from input"],
  sections: [
    { kind: "why", heading: "Why", body: "word ".repeat(200) },
    { kind: "concept", heading: "Concept", body: "word ".repeat(300), code: [{ lang: "python", src: "print(2 + 3)", runnable: true, expected_output: expected }] },
    { kind: "misconception", heading: "Mistake", body: "word ".repeat(150) },
    { kind: "interview", heading: "Interview", body: "word ".repeat(150), qa: [{ q: "What prints?", a: "Five, the sum." }, { q: "And 2 * 3?", a: "Six, the product." }] },
    { kind: "summary", heading: "Summary", body: "word ".repeat(100) },
  ],
  quiz: [0, 1, 2].map((i) => ({ stem: `Question ${i}`, options: ["a", "b", "c", "d"], correct: 0, explanation: "Because." })),
  hands_on: [
    {
      id: "double",
      title: "Double it",
      task: "Print twice the number.",
      lang: "python",
      starter: "n = int(input())\nprint(0)",
      solution: "n = int(input())\nprint(2 * n)",
      tests: [
        { id: "a", input: "2\n", expected: "4\n", hidden: false },
        { id: "b", input: "0\n", expected: "0\n", hidden: true },
        { id: "c", input: "-7\n", expected: "-14\n", hidden: true },
      ],
    },
  ],
  revision_card: { front: "How do you print a sum?", back: "print(a + b)" },
});

const SAMPLES_MANIFEST = readFileSync(join(ROOT, "content", "samples", "manifest.json"), "utf8");

function folder(items: Record<string, unknown>): string {
  const dir = mkdtempSync(join(tmpdir(), "content-kit-"));
  for (const [name, item] of Object.entries(items)) {
    mkdirSync(join(dir, name));
    writeFileSync(join(dir, name, "item.json"), JSON.stringify(item));
  }
  return dir;
}

describe("content validator", () => {
  it("passes every sample on the schemas and the rule gates, with the upload's verdict on each", () => {
    const run = validate("content/samples", "--no-run", "--json");
    const report = JSON.parse(run.stdout) as { global: string[]; items: { slug: string; type: string; path: string; errors: string[]; warnings: string[] }[] };
    expect(report.global).toEqual([]);
    expect(report.items).toHaveLength(61);
    expect(report.items.filter((i) => i.errors.length > 0)).toEqual([]);
    expect(run.status).toBe(0);
    // One code path (plan D15): what the upload's gates 1 and 2 say about each sample, the validator says too.
    const bundle = readBundle(samplesZip());
    const online = new Map(bundle.items.map((b) => [b.file, b]));
    for (const item of report.items) {
      const b = online.get(item.path);
      expect(b, item.path).toBeDefined();
      const type = contentTypeOf(b!.item)!;
      expect(item.type).toBe(type);
      expect(schemaProblems(type, b!.item), item.path).toEqual([]);
      const rules = ruleProblems(type, b!.item, { assets: bundle.assets, file: b!.file });
      expect(item.errors, item.path).toEqual(rules.errors);
      expect(item.warnings, item.path).toEqual(rules.warnings);
    }
  });

  it("checks an aptitude key against its solver", () => {
    const good = validate(folder({ q: quant(1, "30") }), "--json", "--unsafe-local");
    expect(good.status).toBe(0);
    expect(good.stderr).toContain("WARNING: --unsafe-local");
    const bad = validate(folder({ q: quant(2, "30") }), "--json", "--unsafe-local");
    expect(bad.status).toBe(1);
    expect(bad.stdout).toContain("the key is");
  });

  it("refuses an item outside the schema, and a link to another problem site", () => {
    const outside = validate(folder({ q: { ...quant(1, "30"), surprise: true } }), "--no-run", "--json");
    expect(outside.stdout).toContain('unknown field \\"surprise\\"');
    const linked = validate(folder({ q: { ...quant(1, "30"), stem: "As on leetcode.com: what is 20% of 150?" } }), "--no-run", "--json");
    expect(linked.stdout).toContain("another problem site");
  });

  it("runs a lesson's code and hands-on task on the runner", () => {
    const good = validate(folder({ l: lesson("5\n") }), "--json", "--unsafe-local");
    expect(JSON.parse(good.stdout).items[0].errors).toEqual([]);
    const bad = validate(folder({ l: lesson("6\n") }), "--json", "--unsafe-local");
    expect(bad.status).toBe(1);
    expect(bad.stdout).toContain("does not pass");
  });

  it("names a lesson's code or hands-on test over the runner's 1 MiB in the upload's words, before anything runs", () => {
    const MIB = 1024 * 1024;
    const big = (mib: number) => `1\n${"5".repeat(Math.round(mib * MIB))}\n`;
    const base = lesson("5\n");
    const item = {
      ...base,
      sections: base.sections.map((s, i) => (i === 1 ? { ...s, code: [{ ...s.code![0]!, stdin: big(1.1), expected_output: big(1.2) }] } : s)),
      hands_on: base.hands_on.map((h) => ({ ...h, tests: h.tests.map((t, i) => (i === 1 ? { ...t, input: big(2) } : i === 2 ? { ...t, expected: big(3) } : t)) })),
    };
    const run = validate(folder({ l: item }), "--json", "--unsafe-local");
    // The same sizes and words as the upload's gates (content-gates.ts, lessonSizes).
    expect(JSON.parse(run.stdout).items[0].errors).toEqual([
      'the code block in "Concept" (python): its stdin is 1.1 MiB; the runner takes at most 1 MiB until P37',
      'the code block in "Concept" (python): its expected_output is 1.2 MiB; the runner takes at most 1 MiB until P37',
      "hands_on double: test b is 2.0 MiB; the runner takes at most 1 MiB until P37",
      "hands_on double: test c's expected output is 3.0 MiB; the runner takes at most 1 MiB until P37",
    ]);
    expect(run.status).toBe(1);
  });

  it("runs a DSA item and gives each reference's slowest test against its language's limit (the time-limit preview)", () => {
    const run = validate(folder({ d: dsaItem() }), "--json", "--unsafe-local");
    const report = JSON.parse(run.stdout) as { items: { errors: string[]; times: { lang: string; slowestMs: number; limitMs: number; allowed: number; within: boolean }[] }[] };
    expect(report.items[0]?.errors).toEqual([]);
    // C and C++ references may take a quarter of their limit, the others half (plan P35g).
    expect(report.items[0]?.times.map((t) => [t.lang, t.limitMs, t.allowed])).toEqual([
      ["c", 1000, 0.25],
      ["cpp", 1000, 0.25],
      ["java", 2000, 0.5],
      ["javascript", 2000, 0.5],
      ["python", 3000, 0.5],
    ]);
    for (const t of report.items[0]?.times ?? []) expect(t.slowestMs).toBeGreaterThanOrEqual(0);
    expect(run.status).toBe(0);
  }, 120_000);

  it("refuses a ZIP the upload would refuse, and a folder file name the upload would refuse", () => {
    const dir = folder({ q: quant(1, "30") });
    writeFileSync(join(dir, "q", "notes\u202etxt.md"), "x");
    const run = validate(dir, "--no-run", "--json");
    expect(run.status).toBe(1);
    expect(JSON.parse(run.stdout).global).toEqual(["q/notes\\u202etxt.md: the name has a control or text-direction character: rename it (the upload refuses the whole ZIP)"]);
    // A ZIP with one name twice (zipSync cannot write one; the streaming writer can, as a hostile tool would).
    const parts: Uint8Array[] = [];
    const writer = new Zip((error, chunk) => {
      if (error !== null) throw error;
      parts.push(chunk);
    });
    for (const [name, text] of [["manifest.json", SAMPLES_MANIFEST], ["a/item.json", JSON.stringify(quant(1, "30"))], ["a/item.json", JSON.stringify(quant(2, "30"))]] as const) {
      const entry = new ZipPassThrough(name);
      writer.add(entry);
      entry.push(strToU8(text), true);
    }
    writer.end();
    const twice = join(mkdtempSync(join(tmpdir(), "content-kit-zip-")), "twice.zip");
    writeFileSync(twice, Buffer.concat(parts));
    const refused = validate(twice, "--no-run", "--json");
    expect(refused.status).toBe(1);
    expect(JSON.parse(refused.stdout).global).toEqual([`${twice}: The ZIP has two files named a/item.json: zip the folder again`]);
  });

  it("gives a ZIP of the samples the same verdict, item by item, as the folder", () => {
    const zip = join(mkdtempSync(join(tmpdir(), "content-kit-zip-")), "samples.zip");
    writeFileSync(zip, samplesZip());
    const verdict = (run: ReturnType<typeof validate>) => {
      const report = JSON.parse(run.stdout) as { global: string[]; items: { path: string; slug: string; type: string; errors: string[]; warnings: string[] }[] };
      return { global: report.global, items: report.items.map(({ path, slug, type, errors, warnings }) => ({ path, slug, type, errors, warnings })) };
    };
    const zipped = validate(zip, "--no-run", "--json");
    const folderRun = validate("content/samples", "--no-run", "--json");
    expect(verdict(zipped).items).toHaveLength(61);
    expect(verdict(zipped)).toEqual(verdict(folderRun));
    expect(zipped.status).toBe(0);
  });

  it("reads a folder as the upload reads its ZIP: strict UTF-8, and the ZIP's order (a-b/ before a/)", () => {
    const dir = folder({ a: quant(1, "30"), "a-b": quant(1, "30"), c: { ...quant(1, "30"), slug: "apt-test-c", title: "Test: c", explanation: { $file: "explain.md" } } });
    writeFileSync(join(dir, "manifest.json"), SAMPLES_MANIFEST);
    writeFileSync(join(dir, "c", "explain.md"), Buffer.from([0x63, 0xff, 0x0a]));
    const files: Record<string, Uint8Array> = {};
    for (const name of ["manifest.json", "a/item.json", "a-b/item.json", "c/item.json", "c/explain.md"]) files[name] = new Uint8Array(readFileSync(join(dir, name)));
    const zip = join(mkdtempSync(join(tmpdir(), "content-kit-zip-")), "bundle.zip");
    writeFileSync(zip, zipSync(files));
    const verdict = (run: ReturnType<typeof validate>) => {
      const report = JSON.parse(run.stdout) as { global: string[]; items: { path: string; slug: string; errors: string[]; warnings: string[] }[] };
      return { global: report.global, items: report.items.map(({ path, slug, errors, warnings }) => ({ path, slug, errors, warnings })) };
    };
    const offline = verdict(validate(dir, "--no-run", "--json"));
    expect(offline).toEqual(verdict(validate(zip, "--no-run", "--json")));
    expect(offline.global).toEqual([]);
    expect(offline.items.map((i) => i.path)).toEqual(["a-b/item.json", "a/item.json", "c/item.json"]);
    expect(offline.items[1]?.errors).toContain("the slug apt-test-percent is used twice in this bundle (also a-b/item.json)");
    expect(offline.items[2]?.errors).toContain("explanation: explain.md is not UTF-8 text");
  });

  it("refuses a second item at a module position another item holds, as the upload does", () => {
    const at = (position: number) => [{ track: "samples-aptitude", module: "Quant", position }];
    const dir = folder({ a: { ...quant(1, "30"), placement: at(0) }, b: { ...quant(1, "30"), slug: "apt-test-b", title: "Test: b", placement: at(0) } });
    writeFileSync(join(dir, "manifest.json"), SAMPLES_MANIFEST);
    const run = validate(dir, "--no-run", "--json");
    expect(run.status).toBe(1);
    const report = JSON.parse(run.stdout) as { items: { slug: string; errors: string[] }[] };
    expect(report.items.map((i) => i.slug)).toEqual(["apt-test-percent", "apt-test-b"]);
    expect(report.items[0]?.errors.filter((e) => e.startsWith("placement"))).toEqual([]);
    expect(report.items[1]?.errors).toEqual(['placement: position 0 of module "Quant" (track samples-aptitude) is apt-test-percent\'s; give each item its own position']);
  });

  it("never reads a $file through a symbolic link, and runs nothing in a bundle that has one", () => {
    const outside = mkdtempSync(join(tmpdir(), "content-kit-outside-"));
    writeFileSync(join(outside, "solver.py"), "print(OUTSIDE_MARKER_42)\n");
    const dir = folder({ q: { ...quant(1, "30"), solver: { $file: "solver.py" } }, r: { ...quant(1, "30"), slug: "apt-test-r", title: "Test: r", solver: { $file: "lib/solver.py" } } });
    symlinkSync(join(outside, "solver.py"), join(dir, "q", "solver.py"));
    symlinkSync(outside, join(dir, "r", "lib"));
    const run = validate(dir, "--json", "--unsafe-local");
    expect(run.status).toBe(1);
    expect(run.stdout + run.stderr).not.toContain("OUTSIDE_MARKER_42");
    const report = JSON.parse(run.stdout) as { global: string[]; items: { slug: string; errors: string[] }[] };
    expect(report.global).toHaveLength(2);
    for (const g of report.global) expect(g).toContain("a symbolic link");
    expect(report.items.find((i) => i.slug === "apt-test-percent")?.errors).toContain("solver: $file solver.py is a symbolic link or leaves the bundle");
    expect(report.items.find((i) => i.slug === "apt-test-r")?.errors).toContain("solver: $file lib/solver.py is a symbolic link or leaves the bundle");
  });
});

describe("content format v1.1 in the validator (plan P02b)", () => {
  /** A folder bundle: the manifest document and each file by its path. */
  function bundleFolder(manifest: unknown, files: Record<string, unknown>): string {
    const dir = mkdtempSync(join(tmpdir(), "content-kit-v11-"));
    writeFileSync(join(dir, "manifest.json"), JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest }));
    for (const [path, data] of Object.entries(files)) {
      mkdirSync(join(dir, path, ".."), { recursive: true });
      writeFileSync(join(dir, path), data instanceof Uint8Array ? data : JSON.stringify(data));
    }
    return dir;
  }
  const lesson = bilingualLesson({ glossary: [{ term: "process", meaning: "A program while it runs." }] });
  const chart = {
    ...mcqItem({ slug: "apt-stall-chart", title: "The stall's best month", images: [{ media: LIBRARY_PICTURE(4), alt: "Mangoes sold by the stall each month, as bars." }] }),
    stem: "The chart shows the sales of a fruit stall over six months. In which month did it sell {{s}} boxes?",
  };
  const broken = pictureMcq("media", { slug: "apt-broken-marker", title: "A marker with no picture" });
  const ITEMS: Record<string, unknown> = {
    "dsa/list-total/item.json": bilingualDsa(),
    "aptitude/two-piles/item.json": bilingualMcq(),
    "aptitude/next-figure-file/item.json": pictureMcq("file"),
    // Real pictures: their files fail the item since the upload keeps pictures (PICTURE_FILES_FAIL, plan P18).
    ...Object.fromEntries(Object.keys(FIGURE_FILES).map((p, i) => [`aptitude/next-figure-file/${p}`, grey(32, 24, 40 + i * 30)])),
    "aptitude/next-figure-media/item.json": pictureMcq("media"),
    "aptitude/chart/item.json": chart,
    "aptitude/broken/item.json": { ...broken, explanation: `${broken.explanation}\n\n[[img:opt-e]]` },
    "lessons/process/item.json": { ...lesson, translations: { "hi-Latn": { ...lesson.translations["hi-Latn"], glossary: [{ term: "process", meaning: "Chalta hua program." }] } } },
  };

  it("gives each v1.1 item the upload's verdict: translations, pictures, glossary, a checkpoint manifest", () => {
    const dir = bundleFolder(MANIFEST_CHECKPOINTS, ITEMS);
    const run = validate(dir, "--no-run", "--json");
    const report = JSON.parse(run.stdout) as { global: string[]; items: { path: string; slug: string; type: string; errors: string[]; warnings: string[] }[] };
    expect(report.global).toEqual([]);
    expect(manifestProblems({ schema: "parikshaa.content/bundle@1", manifest: MANIFEST_CHECKPOINTS })).toEqual([]);
    expect(run.stderr).not.toContain("checkpoints");
    const assets = new Map(Object.entries(ITEMS).flatMap(([p, b]) => (b instanceof Uint8Array ? [[p, b] as [string, Uint8Array]] : [])));
    const online = (path: string) => {
      const item = JSON.parse(JSON.stringify(ITEMS[path])) as unknown;
      const type = contentTypeOf(item)!;
      const schema = schemaProblems(type, item);
      if (schema.length > 0) return { errors: schema, warnings: [] };
      return ruleProblems(type, item, { assets, file: path, languages: manifestLanguages(MANIFEST_CHECKPOINTS) });
    };
    expect(report.items.map((i) => i.path).sort()).toEqual(Object.keys(ITEMS).filter((p) => p.endsWith(".json")).sort());
    for (const item of report.items) {
      const want = online(item.path);
      expect(item.errors, item.path).toEqual(want.errors);
      expect(item.warnings, item.path).toEqual(want.warnings);
    }
    const failed = Object.fromEntries(report.items.map((i) => [i.slug, i.errors]));
    expect(Object.entries(failed).filter(([, e]) => e.length === 0).map(([s]) => s).sort()).toEqual(["apt-logical-next-figure-file", "apt-logical-next-figure-media", "apt-quant-two-numbers", "list-total", "os-what-a-process-is"]);
    expect(failed["apt-broken-marker"]).toContain("explanation: [[img:opt-e]] names no picture in media (its keys: series, opt-a, opt-b, opt-c, opt-d)");
    expect(failed["apt-stall-chart"]).toEqual(["translations.hi-Latn missing: this bundle's manifest asks for en and hi-Latn"]);
    expect(run.status).toBe(1);
  });

  it("holds a manifest's stages and checkpoints as the upload does, and warns for a checkpoint slug outside the bundle", () => {
    const track = (patch: Record<string, unknown>) => ({ ...MANIFEST_CHECKPOINTS, tracks: [MANIFEST_CHECKPOINTS.tracks[0], { ...DSA_CP_TRACK_V11, ...patch }] });
    const items = { "dsa/list-total/item.json": bilingualDsa() };
    const outside = track({ checkpoints: [{ ...DSA_CP_TRACK_V11.checkpoints[0], sets: [["list-total"], ["nowhere-problem"]] }] });
    const warned = validate(bundleFolder(outside, items), "--no-run", "--json");
    expect(JSON.parse(warned.stdout).global).toEqual([]);
    expect(warned.stderr).toContain("manifest: tracks dsa-cp: checkpoints dsa-cp-s0-checkpoint: nowhere-problem is not a problem or MCQ of this bundle; the upload refuses the bundle unless an earlier upload brought it");
    expect(warned.status).toBe(0);
    const unknown = track({ stages: [{ title: "Start", modules: ["How to learn", "Pointers"] }], translations: { "hi-Latn": { ...DSA_CP_TRACK_V11.translations["hi-Latn"], stages: ["Shuruaat"] } } });
    const refused = validate(bundleFolder(unknown, items), "--no-run", "--json");
    const want = manifestProblems({ schema: "parikshaa.content/bundle@1", manifest: unknown }).map((p) => p.message);
    expect(want).toEqual(['manifest: tracks dsa-cp: stages[0] ("Start"): the module "Pointers" is not one of this track\'s modules here, nor in the dsa-cp curriculum']);
    expect(JSON.parse(refused.stdout).global).toEqual(want.map((m) => expect.stringContaining(m)));
    expect(refused.status).toBe(1);
  });
});

describe("the validator's sandbox (plan P02a, D28)", () => {
  it("refuses to run a bundle's code without Docker, --runner-url or --unsafe-local, and names them", () => {
    // No docker command at all: PATH is an empty folder (the validator itself is started by its full path).
    const empty = mkdtempSync(join(tmpdir(), "content-kit-nopath-"));
    const run = validateWith({ ...process.env, PATH: empty }, folder({ l: lesson("5\n") }), "--json");
    expect(run.status).toBe(2);
    expect(run.stdout).toBe("");
    expect(run.stderr).toContain("there is no sandbox to run it in: Docker is not installed");
    for (const flag of ["--runner-url URL", "--unsafe-local", "--no-run"]) expect(run.stderr).toContain(flag);
    // Docker installed but its daemon not running.
    const down = fakeDocker({ FAKE_DOCKER_DOWN: "1" });
    const stopped = validateWith(down.env, folder({ q: quant(1, "30") }), "--json");
    expect(stopped.status).toBe(2);
    expect(stopped.stderr).toContain("Docker is not running (Cannot connect to the Docker daemon");
    expect(down.calls().map((c) => c[0])).toEqual(["version"]);
    // Nothing to run: no sandbox needed.
    expect(validateWith({ ...process.env, PATH: empty }, folder({ q: quant(1, "30") }), "--no-run", "--json").status).toBe(0);
  });

  it("runs it by default in the runner image, with no network, read-only, unprivileged, and removes the container", () => {
    const fake = fakeDocker();
    const good = validateWith(fake.env, folder({ q: quant(1, "30"), l: lesson("5\n") }), "--json");
    expect(good.stderr).toContain("running the bundle's code in the runner image parikshaa-runner:");
    expect(good.stderr).toContain("without gVisor (unprivileged, no capabilities), with no network");
    expect(good.stderr).not.toContain("--unsafe-local");
    const report = JSON.parse(good.stdout) as { items: { slug: string; errors: string[]; stats: Record<string, unknown> }[] };
    expect(report.items.map((i) => [i.slug, i.errors])).toEqual([
      ["lang-python-test", []],
      ["apt-test-percent", []],
    ]);
    // The MCQ's solver ran on the runner too, not on this machine's python3.
    expect(report.items[1]?.stats.solver).toBe("ok");
    expect(good.status).toBe(0);
    const calls = fake.calls();
    const run = calls.find((c) => c[0] === "run")!;
    for (const [flag, value] of [["--network", "none"], ["--read-only", undefined], ["--user", "65534:65534"], ["--cap-drop", "ALL"], ["--security-opt", "no-new-privileges"]] as const) {
      const at = run.indexOf(flag);
      expect(at, flag).toBeGreaterThan(0);
      if (value !== undefined) expect(run[at + 1], flag).toBe(value);
    }
    expect(run).toContain("RUNNER_ISOLATION=unsafe-none");
    // CAP_SYS_ADMIN only ever under gVisor: under runc it would be the host's.
    expect(run).not.toContain("--cap-add");
    // /tmp may run what is compiled there (Docker's tmpfs is noexec unless told): the C and C++ binaries.
    expect(run[run.indexOf("--tmpfs") + 1]?.split(",")).toContain("exec");
    // The token goes by name, from the environment: never on the command line.
    expect(run).toContain("RUNNER_TOKEN");
    expect(run.some((a) => a.startsWith("RUNNER_TOKEN="))).toBe(false);
    expect(run.some((a) => a.startsWith("-p") || a === "--publish")).toBe(false);
    const name = run[run.indexOf("--name") + 1]!;
    expect(calls.find((c) => c[0] === "exec")?.slice(0, 4)).toEqual(["exec", "-i", name, "node"]);
    expect(calls.at(-1)).toEqual(["rm", "-f", name]);
  });

  it("under gVisor, starts the runner as production does: runsc, with the CAP_SYS_ADMIN its namespaces need", () => {
    const fake = fakeDocker({ FAKE_DOCKER_RUNSC: "1" });
    const good = validateWith(fake.env, folder({ l: lesson("5\n") }), "--json");
    expect(good.stderr).toContain("under gVisor, with no network");
    expect(good.status).toBe(0);
    const run = fake.calls().find((c) => c[0] === "run")!;
    const at = run.indexOf("--runtime");
    // Without it every run fails "unshare failed: Operation not permitted" (staging, 1 Dec 2026).
    expect(run.slice(at, at + 4)).toEqual(["--runtime", "runsc", "--cap-add", "SYS_ADMIN"]);
    expect(run).toContain("RUNNER_ISOLATION=gvisor");
    expect(run.filter((a) => a === "--cap-add")).toHaveLength(1);
    for (const flag of ["--network", "--read-only", "--pids-limit"]) expect(run, flag).toContain(flag);
    // Not --rm: a runner whose sandbox self-test fails exits at once, and its log (why) must still be there to show.
    // The validator removes the container itself, last.
    expect(run).not.toContain("--rm");
    const name = run[run.indexOf("--name") + 1]!;
    expect(fake.calls().at(-1)).toEqual(["rm", "-f", name]);
  });

  it("uses a runner that is already up with --runner-url, and refuses two ways at once", async () => {
    // A runner of this test's own, for this test's own bundle.
    const port = 20_000 + Math.floor(Math.random() * 20_000);
    const token = "content-kit-runner-url-test-token-0123456789";
    const runner = spawn(process.execPath, [join(ROOT, "packages", "runner", "dist", "main.js")], {
      env: { ...process.env, RUNNER_ISOLATION: "unsafe-none", RUNNER_TOKEN: token, PORT: String(port), RUNNER_WORKDIR: mkdtempSync(join(tmpdir(), "content-kit-runner-")) },
      stdio: "ignore",
    });
    try {
      for (let i = 0; i < 100; i++) {
        if (await fetch(`http://127.0.0.1:${port}/health`).then((r) => r.ok, () => false)) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      const run = await new Promise<{ status: number | null; stdout: string; stderr: string }>((done) => {
        const child = spawn(process.execPath, [SCRIPT, folder({ q: quant(1, "30") }), "--json", "--runner-url", `http://127.0.0.1:${port}`], { cwd: ROOT, env: { ...process.env, RUNNER_TOKEN: token } });
        let stdout = "";
        let stderr = "";
        child.stdout.on("data", (d) => (stdout += d));
        child.stderr.on("data", (d) => (stderr += d));
        child.on("exit", (status) => done({ status, stdout, stderr }));
      });
      expect(run.stderr).toContain(`running the bundle's code on the runner at http://127.0.0.1:${port}`);
      expect(JSON.parse(run.stdout).items[0].stats.solver).toBe("ok");
      expect(run.status).toBe(0);
    } finally {
      runner.kill();
    }
    const both = validate(folder({ q: quant(1, "30") }), "--unsafe-local", "--runner-url", "http://127.0.0.1:9");
    expect(both.status).toBe(2);
    expect(both.stderr).toContain("give one of --runner-url, --runner-image and --unsafe-local");
  });
});
