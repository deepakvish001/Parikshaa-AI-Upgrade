import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { LEARN_LABS_DATA, LearnLabsStore, type LabDraft, type LabStepChange } from "./learn-labs-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Labs' rows (0156), as `parikshaa_app`: what is published, a learner's notebook and steps, and who may read what. */
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
const at = (minute: number) => new Date(Date.UTC(2026, 11, 29, 10, minute));
const LAB = "lab-city-sales";
const ALL = ["big", "total"];
const CELLS = [{ id: "big", source: "big = 1" }];
const draft = (more: Partial<LabDraft> = {}): LabDraft => ({
  id: LAB, version: 1, title: "City sales", summary: "Add them up.", textLanguage: "en", texts: { "hi-Latn": { title: "Bikri", summary: "Jodo." } }, subject: "python", level: "L0", minutes: 10, activities: ALL, track: "numpy-arrays", skill: "Add", tables: [{ file: "a.csv", rows: 2, bytes: 9, columns: [], note: "Ours." }], item: { secret: "the second table" }, built: { big: {} }, ...more,
});
let db: PGlite;
let sql: SqlExecutor;
let store: LearnLabsStore;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x'), ('org-b', 'l-3', 'three@example.com', 'Three', 'x');`);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new LearnLabsStore(sql);
  await store.save(A, draft());
}, 60_000);
afterAll(() => db.close());
beforeEach(async () => {
  for (const id of ["l-1", "l-2"]) await learnScoped(sql, practiceStaff(A), (tx) => LEARN_LABS_DATA.erase(tx, A, id));
});
const step = (activity: string, change: LabStepChange, minute = 1, who = "l-1") => store.step(A, who, LAB, activity, change, ALL, CELLS, at(minute));

describe("what is published", () => {
  it("keeps every version, and one off the list stays off when a new one comes", async () => {
    await store.save(A, draft({ id: "lab-other", item: { v: 1 } }));
    expect((await store.labs(A)).map((l) => l.id)).toEqual([LAB, "lab-other"]);
    expect([await store.publish(A, "lab-other", false), await store.publish(A, "lab-none", false)]).toEqual([true, false]);
    await store.save(A, draft({ id: "lab-other", version: 2, title: "Other", item: { v: 2 }, built: { b: 2 } }));
    expect((await store.labs(A)).map((l) => l.id)).toEqual([LAB]);
    expect((await store.labs(A, { all: true }))[1]).toMatchObject({ title: "Other", version: 2, published: false, track: "numpy-arrays", skill: "Add", tables: [{ file: "a.csv", rows: 2 }] });
    expect([await store.version(A, "lab-other", 1), await store.version(A, "lab-other", 2), await store.version(B, "lab-other", 1)]).toEqual([{ item: { v: 1 }, built: { big: {} } }, { item: { v: 2 }, built: { b: 2 } }, null]);
    expect(await store.labs(B, { all: true })).toEqual([]);
  });

  it("tells a learner's own scope nothing of the answers, nor of another's work, and lets it write nothing", async () => {
    await step("big", { check: true });
    const as = (who: string, text: string) => learnScoped(sql, practiceLearner(A, who), (tx) => tx.query(text));
    expect(await as("l-1", "SELECT 1 FROM learn_lab_versions")).toEqual([]);
    expect([(await as("l-1", "SELECT 1 FROM learn_lab_work")).length, (await as("l-1", "SELECT 1 FROM learn_lab_steps")).length]).toEqual([1, 1]);
    expect([await as("l-2", "SELECT 1 FROM learn_lab_work"), await as("l-2", "SELECT 1 FROM learn_lab_steps")]).toEqual([[], []]);
    expect(await as("l-1", "UPDATE learn_lab_steps SET right_at = now(), tries = 0 RETURNING 1")).toEqual([]);
    await expect(as("l-1", `INSERT INTO learn_lab_steps (org_id, learner_id, lab_id, activity_id, updated_at) VALUES ('org-a', 'l-1', '${LAB}', 'total', now())`)).rejects.toThrow(/row-level security/);
  });
});

