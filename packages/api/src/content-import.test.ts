import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { PGlite } from "@electric-sql/pglite";
import { strToU8, zipSync, type Zippable } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { RunnerUnavailable, type RunRequest, type RunResult } from "@parikshaa/runner";
import { ContentStore, IdentityStore, LedgerStore, pgliteExecutor, practiceLearner, PracticeStore, practiceStaff, PrepStore, staffScope } from "@parikshaa/store";
import { BUNDLE_LIMITS, readBundle } from "./content-bundle.js";
import { NOT_CHECKED } from "./content-gates.js";
import { FOLDER_LIMITS, formatReport, importCommit, importExitCode, importRunner, ImportSetupError, importSetup, importStages, parseImportArgs, readFolder } from "./content-import.js";
import { ContentUploads, STALE_MS } from "./content-uploads.js";
import { bundleJson, dsaItem, fakeRunner, MANIFEST, storyMcq } from "./testing/content-fixtures.js";
import { freshDatabase } from "./testing/harness.js";

/**
 * The repository's content import (launch preview; content-import.ts): the
 * real stage folder content/launch/S0 read as a bundle and taken through the
 * console's own intake into a practice site on PGlite, with a fake runner
 * that only answers producing requests. Produce-only gates run nothing but the
 * generators and the Python reference, say so in every report, and are never
 * taken from a console upload; a second run imports only what is new or
 * changed.
 */

const S0 = new URL("../../../content/launch/S0", import.meta.url).pathname;
const ORG: OrgId = orgId("parikshaa");
const actor = { orgId: ORG, id: "content-import", name: "Content import from the repository" };

let db: PGlite;
let uploads: ContentUploads;
let content: ContentStore;
let practice: PracticeStore;
let prep: PrepStore;
let requests: RunRequest[];
let audit: { action: string; target: string; detail: Record<string, unknown> }[];
let tmp: string;

/**
 * What S0's Python references print for the literal tests that give their
 * expected output, which the gates compare with the reference's own.
 */
const given = new Map<string, string>();
for (const b of readFolder(S0).bundle.items) {
  const item = b.item as { solutions?: { role: string; lang: string; src: string }[]; test_plan?: { tests?: { input: string; expected?: string }[] }[] };
  const reference = item.solutions?.find((s) => s.role === "reference" && s.lang === "python");
  for (const g of item.test_plan ?? []) for (const t of g.tests ?? []) if (reference !== undefined && t.expected !== undefined) given.set(`${reference.src}\u0000${t.input}`, t.expected);
}

/**
 * A runner that runs nothing: a test's output is what the item says it is, or
 * else a line from its input's length. Enough for producing steps.
 */
const produceOnly = async (request: RunRequest): Promise<RunResult> => {
  requests.push(request);
  const out = (input: string) => given.get(`${request.source}\u0000${input}`) ?? `${input.length}\n`;
  return { compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: "passed", timeMs: 1, memoryKb: 1000, stdout: out(t.input), stderr: "" })) };
};

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(ORG, "Parikshaa");
  practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: ORG, slug: "demo", title: "Parikshaa demo", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  content = new ContentStore(sql);
  prep = new PrepStore(sql);
  requests = [];
  audit = [];
  uploads = new ContentUploads({ store: content, practice, prep, run: produceOnly });
  tmp = mkdtempSync(join(tmpdir(), "content-import-"));
});

afterEach(async () => {
  await db.close();
  rmSync(tmp, { recursive: true, force: true });
});

const run = (folders: readonly string[], publish: boolean, gates: "full" | "produce" = "produce") =>
  importStages({ uploads, actor, folders, publish, gates, audit: async (action, target, detail) => void audit.push({ action, target, detail }), wait: { ms: 0, tries: 2 }, sleep: async () => undefined });

/** Every file below a folder, for a ZIP of it, as the console would send. */
function zipOf(root: string): Uint8Array {
  const files: Zippable = {};
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else files[`S0/${relative(root, full).split(sep).join("/")}`] = [new Uint8Array(readFileSync(full)), { level: 0 }];
    }
  };
  walk(root);
  return zipSync(files);
}

/** A stage's folder without its timed tests: its manifest names none, as its reserved problems are taken out. */
function withoutTests(folder: string): void {
  const file = join(folder, "manifest.json");
  const doc = JSON.parse(readFileSync(file, "utf8")) as { manifest: { tracks: { checkpoints?: unknown; translations?: Record<string, { checkpoints?: unknown }> }[] } };
  for (const track of doc.manifest.tracks) {
    delete track.checkpoints;
    for (const text of Object.values(track.translations ?? {})) delete text.checkpoints;
  }
  writeFileSync(file, JSON.stringify(doc));
}

describe("reading a stage folder", () => {
  it("gives the bundle a ZIP of the folder gives the console's upload", () => {
    const folder = readFolder(S0);
    const zip = readBundle(zipOf(S0));
    expect(folder.bundle.problems).toEqual([]);
    expect(folder.bundle.items).toHaveLength(57);
    expect(folder.bundle.items.map((i) => [i.file, i.item, i.problems])).toEqual(zip.items.map((i) => [i.file, i.item, i.problems]));
    expect(folder.bundle.manifest).toEqual(zip.manifest);
    expect([...folder.bundle.assets.keys()].sort()).toEqual([...zip.assets.keys()].sort());
  });

  it("refuses a folder without a manifest at its top", () => {
    expect(() => readFolder(join(S0, "how-to-learn-coding"))).toThrow(/no manifest.json/);
  });

  it("takes more items than one console upload (S11 has 656), and still stops at a limit of its own", () => {
    const stage = join(tmp, "big");
    mkdirSync(stage);
    writeFileSync(join(stage, "manifest.json"), "{}");
    const write = (from: number, to: number) => {
      for (let i = from; i < to; i++) writeFileSync(join(stage, `q${i}.json`), '{"schema":"parikshaa.content/mcq@1"}');
    };
    write(0, BUNDLE_LIMITS.items + 1);
    expect(readFolder(stage).bundle.items).toHaveLength(BUNDLE_LIMITS.items + 1);
    write(BUNDLE_LIMITS.items + 1, FOLDER_LIMITS.items + 1);
    expect(() => readFolder(stage)).toThrow(`more than ${FOLDER_LIMITS.items} items`);
  });
});

