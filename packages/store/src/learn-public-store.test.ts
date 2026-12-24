import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type BlogDraft, type PublicPage } from "@parikshaa/core";
import { BlogSlugTaken, LearnPublicStore, PublicChanged } from "./learn-public-store.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0109 and its store: who may read and write each table, versions, and what a list never reads. As `parikshaa_app`, so row-level security is live. */

const A = orgId("org-a");
const B = orgId("org-b");
let db: PGlite;
let sql: SqlExecutor;
let store: LearnPublicStore;
const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const run = (q: string, s: TransactionSettings) => sql.transaction((tx) => tx.query(q), s);

const none = { en: "", hg: "" };
const page = { seo: { title: none, description: none }, sections: [], referral: null } as PublicPage;
const post = (slug: string): BlogDraft => ({ slug, title: { en: slug, hg: "" }, summary: none, body: { en: "words", hg: "" }, tags: ["a"], author: "Team", featured: false, seo: { title: none, description: none } });
const at = new Date("2026-12-10T00:00:00Z");

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  store = new LearnPublicStore(sql);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO prep_stories (org_id, id, learner_id, company, role, story, author_name, status) VALUES ('org-a', 's-1', 'l-1', 'Acme', 'SDE', repeat('x', 60), 'One', 'published');
  `);
  await db.exec("SET ROLE parikshaa_app");
});
afterEach(async () => {
  await db.close();
});

describe("migration 0109", () => {
  it("keeps each organisation's rows, and each learner's, to themselves", async () => {
    await store.savePage(A, "landing", page, 0, "Ravi");
    await store.addPost(A, "p-1", post("one"), 1, "Ravi", 10);
    await store.agreeToHall(A, "l-1", "s-1", "One", 1, at);
    await store.makeReferralCode(A, "l-1", "INV-AAAA2222", 10);
    expect(await store.pages(B)).toEqual([]);
    expect(await store.posts(B)).toEqual([]);
    expect(await store.referralCode(B, { code: "INV-AAAA2222" })).toBeNull();
    for (const table of ["learn_hall_entries", "learn_referral_codes"]) {
      expect(await run(`SELECT 1 FROM ${table}`, scope("org-a", "learner", "l-1")), table).toHaveLength(1);
      expect(await run(`SELECT 1 FROM ${table}`, scope("org-a", "learner", "l-2")), table).toEqual([]);
      expect(await run(`SELECT 1 FROM ${table}`, scope("org-b", "staff")), table).toEqual([]);
    }
    // A learner reads no draft, and cannot put a story up or write themselves a reward.
    expect(await run(`SELECT 1 FROM learn_public_pages`, scope("org-a", "learner", "l-1"))).toEqual([]);
    expect(await run(`UPDATE learn_hall_entries SET status = 'shown', decided_at = now() RETURNING story_id`, scope("org-a", "learner", "l-1"))).toEqual([]);
    await expect(run(`INSERT INTO learn_public_pages (org_id, id, draft, updated_by) VALUES ('org-a', 'blog', '{}', 'x')`, scope("org-a", "learner", "l-1"))).rejects.toThrow();
    await expect(run(`DELETE FROM learn_referral_rewards`, scope("org-a", "staff"))).rejects.toThrow(/permission denied/);
  });

  it("takes a story out of the hall of fame with the story", async () => {
    await store.agreeToHall(A, "l-1", "s-1", "One", 1, at);
    // As deleting the account does it (PracticeStore.eraseLearner): the stories go by the function, the entry with them.
    await run(`UPDATE learners SET erased_at = now() WHERE id = 'l-1'`, scope("org-a", "staff"));
    await run(`SELECT prep_erase_study('org-a', 'l-1')`, scope("org-a", "staff"));
    expect(await run(`SELECT 1 FROM learn_hall_entries`, scope("org-a", "staff"))).toEqual([]);
    expect(await store.hall(A, false)).toEqual([]);
  });
});

describe("versions", () => {
  it("refuse a save or a publish from an older one, and publish the draft as saved", async () => {
    expect((await store.savePage(A, "landing", page, 0, "Ravi")).version).toBe(1);
    await expect(store.savePage(A, "landing", page, 0, "Mina")).rejects.toThrow(PublicChanged);
    await store.savePage(A, "landing", page, 1, "Mina");
    await expect(store.setPageLive(A, "landing", true, 1, "Ravi", at)).rejects.toMatchObject({ current: 2 });
    expect(await store.livePage(A, "landing")).toBeNull();
    expect(await store.setPageLive(A, "landing", true, 2, "Ravi", at)).toMatchObject({ liveVersion: 2, publishedBy: "Ravi" });
    expect(await store.setPageLive(A, "landing", false, 2, "Ravi", at)).toMatchObject({ live: null, publishedAt: null });
    expect(await store.setPageLive(A, "blog", true, 1, "Ravi", at)).toBeNull();
  });

  it("give a post one address, kept once it was out, and lists without a body", async () => {
    await store.addPost(A, "p-1", post("one"), 1, "Ravi", 2);
    await expect(store.addPost(A, "p-2", post("one"), 1, "Ravi", 2)).rejects.toThrow(BlogSlugTaken);
    await store.addPost(A, "p-2", post("two"), 1, "Ravi", 2);
    expect(await store.addPost(A, "p-3", post("three"), 1, "Ravi", 2)).toBeNull();
    await store.setPostLive(A, "p-1", true, 1, "Ravi", at);
    expect(await store.livePosts(A)).toMatchObject([{ card: { slug: "one", tags: ["a"], minutes: 1 }, firstPublishedAt: at.toISOString() }]);
    expect(JSON.stringify(await store.livePosts(A))).not.toContain("words");
    expect(await store.liveBody(A, "one")).toEqual({ en: "words", hg: "" });
    expect(await store.liveBody(A, "two")).toBeNull();
    // Taken down and saved again, it still keeps the address readers have.
    await store.setPostLive(A, "p-1", false, 1, "Ravi", at);
    expect((await store.savePost(A, "p-1", post("uno"), 1, 1, "Ravi"))!.draft.slug).toBe("one");
    expect((await store.savePost(A, "p-2", post("dos"), 1, 1, "Ravi"))!.draft.slug).toBe("dos");
    expect(await store.deletePost(A, "p-1")).toBe(true);
  });
});

describe("an invite code", () => {
  it("is one per learner with its coupon, and stops with it", async () => {
    const made = await Promise.all(["INV-AAAA2222", "INV-BBBB2222"].map((code) => store.makeReferralCode(A, "l-1", code, 10)));
    expect(new Set(made).size).toBe(1);
    // Taken by another learner: try another.
    expect(await store.makeReferralCode(A, "l-2", made[0]!, 10)).toBeNull();
    await store.setFriendPercent(A, 25);
    await store.stopCode(A, "l-1", true, "Ravi", at);
    expect(await run(`SELECT code, value, active FROM prep_coupons`, scope("org-a", "staff"))).toEqual([{ code: made[0], value: 25, active: false }]);
  });
});
