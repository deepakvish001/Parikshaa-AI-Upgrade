import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { encodeWebFiles, orgId, WEB_LANGUAGE, type CodeQuestion, type StoredTests } from "@parikshaa/core";
import { RunnerUnavailable, type RunRequest } from "@parikshaa/runner";
import { ContentStore, LearnSettingsStore, LedgerStore, MemoryBlobs, pgliteExecutor, practiceStaff, PracticeStore, PrepStore } from "@parikshaa/store";
import { readBundle } from "./content-bundle.js";
import type { Built } from "./content-gates.js";
import { formatReport, type ImportReport } from "./content-import.js";
import { shingles, TextIndex, webVersions } from "./content-rules.js";
import { builtInWords, ContentUploads, gateInputsHash, GATES_REUSED } from "./content-uploads.js";
import { setFamilyPage } from "./learn-family-page.js";
import { LearnSettings } from "./learn-settings.js";
import type { WebItem } from "./content/types.js";
import { TestSets } from "./test-sets.js";
import { bundleJson, dsaItem, fakeRunner, MANIFEST, ORDERS, sqlItem, SUM, webItem, webJudge } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The words-only path (docs/learn/PROOF-BUILD.md P4): a live problem's new version that differs from the kept one in
 * its words alone keeps its tests, their stored set, its samples' outputs and its dry runs, the runner given nothing,
 * and a learner's Submit still judges by every test; one byte of anything else goes the full way.
 */

const ORG = orgId("org-a");
type Plan = { group: string; hidden: boolean; tests?: { input: string; expected?: string; explanation?: string }[]; args?: unknown[] }[];

/** Over 64 KiB of tests: a random list of 20,000 values. */
const bigPlan = (): Plan => (dsaItem().test_plan as Plan).map((g) => (g.group === "random_large" ? { ...g, args: [[2000, 1], [3000, 2], [20000, 3]] } : g));
const explained = (plan: Plan, explanation: string | undefined): Plan =>
  plan.map((g) => (g.group !== "samples" ? g : { ...g, tests: g.tests!.map(({ explanation: old, ...t }, i) => (i > 0 ? { ...t, ...(old === undefined ? {} : { explanation: old }) } : { ...t, ...(explanation === undefined ? {} : { explanation }) })) }));
/** Over 64 KiB of SQL tests: a hidden dataset of many rows. */
const bigSql = (over: Record<string, unknown> = {}) => {
  const rows = Array.from({ length: 1500 }, (_, i) => `INSERT INTO orders VALUES (${i + 1}, 'customer-${i % 7}', ${i % 50});`).join("\n");
  return sqlItem({ datasets: sqlItem().datasets.map((d) => (d.id === "many" ? { id: d.id, hidden: true, purpose: d.purpose, rows_sql: `${rows}\n` } : d)), ...over });
};
/** The fixture's web problem, in no track. */
const page = (over: Record<string, unknown> = {}) => webItem({ placement: undefined, ...over });
const newWords = { version: 2, hints: ["Walk the list only once.", "Keep a running total as you go.", "Add each value to the total, then print it."] };

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;
let blobs: MemoryBlobs;
let requests: RunRequest[];

