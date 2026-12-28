import { PGlite } from "@electric-sql/pglite";
import { orgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { migrate } from "./migrate.js";
import { pgliteExecutor, ScopeConflict, type SqlExecutor, type TransactionSettings } from "./sql.js";
import { STORED_VISUAL_KINDS, VisualStore, type VisualInput, type VisualOwner } from "./visual-store.js";

/**
 * The live visuals of published problems and lessons (migration 0081, plan P12; F2-dryrun.md §3.5, F2-A1, F2-A3):
 * written in the publish's transaction, read by staff only. As `parikshaa_app`.
 */

const A = orgId("org-a");
const B = orgId("org-b");
const ME = { id: "staff-1", name: "Asha" };
const HASH = (n: number) => n.toString(16).padStart(64, "0");
const PROBLEM: VisualOwner = { kind: "problem", id: "p-1" };
const LESSON: VisualOwner = { kind: "lesson", id: "l-1" };
const ITEM = { slug: "two-pointers", version: 1 };

const scope = (org: string, actor: string): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

const doc = (frames: number, note = "") => ({
  schema: "parikshaa.visual/frames@1",
  kind: "dry-run",
  gen: "trace:viz-harness@1",
  frames: Array.from({ length: frames }, (_, i) => ({ step: `s${i}`, caption: { en: `Step ${i}${note}` }, state: {} })),
});

const visual = (key: string, over: Partial<VisualInput> = {}): VisualInput => ({
  key,
  kind: "dry-run",
  source: "trace",
  lockedWith: "editorial",
  alt: { en: `The ${key} dry run, one step at a time`, "hi-Latn": `${key} ka dry run, ek ek kadam` },
  size: { w: 640, h: 360 },
  doc: doc(5),
  hash: HASH(1),
  bytes: 1200,
  frames: 5,
  ...over,
});
const lessonVisual = (key: string, over: Partial<VisualInput> = {}) => visual(key, { source: "authored", lockedWith: "lesson", ...over });

let db: PGlite;
let sql: SqlExecutor;
let store: VisualStore;
let ids: number;
let clock: number;
const at = () => new Date((clock += 1000));

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, editorial) VALUES
      ('org-a', 'p-1', 'two-pointers', 'Two pointers', '{"kind": "code"}', 'easy', 'v1 [[visual:walk]]'),
      ('org-a', 'p-2', 'prefix-sums', 'Prefix sums', '{"kind": "code"}', 'easy', ''),
      ('org-b', 'p-1', 'their-problem', 'Theirs', '{"kind": "code"}', 'easy', '');
    INSERT INTO prep_lessons (org_id, id, slug, title, body) VALUES ('org-a', 'l-1', 'call-stack', 'The call stack', '# Frames');
  `);
  await sql.exec(`SET ROLE parikshaa_app`);
  ids = 0;
  store = new VisualStore(sql, { newId: () => `v-${++ids}` });
  clock = Date.parse("2026-12-03T10:00:00Z");
});

afterEach(async () => {
  await db.close();
});

/** Rows as the site's staff see them, by owner and key. */
const rows = (org = "org-a") =>
  sql.transaction(
    (tx) => tx.query(`SELECT id, problem_id, lesson_id, visual_key, hash, item_version, updated_at, hidden_at FROM content_visuals ORDER BY problem_id, lesson_id, visual_key`),
    scope(org, "staff"),
  );

describe("VisualStore (migration 0081)", () => {
  it("writes a problem's and a lesson's visuals, lists them without their docs, and serves one with its doc", async () => {
    expect(await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk"), visual("still", { kind: "array", source: "authored", frames: 1, doc: doc(1), hash: HASH(2) })], at())).toEqual({
      written: ["walk", "still"],
      removed: [],
      unchanged: [],
    });
    const table = lessonVisual("growth", { kind: "table", frames: 1, doc: { schema: "parikshaa.visual/frames@1", kind: "grid", frames: [] }, hash: HASH(3) });
    await store.replaceFor(sql, A, LESSON, { slug: "call-stack", version: 2 }, [lessonVisual("fib-stack"), table], at());

    const listed = await store.listFor(A, PROBLEM);
    expect(listed.map((v) => v.key)).toEqual(["still", "walk"]);
    expect(listed[1]).toEqual({
      id: "v-1",
      owner: PROBLEM,
      key: "walk",
      kind: "dry-run",
      source: "trace",
      lockedWith: "editorial",
      alt: { en: "The walk dry run, one step at a time", "hi-Latn": "walk ka dry run, ek ek kadam" },
      size: { w: 640, h: 360 },
      hash: HASH(1),
      bytes: 1200,
      frames: 5,
      item: ITEM,
      hidden: null,
      updatedAt: "2026-12-03T10:00:01.000Z",
    });
    expect(listed.some((v) => "doc" in v)).toBe(false);
    expect((await store.listFor(A, LESSON)).map((v) => [v.key, v.kind, v.lockedWith, v.item])).toEqual([
      ["fib-stack", "dry-run", "lesson", { slug: "call-stack", version: 2 }],
      ["growth", "table", "lesson", { slug: "call-stack", version: 2 }],
    ]);

    expect(await store.one(A, PROBLEM, "walk")).toEqual({ ...listed[1], doc: doc(5) });
    expect((await store.one(A, LESSON, "growth"))?.doc).toEqual(table.doc);
    // A key is the owner's own: the lesson has no "walk", the other problem nothing.
    expect(await store.one(A, LESSON, "walk")).toBeNull();
    expect(await store.listFor(A, { kind: "problem", id: "p-2" })).toEqual([]);
  });

  it("replaces the set: a new key is added, a changed one written in place, a dropped one removed, an unchanged one left alone", async () => {
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk"), visual("keep", { hash: HASH(7) }), visual("drop")], at());
    const before = await rows();

    // v2: walk's doc changed, keep is the same, drop is gone, fresh is new.
    const v2 = { slug: ITEM.slug, version: 2 };
    const keep = visual("keep", { hash: HASH(7) });
    expect(await store.replaceFor(sql, A, PROBLEM, v2, [visual("walk", { doc: doc(6, "!"), hash: HASH(9), frames: 6 }), keep, visual("fresh")], at())).toEqual({
      written: ["walk", "keep", "fresh"],
      removed: ["drop"],
      unchanged: [],
    });
    const after = await rows();
    const byKey = (list: typeof after) => Object.fromEntries(list.map((r) => [r.visual_key, r]));
    // Written in place: the same id, so a hide and a staff link still point at it.
    expect(byKey(after).walk).toMatchObject({ id: byKey(before).walk!.id, hash: HASH(9), item_version: 2 });
    // The new version's number is written even where the doc is the same.
    expect(byKey(after).keep).toMatchObject({ id: byKey(before).keep!.id, item_version: 2 });
    expect(byKey(after).fresh).toMatchObject({ id: "v-6", item_version: 2 });
    expect(Object.keys(byKey(after)).sort()).toEqual(["fresh", "keep", "walk"]);
    expect((await store.one(A, PROBLEM, "walk"))?.doc).toEqual(doc(6, "!"));

    // The same content again (a re-projection): nothing is written, not even the time.
    const again = await store.replaceFor(sql, A, PROBLEM, v2, [visual("walk", { doc: doc(6, "!"), hash: HASH(9), frames: 6 }), keep, visual("fresh")], at());
    expect(again).toEqual({ written: [], removed: [], unchanged: ["walk", "keep", "fresh"] });
    expect(await rows()).toEqual(after);
    // A doc with the same hash but other content (a caller's bug) is written all the same: the doc is compared too.
    expect((await store.replaceFor(sql, A, PROBLEM, v2, [visual("walk", { doc: doc(6, "?"), hash: HASH(9), frames: 6 }), keep, visual("fresh")], at())).written).toEqual(["walk"]);

    // A version with no visuals takes them all away; the other problem's and the lesson's are not touched.
    await store.replaceFor(sql, A, { kind: "problem", id: "p-2" }, { slug: "prefix-sums", version: 1 }, [visual("walk")], at());
    await store.replaceFor(sql, A, LESSON, { slug: "call-stack", version: 1 }, [lessonVisual("walk")], at());
    expect(await store.replaceFor(sql, A, PROBLEM, { slug: ITEM.slug, version: 3 }, [], at())).toEqual({ written: [], removed: ["fresh", "keep", "walk"], unchanged: [] });
    expect((await rows()).map((r) => [r.problem_id, r.lesson_id, r.visual_key])).toEqual([
      ["p-2", null, "walk"],
      [null, "l-1", "walk"],
    ]);
  });

  it("leaves the rows it is asked to keep as they are, doc and version, and removes the rest the set does not give", async () => {
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk"), visual("old"), visual("drop")], at());
    const before = Object.fromEntries((await rows()).map((r) => [r.visual_key, r]));
    // Re-projecting v1 with walk's doc not built for what it holds now: walk is kept, old written, drop gone.
    expect(await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("old", { hash: HASH(8) })], at(), ["walk"])).toEqual({ written: ["old"], removed: ["drop"], unchanged: [] });
    const after = Object.fromEntries((await rows()).map((r) => [r.visual_key, r]));
    expect(Object.keys(after).sort()).toEqual(["old", "walk"]);
    expect(after.walk).toEqual(before.walk);
    expect((await store.one(A, PROBLEM, "walk"))?.doc).toEqual(visual("walk").doc);
    // A key both given and kept is a caller's bug: refused before anything is written.
    await expect(store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk")], at(), ["walk"])).rejects.toThrow(/"walk" is both given and kept/);
    expect(Object.keys(Object.fromEntries((await rows()).map((r) => [r.visual_key, r]))).sort()).toEqual(["old", "walk"]);
  });

  it("runs in the caller's transaction: a publish that fails later, or a visual the database refuses, leaves the live version as it was", async () => {
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk"), visual("old")], at());
    const before = await rows();
    const editorial = async () => (await sql.transaction((tx) => tx.query<{ editorial: string }>(`SELECT editorial FROM practice_problems WHERE id = 'p-1'`), scope("org-a", "staff")))[0]!.editorial;

    // The publish writes the row and the visuals, then fails on a later step: none of it is kept.
    await expect(
      sql.transaction(async (tx) => {
        await tx.query(`UPDATE practice_problems SET editorial = 'v2 [[visual:new]]' WHERE org_id = 'org-a' AND id = 'p-1'`);
        expect(await store.replaceFor(tx, A, PROBLEM, { slug: ITEM.slug, version: 2 }, [visual("new")], at())).toEqual({ written: ["new"], removed: ["old", "walk"], unchanged: [] });
        throw new Error("marking the version published failed");
      }, scope("org-a", "staff")),
    ).rejects.toThrow("marking the version published failed");
    expect(await rows()).toEqual(before);
    expect(await editorial()).toBe("v1 [[visual:walk]]");

    // A visual the database refuses (21 frames) refuses the publish: the row is not written either.
    await expect(
      sql.transaction(async (tx) => {
        await tx.query(`UPDATE practice_problems SET editorial = 'v2' WHERE org_id = 'org-a' AND id = 'p-1'`);
        await store.replaceFor(tx, A, PROBLEM, { slug: ITEM.slug, version: 2 }, [visual("walk"), visual("long", { frames: 21 })], at());
      }, scope("org-a", "staff")),
    ).rejects.toThrow(/content_visuals_frames_check/);
    expect(await rows()).toEqual(before);
    expect(await editorial()).toBe("v1 [[visual:walk]]");

    // Inside a transaction that succeeds, it commits with it.
    await sql.transaction(async (tx) => {
      await tx.query(`UPDATE practice_problems SET editorial = 'v2 [[visual:walk]]' WHERE org_id = 'org-a' AND id = 'p-1'`);
      await store.replaceFor(tx, A, PROBLEM, { slug: ITEM.slug, version: 2 }, [visual("walk")], at());
    }, scope("org-a", "staff"));
    expect((await rows()).map((r) => [r.visual_key, r.item_version])).toEqual([["walk", 2]]);

    // A transaction in another scope cannot run it: a learner's, or another organisation's staff.
    for (const other of [scope("org-a", "learner"), scope("org-b", "staff")]) {
      await expect(sql.transaction((tx) => store.replaceFor(tx, A, PROBLEM, ITEM, [], at()), other)).rejects.toThrow(ScopeConflict);
    }
    expect((await rows()).map((r) => r.visual_key)).toEqual(["walk"]);
  });

  it("refuses a key given twice, or one that is not a visual id, before it writes anything", async () => {
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk")], at());
    const before = await rows();
    await expect(store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk"), visual("walk", { hash: HASH(2) })], at())).rejects.toThrow(/"walk" is given twice/);
    await expect(store.replaceFor(sql, A, PROBLEM, ITEM, [visual("Walk Through")], at())).rejects.toThrow(/not a visual id/);
    await expect(store.replaceFor(sql, A, PROBLEM, ITEM, [visual("k".repeat(41))], at())).rejects.toThrow(/not a visual id/);
    expect(await rows()).toEqual(before);
  });

  it("is held by the database to what F2 allows: the lock its owner has, the kinds, the caps, the alt's languages", async () => {
    const refused = (owner: VisualOwner, v: VisualInput, constraint: RegExp, item = ITEM) => expect(store.replaceFor(sql, A, owner, item, [v], at())).rejects.toThrow(constraint);

    // F2-A1: a problem's visual opens with its editorial, a lesson's with the lesson; only a scene with the statement (0121).
    await refused(PROBLEM, visual("walk", { lockedWith: "lesson" }), /content_visuals_lock_of_owner/);
    await refused(LESSON, visual("walk", { lockedWith: "editorial" }), /content_visuals_lock_of_owner/);
    await refused(PROBLEM, visual("walk", { lockedWith: "statement" }), /content_visuals_statement_is_scene/);
    await refused(LESSON, visual("scene", { kind: "scene", lockedWith: "statement" }), /content_visuals_lock_of_owner/);
    await refused(PROBLEM, visual("walk", { lockedWith: "page" as never }), /content_visuals_locked_with_check/);
    // Kinds the player draws; a mermaid or a timeline is not one.
    for (const kind of ["mermaid", "timeline", ""]) await refused(PROBLEM, visual("walk", { kind: kind as never }), /content_visuals_kind_check/);
    await refused(PROBLEM, visual("walk", { source: "ai" as never }), /content_visuals_source_check/);
    await refused(PROBLEM, visual("scene", { kind: "scene", lockedWith: "statement", frames: 41 }), /content_visuals_frames_check/);
    // Caps: 1 to 20 frames (a scene's 40), a doc of at most 256 KB (its canonical size, and a backstop on the doc itself), a SHA-256.
    for (const frames of [0, 21]) await refused(PROBLEM, visual("walk", { frames }), /content_visuals_frames_check/);
    for (const bytes of [1, 262_145]) await refused(PROBLEM, visual("walk", { bytes }), /content_visuals_bytes_check/);
    await refused(PROBLEM, visual("walk", { doc: { ...doc(5), pad: "x".repeat(524_288) } }), /content_visuals_doc_ok/);
    for (const d of [[doc(5)], "a doc", 5]) await refused(PROBLEM, visual("walk", { doc: d }), /content_visuals_doc_ok/);
    for (const hash of ["", HASH(1).toUpperCase().replace(/0/g, "A"), HASH(1).slice(1)]) await refused(PROBLEM, visual("walk", { hash }), /content_visuals_hash_check/);
    // The alt: English, Hinglish or both, each a string of 1 to 2,000 characters; no other language.
    for (const alt of [{}, { fr: "Une marche, pas a pas" }, { en: "" }, { en: 5 }, { en: "x".repeat(2001) }, { en: "A walk", "hi-Latn": "" }, ["A walk"]]) {
      await refused(PROBLEM, visual("walk", { alt: alt as never }), /content_visuals_alt_ok/);
    }
    for (const size of [{ w: 0, h: 10 }, { w: 10 }, { w: "10", h: 10 }, { w: 10, h: 10, d: 1 }, { w: 10, h: 100_001 }]) {
      await refused(PROBLEM, visual("walk", { size: size as never }), /content_visuals_size_ok/);
    }
    await refused(PROBLEM, visual("walk"), /content_visuals_item_slug_check/, { slug: "Two Pointers", version: 1 });
    await refused(PROBLEM, visual("walk"), /content_visuals_item_version_check/, { slug: ITEM.slug, version: 0 });
    // A visual of a problem the site does not have.
    await refused({ kind: "problem", id: "p-none" }, visual("walk"), /foreign key/);
    expect(await rows()).toEqual([]);

    // Hinglish alone is an alt, for an item written in Hinglish.
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk", { alt: { "hi-Latn": "Do pointer, ek ek kadam" } })], at());
    expect((await store.one(A, PROBLEM, "walk"))?.alt).toEqual({ "hi-Latn": "Do pointer, ek ek kadam" });
  });

  it("keeps a problem's scene, opened with its statement, beside its editorial's dry runs", async () => {
    const scene = visual("scene", { kind: "scene", source: "authored", lockedWith: "statement", doc: { schema: "parikshaa.visual/scene@1" }, frames: 40 });
    expect((await store.replaceFor(sql, A, PROBLEM, ITEM, [scene, visual("walk")], at())).written).toEqual(["scene", "walk"]);
    expect((await store.replaceFor(sql, A, PROBLEM, ITEM, [scene, visual("walk")], at())).unchanged).toEqual(["scene", "walk"]);
    expect((await store.listFor(A, PROBLEM)).map((v) => [v.key, v.kind, v.lockedWith, v.frames])).toEqual([
      ["scene", "scene", "statement", 40],
      ["walk", "dry-run", "editorial", 5],
    ]);
    expect(await store.one(A, PROBLEM, "scene")).toMatchObject({ doc: scene.doc, alt: scene.alt });
  });

  it("takes every kind STORED_VISUAL_KINDS names, table too: the store's list and the database's are one list", async () => {
    const visuals = STORED_VISUAL_KINDS.map((kind) => visual(`kind-${kind}`, { kind }));
    expect((await store.replaceFor(sql, A, PROBLEM, ITEM, visuals, at())).written).toHaveLength(STORED_VISUAL_KINDS.length);
    expect((await store.listFor(A, PROBLEM)).map((v) => v.kind).sort()).toEqual([...STORED_VISUAL_KINDS].sort());
  });

  it("hides a visual from learners with who and why, keeps it hidden through a later publish, and shows it again", async () => {
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk"), visual("other")], at());
    const walk = (await store.listFor(A, PROBLEM)).find((v) => v.key === "walk")!;

    const hidden = await store.setHidden(A, walk.id, true, ME, "  The third frame shows the wrong index.  ", new Date("2026-12-04T09:00:00Z"));
    expect(hidden).toEqual({ ...walk, hidden: { at: "2026-12-04T09:00:00.000Z", by: ME, reason: "The third frame shows the wrong index." } });
    // What a learner route reads skips it; staff's preview has it, doc and all.
    expect(await store.one(A, PROBLEM, "walk")).toBeNull();
    expect(await store.one(A, PROBLEM, "walk", { withHidden: true })).toEqual({ ...hidden, doc: doc(5) });
    expect(await store.one(A, PROBLEM, "other")).not.toBeNull();
    expect((await store.listFor(A, PROBLEM)).map((v) => [v.key, v.hidden?.reason ?? null])).toEqual([
      ["other", null],
      ["walk", "The third frame shows the wrong index."],
    ]);

    // A new version with the same key, even a changed doc, does not show it again: staff do.
    await store.replaceFor(sql, A, PROBLEM, { slug: ITEM.slug, version: 2 }, [visual("walk", { hash: HASH(5) }), visual("other")], at());
    expect((await store.one(A, PROBLEM, "walk", { withHidden: true }))?.hidden).toEqual(hidden!.hidden);
    expect(await store.one(A, PROBLEM, "walk")).toBeNull();

    // Shown again: who hid it and why are cleared (the audit log keeps them).
    const shown = await store.setHidden(A, walk.id, false, ME);
    expect(shown?.hidden).toBeNull();
    expect((await store.one(A, PROBLEM, "walk"))?.hash).toBe(HASH(5));

    // A hide with no reason, or only spaces, has none.
    expect((await store.setHidden(A, walk.id, true, ME, "   "))?.hidden?.reason).toBeNull();
    // A reason is at most 300 characters; an unknown id is null.
    await expect(store.setHidden(A, walk.id, true, ME, "r".repeat(301))).rejects.toThrow(/content_visuals_hidden_reason_check/);
    expect(await store.setHidden(A, "v-none", true, ME, "gone")).toBeNull();
  });

  it("keeps an organisation's visuals to its own staff: a learner reads and writes none, another organisation sees none", async () => {
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk")], at());
    await store.replaceFor(sql, A, LESSON, { slug: "call-stack", version: 1 }, [lessonVisual("fib-stack")], at());
    const [walk] = await store.listFor(A, PROBLEM);

    // A learner of the site, signed in or not: no policy, no rows, whatever the lock (the API checks it, then reads as staff).
    for (const learnerId of ["", "learner-1"]) {
      const learner = { ...scope("org-a", "learner"), "parikshaa.learner_id": learnerId };
      expect(await sql.transaction((tx) => tx.query(`SELECT * FROM content_visuals`), learner)).toEqual([]);
      expect(await sql.transaction((tx) => tx.query(`UPDATE content_visuals SET hidden_at = NULL RETURNING id`), learner)).toEqual([]);
      await expect(
        sql.transaction(
          (tx) =>
            tx.query(
              `INSERT INTO content_visuals (org_id, id, problem_id, visual_key, locked_with, kind, source, alt, size, doc, hash, bytes, frames, item_slug, item_version)
               VALUES ('org-a', 'mine', 'p-2', 'walk', 'editorial', 'dry-run', 'trace', '{"en": "A walk"}', '{"w": 1, "h": 1}', '{}', $1, 2, 1, 'prefix-sums', 1)`,
              [HASH(1)],
            ),
          learner,
        ),
      ).rejects.toThrow(/row-level security/);
    }

    // Another organisation's staff: its own problem p-1 has none, and A's are out of its reach.
    expect(await store.listFor(B, PROBLEM)).toEqual([]);
    expect(await store.one(B, PROBLEM, "walk", { withHidden: true })).toBeNull();
    expect(await store.setHidden(B, walk!.id, true, ME, "not yours")).toBeNull();
    expect(await rows("org-b")).toEqual([]);
    // B's own publish of its p-1 removes none of A's.
    expect(await store.replaceFor(sql, B, PROBLEM, { slug: "their-problem", version: 1 }, [], at())).toEqual({ written: [], removed: [], unchanged: [] });
    expect((await rows()).map((r) => r.visual_key)).toEqual(["walk", "fib-stack"]);
    expect((await store.one(A, PROBLEM, "walk"))?.hidden).toBeNull();
  });

  it("goes with its problem or lesson: deleting one deletes its visuals", async () => {
    await store.replaceFor(sql, A, PROBLEM, ITEM, [visual("walk")], at());
    await store.replaceFor(sql, A, { kind: "problem", id: "p-2" }, { slug: "prefix-sums", version: 1 }, [visual("walk")], at());
    await store.replaceFor(sql, A, LESSON, { slug: "call-stack", version: 1 }, [lessonVisual("fib-stack")], at());

    // Staff may delete a lesson; the visuals go with it, past the table's own policies.
    await sql.transaction((tx) => tx.query(`DELETE FROM prep_lessons WHERE id = 'l-1'`), scope("org-a", "staff"));
    expect((await rows()).map((r) => [r.problem_id, r.lesson_id])).toEqual([
      ["p-1", null],
      ["p-2", null],
    ]);
    // A problem is not deleted by the API; where an operator does, its visuals go too.
    await sql.exec(`RESET ROLE; DELETE FROM practice_problems WHERE org_id = 'org-a' AND id = 'p-1'; SET ROLE parikshaa_app`);
    expect((await rows()).map((r) => r.problem_id)).toEqual(["p-2"]);
  });
});
