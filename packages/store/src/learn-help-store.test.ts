import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { HelpChanged, HelpSlugTaken, LEARN_HELP_DATA, LearnHelpStore, type HelpArticleDraft, type NewReport } from "./learn-help-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0105 and its store: reports and their replies, help pages, the status notice. */

let db: PGlite;
let sql: SqlExecutor;
let store: LearnHelpStore;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
const DESK = { id: "s-1", name: "Ravi" };
const at = (minute: number) => new Date(Date.UTC(2026, 11, 23, 10, minute));
const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const report = (key: string, change: Partial<NewReport> = {}): NewReport => ({ clientKey: `key-${key}-0000`, kind: "other", ref: null, topic: "other", body: `Something is wrong ${key}`, device: null, ...change });

/** Migrated once: each test starts from a copy. */
let migrated: Blob;
beforeAll(async () => {
  const template = new PGlite();
  await migrate(pgliteExecutor(template));
  migrated = await template.dumpDataDir("none");
  await template.close();
}, 120_000);
beforeEach(async () => {
  db = new PGlite({ loadDataDir: migrated });
  sql = pgliteExecutor(db);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-1', 'org-a', 'a@x.test', 'Asha', '!'), ('l-2', 'org-a', 'b@x.test', 'Bina', '!');
  `);
  await db.exec("SET ROLE parikshaa_app");
  let n = 0;
  store = new LearnHelpStore(sql, { newId: () => `id-${String(++n).padStart(3, "0")}` });
}, 60_000);
afterEach(() => db.close());

describe("reports", () => {
  it("keeps one per form, however often it is sent, and at most so many waiting", async () => {
    const both = await Promise.all([store.addReport(A, "l-1", report("a"), at(0)), store.addReport(A, "l-1", report("a"), at(0))]);
    expect(both.map((r) => r!.id)).toEqual([both[0]!.id, both[0]!.id]);
    expect(both.filter((r) => r!.fresh)).toHaveLength(1);
    for (let i = 1; i < 20; i++) expect(await store.addReport(A, "l-1", report(`n${i}`), at(i))).not.toBeNull();
    expect(await store.addReport(A, "l-1", report("late"), at(30))).toBeNull();
    expect(await store.addReport(A, "l-2", report("a"), at(30))).not.toBeNull();
  });

  it("go between a learner and the desk: news, seen, a note only the desk reads, opened again by a reply", async () => {
    const { id } = (await store.addReport(A, "l-1", report("a", { kind: "problem", ref: { id: "p-1", slug: "two-sum", title: "Two Sum" }, topic: "tests" }), at(0)))!;
    await store.addReport(A, "l-2", report("b", { kind: "problem", ref: { id: "p-1", slug: "two-sum", title: "Two Sum" } }), at(1));
    expect((await store.reports(A, "l-1"))[0]).toMatchObject({ status: "open", unread: false, ref: { slug: "two-sum" } });
    expect((await store.staffReport(A, id))!.report).toMatchObject({ waiting: true, same: 1, learner: { name: "Asha" } });

    await store.staffReply(A, id, DESK, "Only for us", true, at(2));
    expect((await store.report(A, "l-1", id))!.messages).toEqual([]);
    expect((await store.reports(A, "l-1")).find((r) => r.id === id)).toMatchObject({ unread: false, status: "open" });

    const replied = await store.staffReply(A, id, DESK, "Which test?", false, at(3));
    expect(replied!.report).toMatchObject({ status: "in_progress", assigned: DESK, waiting: false });
    expect(replied!.messages.map((m) => m.internal)).toEqual([true, false]);
    expect((await store.report(A, "l-1", id))!).toMatchObject({ report: { unread: true, status: "in_progress" }, messages: [{ author: "staff", body: "Which test?" }] });
    expect(await store.markSeen(A, "l-1", id, at(4))).toBe(true);
    expect(await store.markSeen(A, "l-2", id, at(4))).toBe(false);
    expect((await store.report(A, "l-1", id))!.report.unread).toBe(false);

    const now = (await store.staffReport(A, id))!.report.version;
    expect(await store.updateReport(A, id, now, { status: "fixed" }, at(5))).toMatchObject({ before: "in_progress", report: { status: "fixed" } });
    await expect(store.updateReport(A, id, now, { status: "closed" }, at(6))).rejects.toBeInstanceOf(HelpChanged);
    expect((await store.report(A, "l-1", id))!.report.unread).toBe(true);

    expect(await store.learnerReply(A, "l-2", id, "not mine", at(7))).toBe("missing");
    expect(await store.learnerReply(A, "l-1", id, "Test 3 still fails", at(7))).toBe("sent");
    expect((await store.staffReport(A, id))!.report).toMatchObject({ status: "open", waiting: true });
    expect(await store.report(A, "l-2", id)).toBeNull();
    expect(await store.staffReport(B, id)).toBeNull();
  });

  it("row-level security keeps a learner to their own, without the desk's notes, and lets them write nothing", async () => {
    const { id } = (await store.addReport(A, "l-1", report("a"), at(0)))!;
    await store.staffReply(A, id, DESK, "Only for us", true, at(1));
    const read = (s: TransactionSettings, table: string) => sql.transaction((tx) => tx.query(`SELECT id FROM ${table}`), s);
    expect(await read(scope("org-a", "learner", "l-1"), "learn_reports")).toHaveLength(1);
    expect(await read(scope("org-a", "learner", "l-1"), "learn_report_messages")).toEqual([]);
    expect(await read(scope("org-a", "learner", "l-2"), "learn_reports")).toEqual([]);
    expect(await read(scope("org-b", "staff"), "learn_reports")).toEqual([]);
    expect(await sql.transaction((tx) => tx.query(`UPDATE learn_reports SET status = 'closed' RETURNING id`), scope("org-a", "learner", "l-1"))).toEqual([]);
  });

  it("queue: what waits oldest first, filtered, searched and paged; what is done newest first", async () => {
    const ids: string[] = [];
    for (let i = 0; i < 5; i++) ids.push((await store.addReport(A, i % 2 === 0 ? "l-1" : "l-2", report(`n${i}`), at(i)))!.id);
    const first = await store.queue(A, { statuses: ["open"], limit: 2 });
    expect(first.map((r) => r.id)).toEqual(ids.slice(0, 2));
    const next = await store.queue(A, { statuses: ["open"], limit: 9, after: { at: first[1]!.createdAt, id: first[1]!.id } });
    expect(next.map((r) => r.id)).toEqual(ids.slice(2));
    expect((await store.queue(A, { statuses: ["open"], words: ["bina", "n3"], limit: 9 })).map((r) => r.id)).toEqual([ids[3]]);
    // A word is a word, never a pattern.
    expect(await store.queue(A, { statuses: ["open"], words: ["%"], limit: 9 })).toEqual([]);
    await store.updateReport(A, ids[0]!, 1, { status: "closed", assigned: DESK }, at(9));
    await store.updateReport(A, ids[1]!, 1, { status: "fixed" }, at(9));
    expect((await store.queue(A, { statuses: ["fixed", "closed"], limit: 9 })).map((r) => r.id)).toEqual([ids[1], ids[0]]);
    expect((await store.queue(A, { statuses: ["closed"], assignedTo: "s-1", limit: 9 })).map((r) => r.id)).toEqual([ids[0]]);
    expect(await store.queueCounts(A)).toEqual({ open: 3, in_progress: 0, fixed: 1, closed: 1 });
  });

  it("go with the account, replies and all, and are in the download without the desk's notes", async () => {
    const { id } = (await store.addReport(A, "l-1", report("a"), at(0)))!;
    await store.addReport(A, "l-2", report("b"), at(0));
    await store.staffReply(A, id, DESK, "Only for us", true, at(1));
    await store.staffReply(A, id, DESK, "Thanks, looking", false, at(2));
    await sql.transaction(async (tx) => {
      const mine = await LEARN_HELP_DATA.read(tx, A, "l-1");
      expect(mine).toMatchObject({ reports: [{ messages: [{ from: "the team", body: "Thanks, looking" }] }] });
      expect(JSON.stringify(mine)).not.toMatch(/Only for us|Ravi/);
      await LEARN_HELP_DATA.erase(tx, A, "l-1");
      expect(await LEARN_HELP_DATA.read(tx, A, "l-1")).toBeNull();
      expect(await tx.query(`SELECT id FROM learn_report_messages`)).toEqual([]);
      expect(await LEARN_HELP_DATA.read(tx, A, "l-2")).not.toBeNull();
    }, scope("org-a", "staff"));
  });
});

describe("help pages", () => {
  const category = { slug: "running-code", title: { en: "Running code", hg: "Code chalana" }, icon: "code", position: 1 } as const;
  const page = (categoryId: string, change: Partial<HelpArticleDraft> = {}): HelpArticleDraft => ({ slug: "time-limit", categoryId, kind: "fix", title: { en: "Time limit exceeded", hg: "" }, body: { en: "Your code took too long.", hg: "Code ne zyada samay liya." }, keywords: "TLE", position: 0, published: true, ...change });

  it("are written by staff with a version each, and a learner reads those published", async () => {
    const c = (await store.saveCategory(A, null, 0, category, 9))!;
    const a = await store.saveArticle(A, null, 0, page(c.id), "Ravi", 9);
    if (typeof a === "string") throw new Error(a);
    expect(await store.saveArticle(A, null, 0, page(c.id, { slug: "draft-page", published: false }), "Ravi", 9)).toMatchObject({ published: false });
    expect((await store.help(practiceLearner(A, null))).articles.map((x) => x.slug)).toEqual(["time-limit"]);
    expect((await store.help(practiceStaff(A))).articles).toHaveLength(2);
    expect(await store.article(practiceLearner(A, null), { slug: "draft-page" })).toBeNull();
    expect((await store.help(practiceLearner(B, null))).categories).toEqual([]);

    await expect(store.saveArticle(A, null, 0, page(c.id), "Ravi", 9)).rejects.toBeInstanceOf(HelpSlugTaken);
    expect(await store.saveArticle(A, a.id, 1, page(c.id, { published: false }), "Ravi", 9)).toMatchObject({ version: 2, published: false });
    await expect(store.saveArticle(A, a.id, 1, page(c.id), "Ravi", 9)).rejects.toBeInstanceOf(HelpChanged);
    expect(await store.saveArticle(A, null, 0, page("nowhere", { slug: "other" }), "Ravi", 9)).toBe("missing");
    expect(await store.saveArticle(A, null, 0, page(c.id, { slug: "other" }), "Ravi", 2)).toBe("full");
    expect(await store.deleteCategory(A, c.id)).toBe("not_empty");
    for (const x of (await store.help(practiceStaff(A))).articles) expect(await store.deleteArticle(A, x.id)).toBe(true);
    expect(await store.deleteCategory(A, c.id)).toBe("deleted");
    expect(await store.deleteCategory(A, c.id)).toBe("missing");
  });

  it("are found by every word, in either language or the keywords, a title first", async () => {
    const c = (await store.saveCategory(A, null, 0, category, 9))!;
    const add = async (change: Partial<HelpArticleDraft>) => ((await store.saveArticle(A, null, 0, page(c.id, change), "Ravi", 9)) as { id: string }).id;
    const inBody = await add({ slug: "judge", title: { en: "How the judge works", hg: "" }, body: { en: "It stops at the time limit.", hg: "" }, keywords: "", position: 0 });
    const inTitle = await add({ position: 5 });
    await add({ slug: "hidden", published: false });
    expect(await store.searchHelp(A, ["time", "limit"], 9)).toEqual([inTitle, inBody]);
    expect(await store.searchHelp(A, ["tle"], 9)).toEqual([inTitle]);
    expect(await store.searchHelp(A, ["samay"], 9)).toEqual([inTitle]);
    expect(await store.searchHelp(A, ["%"], 9)).toEqual([]);
    expect(await store.searchHelp(A, [], 9)).toEqual([]);
  });

  it("the starter pages come once, as drafts, and touch nothing already written", async () => {
    await store.saveCategory(A, null, 0, { ...category, title: { en: "Ours", hg: "" } }, 9);
    const starter = [{ slug: "time-limit", category: "running-code", kind: "fix" as const, title: { en: "T", hg: "" }, body: { en: "B", hg: "" }, keywords: "", position: 0, published: true }];
    const added = await Promise.all([store.addStarter(A, [category], starter, "Ravi"), store.addStarter(A, [category], starter, "Ravi")]);
    expect(added.reduce((a, b) => a + b, 0)).toBe(1);
    const { categories, articles } = await store.help(practiceStaff(A));
    expect(categories.map((c) => c.title.en)).toEqual(["Ours"]);
    expect(articles).toMatchObject([{ published: false }]);
  });
});

describe("the status notice", () => {
  it("is saved from the version read, the ones still on first, each organisation's own", async () => {
    const one = (await store.saveOutage(A, null, 0, { level: "down", title: "Code does not run", body: "", fixedAt: null }, "Ravi", at(0)))!;
    await store.saveOutage(A, null, 0, { level: "notice", title: "Later", body: "", fixedAt: at(5).toISOString() }, "Ravi", at(4));
    expect((await store.outages(practiceLearner(A, null), 9)).map((o) => o.title)).toEqual(["Code does not run", "Later"]);
    expect(await store.saveOutage(A, one.id, 1, { ...one, fixedAt: at(9).toISOString() }, "Ravi", at(9))).toMatchObject({ version: 2, fixedAt: at(9).toISOString(), startedAt: at(0).toISOString() });
    await expect(store.saveOutage(A, one.id, 1, one, "Ravi", at(9))).rejects.toBeInstanceOf(HelpChanged);
    expect(await store.saveOutage(A, "nowhere", 1, one, "Ravi", at(9))).toBeNull();
    expect(await store.outages(practiceLearner(B, null), 9)).toEqual([]);
    expect(await store.deleteOutage(B, one.id)).toBe(false);
    expect(await store.deleteOutage(A, one.id)).toBe(true);
    await expect(sql.transaction((tx) => tx.query(`INSERT INTO learn_outages (org_id, id, level, title) VALUES ('org-a', 'x', 'down', 'x')`), scope("org-a", "learner", "l-1"))).rejects.toThrow(/row-level security/);
  });
});
