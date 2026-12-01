import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor, type IdentityStore } from "@parikshaa/store";
import { contentTypeOf, manifestLanguages, readBundle, schemaProblems } from "./content-bundle.js";
import { ruleGates } from "./content-rules.js";
import type { ContentUploads } from "./content-uploads.js";
import { BILINGUAL_MANIFEST, bilingualDsa, bilingualFolder, bilingualItems, bilingualMcq, LANGUAGE_FAULTS } from "./testing/bilingual-fixtures.js";
import { bundleJson, fakeRunner, MANIFEST } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The language gate through the upload's route and the offline validator
 * (plan P03; F1 §3.3, §3.6, F1-A1..A3): a bilingual bundle passes with its
 * languages in the report; a missing, cut-short, untranslated or
 * number-changed Hinglish, or a link to a host not on the list, fails under the
 * gate `language` with the path named; the duplicate check runs in each
 * language against the bundle and the site; a later version of a live
 * one-language item may miss the new language with a warning. The validator
 * gives each item the same problems.
 */

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;

const call = (method: "GET" | "POST", url: string, payload?: object) => app.inject({ method, url, headers: bearer(owner), ...(payload === undefined ? {} : { payload }) });

interface Report {
  id: string;
  items: { slug: string; status: string; problems: { gate: string; message: string }[]; warnings: string[] }[];
}

