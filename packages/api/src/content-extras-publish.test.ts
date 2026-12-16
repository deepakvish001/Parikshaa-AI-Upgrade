import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { ContentStore, pgliteExecutor, practiceStaff, PracticeStore, type IdentityStore } from "@parikshaa/store";
import { reprojectExtras } from "./content-reproject-extras.js";
import type { ContentUploads } from "./content-uploads.js";
import { bundleJson, fakeRunner, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { bilingualDsa } from "./testing/content-v11-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * A problem's extras through a real upload and publish (migration 0100, TP1 L4a): projected onto the live row in the
 * same write as the row, their Hinglish in its overlay; a newer version kept as a draft never reaches the row.
 */

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;
let identity: IdentityStore;
let org: OrgId;
let practice: PracticeStore;

const call = (method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) =>
  app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });

async function upload(items: readonly unknown[]): Promise<{ id: string; items: { slug: string; status: string; problems: unknown }[] }> {
  const res = await call("POST", owner, "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items)).toString("base64") });
  expect(res.statusCode, res.payload).toBe(201);
  await uploads.idle(org);
  return (await call("GET", owner, `/practice-admin/content/uploads/${res.json().id}`)).json();
}

const V12 = {
  check: { stem: "What does it print for `2\\n4 5`?", options: ["9", "20", "45", "4"], correct: 0, explanation: "It adds the two values: 4 + 5 = 9." },
  doubts: [{ q: "Can the total overflow an int?", a: "No: at most 10^5 values of 1000 each is 10^8, which fits." }],
  facts: ["A running total is also called a prefix sum when you keep every step."],
};
/** The DSA fixture with the v1.2 parts, and its Hinglish with them. */
function bilingualV12() {
  const base = bilingualDsa(V12);
  const hinglish = { ...base.translations["hi-Latn"], check: { stem: "`2\\n4 5` ke liye ye kya chhapega?", options: V12.check.options, explanation: "Ye dono values jodta hai: 4 + 5 = 9." }, doubts: [{ q: "Kya total int se bahar ja sakta hai?", a: "Nahi: 10^8 tak hi jaata hai, jo fit hota hai." }], facts: ["Chalte total ko prefix sum bhi kehte hain jab har step rakho."] };
  return { base, hinglish, item: { ...base, translations: { "hi-Latn": hinglish } } };
}
const extrasOfRow = async (slug: string) => {
  const p = await practice.problemBySlug(practiceStaff(org), slug, { withExtras: true, withTranslations: true });
  return { level: p?.level, extras: p?.extras, hinglish: p?.translations?.["hi-Latn"]?.extras };
};

beforeEach(async () => {
  db = await freshDatabase();
  const fake = fakeRunner();
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fake.run } }));
  org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  expect((await call("PUT", owner, "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true })).statusCode).toBe(200);
  practice = new PracticeStore(pgliteExecutor(db));
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("publishing a problem's extras", () => {
  it("writes its level and extras with the row and their Hinglish in its overlay; a newer draft leaves the live ones", async () => {
    const { base, hinglish } = bilingualV12();
    const first = await upload([{ ...base, translations: { "hi-Latn": hinglish } }, mcqItem()]);
    expect(first.items.map((i) => [i.slug, i.status]), JSON.stringify(first.items.map((i) => i.problems))).toEqual([["list-total", "passed"], ["apt-quant-two-numbers", "passed"]]);
    // A draft has no row.
    expect(await practice.problemBySlug(practiceStaff(org), "list-total")).toBeNull();
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: first.id })).statusCode).toBe(200);

    const live = await extrasOfRow("list-total");
    expect(live.level).toBe("L1");
    expect(live.extras).toMatchObject({ hints: base.hints, related: ["pair-sums", "running-average"], topics: ["arrays"], patterns: ["simulation"], facts: V12.facts, predict: { answer: 0 } });
    expect(live.hinglish).toMatchObject({ hints: hinglish.hints, facts: hinglish.facts, predict: { input: hinglish.check.stem, why: hinglish.check.explanation } });
    expect(JSON.stringify(live.hinglish)).not.toContain('"answer"');
    // An MCQ has none.
    expect(await extrasOfRow("apt-quant-two-numbers")).toMatchObject({ level: null, extras: { hints: [], predict: null } });

    // Version 2, kept as a draft: the row keeps version 1's extras until it is published.
    const second = await upload([{ ...base, version: 2, facts: ["Version two's fact, still a draft for now."], translations: { "hi-Latn": { ...hinglish, facts: ["Version do ka fact, abhi draft hai."] } } }]);
    expect(second.items.map((i) => i.status), JSON.stringify(second.items.map((i) => i.problems))).toEqual(["passed"]);
    expect((await extrasOfRow("list-total")).extras?.facts).toEqual(V12.facts);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: second.id })).statusCode).toBe(200);
    const after = await extrasOfRow("list-total");
    expect(after.extras?.facts).toEqual(["Version two's fact, still a draft for now."]);
    expect(after.hinglish?.facts).toEqual(["Version do ka fact, abhi draft hai."]);
  });
});