describe("importing content/launch/S0", () => {
  it("takes every item through the intake, makes only tests and expected outputs, publishes it in the curriculum's order", { timeout: 180_000 }, async () => {
    const report = await run([S0], true);
    expect(report.stages[0]!.problems).toEqual([]);
    expect(report.stages[0]!.items.filter((i) => i.status !== "passed" || !i.live)).toEqual([]);
    expect(report).toMatchObject({ ok: true, gates: "produce", stages: [{ folder: "S0", bundleId: "dsa-cp-s0-launch-v1", published: 57 }] });

    // Only the producing steps ran: Python generators and references, never C, C++, Java or JavaScript.
    expect(new Set(requests.map((r) => r.language))).toEqual(new Set(["python"]));
    expect(requests.every((r) => r.fullOutput === true)).toBe(true);
    // Recorded on the upload, in every item's report, and in the audit entries.
    const upload = await uploads.detail(ORG, report.stages[0]!.uploadId!);
    expect(upload).toMatchObject({ source: "repo", gates: "produce", state: "done", counts: { total: 57, passed: 57 } });
    expect(upload.items.every((i) => i.warnings.includes(NOT_CHECKED.produce))).toBe(true);
    expect(audit.map((a) => [a.action, a.detail.gates, a.detail.source])).toEqual([
      ["practice.content_imported", "produce", "repo"],
      ["practice.content_published", "produce", "repo"],
    ]);

    // On the site: the problems with their tests, the lessons, and one dsa-cp track in order.
    const problems = await practice.problems(practiceStaff(ORG));
    expect(problems.find((p) => p.slug === "token-number-call")?.published).toBe(true);
    const one = problems.find((p) => p.slug === "token-number-call")!;
    expect((one.question as { tests?: unknown[] }).tests?.length).toBeGreaterThanOrEqual(15);
    const lessons = new Map((await prep.lessons(practiceStaff(ORG))).map((l) => [l.id, l.slug]));
    const [track] = await prep.tracks(practiceStaff(ORG));
    expect(track).toMatchObject({ slug: "dsa-cp", published: true });
    // The course's description, as Learn shows it: nothing about the stage bundle it came with.
    expect(track!.description).toMatch(/^From your first program to job interviews/);
    expect(track!.description).not.toMatch(/\bbundle\b|\bstage\s+S?\d/i);
    expect(track!.modules.map((m) => [m.title, m.items.flatMap((i) => (i.lessonId === null ? [] : [lessons.get(i.lessonId)]))])).toEqual([
      ["How to learn", ["how-to-learn-coding", "what-is-a-program"]],
      ["First program and first mistakes", ["hello-world-in-studio", "errors-are-friends", "exact-output-format"]],
    ]);
    expect(formatReport(report)).toMatch(/S0: 57 items: 57 passed, 0 skipped \(same version\), 0 failed; 57 live\n\nOK: nothing failed$/);
  });

  it("imports only what is new or changed on a second run, and publishes what an earlier run kept as drafts", { timeout: 240_000 }, async () => {
    // The first run has S0 without one chapter, and does not publish.
    const early = join(tmp, "S0");
    cpSync(S0, early, { recursive: true });
    rmSync(join(early, "exact-output-format"), { recursive: true });
    const first = await run([early], false);
    expect(first.ok).toBe(true);
    const kept = first.stages[0]!.items.length;
    expect(first.stages[0]!.items.every((i) => i.status === "passed" && !i.live)).toBe(true);

    // The whole stage, published: the new chapter is checked, the rest skipped by the version rule and published from the first run.
    const asked = requests.length;
    const second = await run([S0], true);
    expect(second.ok).toBe(true);
    const items = second.stages[0]!.items;
    expect(items.filter((i) => i.status === "passed").length).toBe(57 - kept);
    expect(items.filter((i) => i.status === "skipped").length).toBe(kept);
    expect(items.every((i) => i.live)).toBe(true);
    expect(requests.slice(asked).length).toBeGreaterThan(0);

    // Once more: nothing to check, nothing to run, still live.
    const before = requests.length;
    const third = await run([S0], true);
    expect(third.ok).toBe(true);
    expect(third.stages[0]!.items.every((i) => i.status === "skipped" && i.live)).toBe(true);
    expect(requests.length).toBe(before);

    // Changed content under a live version is refused: raise the version.
    const edited = join(tmp, "edited");
    cpSync(S0, edited, { recursive: true });
    const file = join(edited, "hello-world-in-studio", "problems", "token-number-call", "item.json");
    const item = JSON.parse(readFileSync(file, "utf8")) as { title: string; version: number };
    writeFileSync(file, JSON.stringify({ ...item, title: `${item.title} (new)` }));
    const fourth = await run([edited], true);
    expect(fourth.ok).toBe(false);
    const changed = fourth.stages[0]!.items.find((i) => i.slug === "token-number-call")!;
    // The content kept live is the earlier one; this one is not. (The item's version is the repository's: 2 since the
    // DSA editorial pilot, 65dba217.)
    const v = item.version;
    expect(changed).toMatchObject({ status: "failed", live: false });
    expect(changed.problems[0]!.message).toMatch(new RegExp(`Raise the version to ${v + 1}`));
    expect(formatReport(fourth)).toMatch(new RegExp(`FAIL dsa-problem token-number-call v${v}\\n {2}version: Version ${v} is published`));
  });
});

describe("the text-only path (lane 2A)", () => {
  /** Ten of S0's DSA problems: a paragraph added to each one's English editorial, its version raised. Their slugs, and where each item is. */
  function withNewEditorials(folder: string): string[] & { files: Map<string, string> } {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name === "item.json" && dir.includes(`${sep}problems${sep}`)) files.push(full);
      }
    };
    walk(folder);
    const slugs = Object.assign([] as string[], { files: new Map<string, string>() });
    for (const file of files.slice(0, 10)) {
      const item = JSON.parse(readFileSync(file, "utf8")) as { slug: string; version: number; editorial: { $file: string } };
      const md = join(file, "..", item.editorial.$file);
      writeFileSync(md, `${readFileSync(md, "utf8").trimEnd()}\n\nA paragraph the writer added: read the statement once more before you code.\n`);
      writeFileSync(file, JSON.stringify({ ...item, version: item.version + 1 }, null, 2));
      slugs.push(item.slug);
      slugs.files.set(item.slug, file);
    }
    return slugs;
  }

  it("takes a new version of ten problems whose editorial alone changed without the runner, publishes it, and skips the rest", { timeout: 300_000 }, async () => {
    const folder = join(tmp, "S0");
    cpSync(S0, folder, { recursive: true });
    expect((await run([folder], true)).ok).toBe(true);
    const slugs = withNewEditorials(folder);
    expect(slugs).toHaveLength(10);

    const asked = requests.length;
    const started = Date.now();
    const report = await run([folder], true);
    const took = Date.now() - started;
    expect(report.ok).toBe(true);
    const items = report.stages[0]!.items;
    const changed = items.filter((i) => slugs.includes(i.slug));
    expect(changed.map((i) => [i.slug, i.status, i.textOnly, i.live])).toEqual(slugs.map((slug) => [slug, "passed", true, true]));
    expect(items.filter((i) => !slugs.includes(i.slug)).every((i) => i.status === "skipped" && !i.textOnly && i.live)).toBe(true);
    // The runner was given nothing: not one generator, not one reference.
    expect(requests.length).toBe(asked);
    // On the site: the new editorial, the same tests.
    const problem = (await practice.problemBySlug(practiceStaff(ORG), slugs[0]!))!;
    expect(problem.editorial).toContain("A paragraph the writer added");
    expect((problem.question as { tests?: unknown[] }).tests?.length).toBeGreaterThanOrEqual(15);
    const text = formatReport(report);
    expect(text).toContain(`PASS dsa-problem ${slugs[0]} v`);
    expect(text).toContain("(text only: the version before's runner gates stand, the runner ran nothing), live");
    expect(text).toMatch(/S0: 57 items: 10 passed \(10 text only\), 47 skipped \(same version\), 0 failed; 57 live/);
    // STAGING-FINISH §4 2A: ten text-only versions in under five minutes. Here, without a network, in seconds.
    expect(took).toBeLessThan(60_000);
  });

  it("runs the producing gates again for a problem whose time limits changed with its editorial", { timeout: 300_000 }, async () => {
    const folder = join(tmp, "S0");
    cpSync(S0, folder, { recursive: true });
    expect((await run([folder], true)).ok).toBe(true);
    const edited = withNewEditorials(folder);
    const slug = edited[0]!;
    const file = edited.files.get(slug)!;
    const item = JSON.parse(readFileSync(file, "utf8")) as { limits: { time_ms: Record<string, number> } };
    writeFileSync(file, JSON.stringify({ ...item, limits: { ...item.limits, time_ms: { ...item.limits.time_ms, python: item.limits.time_ms.python! + 1000 } } }));
    const asked = requests.length;
    const report = await run([folder], true);
    expect(report.ok).toBe(true);
    expect(report.stages[0]!.items.find((i) => i.slug === slug)).toMatchObject({ status: "passed", textOnly: false, live: true });
    expect(report.stages[0]!.items.filter((i) => i.textOnly)).toHaveLength(9);
    expect(requests.length).toBeGreaterThan(asked);
    const question = (await practice.problemBySlug(practiceStaff(ORG), slug))!.question as { limits?: { timeMsByLanguage?: Record<string, number> } };
    expect(question.limits?.timeMsByLanguage?.python).toBe(item.limits.time_ms.python! + 1000);
  });
});