async function upload(items: readonly unknown[], manifest: Record<string, unknown> = BILINGUAL_MANIFEST): Promise<Report> {
  const res = await call("POST", "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, manifest)).toString("base64") });
  expect(res.statusCode, res.payload).toBe(201);
  await uploads.idle("org-a" as never);
  return (await call("GET", `/practice-admin/content/uploads/${res.json().id}`)).json() as Report;
}

async function publish(report: Report): Promise<void> {
  const res = await call("POST", "/practice-admin/content/publish", { upload: report.id });
  expect(res.statusCode, res.payload).toBe(200);
  expect(res.json().refused).toEqual([]);
}

const bySlug = (r: Report, slug: string) => r.items.find((i) => i.slug === slug)!;
const { translations: _drop, ...englishDsa } = bilingualDsa();
/** A story of its own in English, and list-total's Hinglish word for word: a translated copy. */
const RAVI = "Ravi counts the coins in his jar every evening and writes the sum in a small notebook. He wants a quick way to find that sum from the list of coins. Read the values of the coins and print the sum that Ravi writes in his notebook tonight.";
const TWIN = { ...bilingualDsa(), slug: "coins-in-the-jar", title: "Coins in the jar", statement: RAVI };
/** list-total with its statement kept in English in the Hinglish on purpose (keep_base, CONTENT-FORMAT §2h). */
const KEPT = (() => {
  const item = bilingualDsa();
  return { ...item, translations: { "hi-Latn": { ...item.translations["hi-Latn"], statement: item.statement, keep_base: ["statement"] } } };
})();

beforeEach(async () => {
  db = await freshDatabase();
  let identity: IdentityStore;
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fakeRunner().run } }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  // Publishing Learn content needs two-step sign-in (D32).
  await enrolTotp(app, owner);
  const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
  expect(site.statusCode).toBe(200);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the language gate at the upload", () => {
  it("passes a bilingual bundle and reports each item's languages", async () => {
    const report = await upload(bilingualItems());
    expect(report.items.map((i) => [i.slug, i.status, i.problems])).toEqual(report.items.map((i) => [i.slug, "passed", []]));
    for (const item of report.items) expect(item.warnings.filter((w) => w.startsWith("languages: ")), item.slug).toEqual([expect.stringMatching(/^languages: en \d+ words, hi-Latn \d+ words$/)]);
  });

  it("refuses a missing, cut-short, untranslated or number-changed Hinglish, and a link to an unknown host, naming the path", async () => {
    const report = await upload(Object.values(LANGUAGE_FAULTS).map((f) => f.item));
    for (const fault of Object.values(LANGUAGE_FAULTS)) {
      const item = bySlug(report, fault.item.slug);
      expect(item.status, fault.item.slug).toBe("failed");
      expect(item.problems, fault.item.slug).toContainEqual({ gate: "language", message: fault.error });
    }
    // Without the manifest's languages, English alone passes, and says so.
    const alone = await upload([englishDsa], MANIFEST);
    expect(alone.items[0]).toMatchObject({ status: "passed", problems: [] });
    expect(alone.items[0]!.warnings).toContain("only English: Learn shows English to every learner");
  });

  it("takes a field kept in English on purpose (keep_base), and says so in the languages line", async () => {
    const report = await upload([KEPT]);
    expect(report.items[0]).toMatchObject({ status: "passed", problems: [] });
    expect(report.items[0]!.warnings.filter((w) => w.startsWith("languages: "))).toEqual([expect.stringMatching(/^languages: en \d+ words, hi-Latn \d+ words \(statement kept in English\)$/)]);
    // Only for the fields it names: a copied hint is still not translated.
    const hint = "Walk the list once, from the first value to the last, and add each value to a running total as you go.";
    const hi = KEPT.translations["hi-Latn"];
    const refused = await upload([{ ...KEPT, hints: [hint, ...KEPT.hints.slice(1)], translations: { "hi-Latn": { ...hi, hints: [hint, ...hi.hints.slice(1)] } } }]);
    expect(refused.items[0]!.problems).toEqual([{ gate: "language", message: "translations.hi-Latn.hints[0]: not translated: 100% the same words as the item's text" }]);
  });

  it("checks for duplicates in each language, against the site and the rest of the bundle", async () => {
    await publish(await upload([bilingualDsa()]));
    // Its own English, the site's Hinglish.
    const report = await upload([TWIN]);
    expect(bySlug(report, TWIN.slug)).toMatchObject({ status: "failed", problems: [{ gate: "duplicate", message: "translations.hi-Latn: the text is 100% the same as the site's problem list-total in Hinglish: a copy is not taken" }] });
  });

  it("checks two items of one bundle in each language", async () => {
    const twins = await upload([bilingualDsa(), TWIN]);
    expect(twins.items.map((i) => [i.slug, i.status])).toEqual([
      ["list-total", "passed"],
      [TWIN.slug, "failed"],
    ]);
    expect(bySlug(twins, TWIN.slug).problems).toEqual([{ gate: "duplicate", message: "translations.hi-Latn: the text is 100% the same as item 1 (list-total) in Hinglish: a copy is not taken" }]);
  });
});

describe("a later version of a live item with fewer languages (F1-A2)", () => {
  const v2 = (statement: string) => ({ ...englishDsa, version: 2, statement });

  it("takes a small change without the new language, with a warning, and refuses a larger one", async () => {
    await publish(await upload([englishDsa], MANIFEST));
    const typo = await upload([v2(englishDsa.statement.replace("Print their total.", "Print the total."))]);
    expect(typo.items[0]).toMatchObject({ status: "passed", problems: [] });
    expect(typo.items[0]!.warnings).toContain("translations.hi-Latn missing: add Hinglish in the next version (the live version 1 has none, and this one changes its text by less than 20%)");
    const rewrite = await upload([v2(RAVI)]);
    expect(rewrite.items[0]).toMatchObject({ status: "failed" });
    expect(rewrite.items[0]!.problems).toContainEqual({ gate: "language", message: "translations.hi-Latn missing: the text changed by more than 20% since the live version 1, so this version needs Hinglish too" });
  });

  it("takes a one-word fix to a short one-language MCQ with a warning, not an error", async () => {
    const { translations: _, ...englishMcq } = bilingualMcq();
    await publish(await upload([englishMcq], MANIFEST));
    const fix = await upload([{ ...englishMcq, version: 2, stem: englishMcq.stem.replace("A stall has", "A shop has") }]);
    expect(fix.items[0]).toMatchObject({ status: "passed", problems: [] });
    expect(fix.items[0]!.warnings).toContain("translations.hi-Latn missing: add Hinglish in the next version (the live version 1 has none, and this one changes its text by less than 20%)");
  });

  it("does not take a later version of a live bilingual item for a copy of itself", async () => {
    await publish(await upload([bilingualDsa()]));
    const next = await upload([{ ...bilingualDsa(), version: 2, statement: bilingualDsa().statement.replace("Print their total.", "Print the total.") }]);
    expect(next.items[0]).toMatchObject({ status: "passed", problems: [] });
    expect(next.items[0]!.warnings.filter((w) => /the text is \d+% /.test(w))).toEqual([]);
  });

  it("keeps a language the live version has, whatever the manifest says", async () => {
    await publish(await upload([bilingualDsa()]));
    const dropped = await upload([{ ...englishDsa, version: 2 }], MANIFEST);
    expect(dropped.items[0]!.problems).toContainEqual({ gate: "language", message: "translations.hi-Latn missing: the live version 1 has Hinglish; keep it in every later version" });
  });
});