const call = (method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) =>
  app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function upload(items: readonly unknown[]) {
  const res = await call("POST", owner, "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, MANIFEST)).toString("base64") });
  expect(res.statusCode, res.payload).toBe(201);
  await uploads.idle(ORG);
  const done = (await call("GET", owner, `/practice-admin/content/uploads/${res.json().id}`)).json() as { id: string; items: { slug: string; status: string; problems: unknown[]; warnings: string[] }[] };
  expect(done.items.map((i) => [i.slug, i.status, i.problems])).toEqual(done.items.map((i) => [i.slug, "passed", []]));
  return done;
}
const publish = async (id: string) => expect((await call("POST", owner, "/practice-admin/content/publish", { upload: id })).json().refused).toEqual([]);
const reused = (i: { warnings: string[] }) => i.warnings.some((w) => w.startsWith(GATES_REUSED));
const question = async (slug: string) => (await new PracticeStore(pgliteExecutor(db)).problemBySlug(practiceStaff(ORG), slug))!.question as CodeQuestion;
async function learner() {
  const res = await call("POST", null, "/practice/learn/signup", { name: "Ravi", email: "ravi@example.com", password: "a long enough password" });
  return res.json().token as string;
}

beforeEach(async () => {
  db = await freshDatabase();
  blobs = new MemoryBlobs();
  requests = [];
  const fake = fakeRunner();
  const run = async (request: RunRequest) => {
    requests.push(request);
    return request.language === WEB_LANGUAGE ? webJudge(request) : fake.run(request);
  };
  let identity;
  // No cache: every read of a stored set is storage's.
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run }, testBlobs: blobs, testCacheBytes: 0, testSleep: async () => undefined }));
  await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, ORG, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  await call("PUT", owner, "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true });
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a live problem's new version of other words", () => {
  it("keeps each kind's tests, stored or inline, version after version; a sample says its new explanation, and Submit judges by every test", async () => {
    const first = await upload([dsaItem({ test_plan: bigPlan() }), bigSql(), page()]);
    await publish(first.id);
    // Web problems hang on a switch of Learn's, off by default.
    const sql = pgliteExecutor(db);
    await setFamilyPage({ practice: new PracticeStore(sql), settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger: new LedgerStore(sql) }, { site: "learn", family: "web", on: true, dryRun: false });
    const slugs = first.items.map((i) => i.slug);
    const before = await Promise.all(slugs.map(question));
    expect(before.map((q) => q.storedTests !== undefined)).toEqual([true, true, false]);
    const objects = [...blobs.objects.keys()].sort();
    const asked = requests.length;
    const fetched = vi.spyOn(blobs, "get");

    // Twice: version 3 stands on what version 2's row and item keep once live, references alone.
    for (const version of [2, 3]) {
      const next = await upload([
        dsaItem({ ...newWords, version, title: `Total of a day, ${version}`, test_plan: explained(bigPlan(), `Add them: 1, 2 and 3 make 6 (${version}).`) }),
        bigSql({ version, title: `Spending of each customer, ${version}` }),
        page({ version, title: `A page of words, ${version}` }),
      ]);
      expect(next.items.map(reused)).toEqual([true, true, true]);
      await publish(next.id);
      expect(requests.length).toBe(asked);
      expect([...blobs.objects.keys()].sort()).toEqual(objects);
      const [dsa, sql, web] = await Promise.all(slugs.map(question));
      const { samples, ...ref } = dsa!.storedTests!;
      const { samples: old, ...oldRef } = before[0]!.storedTests!;
      expect(ref).toEqual(oldRef);
      expect(samples).toEqual([{ ...old[0]!, explanation: `Add them: 1, 2 and 3 make 6 (${version}).` }, old[1]]);
      expect(sql!.storedTests).toEqual(before[1]!.storedTests);
      expect(web!.tests).toEqual(before[2]!.tests);
    }

    // Publishing them fetched no set: storage said each is there still.
    expect(fetched).not.toHaveBeenCalled();
    const token = await learner();
    expect((await call("GET", token, "/practice/learn/problems/list-total")).json().question.samples[0].explanation).toBe("Add them: 1, 2 and 3 make 6 (3).");
    const submit = async (slug: string, answer: string, language: string) => (await call("POST", token, `/practice/learn/problems/${slug}/submit`, { answer, language })).json();
    expect(await submit(slugs[0]!, SUM.python, "python")).toMatchObject({ status: "passed", passed: 25, total: 25 });
    expect(await submit(slugs[0]!, SUM.wrongLast, "python")).toMatchObject({ status: "wrong_answer", total: 25 });
    expect(await submit(slugs[1]!, ORDERS.reference, "sql")).toMatchObject({ status: "passed", total: 6 });
    expect(await submit(slugs[1]!, ORDERS.wrongMax, "sql")).toMatchObject({ status: "wrong_answer", total: 6 });
    const web = webVersions(webItem() as unknown as WebItem);
    expect(await submit(slugs[2]!, encodeWebFiles(web.reference), WEB_LANGUAGE)).toMatchObject({ status: "passed", total: before[2]!.tests!.length });
    expect(await submit(slugs[2]!, encodeWebFiles(web.starter), WEB_LANGUAGE)).toMatchObject({ status: "wrong_answer" });
  });

  it("takes the full way when one byte of one hidden test changed, words or not beside it", async () => {
    await publish((await upload([dsaItem()])).id);
    const asked = requests.length;
    const plan = (dsaItem().test_plan as Plan).map((g) => (g.group === "minimal" ? { ...g, tests: g.tests!.map((t, i) => (i === 0 ? { ...t, input: "1\n8\n" } : t)) } : g));
    const next = await upload([dsaItem({ ...newWords, test_plan: plan })]);
    expect(reused(next.items[0]!)).toBe(false);
    expect(requests.length).toBeGreaterThan(asked);
    await publish(next.id);
    expect((await question("list-total")).tests!.find((t) => t.id === "minimal-1")).toMatchObject({ input: "1\n8\n", expected: "8\n", hidden: true });
  });

  it("is not published while its stored set is gone from storage, though the live version names the same", async () => {
    await publish((await upload([dsaItem({ test_plan: bigPlan() })])).id);
    const next = await upload([dsaItem({ ...newWords, test_plan: bigPlan() })]);
    blobs.objects.clear();
    const answer = (await call("POST", owner, "/practice-admin/content/publish", { upload: next.id })).json();
    expect(answer.published).toEqual([]);
    expect(answer.refused[0].message).toMatch(/^Its tests cannot be read from storage/);
  });
});