describe("produce-only gates", () => {
  const file = { name: "bundle.json", bytes: new TextEncoder().encode(bundleJson([dsaItem()], MANIFEST)) };

  it("are refused for a console upload, by the intake and by the database", async () => {
    await expect(uploads.upload(actor, file, { gates: "produce" })).rejects.toThrow(/repository's content import only/);
    await expect(
      content.createUpload(ORG, { bundleId: "x-bundle", bundleVersion: 1, title: "x", fileName: "x", bytes: 1, manifest: {}, problems: [], createdBy: actor, items: [], gates: "produce" }),
    ).rejects.toThrow(/repository's content import only/);
    await db.exec("RESET ROLE");
    await expect(
      db.query(`INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name, source, gates) VALUES ('parikshaa', 'u1', 'x-bundle', 1, 't', 'f', 1, 'a', 'b', 'console', 'produce')`),
    ).rejects.toThrow(/content_uploads_produce_only_from_repo/);
  });

  it("leave a console upload's items every gate", async () => {
    const up = await uploads.upload(actor, file);
    expect(up).toMatchObject({ source: "console", gates: "full" });
    await uploads.idle(ORG);
    const done = await uploads.detail(ORG, up.id);
    // The input validator ran, which produce-only gates skip; the report does not say "produce only".
    expect(done.items[0]!.warnings).not.toContain(NOT_CHECKED.produce);
    expect(requests.some((r) => r.source === dsaItem().validator.src)).toBe(true);
  });
});

describe("a run that was cut off", () => {
  it("leaves what waited for the runner to the next run of the bundle, which gives each item one runner pass", { timeout: 180_000 }, async () => {
    // Three chapters of S0: 13 items.
    const folder = join(tmp, "S0");
    cpSync(S0, folder, { recursive: true });
    for (const chapter of ["hello-world-in-studio", "exact-output-format", "checkpoints"]) rmSync(join(folder, chapter), { recursive: true });
    withoutTests(folder);

    // The first run's worker stops after one item (the job's time ran out) while a second is on the runner.
    const cut = new ContentStore(pgliteExecutor(db));
    let left = 1;
    const claimFirst = cut.claimNext.bind(cut);
    cut.claimNext = async (...args) => (left-- > 0 ? claimFirst(...args) : null);
    const first = new ContentUploads({ store: cut, practice, prep, run: produceOnly });
    const old = await first.importBundle(actor, readFolder(folder).bundle, { name: "S0", bytes: 1 }, { gates: "produce" });
    await first.idle(ORG);
    expect(await content.claimNext(ORG, STALE_MS)).not.toBeNull();
    expect((await content.upload(ORG, old.id))!.counts).toMatchObject({ total: 13, passed: 1, checking: 1, pending: 11 });

    // The next run: every runner pass, by upload and item.
    const passes: string[] = [];
    const claim = content.claimNext.bind(content);
    content.claimNext = async (...args) => {
      const c = await claim(...args);
      if (c !== null) passes.push(`${c.uploadId} ${c.slug}`);
      return c;
    };
    const report = await run([folder], true);
    expect(report.ok).toBe(true);
    const stage = report.stages[0]!;
    expect(stage.items.filter((i) => i.status === "skipped")).toHaveLength(1);
    expect(stage.items.every((i) => i.live)).toBe(true);
    // Once each, and only from the new upload: none from the old one's leftovers.
    expect(passes.sort()).toEqual(
      stage.items
        .filter((i) => i.status === "passed")
        .map((i) => `${stage.uploadId} ${i.slug}`)
        .sort(),
    );
    expect(passes).toHaveLength(12);

    // The old upload is done: what waited there failed, superseded by the new one.
    const retired = (await content.upload(ORG, old.id))!;
    expect(retired).toMatchObject({ state: "done", counts: { passed: 1, failed: 12, pending: 0, checking: 0 } });
    for (const i of retired.items.filter((x) => x.status === "failed")) {
      expect(i.problems).toEqual([{ gate: "version", message: `Superseded by upload ${stage.uploadId}, a later import of this bundle, which checks this item again` }]);
    }
  });

  it("touches only earlier imports of the same bundle: never a console upload of it, nor another bundle", async () => {
    const upload = (bundleId: string, source: "console" | "repo") =>
      content.createUpload(ORG, {
        bundleId,
        bundleVersion: 1,
        title: bundleId,
        fileName: bundleId,
        bytes: 1,
        manifest: {},
        problems: [],
        createdBy: actor,
        items: [{ namespace: "problem", slug: "token-number-call", type: "dsa-problem", version: 1, hash: "h", title: "Token", status: "pending", item: {}, problems: [], warnings: [] }],
        source,
      });
    const fromConsole = await upload("dsa-cp-s0-launch-v1", "console");
    const otherBundle = await upload("dsa-cp-s1-launch-v1", "repo");
    const earlier = await upload("dsa-cp-s0-launch-v1", "repo");
    const now = await upload("dsa-cp-s0-launch-v1", "repo");
    expect(await content.supersedeWaiting(ORG, now)).toBe(1);
    const state = async (id: string) => {
      const u = (await content.upload(ORG, id))!;
      return [u.state, u.items[0]!.status];
    };
    expect(await state(earlier)).toEqual(["done", "failed"]);
    for (const id of [fromConsole, otherBundle, now]) expect(await state(id)).toEqual(["checking", "pending"]);
    // A console upload supersedes nothing, not even the import's.
    expect(await content.supersedeWaiting(ORG, fromConsole)).toBe(0);
    expect(await state(now)).toEqual(["checking", "pending"]);
  });
});

describe("every stage, whatever the console's intake caps (P16)", () => {
  /** A stage folder of story MCQs laid out as content/launch's are: manifest.json, and a folder with item.json per item. */
  const stageFolder = (name: string, stories: readonly number[]) => {
    const dir = join(tmp, name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "manifest.json"), JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: { ...MANIFEST, bundle_id: `caps-${name.toLowerCase()}` } }));
    for (const n of stories) {
      const item = storyMcq(n);
      mkdirSync(join(dir, item.slug));
      writeFileSync(join(dir, item.slug, "item.json"), JSON.stringify(item));
    }
    return dir;
  };
  const staff = { orgId: ORG, id: "staff-1", name: "Asha" };
  const quick = { wait: { ms: 0, tries: 2 }, sleep: async () => undefined };

  it("imports and publishes every stage, more items than may wait in more uploads than the console's hour, and leaves the console its hour", { timeout: 120_000 }, async () => {
    const capped = new ContentUploads({ store: content, practice, prep, run: fakeRunner().run, limits: { waiting: 1, uploadsPerHour: 1 } });
    const folders = [0, 1, 2].map((s) => stageFolder(`S${s}`, [s * 3, s * 3 + 1, s * 3 + 2]));
    const report = await importStages({ uploads: capped, actor, folders, publish: true, gates: "full", ...quick });
    expect(report.stages.map((s) => [s.folder, s.problems, s.published])).toEqual([
      ["S0", [], 3],
      ["S1", [], 3],
      ["S2", [], 3],
    ]);
    expect(report.ok).toBe(true);
    // The import's three uploads are not the console's: its first upload this hour is taken, the second is not.
    const taken = await capped.upload(staff, { name: "bundle.json", bytes: Buffer.from(bundleJson([storyMcq(9)], { ...MANIFEST, bundle_id: "caps-console" })) });
    expect(taken.counts.failed).toBe(0);
    await capped.idle(ORG);
    await expect(capped.upload(staff, { name: "bundle.json", bytes: Buffer.from(bundleJson([storyMcq(10)], { ...MANIFEST, bundle_id: "caps-console-2" })) })).rejects.toMatchObject({ code: "busy" });
  });

  it("stops at a stage the runner did not finish, reads no later one, and the next run takes them all", { timeout: 120_000 }, async () => {
    const folders = [0, 1, 2].map((s) => stageFolder(`S${s}`, [s * 3, s * 3 + 1]));
    const down = new ContentUploads({
      store: content,
      practice,
      prep,
      run: async () => {
        throw new RunnerUnavailable("The code runner answered 502");
      },
      sleep: async () => undefined,
    });
    const cut = await importStages({ uploads: down, actor, folders, publish: true, gates: "full", ...quick });
    await down.idle(ORG);
    expect(cut.ok).toBe(false);
    expect(cut.stages.map((s) => [s.folder, s.problems])).toEqual([
      ["S0", ["the runner did not take 2 items: they wait in the upload; run the import again later"]],
      ["S1", ["not imported: the runner did not finish S0; run the import again later"]],
      ["S2", ["not imported: the runner did not finish S0; run the import again later"]],
    ]);
    expect(cut.stages.slice(1).map((s) => s.uploadId)).toEqual([null, null]);
    expect(await content.uploads(ORG)).toHaveLength(1);
    expect(formatReport(cut)).toContain("not imported: the runner did not finish S0");

    // The runner is back: one run takes every stage, S0's waiting items from a new upload of it.
    const back = new ContentUploads({ store: content, practice, prep, run: fakeRunner().run });
    const report = await importStages({ uploads: back, actor, folders, publish: true, gates: "full", ...quick });
    expect(report.ok).toBe(true);
    expect(report.stages.map((s) => s.published)).toEqual([2, 2, 2]);
    expect(await content.uploads(ORG)).toHaveLength(4);
  });

  /** The import's own worker with the test's clock, one item at a time; `first` runs as it sends its first request. */
  const importer = (now: () => number, first: () => Promise<void>) => {
    const fake = fakeRunner();
    let started = false;
    return new ContentUploads({
      store: content,
      practice,
      prep,
      now,
      inFlight: 1,
      run: async (request) => {
        if (!started) {
          started = true;
          await first();
        }
        return fake.run(request);
      },
    });
  };
  /** The import's patience as it is by default, on the test's clock: 15 s between looks, 4 looks without progress. */
  const patient = (onLook: (looks: number) => void, tick: (ms: number) => void) => {
    let looks = 0;
    return { wait: { ms: 15_000, tries: 4 }, sleep: async (ms: number) => (tick(ms), onLook(++looks)) };
  };

  it("waits for an item another server's worker is checking, past its own patience, and goes on to every later stage", { timeout: 120_000 }, async () => {
    const start = Date.parse("2026-12-01T10:00:00Z");
    let clock = start;
    const now = () => clock;
    const folders = [stageFolder("S0", [0, 1]), stageFolder("S1", [2]), stageFolder("S2", [3])];
    // The API's worker, woken by someone reading the import's upload in the console: what it takes waits in its
    // content lane (behind learners) until the test lets it go, and its claim stays fresh.
    let letGo!: () => void;
    const lane = new Promise<void>((r) => (letGo = r));
    let apiTook = false;
    const apiRunner = fakeRunner();
    const api = new ContentUploads({
      store: content,
      practice,
      prep,
      now,
      inFlight: 1,
      run: async (request) => {
        apiTook = true;
        await lane;
        return apiRunner.run(request);
      },
    });
    // As the import's worker sends S0's first item, the API's worker takes the other.
    const cli = importer(now, async () => {
      api.kick(ORG);
      for (let i = 0; i < 500 && !apiTook; i++) await new Promise((r) => setTimeout(r, 0));
    });
    // Two minutes of looks (eight), more than four without progress, then the API's lane gets to it.
    const report = await importStages({ uploads: cli, actor, folders, publish: true, gates: "full", ...patient((looks) => looks === 8 && letGo(), (ms) => (clock += ms)) });
    letGo();
    await api.idle(ORG);
    expect(apiTook).toBe(true);
    expect(clock - start).toBeGreaterThan(4 * 15_000);
    expect(report.stages.map((s) => [s.folder, s.problems, s.published])).toEqual([
      ["S0", [], 2],
      ["S1", [], 1],
      ["S2", [], 1],
    ]);
    expect(report.ok).toBe(true);
    expect(apiRunner.requests.length).toBeGreaterThan(0);
  });

  it("takes back an item whose other worker went quiet, once the stale time has passed, and goes on", { timeout: 120_000 }, async () => {
    const start = Date.parse("2026-12-01T10:00:00Z");
    let clock = start;
    const now = () => clock;
    const folders = [stageFolder("S0", [0, 1]), stageFolder("S1", [2]), stageFolder("S2", [3])];
    // An API server takes S0's other item and is never heard from again (it restarted mid-item).
    let dead: Awaited<ReturnType<ContentStore["claimNext"]>> = null;
    const cli = importer(now, async () => {
      dead = await content.claimNext(ORG, STALE_MS, new Date(clock));
    });
    const report = await importStages({ uploads: cli, actor, folders, publish: true, gates: "full", ...patient(() => undefined, (ms) => (clock += ms)) });
    expect(dead).not.toBeNull();
    expect(clock - start).toBeGreaterThan(STALE_MS);
    expect(report.ok).toBe(true);
    expect(report.stages.map((s) => s.published)).toEqual([2, 1, 1]);
    // The quiet server's report, should it come, changes nothing.
    expect(await content.finishItem(ORG, dead!, { problems: [{ gate: "solver", message: "late" }], warnings: [], draft: null }, new Date(clock))).toBe("lost");
  });

  it("still stops at a stage the runner did not finish while another worker's claim on it has gone quiet", { timeout: 120_000 }, async () => {
    let clock = Date.parse("2026-12-01T10:00:00Z");
    const now = () => clock;
    const folders = [stageFolder("S0", [0, 1]), stageFolder("S1", [2])];
    // The runner is down for the import, and an API server took one of S0's items and went quiet.
    let grabbed = false;
    const down = new ContentUploads({
      store: content,
      practice,
      prep,
      now,
      inFlight: 1,
      sleep: async () => undefined,
      run: async () => {
        if (!grabbed) {
          grabbed = true;
          await content.claimNext(ORG, STALE_MS, new Date(clock));
        }
        throw new RunnerUnavailable("The code runner answered 502");
      },
    });
    const report = await importStages({ uploads: down, actor, folders, publish: true, gates: "full", ...patient(() => undefined, (ms) => (clock += ms)) });
    await down.idle(ORG);
    expect(grabbed).toBe(true);
    expect(report.ok).toBe(false);
    expect(report.stages.map((s) => [s.folder, s.problems])).toEqual([
      ["S0", ["the runner did not take 2 items: they wait in the upload; run the import again later"]],
      ["S1", ["not imported: the runner did not finish S0; run the import again later"]],
    ]);
  });

  /** A story MCQ whose solver's inputs no other item's share, so a runner can tell its requests apart. */
  const stuckMcq = () => ({
    ...storyMcq(5),
    slug: "apt-aaa-stuck",
    title: "Adding up, the stuck story",
    variants: { params: [{ name: "a", description: "first pile" }, { name: "b", description: "second pile" }], sets: [{ a: 77, b: 30 }, { a: 78, b: 40 }] },
  });
  const isStuck = (request: RunRequest) => request.tests.some((t) => t.input.includes('"a":77,') || t.input.includes('"a":78,'));

  it("finishes the stage with a report when the runner never takes one of its items, though it takes the rest (run 46619167377)", { timeout: 120_000 }, async () => {
    let clock = Date.parse("2026-12-01T10:00:00Z");
    const now = () => clock;
    // The stuck item first in the folder, as ackermann-small was the first item S2's import still had to check.
    const s0 = stageFolder("S0", [0, 1]);
    mkdirSync(join(s0, "apt-aaa-stuck"));
    writeFileSync(join(s0, "apt-aaa-stuck", "item.json"), JSON.stringify(stuckMcq()));
    const folders = [s0, stageFolder("S1", [2])];
    const fake = fakeRunner();
    let refused = 0;
    const cli = new ContentUploads({
      store: content,
      practice,
      prep,
      now,
      inFlight: 1,
      sleep: async (ms) => void (clock += ms),
      run: async (request) => {
        if (isStuck(request)) {
          refused++;
          throw new RunnerUnavailable("The code runner answered 500: Processes of uid 61001 survived cleanup; this slot must not be reused", 500);
        }
        return fake.run(request);
      },
    });
    let looks = 0;
    const report = await importStages({
      uploads: cli,
      actor,
      folders,
      publish: true,
      gates: "full",
      wait: { ms: 15_000, tries: 4 },
      sleep: async (ms) => {
        if (++looks > 100) throw new Error("the import never stopped waiting");
        clock += ms;
      },
    });
    expect(refused).toBeGreaterThan(0);
    // S0 is done: its other items were checked and published, the stuck one failed with the runner's words; S1 went on.
    expect(report.stages.map((s) => [s.folder, s.problems, s.published])).toEqual([
      ["S0", [], 2],
      ["S1", [], 1],
    ]);
    const stuck = report.stages[0]!.items.find((i) => i.slug === "apt-aaa-stuck")!;
    expect(stuck.status).toBe("failed");
    expect(stuck.problems).toEqual([{ gate: "runner", message: expect.stringContaining("The runner did not take this item at") }]);
    expect(report.ok).toBe(false);
    expect(formatReport(report)).toContain("FAIL mcq apt-aaa-stuck v1");
  });

  it("stops waiting when the runner takes nothing, though another server's worker takes an item at every other look (run 46619167377)", { timeout: 120_000 }, async () => {
    let clock = Date.parse("2026-12-01T10:00:00Z");
    const now = () => clock;
    const folders = [stageFolder("S0", [0, 1]), stageFolder("S1", [2])];
    const down = async (): Promise<RunResult> => {
      throw new RunnerUnavailable("The code runner answered 500: Processes of uid 61001 survived cleanup; this slot must not be reused", 500);
    };
    const tick = async (ms: number) => void (clock += ms);
    const cli = new ContentUploads({ store: content, practice, prep, now, inFlight: 1, sleep: tick, run: down });
    // The API server's worker, woken by its sweep: what it takes waits for the runner until the import's next look,
    // and then finds the runner down too, and puts it back.
    const held: { go: (() => void) | null; taking: boolean } = { go: null, taking: false };
    const api = new ContentUploads({
      store: content,
      practice,
      prep,
      now,
      inFlight: 1,
      sleep: tick,
      run: async () => {
        if (held.taking) {
          held.taking = false;
          await new Promise<void>((r) => (held.go = r));
        }
        return down();
      },
    });
    let looks = 0;
    const report = await importStages({
      uploads: cli,
      actor,
      folders,
      publish: true,
      gates: "full",
      wait: { ms: 15_000, tries: 4 },
      sleep: async (ms) => {
        if (++looks > 40) throw new Error("the import never stopped waiting");
        clock += ms;
        const go = held.go;
        if (go !== null) {
          held.go = null;
          go();
          await api.idle(ORG);
        } else {
          held.taking = true;
          api.kick(ORG);
          for (let i = 0; i < 500 && held.go === null; i++) await new Promise((r) => setTimeout(r, 0));
        }
      },
    });
    held.go?.();
    await api.idle(ORG);
    expect(report.ok).toBe(false);
    expect(report.stages.map((s) => [s.folder, s.problems])).toEqual([
      ["S0", ["the runner did not take 2 items: they wait in the upload; run the import again later"]],
      ["S1", ["not imported: the runner did not finish S0; run the import again later"]],
    ]);
  });

  it("puts off an item whose own request takes the runner down while it restarts, and checks the items behind it", { timeout: 120_000 }, async () => {
    let clock = Date.parse("2026-12-01T10:00:00Z");
    const now = () => clock;
    const s0 = stageFolder("S0", [0, 1]);
    mkdirSync(join(s0, "apt-aaa-stuck"));
    writeFileSync(join(s0, "apt-aaa-stuck", "item.json"), JSON.stringify(stuckMcq()));
    const folders = [s0, stageFolder("S1", [2])];
    const fake = fakeRunner();
    // The stuck item's request drops the connection and takes the runner down for 30 s, while it restarts: so the
    // check program, sent at once after the item's last try, finds it still away.
    let downUntil = 0;
    let crashes = 0;
    const worker: string[] = [];
    const cli = new ContentUploads({
      store: content,
      practice,
      prep,
      now,
      inFlight: 1,
      sleep: async (ms) => void (clock += ms),
      log: (line) => worker.push(line),
      run: async (request) => {
        if (clock < downUntil) throw new RunnerUnavailable("The code runner could not be reached: connect ECONNREFUSED 10.0.0.5:8080");
        if (isStuck(request)) {
          crashes++;
          downUntil = clock + 30_000;
          throw new RunnerUnavailable("The code runner could not be reached: socket hang up");
        }
        return fake.run(request);
      },
    });
    const lines: string[] = [];
    let looks = 0;
    const report = await importStages({
      uploads: cli,
      actor,
      folders,
      publish: true,
      gates: "full",
      wait: { ms: 15_000, tries: 4 },
      log: (line) => lines.push(line),
      sleep: async (ms) => {
        if (++looks > 100) throw new Error("the import never stopped waiting");
        clock += ms;
      },
    });
    expect(crashes).toBeGreaterThan(0);
    expect(report.stages.map((s) => [s.folder, s.problems, s.published])).toEqual([
      ["S0", [], 2],
      ["S1", [], 1],
    ]);
    const stuck = report.stages[0]!.items.find((i) => i.slug === "apt-aaa-stuck")!;
    expect(stuck.problems).toEqual([{ gate: "runner", message: expect.stringContaining("socket hang up") }]);
    // Each look the runner did not take it at, said with what the runner answered; none counted as the runner away.
    expect(worker.filter((l) => l.includes("apt-aaa-stuck") && l.includes("put off"))).toHaveLength(2);
    expect(worker.every((l) => l.includes("socket hang up") || l.includes("ECONNREFUSED"))).toBe(true);
    expect(lines.filter((l) => l.includes("the runner is away or full"))).toEqual([]);
  });

  it("counts no look as the runner away while it takes the check program, many items put off and two loops at them", { timeout: 120_000 }, async () => {
    let clock = Date.parse("2026-12-01T10:00:00Z");
    const now = () => clock;
    const s0 = stageFolder("S0", [0, 1, 2]);
    for (let k = 0; k < 6; k++) {
      const item = { ...storyMcq(3 + k), slug: `apt-aaa-stuck-${k}`, variants: { params: stuckMcq().variants.params, sets: [{ a: 901 + 2 * k, b: 30 }, { a: 902 + 2 * k, b: 40 }] } };
      mkdirSync(join(s0, item.slug));
      writeFileSync(join(s0, item.slug, "item.json"), JSON.stringify(item));
    }
    const fake = fakeRunner();
    const cli = new ContentUploads({
      store: content,
      practice,
      prep,
      now,
      inFlight: 2,
      sleep: async (ms) => void (clock += ms),
      run: async (request) => {
        if (request.tests.some((t) => t.input.includes('"a":9'))) throw new RunnerUnavailable("The code runner answered 500: Processes of uid 61001 survived cleanup; this slot must not be reused", 500);
        return fake.run(request);
      },
    });
    const lines: string[] = [];
    let looks = 0;
    const report = await importStages({
      uploads: cli,
      actor,
      folders: [s0, stageFolder("S1", [9])],
      publish: true,
      gates: "full",
      wait: { ms: 15_000, tries: 4 },
      log: (line) => lines.push(line),
      sleep: async (ms) => {
        if (++looks > 200) throw new Error("the import never stopped waiting");
        clock += ms;
      },
    });
    expect(report.stages.map((s) => [s.folder, s.problems, s.published])).toEqual([
      ["S0", [], 3],
      ["S1", [], 1],
    ]);
    expect(report.stages[0]!.items.filter((i) => i.status === "failed").map((i) => i.slug)).toHaveLength(6);
    expect(lines.filter((l) => l.includes("the runner is away or full"))).toEqual([]);
  });
});

