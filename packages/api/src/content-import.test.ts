import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import type { PGlite } from "@electric-sql/pglite";
import { strToU8, zipSync, type Zippable } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import type { RunRequest, RunResult } from "@parikshaa/runner";
import { ContentStore, IdentityStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore } from "@parikshaa/store";
import { readBundle } from "./content-bundle.js";
import { NOT_CHECKED } from "./content-gates.js";
import { formatReport, importStages, readFolder } from "./content-import.js";
import { ContentUploads } from "./content-uploads.js";
import { bundleJson, dsaItem, MANIFEST } from "./testing/content-fixtures.js";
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
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else files[`S0/${relative(root, full).split(sep).join("/")}`] = [new Uint8Array(readFileSync(full)), { level: 0 }];
    }
  };
  walk(root);
  return zipSync(files);
}

describe("reading a stage folder", () => {
  it("gives the bundle a ZIP of the folder gives the console's upload", () => {
    const folder = readFolder(S0);
    const zip = readBundle(zipOf(S0));
    expect(folder.bundle.problems).toEqual([]);
    expect(folder.bundle.items).toHaveLength(37);
    expect(folder.bundle.items.map((i) => [i.file, i.item, i.problems])).toEqual(zip.items.map((i) => [i.file, i.item, i.problems]));
    expect(folder.bundle.manifest).toEqual(zip.manifest);
    expect([...folder.bundle.assets.keys()].sort()).toEqual([...zip.assets.keys()].sort());
  });

  it("refuses a folder without a manifest at its top", () => {
    expect(() => readFolder(join(S0, "how-to-learn-coding"))).toThrow(/no manifest.json/);
  });
});

describe("importing content/launch/S0", () => {
  it("takes every item through the intake, makes only tests and expected outputs, publishes it in the curriculum's order", { timeout: 180_000 }, async () => {
    const report = await run([S0], true);
    expect(report.stages[0]!.problems).toEqual([]);
    expect(report.stages[0]!.items.filter((i) => i.status !== "passed" || !i.live)).toEqual([]);
    expect(report).toMatchObject({ ok: true, gates: "produce", stages: [{ folder: "S0", bundleId: "dsa-cp-s0-launch-v1", published: 37 }] });

    // Only the producing steps ran: Python generators and references, never C, C++, Java or JavaScript.
    expect(new Set(requests.map((r) => r.language))).toEqual(new Set(["python"]));
    expect(requests.every((r) => r.fullOutput === true)).toBe(true);
    // Recorded on the upload, in every item's report, and in the audit entries.
    const upload = await uploads.detail(ORG, report.stages[0]!.uploadId!);
    expect(upload).toMatchObject({ source: "repo", gates: "produce", state: "done", counts: { total: 37, passed: 37 } });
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
    expect(track!.modules.map((m) => [m.title, m.items.flatMap((i) => (i.lessonId === null ? [] : [lessons.get(i.lessonId)]))])).toEqual([
      ["How to learn", ["how-to-learn-coding", "what-is-a-program"]],
      ["First program and first mistakes", ["hello-world-in-studio", "errors-are-friends", "exact-output-format"]],
    ]);
    expect(formatReport(report)).toMatch(/S0: 37 items: 37 passed, 0 skipped \(same version\), 0 failed; 37 live\n\nOK: nothing failed$/);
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
    expect(items.filter((i) => i.status === "passed").length).toBe(37 - kept);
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
    const item = JSON.parse(readFileSync(file, "utf8")) as { title: string };
    writeFileSync(file, JSON.stringify({ ...item, title: `${item.title} (new)` }));
    const fourth = await run([edited], true);
    expect(fourth.ok).toBe(false);
    const changed = fourth.stages[0]!.items.find((i) => i.slug === "token-number-call")!;
    // The content kept live is the earlier one; this one is not.
    expect(changed).toMatchObject({ status: "failed", live: false });
    expect(changed.problems[0]!.message).toMatch(/Raise the version to 2/);
    expect(formatReport(fourth)).toMatch(/FAIL dsa-problem token-number-call v1\n {2}version: Version 1 is published/);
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