describe("re-projecting the live problems' extras (rows published before 0100)", () => {
  it("counts in a dry run, writes their level and extras alone, then finds nothing to write; a problem with a newer draft is left", async () => {
    const { base, hinglish, item } = bilingualV12();
    const first = await upload([item, sqlItem(), mcqItem()]);
    expect(first.items.map((i) => i.status), JSON.stringify(first.items.map((i) => i.problems))).toEqual(["passed", "passed", "passed"]);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: first.id })).statusCode).toBe(200);
    const live = await extrasOfRow("list-total");
    // As a server before 0100 left them, and a staff edit of the title since.
    await db.exec(`RESET ROLE`);
    await db.exec(`UPDATE practice_problems SET level = NULL, extras = '{}', title = 'Edited on the site' WHERE slug IN ('list-total', 'sql-customer-totals')`);
    await db.exec(`SET ROLE parikshaa_app`);
    const content = new ContentStore(pgliteExecutor(db));
    const lines: string[] = [];
    const dry = await reprojectExtras({ content, practice, orgId: org, dryRun: true, log: (l) => lines.push(l), pageSize: 2 });
    expect(dry).toEqual({ dryRun: true, rows: 2, differ: 2, rewritten: 0, changed: 0, drafts: 0, missing: 0, failed: 0 });
    expect((await extrasOfRow("list-total")).level).toBeNull();

    const wrote = await reprojectExtras({ content, practice, orgId: org, dryRun: false, log: (l) => lines.push(l) });
    expect(wrote).toMatchObject({ rows: 2, differ: 2, rewritten: 2, changed: 0 });
    const after = await extrasOfRow("list-total");
    expect([after.level, after.extras]).toEqual([live.level, live.extras]);
    expect((await practice.problemBySlug(practiceStaff(org), "list-total"))?.title).toBe("Edited on the site");
    expect((await extrasOfRow("sql-customer-totals")).level).toBe(sqlItem().level);
    expect(await reprojectExtras({ content, practice, orgId: org, dryRun: false })).toMatchObject({ rows: 2, differ: 0, rewritten: 0 });

    // A newer version kept as a draft over the live one: its item is not the live one's, so it is left and named.
    const draft = await upload([{ ...base, version: 2, facts: ["A newer fact, kept as a draft."], translations: { "hi-Latn": { ...hinglish, facts: ["Ek naya fact, abhi draft."] } } }]);
    expect(draft.items.map((i) => i.status)).toEqual(["passed"]);
    const left = await reprojectExtras({ content, practice, orgId: org, dryRun: true, log: (l) => lines.push(l) });
    expect(left).toMatchObject({ rows: 1, drafts: 1, differ: 0 });
    expect(lines.at(-1)).toMatch(/problem list-total v1 is live and v2 is kept as a draft over it/);
  });
});
