import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync, type Zippable } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { ContentStore, pgliteExecutor, practiceStaff, PracticeStore, type IdentityStore } from "@parikshaa/store";
import { checkpointSlugs, readBundle } from "./content-bundle.js";
import { NOT_CHECKED } from "./content-gates.js";
import { countWords } from "./content-rules.js";
import { GATES_REUSED, gateWarning, INTAKE_LIMITS, type ContentUploads } from "./content-uploads.js";
import { TWO_FACTOR_MESSAGE } from "./staff-auth.js";
import { bundleJson, dsaItem, fakeRunner, lessonItem, MANIFEST, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { BILINGUAL_MANIFEST, bilingualDsa, bilingualItems, bilingualLesson } from "./testing/bilingual-fixtures.js";
import { DSA_CP_TRACK, DSA_CP_TRACK_V11, FIGURE_FILES, MANIFEST_CHECKPOINTS, pictureMcq } from "./testing/content-v11-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, PASSWORD, signIn, wire } from "./testing/harness.js";

/**
 * The console's bulk content upload, through the API (row 141 part B): a
 * bundle in, gates 1–2 at once and the runner's after, drafts that Learn does
 * not show, Publish, and the version rule across uploads. The runner is the
 * fixtures' fake.
 */

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;
let viewer: string;
let identity: IdentityStore;
let org: OrgId;
/** The runner's fake, with every request it was sent. */
let fake: ReturnType<typeof fakeRunner>;

const call = (method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) =>
  app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
const send = (token: string, text: string, name = "bundle.json") => call("POST", token, "/practice-admin/content/uploads", { name, file: Buffer.from(text).toString("base64") });
/** Upload a bundle and wait for the runner's gates. */
async function upload(items: readonly unknown[], manifest: Record<string, unknown> = MANIFEST) {
  const res = await send(owner, bundleJson(items, manifest));
  expect(res.statusCode, res.payload).toBe(201);
  await uploads.idle("org-a" as never);
  const done = await call("GET", owner, `/practice-admin/content/uploads/${res.json().id}`);
  return done.json();
}
const statuses = (u: { items: { slug: string; status: string }[] }) => u.items.map((i) => [i.slug, i.status]);

beforeEach(async () => {
  db = await freshDatabase();
  fake = fakeRunner();
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fake.run } }));
  org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await addStaff(identity, org, "viewer@parikshaa.test", "viewer");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  // Publishing Learn content needs two-step sign-in (D32).
  await enrolTotp(app, owner);
  viewer = await signIn(app, "viewer@parikshaa.test");
  expect((await call("PUT", owner, "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true })).statusCode).toBe(200);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a bulk upload", () => {
  it("checks every item, keeps those that pass as drafts Learn does not show, and publishes them on a reviewer's word", async () => {
    const first = await send(owner, bundleJson([dsaItem(), sqlItem(), mcqItem(), lessonItem()]));
    expect(first.statusCode, first.payload).toBe(201);
    expect(first.json()).toMatchObject({ bundleId: "content-tests-01", state: "checking", counts: { total: 4, failed: 0, passed: 0 }, problems: [] });
    await uploads.idle("org-a" as never);
    const done = (await call("GET", owner, `/practice-admin/content/uploads/${first.json().id}`)).json();
    expect(done).toMatchObject({ state: "done", counts: { passed: 4, failed: 0 }, published: 0, createdBy: { name: "Asha Rao" } });
    expect(done.items[0]).toMatchObject({ slug: "list-total", type: "dsa-problem", status: "passed", current: { version: 1, state: "draft", publishedVersion: null } });
    expect(done.items[0].warnings).toEqual(expect.arrayContaining([expect.stringContaining("mutation")]));
    expect((await call("GET", owner, "/practice-admin/content/uploads")).json().uploads).toHaveLength(1);

    // A draft is not on Learn.
    expect((await call("GET", null, "/practice/learn/problems/list-total")).statusCode).toBe(404);
    expect((await call("GET", null, "/practice/learn/lessons/os-what-a-process-is")).statusCode).toBe(404);

    expect((await call("POST", viewer, "/practice-admin/content/publish", { upload: done.id })).statusCode).toBe(403);
    const published = await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    expect(published.statusCode, published.payload).toBe(200);
    expect(published.json()).toEqual({
      published: [
        { namespace: "problem", slug: "list-total", version: 1 },
        { namespace: "problem", slug: "sql-customer-totals", version: 1 },
        { namespace: "problem", slug: "apt-quant-two-numbers", version: 1 },
        { namespace: "lesson", slug: "os-what-a-process-is", version: 1 },
      ],
      refused: [],
    });

    // On Learn now: the problems, the lesson, its quiz and hands-on task, and the track.
    const dsa = (await call("GET", null, "/practice/learn/problems/list-total")).json();
    expect(dsa).toMatchObject({ title: "Total of a list", difficulty: "easy" });
    expect(JSON.stringify(dsa)).not.toContain("random_large");
    const mcq = (await call("GET", null, "/practice/learn/problems/apt-quant-two-numbers")).json();
    expect(JSON.stringify(mcq)).toContain("12 mangoes");
    expect((await call("GET", null, "/practice/learn/problems/os-what-a-process-is-q1")).statusCode).toBe(200);
    expect((await call("GET", null, "/practice/learn/problems/os-what-a-process-is-add-two")).statusCode).toBe(200);
    const lesson = (await call("GET", null, "/practice/learn/lessons/os-what-a-process-is")).json();
    expect(JSON.stringify(lesson)).toContain("Why it matters");
    const track = (await call("GET", null, "/practice/learn/tracks/os-basics")).json();
    expect(track.title).toBe("Operating systems, the basics");
    expect(track.modules.map((m: { title: string; items: unknown[] }) => [m.title, m.items.length])).toEqual([
      ["Processes", 2],
      ["Memory", 0],
    ]);
    // Each item names its languages: none for the lesson, the hands-on task's own one.
    expect(track.modules[0].items.map((i: { slug: string; languages: string[] }) => [i.slug, i.languages])).toEqual([
      ["os-what-a-process-is", []],
      ["os-what-a-process-is-add-two", ["python"]],
    ]);

    const after = (await call("GET", owner, `/practice-admin/content/uploads/${done.id}`)).json();
    expect(after.published).toBe(4);
    expect(after.items[3].current).toMatchObject({ state: "published", publishedVersion: 1, publishedHash: after.items[3].hash });
    expect(JSON.stringify((await call("GET", owner, "/audit")).json().entries)).toContain("practice.content_published");
    // Publishing again changes nothing.
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json().refused).toHaveLength(4);
  });

  it("applies the version rule: the same content is skipped, other content needs a new version once published, and a new version replaces the live one only when published", async () => {
    const first = await upload([mcqItem()]);
    await call("POST", owner, "/practice-admin/content/publish", { upload: first.id });
    const live = (await call("GET", null, "/practice/learn/problems/apt-quant-two-numbers")).json();

    expect(statuses(await upload([mcqItem()]))).toEqual([["apt-quant-two-numbers", "skipped"]]);
    const changed = await upload([mcqItem({ title: "Two piles of ripe mangoes" })]);
    expect(changed.items[0]).toMatchObject({ status: "failed", problems: [{ gate: "version", message: expect.stringContaining("Raise the version to 2") }] });

    const second = await upload([mcqItem({ version: 2, title: "Two piles of ripe mangoes" })]);
    expect(statuses(second)).toEqual([["apt-quant-two-numbers", "passed"]]);
    expect(second.items[0].current).toMatchObject({ version: 2, state: "draft", publishedVersion: 1, publishedHash: first.items[0].hash });
    // Version 1 stays live until version 2 is published.
    expect((await call("GET", null, "/practice/learn/problems/apt-quant-two-numbers")).json().title).toBe("Two piles of mangoes");
    // The first upload cannot publish over the newer draft.
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: first.id })).json().refused[0].message).toMatch(/later upload/);
    const res = await call("POST", owner, "/practice-admin/content/publish", { upload: second.id, items: [{ namespace: "problem", slug: "apt-quant-two-numbers" }] });
    expect(res.json().published).toEqual([{ namespace: "problem", slug: "apt-quant-two-numbers", version: 2 }]);
    const now = (await call("GET", null, "/practice/learn/problems/apt-quant-two-numbers")).json();
    expect(now.title).toBe("Two piles of ripe mangoes");
    expect(now.slug).toBe(live.slug);
    // One problem, updated in place.
    expect((await call("GET", owner, "/practice-admin/problems")).json().problems.filter((p: { slug: string }) => p.slug === "apt-quant-two-numbers")).toHaveLength(1);
  });

  // Plan P09: the row says the language of the version that is live, and holds no texts in another language that a
  // version before had (slice H3 publishes the version's own).
  it("publishes each version in its own language with its texts in the others (plan H3), in place of those the version before had", async () => {
    const practice = new PracticeStore(pgliteExecutor(db));
    const language = async () => {
      const p = (await practice.problemBySlug(practiceStaff(org), "apt-quant-two-numbers", { withTranslations: true }))!;
      return [p.title, p.textLanguage, p.translations];
    };
    const hinglish = mcqItem({
      text_language: "hi-Latn",
      title: "Aam ke do dher",
      stem: "Ek thele par ek dher me {{a}} aam hain aur doosre me {{b}}. Kul kitne aam hain?",
      explanation: "### Samjho\n\nDo dher, ek total.\n\n### Plan\n\nDono dher jodo.\n\n### Hal\n\n{{a}} + {{b}} = {{s}}.\n\n### Jaancho\n\n{{s1}} aur {{s2}} ek aam se chhoote hain; {{s3}} guna karta hai.",
    });
    const first = await upload([hinglish]);
    expect(statuses(first), JSON.stringify(first.items[0].problems)).toEqual([["apt-quant-two-numbers", "passed"]]);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: first.id })).json().published).toHaveLength(1);
    expect(await language()).toEqual(["Aam ke do dher", "hi-Latn", {}]);

    // An English it never had (as a hand might write one); then version 2, in English with its Hinglish, is published over it.
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE practice_problems SET translations = $1 WHERE slug = 'apt-quant-two-numbers'`, [JSON.stringify({ en: { title: "Two piles of mangoes", stem: "Old.", editorial: "", hint: "" } })]);
    await db.exec(`SET ROLE parikshaa_app`);
    const { title, stem, options, explanation } = hinglish;
    const distractors = [{ option: 1, mistake: "ek aam do baar ginta hai" }, { option: 2, mistake: "ek aam chhod deta hai" }, { option: 3, mistake: "dono dher guna karta hai" }];
    const second = await upload([mcqItem({ version: 2, title: "Two piles of ripe mangoes", translations: { "hi-Latn": { title, stem, options, explanation, distractors } } })]);
    expect(statuses(second), JSON.stringify(second.items[0].problems)).toEqual([["apt-quant-two-numbers", "passed"]]);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: second.id })).json().published).toHaveLength(1);
    // Its Hinglish, the stem filled from the solver's values as the English is, the options in the same order.
    expect(await language()).toEqual([
      "Two piles of ripe mangoes",
      "en",
      { "hi-Latn": { title, stem: "Ek thele par ek dher me 12 aam hain aur doosre me 30. Kul kitne aam hain?", options: ["42", "43", "41", "360"], editorial: expect.stringContaining("12 + 30 = 42."), hint: "" } },
    ]);
  });

  it("publishes a bilingual bundle's Hinglish with every row (plan H3): each problem, the lesson, its quiz and hands-on problems, the track and its modules", async () => {
    const report = await upload(bilingualItems(), BILINGUAL_MANIFEST);
    expect(report.items.map((i: { slug: string; status: string; languages: string[] }) => [i.slug, i.status, i.languages])).toEqual(
      bilingualItems().map((i) => [i.slug, "passed", ["en", "hi-Latn"]]),
    );
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: report.id })).json()).toMatchObject({ refused: [] });
    await db.exec(`RESET ROLE`);
    const problems = (await db.query<{ slug: string; text_language: string; translations: Record<string, Record<string, unknown>> }>(`SELECT slug, text_language, translations FROM practice_problems ORDER BY slug`)).rows;
    const lessons = (await db.query<{ slug: string; translations: Record<string, { title: string; body: string }> }>(`SELECT slug, translations FROM prep_lessons`)).rows;
    const tracks = (await db.query<{ slug: string; translations: unknown }>(`SELECT slug, translations FROM prep_tracks ORDER BY slug`)).rows;
    const modules = (await db.query<{ title: string; translations: unknown }>(`SELECT title, translations FROM prep_modules ORDER BY title`)).rows;
    await db.exec(`SET ROLE parikshaa_app`);
    // Every problem, the lesson's quiz and hands-on problems too, in English with its Hinglish.
    expect(problems.map((p) => [p.slug, p.text_language, Object.keys(p.translations)])).toEqual(problems.map((p) => [p.slug, "en", ["hi-Latn"]]));
    expect(problems.map((p) => p.slug)).toEqual(expect.arrayContaining(["list-total", "os-what-a-process-is-q1", "os-what-a-process-is-q3", "os-what-a-process-is-add-two"]));
    const bySlug = (slug: string) => problems.find((p) => p.slug === slug)!.translations["hi-Latn"]!;
    expect(bySlug("list-total").title).toBe(bilingualDsa().translations["hi-Latn"].title);
    expect(bySlug("os-what-a-process-is-q2").title).toBe(`${bilingualLesson().translations["hi-Latn"].title}: sawaal 2`);
    expect(bySlug("os-what-a-process-is-add-two").title).toBe("Do numbers jodo");
    // Text only: no key, no test's input or output, no hidden test, nothing a learner does not read.
    expect(JSON.stringify(problems.map((p) => p.translations))).not.toMatch(/"(correctIndex|correct|expected|input|hidden|storedTests|weight|solution|tolerance)":/);
    expect(lessons).toEqual([{ slug: "os-what-a-process-is", translations: { "hi-Latn": { title: bilingualLesson().translations["hi-Latn"].title, body: expect.stringContaining("> [!SUMMARY]") } } }]);
    // The track the lesson is placed in, and its modules, from the manifest's Hinglish.
    expect(tracks).toEqual([{ slug: "dsa-cp", translations: { "hi-Latn": { title: "DSA + competitive programming", description: "Pehle program se contest ke sawaalon tak, C++ aur Java me." } } }]);
    expect(modules).toEqual([
      { title: "First program and first mistakes", translations: { "hi-Latn": { title: "Pehla program aur pehli galtiyan" } } },
      { title: "How to learn", translations: { "hi-Latn": { title: "Seekhna kaise hai" } } },
    ]);
  });

  // Review of lane 1A (3 Dec 2026): the S0-S5 manifests describe dsa-cp three ways (S0 and S1 as the site does, S2, S4
  // and S5 otherwise), so a later stage's publish gives the track's title in Hinglish but not its description.
  it("keeps a track's Hinglish description when a later bundle's manifest describes the track otherwise", async () => {
    const report = await upload(bilingualItems(), BILINGUAL_MANIFEST);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: report.id })).json()).toMatchObject({ refused: [] });
    const track = async () => {
      await db.exec(`RESET ROLE`);
      const rows = (await db.query<{ description: string; translations: unknown }>(`SELECT description, translations FROM prep_tracks WHERE slug = 'dsa-cp'`)).rows;
      await db.exec(`SET ROLE parikshaa_app`);
      return rows;
    };
    const first = [{ description: DSA_CP_TRACK.description, translations: { "hi-Latn": { title: DSA_CP_TRACK.title, description: DSA_CP_TRACK.translations["hi-Latn"].description } } }];
    expect(await track()).toEqual(first);

    // A later stage's bundle: the track described otherwise, with its own Hinglish; a new version of the lesson placed in it.
    const later = {
      ...DSA_CP_TRACK,
      description: "From your first program to contest-level problem solving, in C++ and Java.",
      translations: { "hi-Latn": { ...DSA_CP_TRACK.translations["hi-Latn"], description: "Pehle program se contest-level problem solving tak, C++ aur Java me." } },
    };
    const second = await upload([bilingualLesson({ version: 2, est_minutes: 25 })], { ...BILINGUAL_MANIFEST, bundle_id: "content-tests-bilingual-later", tracks: [...MANIFEST.tracks, later] });
    expect(statuses(second), JSON.stringify(second.items[0].problems)).toEqual([["os-what-a-process-is", "passed"]]);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: second.id })).json()).toMatchObject({ published: [{ slug: "os-what-a-process-is", version: 2 }], refused: [] });
    // The site keeps the first description, in English and in Hinglish: never the English one in the Hinglish's place.
    expect(await track()).toEqual(first);
  });

  it("takes a slug the site never had at version 2 as its first version, and publishes it as version 2", async () => {
    const first = await upload([mcqItem({ version: 2 })]);
    expect(statuses(first)).toEqual([["apt-quant-two-numbers", "passed"]]);
    expect(first.items[0].current).toMatchObject({ version: 2, state: "draft", publishedVersion: null });
    const res = await call("POST", owner, "/practice-admin/content/publish", { upload: first.id });
    expect(res.json()).toMatchObject({ published: [{ namespace: "problem", slug: "apt-quant-two-numbers", version: 2 }], refused: [] });
    expect((await call("GET", null, "/practice/learn/problems/apt-quant-two-numbers")).json().title).toBe("Two piles of mangoes");
    // Version 1 of it afterwards is older than the live one: refused.
    const older = await upload([mcqItem({ title: "Two piles of ripe mangoes" })]);
    expect(older.items[0]).toMatchObject({ status: "failed", problems: [{ gate: "version", message: expect.stringContaining("older") }] });
  });

  it("reports gate 1 and 2 problems at once, item by item, and sends only good items to the runner", async () => {
    const noEmpty = sqlItem().datasets.map((d) => (d.purpose === "empty" ? { ...d, purpose: "edge" } : d));
    const res = await send(owner, bundleJson([mcqItem({ correct: 7 }), mcqItem({ slug: "apt-copy" }), sqlItem({ datasets: noEmpty }), mcqItem({ slug: "apt-quant-two-numbers" })]));
    expect(res.statusCode).toBe(201);
    const items = res.json().items as { slug: string; status: string; problems: { gate: string; message: string }[] }[];
    expect(items.map((i) => [i.slug, i.status, i.problems.map((p) => p.gate)])).toEqual([
      ["apt-quant-two-numbers", "failed", ["schema"]],
      ["apt-copy", "failed", ["duplicate"]],
      ["sql-customer-totals", "failed", ["rules"]],
      ["apt-quant-two-numbers", "failed", ["duplicate"]],
    ]);
    expect(items[1]?.problems[0]?.message).toMatch(/same title as item 1/);
    expect(items[2]?.problems[0]?.message).toBe("datasets: no empty dataset");
  });

  it("refuses a second item at a position another item of the bundle holds in the same module", async () => {
    // A module is published in position order, so two items at one position would interleave their chapters.
    const res = await send(owner, bundleJson([lessonItem(), lessonItem({ slug: "os-a-second-look", title: "A second look at processes" }), dsaItem({ placement: [{ track: "os-basics", module: "Processes", position: 1 }] })]));
    expect(res.statusCode).toBe(201);
    const items = res.json().items as { slug: string; status: string; problems: { gate: string; message: string }[] }[];
    expect(items.map((i) => [i.slug, i.status === "failed"])).toEqual([
      ["os-what-a-process-is", false],
      ["os-a-second-look", true],
      [dsaItem().slug, false],
    ]);
    expect(items[1]?.problems).toEqual([{ gate: "rules", message: 'placement: position 0 of module "Processes" (track os-basics) is item 1\'s (os-what-a-process-is); give each item its own position' }]);
  });

  it("refuses a bundle that is not one, too big, or with a broken manifest, and a slug the site uses already", async () => {
    expect((await send(owner, "not json at all")).statusCode).toBe(422);
    const big = await call("POST", owner, "/practice-admin/content/uploads", { name: "big.zip", file: Buffer.alloc(20 * 1024 * 1024 + 1).toString("base64") });
    expect(big.statusCode).toBe(413);
    const broken = await send(owner, bundleJson([mcqItem()], { ...MANIFEST, originality: undefined } as never));
    expect(broken.json()).toMatchObject({ problems: [{ gate: "manifest", message: 'manifest: manifest: missing "originality"' }], counts: { failed: 1 } });
    expect((await call("POST", viewer, "/practice-admin/content/uploads", { name: "b.json", file: "e30=" })).statusCode).toBe(403);
    expect((await call("POST", owner, "/practice-admin/starter-packs/sql-starter")).statusCode).toBe(201);
    const taken = await send(owner, bundleJson([sqlItem({ slug: "duplicate-emails" })]));
    expect(taken.json().items[0].problems).toEqual([{ gate: "version", message: expect.stringContaining("not uploaded") }]);
  });

  it("refuses to publish an upload that does not exist, or an item it does not have", async () => {
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: "nope" })).statusCode).toBe(404);
    expect((await call("GET", owner, "/practice-admin/content/uploads/nope")).statusCode).toBe(404);
    const u = await upload([mcqItem()]);
    const res = await call("POST", owner, "/practice-admin/content/publish", { upload: u.id, items: [{ namespace: "problem", slug: "not-here" }] });
    expect(res.json()).toEqual({ published: [], refused: [{ namespace: "problem", slug: "not-here", message: "This upload has no such item" }] });
  });

  it("gives a console upload every gate: it cannot ask for produce-only gates", async () => {
    const asked = await call("POST", owner, "/practice-admin/content/uploads", { name: "b.json", file: Buffer.from(bundleJson([mcqItem()])).toString("base64"), gates: "produce" });
    expect(asked.statusCode).toBe(400);
    const u = await upload([mcqItem()]);
    expect(u).toMatchObject({ source: "console", gates: "full" });
    expect((await call("GET", owner, "/practice-admin/content/uploads")).json().uploads[0]).toMatchObject({ source: "console", gates: "full" });
  });
});

describe("the text-only path (lane 2A): a new version whose programs and tests are the kept one's", () => {
  const SEO = {
    title: "Total of a list: one pass in C++ and Java",
    description: "Add up a list of gains and losses in one pass: read n values, keep a running total in a 64-bit integer, and print it in C++, Java and Python.",
    keywords: ["running total", "sum of array", "one pass", "c++ array sum"],
  };
  const staff = { orgId: "org-a" as OrgId, id: "content-import", name: "Content import" };
  /** Three hints, as the rules ask, a word of each changed: text only. */
  const hints = (word: string) => [`Walk the list ${word}.`, "Keep a running total as you go.", "Add each value to the total, then print it."];
  const reused = (item: { readonly warnings: readonly string[] }) => item.warnings.some((w) => w.startsWith(GATES_REUSED));
  const live = async (slug: string) => (await new PracticeStore(pgliteExecutor(db)).problemBySlug(practiceStaff(org), slug))!;
  const seoOf = async (namespace: "problem" | "lesson", slug: string) => (await new ContentStore(pgliteExecutor(db)).pageSeo({ orgId: org, actor: "staff" }, namespace, [slug])).get(slug) ?? null;
  const lessonText = (over: Record<string, unknown> = {}) => lessonItem({ sections: lessonItem().sections.map((s) => ({ ...s, body: `${s.body} A sentence a writer added.` })), ...over });

  it("passes on the kept version's gates, the runner given nothing, and goes live with its new text and search fields", async () => {
    const first = await upload([dsaItem(), sqlItem(), mcqItem(), lessonItem()]);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: first.id })).json()).toMatchObject({ refused: [] });
    const before = await live("list-total");
    const asked = fake.requests.length;
    expect(asked).toBeGreaterThan(0);

    const editorial = `${dsaItem().editorial}\n\nA paragraph a writer added to the editorial.`;
    const second = await upload([
      dsaItem({ version: 2, editorial, seo: SEO, editorial_length: { form: "standard", target_words: 200 } }),
      sqlItem({ version: 2, editorial: `${sqlItem().editorial}\n\nOne more line.` }),
      mcqItem({ version: 2, title: "Two heaps of mangoes" }),
      lessonText({ version: 2, seo: SEO }),
    ]);
    expect(statuses(second)).toEqual([
      ["list-total", "passed"],
      ["sql-customer-totals", "passed"],
      ["apt-quant-two-numbers", "passed"],
      ["os-what-a-process-is", "passed"],
    ]);
    // Not one request: every item passed on version 1's gates, and says so.
    expect(fake.requests.length).toBe(asked);
    for (const item of second.items) {
      expect(reused(item), item.slug).toBe(true);
      expect(item.warnings.find((w: string) => w.startsWith(GATES_REUSED))).toContain("version 1 passed the runner's gates (every gate)");
      expect(item.current).toMatchObject({ version: 2, state: "draft", publishedVersion: 1 });
    }

    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: second.id })).json()).toMatchObject({ published: expect.arrayContaining([{ namespace: "problem", slug: "list-total", version: 2 }]), refused: [] });
    const after = await live("list-total");
    expect(after.editorial).toContain("A paragraph a writer added to the editorial.");
    // The same tests, expected outputs and limits as version 1's: only the text is new.
    expect(after.question).toEqual(before.question);
    expect((await call("GET", null, "/practice/learn/lessons/os-what-a-process-is")).json().body).toContain("A sentence a writer added.");
    expect(await seoOf("problem", "list-total")).toEqual(SEO);
    expect(await seoOf("lesson", "os-what-a-process-is")).toEqual(SEO);
    expect(await seoOf("problem", "sql-customer-totals")).toBeNull();

    // Version 3 without seo: the page has none again.
    const third = await upload([dsaItem({ version: 3, editorial })]);
    expect(reused(third.items[0])).toBe(true);
    await call("POST", owner, "/practice-admin/content/publish", { upload: third.id });
    expect(await seoOf("problem", "list-total")).toBeNull();
    expect(fake.requests.length).toBe(asked);
  });

  it("passes on what the kept version's gates warned of, and not its intake's or its projection's", async () => {
    // Version 1 has no validator (a runner warning) and an editorial under its target (an intake warning, of its text).
    const words = countWords(dsaItem().editorial);
    const first = await upload([dsaItem({ validator: undefined, editorial_length: { form: "standard", target_words: words + 1 } })]);
    expect(statuses(first)).toEqual([["list-total", "passed"]]);
    const v1 = first.items[0]!.warnings as readonly string[];
    const gated = v1.filter(gateWarning);
    expect(gated).toEqual(expect.arrayContaining(["no validator: the test inputs were not checked against the constraints", NOT_CHECKED.mutation, NOT_CHECKED.timeLimit]));
    expect(v1).toContain(`editorial: ${words} words, under the target ${words + 1}`);

    const asked = fake.requests.length;
    const second = await upload([dsaItem({ version: 2, validator: undefined, hints: hints("once") })]);
    const v2 = second.items[0]!.warnings as readonly string[];
    expect(reused(second.items[0])).toBe(true);
    expect(fake.requests.length).toBe(asked);
    // The same runner warnings as gated afresh, each once; not the old editorial's length.
    expect(v2.filter(gateWarning)).toEqual(gated);
    expect(v2.some((w) => w.startsWith("editorial:"))).toBe(false);
    // And on down the versions: version 3 passes on version 2's (version 1's), and one line that its gates were reused.
    const third = await upload([dsaItem({ version: 3, validator: undefined, hints: hints("one time") })]);
    const v3 = third.items[0]!.warnings as readonly string[];
    expect(v3.filter(gateWarning)).toEqual(gated);
    expect(v3.filter((w) => w.startsWith(GATES_REUSED))).toEqual([expect.stringContaining("version 2 passed")]);
    expect(fake.requests.length).toBe(asked);
  });

  it("tells the runner gates' warnings from the intake's and the projection's", () => {
    const gates = [
      ...(Object.values(NOT_CHECKED) as unknown[]).filter((w): w is string => typeof w === "string"),
      NOT_CHECKED.variants(3),
      "no validator: the test inputs were not checked against the constraints",
      "the reference (java) takes 1200 ms on its slowest test, over 50% of its time limit",
      "the reference (cpp) takes 300 ms on its slowest test, over 25% of its time limit",
      "dataset d3 (empty) gives rows",
      "only 2 different expected outputs across the datasets",
    ];
    for (const w of gates) expect(gateWarning(w), w).toBe(true);
    for (const w of [
      `${GATES_REUSED} the runner ran nothing: version 1 passed the runner's gates (every gate)`,
      "not published to Learn: no track places it",
      "editorial: 200 words, under the target 300",
      "only English: Learn shows English to every learner",
      "languages: en 66 words, hi-Latn 74 words",
      "test_plan: group edge is visible",
    ])
      expect(gateWarning(w), w).toBe(false);
  });

  it("runs every gate again when a test or a time limit changed, or a hands-on task's tests", async () => {
    const first = await upload([dsaItem(), lessonItem()]);
    await call("POST", owner, "/practice-admin/content/publish", { upload: first.id });
    const base = dsaItem();
    const plan = base.test_plan.map((g) => (g.group === "samples" ? { ...g, tests: g.tests!.map((t, i) => (i === 1 ? { ...t, explanation: "-5 and 5 make 0." } : t)) } : g));
    let version = 1;
    for (const over of [{ limits: { ...base.limits, time_ms: { ...base.limits.time_ms, python: 4000 } } }, { test_plan: plan }]) {
      const asked = fake.requests.length;
      const next = await upload([dsaItem({ version: ++version, ...over })]);
      expect(statuses(next), JSON.stringify(over)).toEqual([["list-total", "passed"]]);
      expect(reused(next.items[0]), JSON.stringify(over)).toBe(false);
      expect(fake.requests.length, JSON.stringify(over)).toBeGreaterThan(asked);
    }
    // The last of them is kept: a text-only version after it passes on its gates.
    const asked = fake.requests.length;
    const text = await upload([dsaItem({ version: ++version, test_plan: plan, hints: hints("once") })]);
    expect(reused(text.items[0])).toBe(true);
    expect(fake.requests.length).toBe(asked);

    const task = lessonItem().hands_on[0]!;
    const tests = await upload([lessonItem({ version: 2, hands_on: [{ ...task, tests: [...task.tests, { id: "t4", input: "7 8\n", expected: "15\n", hidden: true }] }] })]);
    expect(statuses(tests)).toEqual([["os-what-a-process-is", "passed"]]);
    expect(reused(tests.items[0])).toBe(false);
    expect(fake.requests.length).toBeGreaterThan(asked);
  });

  it("does not take produce-only gates for a console upload's every gate, and takes every gate for an import's produce-only", async () => {
    // Imported from the repository with produce-only gates: a console upload of a text-only version runs every gate.
    const imported = await uploads.importBundle(staff, readBundle(new TextEncoder().encode(bundleJson([dsaItem()]))), { name: "S0", bytes: 1 }, { gates: "produce" });
    await uploads.idle(org);
    expect((await uploads.detail(org, imported.id)).items[0]).toMatchObject({ status: "passed" });
    let asked = fake.requests.length;
    const console1 = await upload([dsaItem({ version: 2, hints: hints("once") })]);
    expect(statuses(console1), JSON.stringify(console1.items[0])).toEqual([["list-total", "passed"]]);
    expect(reused(console1.items[0])).toBe(false);
    expect(console1.items[0].warnings).not.toContain(NOT_CHECKED.produce);
    expect(fake.requests.some((r, i) => i >= asked && r.language === "java")).toBe(true);

    // Now version 2 passed every gate: an import's text-only version 3 passes on them, produce-only as it asks.
    asked = fake.requests.length;
    const later = await uploads.importBundle(staff, readBundle(new TextEncoder().encode(bundleJson([dsaItem({ version: 3, hints: hints("one time") })]))), { name: "S0", bytes: 1 }, { gates: "produce" });
    await uploads.idle(org);
    const done = (await uploads.detail(org, later.id)).items[0]!;
    expect(done).toMatchObject({ status: "passed" });
    expect(reused(done)).toBe(true);
    expect(fake.requests.length).toBe(asked);

    // And an import's text-only version over the produce-only one it made itself passes on those, said so.
    const v4 = await uploads.importBundle(staff, readBundle(new TextEncoder().encode(bundleJson([dsaItem({ version: 4, hints: hints("one pass") })]))), { name: "S0", bytes: 1 }, { gates: "produce" });
    await uploads.idle(org);
    const four = (await uploads.detail(org, v4.id)).items[0]!;
    expect(reused(four)).toBe(true);
    expect(four.warnings.find((w) => w.startsWith(GATES_REUSED))).toContain("version 3 passed the runner's gates (produce only)");
    expect(four.warnings).toContain(NOT_CHECKED.produce);
    expect(fake.requests.length).toBe(asked);
  });
});

