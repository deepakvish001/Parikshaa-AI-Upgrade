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
import { orgId, questionId, type CodeQuestion, type McqQuestion } from "@parikshaa/core";
import { pgliteExecutor, practiceStaff, PracticeStore, PrepStore, type IdentityStore, type ProblemTextOverlay } from "@parikshaa/store";
import { contentTypeOf, manifestLanguages, readBundle, schemaProblems } from "./content-bundle.js";
import { ruleGates } from "./content-rules.js";
import type { ContentUploads } from "./content-uploads.js";
import { BILINGUAL_MANIFEST, bilingualDsa, bilingualFolder, bilingualItems, bilingualMcq, LANGUAGE_FAULTS } from "./testing/bilingual-fixtures.js";
import { bundleJson, fakeRunner, MANIFEST, SUM } from "./testing/content-fixtures.js";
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

/**
 * The learner routes in a reading language (plan P21, NEXT-UI slice H4; F1 §3.7, F1-A8), through the HTTP API as
 * `parikshaa_app`, so row-level security is live: without `textLang` every response is byte for byte what it was; with
 * it, the Hinglish where a row has it and English where it has not, each saying which it served; and every lock holds
 * in both languages, the Hinglish never reaching a learner where the English would not.
 */
describe("the learner routes in a reading language", () => {
  const ORG = orgId("org-a");
  const L = "/practice/learn";
  const sum: CodeQuestion = {
    id: questionId("q-sum"),
    kind: "code",
    stem: "Print the sum of the numbers.",
    maxScore: 1,
    rubric: [],
    language: "python",
    inputFormat: "n, then n numbers.",
    outputFormat: "Their sum.",
    constraints: "1 <= n <= 100",
    tests: [
      { id: "samples-1", input: "2\n2 3\n", expected: "5\n", hidden: false, weight: 1, explanation: "Two and three make five." },
      { id: "hidden-1", input: "2\n40 2\n", expected: "42\n", hidden: true, weight: 1 },
    ],
  };
  const fifo: McqQuestion = { id: questionId("q-fifo"), kind: "mcq", stem: "Which one is first in, first out?", maxScore: 1, rubric: [], options: ["Stack", "Queue"], correctIndex: 1 };
  const SUM_HG: ProblemTextOverlay = {
    title: "Numbers ka jod",
    stem: "Saare numbers ka jod print karo.",
    inputFormat: "n, phir n numbers.",
    outputFormat: "Unka jod.",
    constraints: "1 <= n <= 100 (wahi)",
    editorial: "Ek loop se jod lo: HINGLISH-EDITORIAL.",
    hint: "Total rakho.",
    // A hidden test's explanation, as no write through the store could put it (checkFit): it must still never show.
    tests: { "samples-1": "Do aur teen milkar paanch.", "hidden-1": "CHHUPA-HUA-JAWAB" },
  };
  const FIFO_HG: ProblemTextOverlay = { title: "FIFO kaun", stem: "Pehle aaya, pehle gaya: kaun?", options: ["Stack", "Queue (line)"], editorial: "Queue FIFO hai.", hint: "" };

  let learner: string;
  let store: PracticeStore;

  /** A row's texts in other languages, put in place as publishing puts them (its updated_at moves with them). */
  async function translate(table: "practice_problems" | "prep_lessons" | "prep_tracks", slug: string, translations: object) {
    await db.exec(`RESET ROLE`);
    await pgliteExecutor(db).query(`UPDATE ${table} SET translations = $2::jsonb, updated_at = now() WHERE slug = $1`, [slug, JSON.stringify(translations)]);
    await db.exec(`SET ROLE parikshaa_app`);
  }
  async function translateModule(title: string, translations: object) {
    await db.exec(`RESET ROLE`);
    await pgliteExecutor(db).query(`UPDATE prep_modules SET translations = $2::jsonb WHERE title = $1`, [title, JSON.stringify(translations)]);
    await db.exec(`SET ROLE parikshaa_app`);
  }
  async function translateAll() {
    await translate("practice_problems", "sum-of-numbers", { "hi-Latn": SUM_HG });
    await translate("practice_problems", "which-is-fifo", { "hi-Latn": FIFO_HG });
    await translate("practice_problems", "draft-sum", { "hi-Latn": { ...SUM_HG, title: "Draft ka jod" } });
    await translate("prep_lessons", "queues", { "hi-Latn": { title: "Queues (Hinglish)", body: "Queue me pehle aaya, pehle gaya." } });
    await translate("prep_lessons", "heaps", { "hi-Latn": { title: "Heaps (Hinglish)", body: "HEAP-KA-BODY" } });
    await translate("prep_tracks", "dsa", { "hi-Latn": { title: "DSA (Hinglish)", description: "Sab kuch, Hinglish me." } });
    await translateModule("Basics", { "hi-Latn": { title: "Shuruaat" } });
  }
  const get = (url: string, token: string | null = learner) => app.inject({ method: "GET", url, headers: token === null ? {} : bearer(token) });
  async function json(url: string, token: string | null = learner) {
    const res = await get(url, token);
    expect(res.statusCode, res.payload).toBe(200);
    return res.json();
  }
  async function submit(answer: string) {
    const res = await app.inject({ method: "POST", url: `${L}/problems/sum-of-numbers/submit`, headers: bearer(learner), payload: { answer, language: "python" } });
    expect(res.statusCode, res.payload).toBe(200);
  }
  const quiz = (payload: object, slug = "queues") => app.inject({ method: "POST", url: `${L}/lessons/${slug}/quiz`, headers: bearer(learner), payload });

  beforeEach(async () => {
    store = new PracticeStore(pgliteExecutor(db));
    const prep = new PrepStore(pgliteExecutor(db));
    const problem = (slug: string, title: string, question: CodeQuestion | McqQuestion, position: number, published = true) =>
      store.addProblem(ORG, { slug, title, question, difficulty: "easy", tags: ["basics"], editorial: `${title}: the English editorial.`, hint: "Keep a total.", fromBank: null, position, published });
    const sumOf = await problem("sum-of-numbers", "Sum of numbers", sum, 1);
    const english = await problem("english-only", "English only", sum, 2);
    const fifoQ = await problem("which-is-fifo", "Which is FIFO", fifo, 3);
    await problem("draft-sum", "Draft sum", sum, 4, false);
    const queues = await prep.saveLesson(ORG, null, { slug: "queues", title: "Queues", body: "A queue is first in, first out.", videoUrl: "", estMinutes: 10, published: true });
    const heaps = await prep.saveLesson(ORG, null, { slug: "heaps", title: "Heaps", body: "HEAP-BODY in English.", videoUrl: "", estMinutes: 20, published: true });
    await prep.setLessonQuiz(ORG, queues!.id, [fifoQ.id]);
    await prep.setLessonQuiz(ORG, heaps!.id, [fifoQ.id]);
    await prep.saveTrack(ORG, null, {
      slug: "dsa",
      title: "DSA",
      description: "Everything.",
      position: 0,
      published: true,
      modules: [
        { title: "Basics", items: [{ lessonId: queues!.id }, { problemId: sumOf.id }, { problemId: english.id }] },
        { title: "Heaps", items: [{ lessonId: heaps!.id }] },
      ],
    });
    // Plus on, one free module: the Heaps lesson needs Plus.
    const plus = await app.inject({ method: "PUT", url: "/practice-admin/plus", headers: bearer(owner), payload: { plusEnabled: true, freeModules: 1 } });
    expect(plus.statusCode, plus.payload).toBe(200);
    const signup = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: "Asha", email: "asha@example.com", password: "a long enough password" } });
    expect(signup.statusCode, signup.payload).toBe(201);
    learner = signup.json().token;
  });

  it("answers without textLang byte for byte as before the Hinglish was there, and names no language", async () => {
    const urls = [`${L}/problems`, `${L}/problems/sum-of-numbers`, `${L}/lessons/queues`, `${L}/lessons/heaps`, `${L}/tracks`, `${L}/tracks/dsa`];
    const before = await Promise.all(urls.map(async (u) => (await get(u)).payload));
    const quizBefore = (await quiz({ answers: { "which-is-fifo": "0" } })).payload;
    await translateAll();
    const after = await Promise.all(urls.map(async (u) => (await get(u)).payload));
    expect(after).toEqual(before);
    for (const body of after) expect(body).not.toMatch(/textLanguage|Hinglish|Shuruaat|jod/);
    expect((await quiz({ answers: { "which-is-fifo": "0" } })).payload).toBe(quizBefore);
  });

  it("serves the Hinglish where a problem has it, with its languages, and the same code, examples and answers", async () => {
    await translateAll();
    const english = await json(`${L}/problems/sum-of-numbers?textLang=en`);
    const hg = await json(`${L}/problems/sum-of-numbers?textLang=hi-Latn`);
    expect(english).toMatchObject({ title: "Sum of numbers", textLanguage: "en", textLanguages: ["en", "hi-Latn"] });
    expect(hg).toMatchObject({
      title: "Numbers ka jod",
      textLanguage: "hi-Latn",
      textLanguages: ["en", "hi-Latn"],
      question: {
        stem: "Saare numbers ka jod print karo.",
        inputFormat: "n, phir n numbers.",
        outputFormat: "Unka jod.",
        constraints: "1 <= n <= 100 (wahi)",
        samples: [{ input: "2\n2 3\n", output: "5\n", explanation: "Do aur teen milkar paanch." }],
      },
    });
    // Everything but the words is the English's.
    const words = (v: { question: Record<string, unknown> }) => ({
      ...v,
      title: "",
      textLanguage: "",
      // The hints are words too (TP1: served on the page in the language read).
      hints: [],
      question: { ...v.question, stem: "", inputFormat: "", outputFormat: "", constraints: "", samples: (v.question["samples"] as { explanation: string }[]).map((x) => ({ ...x, explanation: "" })) },
    });
    expect(words(hg)).toEqual(words(english));
    // Without textLang, the English as it is.
    const { textLanguage: _served, textLanguages: _has, ...plain } = english;
    expect(await json(`${L}/problems/sum-of-numbers`)).toEqual(plain);
    const raw = (await get(`${L}/problems/sum-of-numbers?textLang=hi-Latn`)).payload;
    // The hidden test's explanation, input and output, as they would stand in the JSON (a bare "42" can be in an id).
    for (const secret of ["CHHUPA-HUA-JAWAB", "40 2", String.raw`"42\n"`]) expect(raw).not.toContain(secret);
  });

  it("falls back to English, saying so, where a problem has no Hinglish", async () => {
    await translateAll();
    expect(await json(`${L}/problems/english-only?textLang=hi-Latn`)).toMatchObject({ title: "English only", textLanguage: "en", textLanguages: ["en"], question: { stem: "Print the sum of the numbers." } });
    // A problem that is not published is not found, in any language.
    expect((await get(`${L}/problems/draft-sum?textLang=hi-Latn`)).statusCode).toBe(404);
  });

  it("keeps the editorial shut in both languages until solved or tried three times, and during a running contest", async () => {
    await translateAll();
    for (const lang of ["en", "hi-Latn"]) {
      const shut = await get(`${L}/problems/sum-of-numbers?textLang=${lang}`);
      expect(shut.json()).toMatchObject({ editorial: null, editorialLocked: true });
      expect(shut.payload).not.toMatch(/HINGLISH-EDITORIAL|the English editorial/);
    }
    for (let i = 0; i < 2; i++) await submit("not a program");
    expect((await json(`${L}/problems/sum-of-numbers?textLang=hi-Latn`)).editorial).toBeNull();
    await submit("still not a program");
    // Three wrong: open, in the language asked for.
    expect(await json(`${L}/problems/sum-of-numbers?textLang=hi-Latn`)).toMatchObject({ editorial: "Ek loop se jod lo: HINGLISH-EDITORIAL.", editorialLocked: false });
    await submit(SUM.python);
    expect((await json(`${L}/problems/sum-of-numbers?textLang=en`)).editorial).toBe("Sum of numbers: the English editorial.");
    // Opened from a running contest that includes it: shut again, in both.
    const at = Date.now();
    const id = (await store.problemBySlug(practiceStaff(ORG), "sum-of-numbers"))!.id;
    const contest = await app.inject({
      method: "POST",
      url: "/practice-admin/contests",
      headers: bearer(owner),
      payload: { title: "Weekly", slug: "weekly", description: "", startsAt: new Date(at - 3_600_000).toISOString(), endsAt: new Date(at + 3_600_000).toISOString(), problemIds: [id] },
    });
    expect(contest.statusCode, contest.payload).toBe(201);
    for (const lang of ["en", "hi-Latn"]) {
      const running = await get(`${L}/problems/sum-of-numbers?contest=weekly&textLang=${lang}`);
      expect(running.json()).toMatchObject({ editorial: null, contest: { slug: "weekly" } });
      expect(running.payload).not.toMatch(/HINGLISH-EDITORIAL|the English editorial/);
    }
  });

  it("serves a lesson and its quiz in Hinglish, blanks one that needs Plus in both languages, and grades by position", async () => {
    await translateAll();
    expect(await json(`${L}/lessons/queues?textLang=hi-Latn`)).toMatchObject({
      title: "Queues (Hinglish)",
      body: "Queue me pehle aaya, pehle gaya.",
      locked: false,
      textLanguage: "hi-Latn",
      textLanguages: ["en", "hi-Latn"],
      quiz: [{ slug: "which-is-fifo", title: "FIFO kaun", question: { stem: "Pehle aaya, pehle gaya: kaun?", options: ["Stack", "Queue (line)"] } }],
    });
    for (const lang of ["en", "hi-Latn"]) {
      const paid = await get(`${L}/lessons/heaps?textLang=${lang}`);
      expect(paid.json()).toMatchObject({ locked: true, body: "", quiz: [], textLanguage: lang });
      expect(paid.payload).not.toMatch(/HEAP-KA-BODY|HEAP-BODY|Queue \(line\)/);
      expect((await quiz({ answers: { "which-is-fifo": "1" }, textLang: lang }, "heaps")).statusCode).toBe(402);
    }
    // The key is a position: the same answer is right in both languages; the right answer and explanation come back in the one asked for.
    expect((await quiz({ answers: { "which-is-fifo": "1" }, textLang: "hi-Latn" })).json()).toMatchObject({
      score: 1,
      total: 1,
      results: [{ slug: "which-is-fifo", right: true, answer: "Queue (line)", explanation: "Queue FIFO hai." }],
    });
    expect((await quiz({ answers: { "which-is-fifo": "0" }, textLang: "en" })).json()).toMatchObject({
      score: 0,
      results: [{ right: false, answer: "Queue", explanation: "Which is FIFO: the English editorial." }],
    });
  });

  it("gives the list's and the tracks' titles in Hinglish where they have one, and reads them again when they change", async () => {
    await translateAll();
    const list = (await json(`${L}/problems?textLang=hi-Latn`)).problems as { slug: string; title: string; textLanguages: string[] }[];
    expect(list.map((p) => [p.slug, p.title, p.textLanguages])).toEqual([
      ["sum-of-numbers", "Numbers ka jod", ["en", "hi-Latn"]],
      ["english-only", "English only", ["en"]],
      ["which-is-fifo", "FIFO kaun", ["en", "hi-Latn"]],
    ]);
    expect(await json(`${L}/tracks?textLang=hi-Latn`)).toEqual({
      tracks: [{ slug: "dsa", title: "DSA (Hinglish)", description: "Sab kuch, Hinglish me.", modules: 2, items: 4, done: 0, progress: { done: 0, total: 4 }, textLanguage: "hi-Latn", textLanguages: ["en", "hi-Latn"] }],
    });
    const track = await json(`${L}/tracks/dsa?textLang=hi-Latn`);
    expect(track).toMatchObject({ title: "DSA (Hinglish)", textLanguage: "hi-Latn" });
    expect(track.modules.map((m: { title: string; items: { title: string; locked: boolean }[] }) => [m.title, m.items.map((i) => [i.title, i.locked])])).toEqual([
      [
        "Shuruaat",
        [
          ["Queues (Hinglish)", false],
          ["Numbers ka jod", false],
          ["English only", false],
        ],
      ],
      ["Heaps", [["Heaps (Hinglish)", true]]],
    ]);
    // A new Hinglish title is read at the next request, not kept stale.
    await translate("practice_problems", "sum-of-numbers", { "hi-Latn": { ...SUM_HG, title: "Sab numbers ka jod" } });
    expect(((await json(`${L}/problems?textLang=hi-Latn`)).problems as { title: string }[])[0]!.title).toBe("Sab numbers ka jod");
    expect((await json(`${L}/tracks/dsa?textLang=hi-Latn`)).modules[0].items[1].title).toBe("Sab numbers ka jod");
    // Signed out, the same.
    expect(((await json(`${L}/problems?textLang=hi-Latn`, null)).problems as { title: string }[])[0]!.title).toBe("Sab numbers ka jod");
  });

  it("gives the author's first hint in the reading language, free while the AI is coming soon, and keeps it as given", async () => {
    await translateAll();
    // A server as every server is: the AI coming soon, the author's own first hint the tutor's one answer.
    await app.close();
    ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, tutorSoon: true }));
    const hint = async (slug: string, body: object, token = learner) => {
      const res = await app.inject({ method: "POST", url: `${L}/problems/${slug}/tutor/hint`, headers: bearer(token), payload: { replyIn: "en", ...body } });
      expect(res.statusCode, res.payload).toBe(200);
      return res.json() as { hintLevel: number; answer: string; credits: number };
    };
    const balance = async () => (await json(`${L}/credits`)).balance as number;
    const before = await balance();
    expect(await hint("sum-of-numbers", { textLang: "hi-Latn" })).toMatchObject({ hintLevel: 1, answer: "Total rakho.", credits: 0 });
    // What the learner read is what the history keeps.
    expect((await json(`${L}/problems/sum-of-numbers/tutor`)).entries).toMatchObject([{ mode: "hint", hintLevel: 1, answer: "Total rakho.", credits: 0 }]);
    // The next one needs the AI, in any language.
    const second = await app.inject({ method: "POST", url: `${L}/problems/sum-of-numbers/tutor/hint`, headers: bearer(learner), payload: { replyIn: "en", textLang: "hi-Latn" } });
    expect([second.statusCode, second.json().error]).toEqual([403, "coming_soon"]);
    // English when asked for; the English where the Hinglish has no hint, or the problem has no Hinglish.
    expect(await hint("english-only", { textLang: "en" })).toMatchObject({ hintLevel: 1, answer: "Keep a total.", credits: 0 });
    expect(await hint("which-is-fifo", { textLang: "hi-Latn" })).toMatchObject({ hintLevel: 1, answer: "Keep a total.", credits: 0 });
    expect(await balance()).toBe(before);
    // Without textLang, as before: the author's hint as written, though the problem has a Hinglish one.
    const other = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: "Ravi", email: "ravi@example.com", password: "a long enough password" } });
    expect(other.statusCode, other.payload).toBe(201);
    expect(await hint("sum-of-numbers", {}, other.json().token)).toMatchObject({ hintLevel: 1, answer: "Keep a total.", credits: 0 });
  });

  it("refuses a reading language Learn has not got with 400", async () => {
    for (const url of [`${L}/problems?textLang=hi`, `${L}/problems/sum-of-numbers?textLang=fr`, `${L}/lessons/queues?textLang=HI-LATN`, `${L}/tracks?textLang=`, `${L}/tracks/dsa?textLang=hinglish`]) {
      expect((await get(url)).statusCode, url).toBe(400);
    }
    expect((await quiz({ answers: {}, textLang: "hi" })).statusCode).toBe(400);
    const hint = await app.inject({ method: "POST", url: `${L}/problems/sum-of-numbers/tutor/hint`, headers: bearer(learner), payload: { replyIn: "en", textLang: "hi" } });
    expect(hint.statusCode).toBe(400);
  });
});