describe("a learner's notebook", () => {
  it("is kept as it is saved, and a page that has not seen the last save is refused", async () => {
    expect(await store.work(A, "l-1", LAB)).toEqual([]);
    expect(await store.saveCells(A, "l-1", LAB, { cells: CELLS, saves: 4 }, at(0))).toBeNull();
    expect(await store.saveCells(A, "l-1", LAB, { cells: CELLS, saves: 0 }, at(0))).toMatchObject({ saves: 1, finishedAt: null });
    // The same again is no new save; what another page wrote meanwhile stands.
    expect((await store.saveCells(A, "l-1", LAB, { cells: CELLS, saves: 1 }, at(1)))?.saves).toBe(1);
    const next = [{ id: "big", source: "big = 2" }, { id: "c-1", source: "x", after: "big" }];
    expect((await store.saveCells(A, "l-1", LAB, { cells: next, saves: 1 }, at(2)))?.saves).toBe(2);
    expect(await store.saveCells(A, "l-1", LAB, { cells: CELLS, saves: 1 }, at(3))).toBeNull();
    expect((await store.work(A, "l-1", LAB))[0]?.cells).toEqual(next);
    // The list asks for all of them, without their cells.
    expect((await store.work(A, "l-1"))[0]?.cells).toEqual([]);
  });

  it("begun by a check takes the first save of the page that made it", async () => {
    await step("total", { check: false });
    expect((await store.saveCells(A, "l-1", LAB, { cells: [{ id: "big", source: "mine" }], saves: 0 }, at(2)))?.saves).toBe(1);
  });
});

describe("its steps", () => {
  it("count the tries until it is right, keep the hints opened, and end the lab with the last activity", async () => {
    await step("big", { check: false });
    await step("big", { hint: 2 });
    await step("big", { hint: 1 });
    expect((await step("big", { check: true }, 5)).step).toMatchObject({ tries: 2, hints: 2, answerAt: null, rightAt: at(5).toISOString() });
    // Right already: neither another check nor our answer changes what it was.
    await step("big", { check: false }, 6);
    expect(await step("big", { answer: true }, 7)).toMatchObject({ step: { tries: 2, answerAt: null, rightAt: at(5).toISOString() }, finishedAt: null });
    await step("total", { answer: true }, 8);
    const last = await step("total", { check: true }, 9);
    expect(last).toMatchObject({ step: { tries: 1, answerAt: at(8).toISOString() }, finishedAt: at(9).toISOString() });
    expect((await step("total", { check: true }, 10)).finishedAt).toBe(at(9).toISOString());
    expect(await store.use(A)).toEqual([{ id: LAB, learners: 1, finished: 1 }]);
  });
});

it("tells staff how learners fare in each activity, and where those who have not finished stand", async () => {
  expect(await store.activityUse(A, LAB, ALL)).toEqual(ALL.map((id) => ({ id, tried: 0, right: 0, hinted: 0, helped: 0, tries: null, stopped: 0 })));
  // One needs three checks and finishes; the other opens every hint and our answer, and is still at the first.
  await step("big", { check: false });
  await step("big", { check: false });
  await step("big", { check: true });
  await step("total", { check: true });
  await step("big", { hint: 3 }, 1, "l-2");
  await step("big", { answer: true }, 2, "l-2");
  expect(await store.activityUse(A, LAB, ALL)).toEqual([
    { id: "big", tried: 1, right: 1, hinted: 1, helped: 1, tries: 3, stopped: 1 },
    { id: "total", tried: 1, right: 1, hinted: 0, helped: 0, tries: 1, stopped: 0 },
  ]);
  // Right in the first, they stand at the second; a later one done first does not hide it.
  await step("big", { check: true }, 3, "l-2");
  expect((await store.activityUse(A, LAB, [...ALL, "best"])).map((a) => a.stopped)).toEqual([0, 1, 0]);
  expect((await store.activityUse(B, LAB, ALL)).every((a) => a.tried + a.stopped === 0)).toBe(true);
});

it("is in the learner's download, and goes with the account", async () => {
  const read = (who: string) => learnScoped(sql, practiceStaff(A), (tx) => LEARN_LABS_DATA.read(tx, A, who));
  expect(await read("l-1")).toBeNull();
  await step("big", { check: true });
  await step("big", { check: true }, 1, "l-2");
  expect(await read("l-1")).toEqual([{ lab: "City sales", startedAt: at(1).toISOString(), finishedAt: null, cells: CELLS, activities: [{ activity: "big", tries: 1, hints: 0, bestScore: null, answerOpenedAt: null, rightAt: at(1).toISOString() }] }]);
  await learnScoped(sql, practiceStaff(A), (tx) => LEARN_LABS_DATA.erase(tx, A, "l-1"));
  expect([await read("l-1"), (await store.steps(A, "l-1")).length, (await store.steps(A, "l-2")).length]).toEqual([null, 0, 1]);
});