describe("the command line's runner (importRunner)", () => {
  it("is the API's content lane's: content's own runner when it is set, else the in-house one, never Judge0", () => {
    const judge0 = { RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://judge0:2358", JUDGE0_TOKEN: "j" };
    // On the learners' runner, outside the API's queue: one item at a time, whatever CONTENT_GATE_CONCURRENCY says.
    expect(importRunner({ ...judge0, RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t" })).toEqual({ url: "http://runner:4000", token: "t", own: false, inFlight: 1 });
    expect(importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", CONTENT_GATE_CONCURRENCY: "4" })).toMatchObject({ own: false, inFlight: 1 });
    expect(importRunner({ CONTENT_RUNNER_URL: "http://gates:4000", RUNNER_TOKEN: "t" })).toMatchObject({ own: true, inFlight: 2 });
    expect(importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", CONTENT_RUNNER_URL: "http://gates:4000", CONTENT_RUNNER_TOKEN: "c", CONTENT_GATE_CONCURRENCY: "4" })).toEqual({
      url: "http://gates:4000",
      token: "c",
      own: true,
      inFlight: 4,
    });
    expect(importRunner({ CONTENT_RUNNER_URL: "http://gates:4000", RUNNER_TOKEN: "t" })).toMatchObject({ url: "http://gates:4000", token: "t", own: true });
    // Empty is unset, as in docker-compose.yml's ${CONTENT_RUNNER_URL:-}.
    expect(importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", CONTENT_RUNNER_URL: "", CONTENT_RUNNER_TOKEN: "", CONTENT_GATE_CONCURRENCY: "" })).toMatchObject({ own: false, inFlight: 1 });
  });

  it("takes one run's own choice (IMPORT_CONCURRENCY, content-import.yml's concurrency input) on either runner", () => {
    // The learners' runner: the operator asked for it, at a quiet hour; CONTENT_GATE_CONCURRENCY still does not count there.
    expect(importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", IMPORT_CONCURRENCY: "2" })).toEqual({ url: "http://runner:4000", token: "t", own: false, inFlight: 2 });
    expect(importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", CONTENT_GATE_CONCURRENCY: "4", IMPORT_CONCURRENCY: "3" })).toMatchObject({ own: false, inFlight: 3 });
    // Content's own runner: the run's choice over the lane's setting, either way.
    expect(importRunner({ CONTENT_RUNNER_URL: "http://gates:4000", RUNNER_TOKEN: "t", CONTENT_GATE_CONCURRENCY: "4", IMPORT_CONCURRENCY: "1" })).toMatchObject({ own: true, inFlight: 1 });
    expect(importRunner({ CONTENT_RUNNER_URL: "http://gates:4000", RUNNER_TOKEN: "t", IMPORT_CONCURRENCY: "4" })).toMatchObject({ own: true, inFlight: 4 });
    // Unset or empty: the settings stand.
    expect(importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", IMPORT_CONCURRENCY: "" })).toMatchObject({ own: false, inFlight: 1 });
    expect(importRunner({ CONTENT_RUNNER_URL: "http://gates:4000", RUNNER_TOKEN: "t", IMPORT_CONCURRENCY: " " })).toMatchObject({ own: true, inFlight: 2 });
  });

  it("refuses, as a setup error, what it cannot run on", () => {
    expect(() => importRunner(judge0Only())).toThrow(/^RUNNER_URL and RUNNER_TOKEN are needed/);
    expect(() => importRunner({ RUNNER_URL: "http://runner:4000" })).toThrow(ImportSetupError);
    expect(() => importRunner({ CONTENT_RUNNER_URL: "http://gates:4000" })).toThrow("CONTENT_RUNNER_URL needs CONTENT_RUNNER_TOKEN (or RUNNER_TOKEN)");
    expect(() => importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", CONTENT_GATE_CONCURRENCY: "two" })).toThrow(/^CONTENT_GATE_CONCURRENCY must be a whole number/);
    expect(() => importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", CONTENT_GATE_CONCURRENCY: "0" })).toThrow(ImportSetupError);
    expect(() => importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", IMPORT_CONCURRENCY: "0" })).toThrow(/^IMPORT_CONCURRENCY must be a whole number of at least 1/);
    expect(() => importRunner({ RUNNER_URL: "http://runner:4000", RUNNER_TOKEN: "t", IMPORT_CONCURRENCY: "2; reboot" })).toThrow(ImportSetupError);
  });
});

/** Learners on Judge0 alone: nothing the content gates may run on. */
const judge0Only = () => ({ RUNNER_BACKEND: "judge0", JUDGE0_URL: "http://judge0:2358", JUDGE0_TOKEN: "j" });

describe("the command line's parts (content-import-cli.ts)", () => {
  const SHA = "0123456789abcdef0123456789abcdef01234567";

  it("reads its options", () => {
    expect(parseImportArgs(["--org", "parikshaa", "--site", "demo", "--publish", "--gates", "produce", "--json", "report.json", "content/launch/S0", "S1"])).toEqual({
      org: "parikshaa",
      site: "demo",
      publish: true,
      gates: "produce",
      json: "report.json",
      folders: ["content/launch/S0", "S1"],
    });
    expect(parseImportArgs(["S0", "--site", "demo", "--org", "parikshaa"])).toEqual({ org: "parikshaa", site: "demo", publish: false, gates: "full", json: null, folders: ["S0"] });
    expect(parseImportArgs(["--org", "parikshaa", "--help"])).toBe("help");
  });

  it("refuses what it cannot use, as a usage error (exit code 2)", () => {
    const refused: [string[], RegExp][] = [
      [["--site", "demo", "S0"], /^Usage: /],
      [["--org", "parikshaa", "--site", "demo"], /^Usage: /],
      [["--org", "--site", "demo", "S0"], /^--org needs a value/],
      [["--org", "parikshaa", "--site", "demo", "--json"], /^--json needs a value/],
      [["--org", "parikshaa", "--site", "demo", "--gates", "none", "S0"], /^--gates is full or produce, not none$/],
      [["--org", "parikshaa", "--site", "demo", "--force", "S0"], /^unknown option --force/],
      [["--org", "Parikshaa Org", "--site", "demo", "S0"], /^--org must be lowercase/],
      [["--org", "parikshaa", "--site", "demo'; x", "S0"], /^--site must be lowercase/],
    ];
    for (const [args, message] of refused) {
      expect(() => parseImportArgs(args), args.join(" ")).toThrow(message);
      expect(() => parseImportArgs(args)).toThrow(ImportSetupError);
    }
  });

  it("takes IMPORT_COMMIT only as a commit SHA", () => {
    expect(importCommit(undefined)).toBe("");
    expect(importCommit("")).toBe("");
    expect(importCommit(SHA)).toBe(SHA);
    expect(importCommit(`${SHA}ff`)).toBe(SHA);
    expect(() => importCommit("main")).toThrow(ImportSetupError);
    expect(() => importCommit("0123; rm -rf /")).toThrow(/IMPORT_COMMIT must be a commit SHA/);
  });

  it("refuses a site that does not exist, or that is another organisation's, as the app's database role", async () => {
    await db.exec("RESET ROLE");
    const sql = pgliteExecutor(db);
    await new IdentityStore(sql).createOrganisation(orgId("other-org"), "Another organisation");
    await practice.saveSite({ orgId: orgId("other-org"), slug: "other-site", title: "Theirs", welcome: "", open: true });
    await db.exec("SET ROLE parikshaa_app");
    const ledger = new LedgerStore(sql);
    await expect(importSetup({ practice, ledger, org: "parikshaa", site: "nowhere", commit: "" })).rejects.toThrow(/^No practice site "nowhere"/);
    await expect(importSetup({ practice, ledger, org: "parikshaa", site: "other-site", commit: "" })).rejects.toThrow('The practice site "other-site" belongs to other-org, not parikshaa');
    await expect(importSetup({ practice, ledger, org: "other-org", site: "demo", commit: "" })).rejects.toThrow(ImportSetupError);
    const ok = await importSetup({ practice, ledger, org: "parikshaa", site: "demo", commit: SHA });
    expect(ok.actor).toEqual({ orgId: ORG, id: "content-import", name: "Content import from the repository (0123456789ab)" });
    expect((await importSetup({ practice, ledger, org: "parikshaa", site: "demo", commit: "" })).actor.name).toBe("Content import from the repository");
  });

  it("writes the import's audit entries as the system, with the gates, the source and the commit, as the app's database role", async () => {
    const ledger = new LedgerStore(pgliteExecutor(db));
    const { actor: importer, audit: entries } = await importSetup({ practice, ledger, org: "parikshaa", site: "demo", commit: SHA });
    // A stage with a manifest and no items: nothing to check, but both entries are written.
    const empty = join(tmp, "S9");
    mkdirSync(empty);
    cpSync(join(S0, "manifest.json"), join(empty, "manifest.json"));
    const report = await importStages({ uploads, actor: importer, folders: [empty], publish: true, gates: "produce", audit: entries, wait: { ms: 0, tries: 2 }, sleep: async () => undefined });
    expect(report.stages[0]!.problems).toEqual(["The bundle has no items"]);
    expect(importExitCode(report)).toBe(1);
    const rows = (await ledger.listAudit(staffScope(ORG))).filter((r) => r.action.startsWith("practice.content_"));
    expect(rows.map((r) => r.action).sort()).toEqual(["practice.content_imported", "practice.content_published"]);
    for (const r of rows) {
      expect(r).toMatchObject({ actorKind: "system", actorId: "content-import", target: report.stages[0]!.uploadId });
      expect(r.detail).toMatchObject({ source: "repo", gates: "produce", commit: SHA });
    }
    expect(rows.find((r) => r.action === "practice.content_imported")!.detail).toMatchObject({ bundle: "dsa-cp-s0-launch-v1", folder: "S9", items: 0 });
  });

  it("exits 0 only when nothing failed", () => {
    expect(importExitCode({ gates: "produce", publish: true, stages: [], ok: true })).toBe(0);
    expect(importExitCode({ gates: "produce", publish: true, stages: [], ok: false })).toBe(1);
  });

  it("as built, exits 2 on a usage or setup error and 0 for --help, before it connects to anything", () => {
    const cli = fileURLToPath(new URL("../dist/content-import-cli.js", import.meta.url));
    const exec = (args: string[], env: NodeJS.ProcessEnv = {}) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8", env: { PATH: process.env["PATH"], ...env }, timeout: 60_000 });
    const ok = ["--org", "parikshaa", "--site", "demo", "S0"];
    expect(exec(["--help"])).toMatchObject({ status: 0, stdout: expect.stringMatching(/^Usage: /) });
    expect(exec([])).toMatchObject({ status: 2, stderr: expect.stringMatching(/^Usage: /) });
    expect(exec(["--org", "parikshaa", "--site", "demo", "--gates", "none", "S0"])).toMatchObject({ status: 2, stderr: "--gates is full or produce, not none\n" });
    expect(exec(ok, { IMPORT_COMMIT: "main" })).toMatchObject({ status: 2, stderr: "IMPORT_COMMIT must be a commit SHA\n" });
    expect(exec(ok)).toMatchObject({ status: 2, stderr: expect.stringMatching(/^Usage: /) });
    expect(exec(ok, { DATABASE_URL: "postgres://nobody@127.0.0.1:9/none" })).toMatchObject({ status: 2, stderr: expect.stringMatching(/^RUNNER_URL and RUNNER_TOKEN are needed/) });
  });
});

/**
 * A track with a folder to itself in language-tracks.json (M0 to M14 of Machine Learning and AI): its manifest is the
 * one scripts/content-compact.mjs writes, and its problems go live in that track, in the module its chapter names.
 */
describe("importing a folder of the Machine Learning path", () => {
  it("puts M4's problem live in the track ml-m4, whose modules are the curriculum's", { timeout: 120_000 }, async () => {
    const { trackManifest } = (await import(pathToFileURL(fileURLToPath(new URL("../../../scripts/content-compact.mjs", import.meta.url))).href)) as { trackManifest(folder: string): { manifest: { bundle_id: string; tracks: { modules: string[] }[] } } };
    const manifest = trackManifest("M4");
    const modules = manifest.manifest.tracks[0]!.modules;
    const module = "Rare classes and costs";
    expect(modules).toContain(module);
    const stage = join(tmp, "M4");
    const at = join(stage, "ml-imbalance-costs", "problems", "ml-list-total");
    mkdirSync(at, { recursive: true });
    // The fixture is in English only, where the real manifest asks for Hinglish too.
    writeFileSync(join(stage, "manifest.json"), JSON.stringify({ ...manifest, manifest: { ...manifest.manifest, languages: ["en"] } }));
    const item = dsaItem({ slug: "ml-list-total", placement: [{ track: "ml-m4", module, position: 7 }] });
    writeFileSync(join(at, "item.json"), JSON.stringify(item));
    for (const step of item.test_plan) for (const t of (step as { tests?: { input: string; expected?: string }[] }).tests ?? []) if (t.expected !== undefined) given.set(`${item.solutions[0]!.src}\u0000${t.input}`, t.expected);

    const report = await run([stage], true);
    expect(report.stages[0]!.problems).toEqual([]);
    expect(report.stages[0]!.items.map((i) => [i.slug, i.status, i.problems, i.live])).toEqual([["ml-list-total", "passed", [], true]]);
    expect(report).toMatchObject({ ok: true, stages: [{ folder: "M4", bundleId: "ml-m4", published: 1 }] });
    const problem = (await practice.problems(practiceStaff(ORG))).find((p) => p.slug === "ml-list-total")!;
    const track = (await prep.tracks(practiceStaff(ORG))).find((t) => t.slug === "ml-m4")!;
    expect(track).toMatchObject({ title: "Data and measuring", published: true });
    expect(track.modules.filter((m) => m.items.length > 0).map((m) => [m.title, m.items.map((i) => i.problemId)])).toEqual([[module, [problem.id]]]);
    expect(formatReport(report)).toContain("M4: 1 items: 1 passed");

    const again = await run([stage], true);
    expect(again.stages[0]!.items.map((i) => [i.status, i.live])).toEqual([["skipped", true]]);
  });

  it("puts a JavaScript problem of W10 live on Web Problems, for a learner too while Code Studio is off", { timeout: 120_000 }, async () => {
    const { trackManifest } = (await import(pathToFileURL(fileURLToPath(new URL("../../../scripts/content-compact.mjs", import.meta.url))).href)) as { trackManifest(folder: string): { manifest: { generated_with: string; tracks: { modules: string[] }[] } } };
    const manifest = trackManifest("W10");
    // Its problems run on the runner, not on the web judge, and the manifest says so.
    expect(manifest.manifest.generated_with).not.toContain("web judge");
    expect(trackManifest("W0").manifest.generated_with).toContain("web judge");
    const module = manifest.manifest.tracks[0]!.modules[0]!;
    const stage = join(tmp, "W10");
    const at = join(stage, "web-net-addresses", "problems", "web-list-total");
    mkdirSync(at, { recursive: true });
    writeFileSync(join(stage, "manifest.json"), JSON.stringify({ ...manifest, manifest: { ...manifest.manifest, languages: ["en"] } }));
    const all = dsaItem();
    const item = dsaItem({
      slug: "web-list-total",
      placement: [{ track: "web-w10", module, position: 1 }],
      languages: ["javascript"],
      starters: { javascript: (all.starters as Record<string, string>)["javascript"] },
      solutions: all.solutions.filter((x) => x.lang === "python" || x.lang === "javascript"),
      limits: { time_ms: { javascript: 2000 }, memory_mb: 256 },
    });
    writeFileSync(join(at, "item.json"), JSON.stringify(item));
    for (const step of item.test_plan) for (const t of (step as { tests?: { input: string; expected?: string }[] }).tests ?? []) if (t.expected !== undefined) given.set(`${item.solutions[0]!.src}\u0000${t.input}`, t.expected);

    const report = await run([stage], true);
    expect(report.stages[0]!.items.map((i) => [i.slug, i.status, i.problems, i.live])).toEqual([["web-list-total", "passed", [], true]]);
    // The row policy of migration 0123 hides the language `web` alone; no site setting is saved here, so the switch is off.
    const seen = await practice.problems(practiceLearner(ORG, null));
    expect(seen.map((p) => p.slug)).toEqual(["web-list-total"]);
    const track = (await prep.tracks(practiceStaff(ORG))).find((t) => t.slug === "web-w10")!;
    expect(track.modules.filter((m) => m.items.length > 0).map((m) => [m.title, m.items.map((i) => i.problemId)])).toEqual([[module, [seen[0]!.id]]]);
  });
});