describe("v1.1 at intake and publish (plan P02b)", () => {
  /** The checkpoint manifest without manifest.languages, so the fixtures' one-language items pass. */
  const withCheckpoint = (sets: string[][]) => ({
    ...MANIFEST_CHECKPOINTS,
    languages: undefined,
    tracks: [MANIFEST.tracks[0], { ...DSA_CP_TRACK_V11, checkpoints: [{ ...DSA_CP_TRACK_V11.checkpoints[0], sets }] }],
  });

  it("holds a checkpoint's slug on the site to the types it is held to in the bundle: a project or a lesson's task is no question", async () => {
    const sample = JSON.parse(readFileSync(new URL("../../../content/samples/projects/proj-c-marks-report/item.json", import.meta.url), "utf8")) as Record<string, unknown>;
    const { placement: _, ...project } = sample;
    const refusal = (slug: string) => `manifest: tracks dsa-cp: checkpoints dsa-cp-s0-checkpoint: ${slug} is not a problem or MCQ of this bundle or one uploaded to the site already`;
    // In the bundle, a project is refused; kept by an earlier upload, the same.
    expect((await upload([dsaItem(), project], withCheckpoint([["list-total"], ["proj-c-marks-report"]]))).problems.map((p: { message: string }) => p.message)).toEqual([refusal("proj-c-marks-report")]);
    expect(statuses(await upload([project]))).toEqual([["proj-c-marks-report", "passed"]]);
    expect((await upload([dsaItem()], withCheckpoint([["list-total"], ["proj-c-marks-report"]]))).problems.map((p: { message: string }) => p.message)).toEqual([refusal("proj-c-marks-report")]);
    // A published lesson's quiz and hands-on problems are on the site, but parts of the lesson.
    const lesson = await upload([lessonItem()]);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: lesson.id })).json().published).toHaveLength(1);
    expect((await call("GET", null, "/practice/learn/problems/os-what-a-process-is-add-two")).statusCode).toBe(200);
    const tasks = await upload([dsaItem()], withCheckpoint([["list-total"], ["os-what-a-process-is-add-two", "os-what-a-process-is-q1"]]));
    expect(tasks.problems.map((p: { message: string }) => p.message)).toEqual([refusal("os-what-a-process-is-add-two"), refusal("os-what-a-process-is-q1")]);
  });

  it("does not walk the checkpoints of a manifest its schema refuses, and walks a large one once", async () => {
    // At the schema's limits: 60 checkpoints of 10 sets of 60 slugs, each slug in one set of its checkpoint.
    const checkpoints = Array.from({ length: 60 }, (_, c) => ({
      ...DSA_CP_TRACK_V11.checkpoints[0],
      id: `cp-${c}`,
      sets: Array.from({ length: 10 }, (_, s) => Array.from({ length: 60 }, (_, q) => `q-${c}-${s}-${q}`)),
    }));
    const manifest = { ...MANIFEST_CHECKPOINTS, languages: undefined, tracks: [MANIFEST.tracks[0], { ...DSA_CP_TRACK_V11, checkpoints, translations: undefined }] };
    const started = Date.now();
    expect(checkpointSlugs(manifest)).toHaveLength(36_000);
    expect(Date.now() - started).toBeLessThan(1000);
    // None of them is a question: the report names the first 20 and counts the rest.
    const named = (await upload([dsaItem()], manifest)).problems.map((p: { message: string }) => p.message);
    expect(named).toHaveLength(21);
    expect(named[0]).toBe("manifest: tracks dsa-cp: checkpoints cp-0: q-0-0-0 is not a problem or MCQ of this bundle or one uploaded to the site already");
    expect(named[20]).toBe("manifest: … and 35980 more checkpoint slugs like these");
    // Past the schema's limits: refused for that alone, the checkpoints not walked.
    const tooMany = { ...manifest, tracks: [MANIFEST.tracks[0], { ...DSA_CP_TRACK_V11, checkpoints: [...checkpoints, { ...checkpoints[0], id: "cp-60" }], translations: undefined }] };
    expect((await upload([dsaItem()], tooMany)).problems.map((p: { message: string }) => p.message)).toEqual([expect.stringMatching(/tracks\[1\]\.checkpoints: must NOT have more than 60 items$/)]);
    const tracks = { ...MANIFEST, tracks: Array.from({ length: 21 }, (_, i) => ({ ...MANIFEST.tracks[0], slug: `track-${i}` })) };
    expect((await upload([dsaItem()], tracks)).problems.map((p: { message: string }) => p.message)).toEqual([expect.stringMatching(/tracks: must NOT have more than 20 items$/)]);
  });

  it("takes a checkpoint over the bundle's problems and the site's, and refuses one naming a problem neither has", async () => {
    const lost = await upload([dsaItem()], withCheckpoint([["list-total"], ["nowhere-problem"]]));
    expect(lost.problems).toEqual([{ gate: "manifest", message: "manifest: tracks dsa-cp: checkpoints dsa-cp-s0-checkpoint: nowhere-problem is not a problem or MCQ of this bundle or one uploaded to the site already" }]);
    expect(statuses(lost)).toEqual([["list-total", "failed"]]);
    // A lesson is not a question for a timed set.
    const lesson = await upload([dsaItem(), lessonItem()], withCheckpoint([["list-total"], ["os-what-a-process-is"]]));
    expect(lesson.problems.map((p: { message: string }) => p.message)).toEqual([expect.stringContaining("os-what-a-process-is is not a problem or MCQ")]);
    // Kept on the site already (from an earlier upload), or in this bundle: taken.
    await upload([mcqItem()]);
    const ok = await upload([dsaItem()], withCheckpoint([["list-total"], ["apt-quant-two-numbers"]]));
    expect(ok.problems).toEqual([]);
    expect(statuses(ok)).toEqual([["list-total", "passed"]]);
  });

  it("refuses at publish what Learn cannot show yet and a premium problem, with a code each, and publishes the rest", async () => {
    const u = await upload([pictureMcq("media"), mcqItem({ tier: "premium" }), dsaItem({ reserved: true }), sqlItem()]);
    expect(statuses(u)).toEqual([
      ["apt-logical-next-figure-media", "passed"],
      ["apt-quant-two-numbers", "passed"],
      ["list-total", "passed"],
      ["sql-customer-totals", "passed"],
    ]);
    const res = await call("POST", owner, "/practice-admin/content/publish", { upload: u.id });
    expect(res.statusCode, res.payload).toBe(200);
    expect(res.json()).toEqual({
      published: [{ namespace: "problem", slug: "sql-customer-totals", version: 1 }],
      refused: [
        { namespace: "problem", slug: "apt-logical-next-figure-media", code: "needs_platform", message: "this item has pictures (media); Learn cannot show it yet: publish it without them, or wait for the slice that shows them" },
        { namespace: "problem", slug: "apt-quant-two-numbers", code: "premium_unsupported", message: "premium problems are not locked yet: publish it as public, or wait for the problem lock (P40)" },
        { namespace: "problem", slug: "list-total", code: "needs_platform", message: "this item has a reserved flag (reserved: true, for checkpoints); Learn cannot show it yet: publish it without them, or wait for the slice that shows them" },
      ],
    });
    expect((await call("GET", null, "/practice/learn/problems/list-total")).statusCode).toBe(404);
    expect((await call("GET", null, "/practice/learn/problems/apt-logical-next-figure-media")).statusCode).toBe(404);
    // A refusal for another reason has no code.
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: u.id, items: [{ namespace: "problem", slug: "sql-customer-totals" }] })).json().refused).toEqual([
      { namespace: "problem", slug: "sql-customer-totals", message: "Version 1 is published already" },
    ]);
  });

  it("refuses a premium lesson with a quiz and a hands-on task until problems can be locked: none of it reaches learners", async () => {
    const u = await upload([lessonItem({ tier: "premium" }), sqlItem()]);
    expect(statuses(u)).toEqual([
      ["os-what-a-process-is", "passed"],
      ["sql-customer-totals", "passed"],
    ]);
    const res = await call("POST", owner, "/practice-admin/content/publish", { upload: u.id });
    expect(res.statusCode, res.payload).toBe(200);
    expect(res.json()).toEqual({
      published: [{ namespace: "problem", slug: "sql-customer-totals", version: 1 }],
      refused: [
        {
          namespace: "lesson",
          slug: "os-what-a-process-is",
          code: "premium_unsupported",
          message:
            "this premium lesson's 3 quiz questions and 1 hands-on task would be published as practice problems any learner can open, and problems are not locked yet: publish the lesson as public, or wait for the problem lock (P40)",
        },
      ],
    });
    // Neither the lesson nor its quiz and hands-on problems are on the site (a public lesson's are: above).
    for (const slug of ["os-what-a-process-is-q1", "os-what-a-process-is-q3", "os-what-a-process-is-add-two"]) {
      expect((await call("GET", null, `/practice/learn/problems/${slug}`)).statusCode, slug).toBe(404);
    }
    expect((await call("GET", null, "/practice/learn/lessons/os-what-a-process-is")).statusCode).toBe(404);
    expect((await call("GET", null, "/practice/learn/problems/sql-customer-totals")).statusCode).toBe(200);
    const after = (await call("GET", owner, `/practice-admin/content/uploads/${u.id}`)).json();
    expect(after.items[0].current).toMatchObject({ state: "draft", publishedVersion: null });
  });

  it("hashes each picture file into its item: the same JSON with another picture is new content, the same one is skipped", async () => {
    const zip = (pictures: Record<string, Uint8Array>) =>
      Buffer.from(
        zipSync({
          "bundle/manifest.json": strToU8(JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: MANIFEST })),
          "bundle/aptitude/next.json": strToU8(JSON.stringify(pictureMcq("file"))),
          ...Object.fromEntries(Object.entries(pictures).map(([p, b]) => [`bundle/aptitude/${p}`, b])),
        } as Zippable),
      ).toString("base64");
    const put = async (pictures: Record<string, Uint8Array>) => {
      const res = await call("POST", owner, "/practice-admin/content/uploads", { name: "figures.zip", file: zip(pictures) });
      expect(res.statusCode, res.payload).toBe(201);
      await uploads.idle("org-a" as never);
      return (await call("GET", owner, `/practice-admin/content/uploads/${res.json().id}`)).json();
    };
    const first = await put(FIGURE_FILES);
    expect(statuses(first)).toEqual([["apt-logical-next-figure-file", "passed"]]);
    expect(statuses(await put(FIGURE_FILES))).toEqual([["apt-logical-next-figure-file", "skipped"]]);
    const redrawn = await put({ ...FIGURE_FILES, "media/next-figure-opt-c.png": new Uint8Array([0x89, 0x50, 0x4e, 0x47, 42]) });
    expect(statuses(redrawn)).toEqual([["apt-logical-next-figure-file", "passed"]]);
    expect(redrawn.items[0].hash).not.toBe(first.items[0].hash);
  });
});