// --- the offline validator --------------------------------------------------------------------------

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const SCRIPT = join(ROOT, "scripts", "content-validate.mjs");

function folder(files: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), "content-language-"));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(dir, dirname(path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return dir;
}

/** Gate 2 as the upload runs it, on the folder zipped: its own reading of `$file` (and so its sources). */
function online(files: Record<string, string>) {
  const bundle = readBundle(zipSync(Object.fromEntries(Object.entries(files).map(([p, t]) => [p, strToU8(t)]))));
  const languages = manifestLanguages(bundle.manifest);
  return new Map(
    bundle.items.map((b) => {
      const type = contentTypeOf(b.item)!;
      const schema = schemaProblems(type, b.item);
      if (schema.length > 0) return [b.file, { errors: schema, warnings: [] as readonly string[] }];
      const r = ruleGates(type, b.item, { assets: bundle.assets, file: b.file, languages, sources: b.sources ?? [] });
      return [b.file, { errors: r.errors.map((e) => e.message), warnings: r.warnings }];
    }),
  );
}

/** Gate 11, which is the bundle's: these fault items share their English on purpose. */
const notDuplicate = (m: string) => !/the text is \d+% (the same as|like) /.test(m);

describe("the offline validator", () => {
  it("prints the upload's problems for each item of the bilingual bundle and its faults", () => {
    const files = bilingualFolder({ faults: true });
    const run = spawnSync(process.execPath, [SCRIPT, folder(files), "--no-run", "--json"], { cwd: ROOT, encoding: "utf8", timeout: 120_000 });
    const report = JSON.parse(run.stdout) as { global: string[]; items: { path: string; slug: string; errors: string[]; warnings: string[] }[] };
    expect(report.global).toEqual([]);
    const want = online(files);
    expect(report.items.map((i) => i.path).sort()).toEqual([...want.keys()].sort());
    for (const item of report.items) {
      expect(item.errors.filter(notDuplicate), item.path).toEqual(want.get(item.path)!.errors);
      expect(item.warnings.filter(notDuplicate), item.path).toEqual(want.get(item.path)!.warnings);
    }
    const errors = Object.fromEntries(report.items.map((i) => [i.path, i.errors]));
    for (const [name, fault] of Object.entries(LANGUAGE_FAULTS)) expect(errors[`faults/${name}/item.json`], name).toContain(fault.error);
    for (const good of ["dsa/list-total/item.json", "sql/sql-customer-totals/item.json", "aptitude/apt-quant-two-numbers/item.json", "lessons/os-what-a-process-is/item.json"]) expect(errors[good], good).toEqual([]);
    expect(run.status).toBe(1);
  });

  it("checks two items of one folder for duplicates in each language, as the upload does", () => {
    const files = {
      "manifest.json": JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: BILINGUAL_MANIFEST }),
      "dsa/list-total/item.json": JSON.stringify(bilingualDsa()),
      "dsa/coins-in-the-jar/item.json": JSON.stringify(TWIN),
    };
    const run = spawnSync(process.execPath, [SCRIPT, folder(files), "--no-run", "--json"], { cwd: ROOT, encoding: "utf8", timeout: 120_000 });
    const report = JSON.parse(run.stdout) as { items: { slug: string; errors: string[] }[] };
    expect(report.items.map((i) => [i.slug, i.errors])).toEqual([
      [TWIN.slug, []],
      ["list-total", ["translations.hi-Latn: the text is 100% the same as coins-in-the-jar (dsa/coins-in-the-jar/item.json) in Hinglish: a copy is not taken"]],
    ]);
  });

  it("prints the fields a translation keeps in English on purpose (keep_base) as a note, and passes them as the upload does", () => {
    const files = {
      "manifest.json": JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: BILINGUAL_MANIFEST }),
      "dsa/list-total/item.json": JSON.stringify(KEPT),
    };
    const dir = folder(files);
    const text = spawnSync(process.execPath, [SCRIPT, dir, "--no-run"], { cwd: ROOT, encoding: "utf8", timeout: 120_000 });
    expect(text.status, text.stderr).toBe(0);
    const note = "translations.hi-Latn keeps statement in English on purpose (keep_base): L8 (not translated) does not hold it, and Learn shows the item's English text for it";
    expect(text.stdout).toContain(`PASS dsa-problem list-total`);
    expect(text.stdout).toContain(`  note: ${note}`);
    const json = spawnSync(process.execPath, [SCRIPT, dir, "--no-run", "--json"], { cwd: ROOT, encoding: "utf8", timeout: 120_000 });
    const report = JSON.parse(json.stdout) as { items: { errors: string[]; warnings: string[]; notes?: string[] }[] };
    expect(report.items[0]).toMatchObject({ errors: [], notes: [note] });
    expect(report.items[0]!.warnings).toEqual(online(files).get("dsa/list-total/item.json")!.warnings);
    // Without it, the same copy is not translated.
    const copy = { ...KEPT, translations: { "hi-Latn": { ...KEPT.translations["hi-Latn"], keep_base: undefined } } };
    const refused = spawnSync(process.execPath, [SCRIPT, folder({ ...files, "dsa/list-total/item.json": JSON.stringify(copy) }), "--no-run", "--json"], { cwd: ROOT, encoding: "utf8", timeout: 120_000 });
    expect((JSON.parse(refused.stdout) as { items: { errors: string[]; notes?: string[] }[] }).items[0]).toEqual(
      expect.objectContaining({ errors: ["translations.hi-Latn.statement: not translated: 100% the same words as the item's text"] }),
    );
    expect(refused.status).toBe(1);
  });

  it("warns, online and offline, when the English and Hinglish files are swapped", () => {
    const files = bilingualFolder({ swap: true });
    const run = spawnSync(process.execPath, [SCRIPT, folder(files), "--no-run", "--json"], { cwd: ROOT, encoding: "utf8", timeout: 120_000 });
    const report = JSON.parse(run.stdout) as { items: { path: string; warnings: string[] }[] };
    const dsa = report.items.find((i) => i.path === "dsa/list-total/item.json")!;
    // editorial.md says no language by its name: only the base's file is named wrong.
    const swapped = ["editorial: editorial.hg.md is named for Hinglish but holds the English text: are two files swapped?"];
    expect(dsa.warnings).toEqual(expect.arrayContaining(swapped));
    expect(online(files).get("dsa/list-total/item.json")!.warnings).toEqual(expect.arrayContaining(swapped));
    expect(run.status).toBe(0);
  });
});