describe("what is a problem's words (gateInputsHash)", () => {
  const same = (type: "dsa-problem" | "sql-problem" | "web-problem", a: unknown, b: unknown) => gateInputsHash(type, a) === gateInputsHash(type, b);

  it("takes a sample's explanation as words, its input and expected output not, nor anything of a hidden test", () => {
    const with_ = (group: string, over: Record<string, unknown>) => dsaItem({ test_plan: (dsaItem().test_plan as Plan).map((g) => (g.group === group ? { ...g, tests: g.tests!.map((t, i) => (i === 0 ? { ...t, ...over } : t)) } : g)) });
    expect(same("dsa-problem", dsaItem(), with_("samples", { explanation: "Another." }))).toBe(true);
    expect(same("dsa-problem", dsaItem(), with_("samples", { input: "3\n1 2 4\n" }))).toBe(false);
    expect(same("dsa-problem", dsaItem(), with_("samples", { expected: "6" }))).toBe(false);
    expect(same("dsa-problem", dsaItem(), with_("minimal", { input: "1\n7 \n" }))).toBe(false);
    expect(same("dsa-problem", dsaItem(), with_("minimal", { explanation: "Hidden." }))).toBe(false);
  });

  it("compares a field nobody named yet, so it goes the full way", () => {
    for (const [type, item] of [["dsa-problem", dsaItem], ["sql-problem", sqlItem], ["web-problem", webItem]] as const) {
      expect(same(type, item(), item({ version: 2, title: "Another", editorial: "Another.", translations: {} })), type).toBe(true);
      expect(same(type, item(), item({ something_new: 1 })), type).toBe(false);
    }
  });

  it("takes neither a web problem's checks nor its files as words, a check's title included", () => {
    const base = webItem() as unknown as { checks: { title: object }[]; setup: { files: { content: string }[] } };
    expect(same("web-problem", webItem(), webItem({ checks: base.checks.map((c, i) => (i === 0 ? { ...c, title: { ...c.title, en: "Another title" } } : c)) }))).toBe(false);
    expect(same("web-problem", webItem(), webItem({ setup: { ...base.setup, files: base.setup.files.map((f, i) => (i === 0 ? { ...f, content: `${f.content} ` } : f)) } }))).toBe(false);
  });
});