describe("the upload's routes under the content roles (P06 with P16 and P02b)", () => {
  /** A member of staff in the role, added by the owner and signed in. */
  const member = async (role: string, email: string) => {
    const made = await call("POST", owner, "/staff", { email, name: role, role, password: PASSWORD });
    expect(made.statusCode, made.payload).toBe(201);
    return signIn(app, email);
  };
  const apiKey = async (role: string) => {
    const made = await call("POST", owner, "/api-keys", { name: `${role} key`, role });
    expect(made.statusCode, made.payload).toBe(201);
    return (made.json() as { secret: string }).secret;
  };

  it("lets a content_editor key upload and only a reviewer with two-step sign-in publish, the publish rules' codes in the answer", async () => {
    const key = await apiKey("content_editor");
    const reviewer = await member("content_reviewer", "reviewer@parikshaa.test");
    const sent = await send(key, bundleJson([lessonItem({ tier: "premium" }), mcqItem({ tier: "premium" }), sqlItem()]));
    expect(sent.statusCode, sent.payload).toBe(201);
    await uploads.idle(org);
    const report = await call("GET", key, `/practice-admin/content/uploads/${sent.json().id}`);
    expect(report.statusCode).toBe(200);
    expect(statuses(report.json())).toEqual([
      ["os-what-a-process-is", "passed"],
      ["apt-quant-two-numbers", "passed"],
      ["sql-customer-totals", "passed"],
    ]);
    const publish = (token: string) => call("POST", token, "/practice-admin/content/publish", { upload: sent.json().id });
    // A key never publishes; a reviewer needs this sign-in's second factor (D31, D32).
    expect((await publish(key)).json()).toMatchObject({ error: "forbidden" });
    expect((await publish(reviewer)).json()).toEqual({ error: "two_factor_required", message: TWO_FACTOR_MESSAGE });
    await enrolTotp(app, reviewer);
    const res = await publish(reviewer);
    expect(res.statusCode, res.payload).toBe(200);
    expect(res.json().published).toEqual([{ namespace: "problem", slug: "sql-customer-totals", version: 1 }]);
    expect(res.json().refused.map((r: { slug: string; code?: string }) => [r.slug, r.code])).toEqual([
      ["os-what-a-process-is", "premium_unsupported"],
      ["apt-quant-two-numbers", "premium_unsupported"],
    ]);
  });

  it("asks the permission before the intake caps: an account that may not upload is told so, not that the organisation is busy", async () => {
    const key = await apiKey("content_editor");
    const authorKey = await apiKey("author");
    const editor = await member("content_editor", "editor@parikshaa.test");
    const recruiter = await member("recruiter", "recruiter@parikshaa.test");
    const store = new ContentStore(pgliteExecutor(db));
    const empty = { bundleId: "earlier", bundleVersion: 1, title: "Earlier", fileName: "bundle.json", bytes: 10, manifest: {}, problems: [], createdBy: { id: "someone", name: "Someone" }, items: [] };
    for (let i = 0; i < INTAKE_LIMITS.uploadsPerHour; i++) await store.createUpload(org, empty, new Date());
    const bundle = bundleJson([mcqItem()]);
    for (const [who, token] of [["viewer", viewer], ["recruiter", recruiter], ["author key", authorKey]] as const) {
      const res = await send(token, bundle);
      expect(res.statusCode, who).toBe(403);
      expect(res.json().error, who).toBe("forbidden");
    }
    // Whoever may upload is held to the organisation's cap, a key as a person (P16).
    for (const [who, token] of [["content_editor key", key], ["content editor", editor], ["owner", owner]] as const) {
      const res = await send(token, bundle);
      expect(res.statusCode, who).toBe(429);
      expect(res.json(), who).toMatchObject({ error: "busy", message: expect.stringContaining(`${INTAKE_LIMITS.uploadsPerHour} an hour`) });
      expect(res.headers["retry-after"], who).toBeDefined();
    }
  });

  it("shows the judge's queue, content lane and all, to exam readers as before and to content readers, never to a content key", async () => {
    const key = await apiKey("content_editor");
    const editor = await member("content_editor", "editor@parikshaa.test");
    const reviewer = await member("content_reviewer", "reviewer@parikshaa.test");
    for (const [who, token] of [["viewer", viewer], ["owner", owner], ["content editor", editor], ["content reviewer", reviewer]] as const) {
      const res = await call("GET", token, "/practice-admin/judge");
      expect(res.statusCode, who).toBe(200);
      expect(res.json().judge.content, who).toMatchObject({ concurrency: expect.any(Number), ownRunner: false });
    }
    const refused = await call("GET", key, "/practice-admin/judge");
    expect(refused.statusCode).toBe(403);
    expect(refused.json()).toEqual({ error: "forbidden", message: "This account does not have content:read" });
    // A hiring manager reads neither exams nor Learn content.
    const manager = await member("hiring_manager", "manager@parikshaa.test");
    expect((await call("GET", manager, "/practice-admin/judge")).statusCode).toBe(403);
  });
});