describe("a kept built in a new version's words (builtInWords)", () => {
  const sample = { id: "samples-1", input: "3\n1 2 3\n", expected: "6\n", hidden: false, weight: 1, explanation: "Old." };
  const item = { test_plan: [{ group: "samples", hidden: false, tests: [{ input: "3\n1 2 3\n", explanation: "New." }] }, { group: "edge", hidden: true, gen: "g", args: [[1], [2]] }] };
  const stored = (over: Partial<StoredTests> = {}): Built => ({ storedTests: { sha256: "a".repeat(64), count: 3, hidden: 2, bytes: 9, samples: [sample], ...over } });

  it("changes the samples' explanations alone, and drops one the new version does not give", () => {
    expect(builtInWords("dsa-problem", item, stored())).toEqual(stored({ samples: [{ ...sample, explanation: "New." }] }));
    const bare = { test_plan: [{ ...item.test_plan[0]!, tests: [{ input: "3\n1 2 3\n" }] }, item.test_plan[1]!] };
    const { explanation: _, ...plain } = sample;
    expect(builtInWords("dsa-problem", bare, stored())).toEqual(stored({ samples: [plain] }));
  });

  it("is null where the built is not the plan's own: another count, id, input, or no tests at all", () => {
    for (const built of [stored({ count: 4 }), stored({ hidden: 1 }), stored({ samples: [] }), stored({ samples: [{ ...sample, id: "samples-2" }] }), stored({ samples: [{ ...sample, input: "3\n1 2 4\n" }] }), {}]) {
      expect(builtInWords("dsa-problem", item, built), JSON.stringify(built)).toBeNull();
    }
  });
});

describe("the import's lanes", () => {
  const actor = { orgId: ORG, id: "content-import", name: "Content import" };
  /** Five problems that share no text, each with its own slug and title. */
  const five = (version: number, over: (n: number) => Record<string, unknown> = () => ({})) =>
    ["mangoes", "tickets", "lamps", "saris", "kites"].map((w, n) => {
      const own = Array.from({ length: 60 }, (_, i) => `${w}${i}`).join(" ");
      return dsaItem({ slug: `total-of-${w}`, title: `Total of ${w}`, version, statement: `Print the total. ${own}`, ...over(n) });
    });
  const make = (run: (r: RunRequest) => ReturnType<ReturnType<typeof fakeRunner>["run"]>, stops: string[] = [], waitMs = 0) => {
    const sql = pgliteExecutor(db);
    return new ContentUploads({ store: new ContentStore(sql), practice: new PracticeStore(sql), prep: new PrepStore(sql), run, tests: new TestSets({ blobs }), inFlight: 1, lanes: 4, sleep: () => new Promise((r) => setTimeout(r, waitMs)), onError: (e) => stops.push((e as Error).message) });
  };
  const bundle = (items: readonly unknown[]) => readBundle(new TextEncoder().encode(bundleJson(items, MANIFEST)));

  it("look at several items at once and send the runner one's work at a time, and publish them in the upload's order", async () => {
    const fake = fakeRunner();
    let now = 0;
    let most = 0;
    const work = make(async (r) => {
      most = Math.max(most, ++now);
      await new Promise((done) => setTimeout(done, 1));
      try {
        return await fake.run(r);
      } finally {
        now--;
      }
    });
    const go = async (items: readonly unknown[]) => {
      const u = await work.importBundle(actor, bundle(items), { name: "S0", bytes: 1 }, { gates: "produce" });
      await work.idle(ORG);
      return { items: (await work.detail(ORG, u.id)).items, result: await work.publish(actor, u.id) };
    };
    const slugs = five(1).map((i) => i.slug);
    const first = await go(five(1));
    expect(first.items.map((i) => i.status)).toEqual(slugs.map(() => "passed"));
    expect(first.result.published.map((p) => p.slug)).toEqual(slugs);
    expect(most).toBe(1);
    // Of version 2, one has another time limit: it alone goes to the runner.
    const limits = dsaItem().limits;
    const second = await go(five(2, (n) => (n === 2 ? { limits: { ...limits, time_ms: { ...limits.time_ms, python: 4000 } } } : { hints: newWords.hints })));
    expect(second.items.map((i) => i.warnings.some((w) => w.startsWith(GATES_REUSED)))).toEqual([true, true, false, true, true]);
    expect(second.result).toMatchObject({ refused: [], published: slugs.map((slug) => ({ slug, version: 2 })) });
    expect(most).toBe(1);
  });

  it("puts every item back when the runner is away, asking it for one of them alone", async () => {
    const stops: string[] = [];
    const seen = new Set<string>();
    const work = make(async (r) => {
      seen.add(r.source);
      throw new RunnerUnavailable("The runner is away");
    }, stops, 80);
    const u = await work.importBundle(actor, bundle(five(1)), { name: "S0", bytes: 1 }, { gates: "produce" });
    await work.idle(ORG);
    const d = (await new ContentStore(pgliteExecutor(db)).upload(ORG, u.id))!;
    expect(d.items.map((i) => i.status)).toEqual(["pending", "pending", "pending", "pending", "pending"]);
    expect(work.releases(ORG)).toBe(1);
    expect(seen.size).toBeLessThanOrEqual(2); // One item's generator, and the check program.
    expect(stops.filter((s) => s.includes("so it was not asked for this one"))).toHaveLength(3);
  });

  it("reports a stage's words-only items as PASS (words only)", async () => {
    const items = five(1).slice(0, 1).map((i) => ({ namespace: "problem" as const, slug: i.slug, type: "dsa-problem", version: 2, status: "passed" as const, live: true, textOnly: true, redrawn: false, problems: [], refused: null }));
    const report: ImportReport = { gates: "produce", publish: true, ok: true, stages: [{ folder: "S0", uploadId: "u", bundleId: "b", problems: [], published: 2, items: [...items, { ...items[0]!, slug: "b", redrawn: true }, { ...items[0]!, slug: "c", textOnly: false }] }] };
    const text = formatReport(report);
    expect(text).toContain("PASS (words only) dsa-problem total-of-mangoes v2, live");
    expect(text).toContain("PASS (words only) dsa-problem b v2 (its dry run's words too: drawn again on the runner), live");
    expect(text).toContain("PASS dsa-problem c v2, live");
    expect(text).toContain("3 passed (2 words only)");
  });
});

describe("the duplicate check's index", () => {
  it("answers the same when it keeps only the shingles that will be asked for", () => {
    const text = (from: number, n: number) => Array.from({ length: n }, (_, i) => `word${from + i}`).join(" ");
    const docs = [text(0, 40), text(5, 40), text(100, 40), text(3, 60)].map((t, i) => ({ label: `d${i}`, key: `k${i}`, shingles: shingles(t) }));
    const asks = [text(1, 40), text(101, 38), text(500, 40)].map((t, i) => ({ label: `a${i}`, key: `q${i}`, shingles: shingles(t) }));
    const all = new TextIndex();
    const some = new TextIndex(new Set(asks.flatMap((a) => [...a.shingles])));
    for (const d of docs) {
      all.add(d);
      some.add(d);
    }
    expect(asks.map((a) => some.closest(a))).toEqual(asks.map((a) => all.closest(a)));
    expect(asks.map((a) => some.closest(a)?.label)).toEqual(["d0", "d2", undefined]);
  });
});
