import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { attemptId, examId, orgId, questionId, type Exam } from "@parikshaa/core";
import { candidateScope, LedgerStore, staffScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { OutboxStore } from "./outbox-store.js";
import { QuestionBank } from "./question-bank.js";
import { DRAFTS_PURPOSE, QuestionDraftStore, type DraftAsk, type DraftsAsked, type NewQuestionDraft } from "./question-draft-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Drafts for the bank (0139): asked for, written once, changed, and in the bank only when approved. */

const S = staffScope(orgId("default"));
const OTHER = staffScope(orgId("other"));
const T0 = new Date("2026-12-29T06:00:00Z");
const later = (minutes: number) => new Date(T0.getTime() + minutes * 60_000);
const ASKED: DraftsAsked = { topic: "Queues", skills: ["Queues"], about: "", kind: "mcq", difficulty: "medium", count: 5, marks: 1 };
const LIMITS = { asks: 2, drafts: 12 };
const NONE = { invalid: 0, alike: 0, reference: 0 };
const draft = (stem: string): NewQuestionDraft => ({ question: { kind: "mcq", stem, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 }, topic: "Queues", difficulty: "medium", tags: ["Queues"], explanation: "Because.", reference: null });

let db: PGlite;
let sql: SqlExecutor;
let store: QuestionDraftStore;
let bank: QuestionBank;
const asked = async (): Promise<DraftAsk> => (await store.ask(S, ASKED, "u1", LIMITS, T0)) as DraftAsk;
const written = async (...stems: string[]) => {
  const ask = await asked();
  await store.begin(S, ask.id, T0, later(-15));
  await store.finish(S, ask.id, stems.map(draft), NONE, T0);
  return store.waiting(S);
};

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ('other', 'Other')`);
  await db.exec(`SET ROLE parikshaa_app`);
  let n = 0;
  store = new QuestionDraftStore(sql, { newId: () => `id-${++n}` });
  bank = new QuestionBank(sql);
});
afterEach(() => db.close());

describe("asking", () => {
  it("queues each ask for the drafts' own loop, and stops at the limits", async () => {
    const ask = await asked();
    expect(ask).toMatchObject({ status: "waiting", asked: ASKED, askedBy: "u1", written: 0, dropped: NONE });
    const [item] = await new OutboxStore(sql).claimDue(T0, 5, { only: [DRAFTS_PURPOSE] });
    expect(item).toMatchObject({ kind: "hire", orgId: "default", subject: { askId: ask.id } });
    // Two asks of five are on their way: a third is one too many.
    await asked();
    expect(await store.ask(S, ASKED, "u1", LIMITS, T0)).toEqual({ refused: "asks" });
    expect(await store.ask(S, ASKED, "u1", { asks: 9, drafts: 14 }, T0)).toEqual({ refused: "drafts" });
    expect(await store.asks(OTHER)).toEqual([]);
  });

  it("is written by one worker at a time, taken over when it was cut off, and saved once", async () => {
    const { id } = await asked();
    expect(await store.begin(S, id, T0, later(-15))).toMatchObject({ askedBy: "u1", reply: null });
    expect(await store.begin(S, id, later(2), later(-13))).toBe("in_hand");
    await store.replied(S, id, "model-x", [{ stem: "One" }]);
    // The model's answer is there for whoever takes over: it is not paid for twice.
    expect(await store.begin(S, id, later(20), later(5))).toMatchObject({ reply: [{ stem: "One" }] });
    expect(await store.finish(S, id, [draft("One")], { ...NONE, alike: 2 }, later(21))).toBe(true);
    expect(await store.finish(S, id, [draft("One")], NONE, later(22))).toBe(false);
    expect(await store.begin(S, id, later(60), later(45))).toBe("finished");
    expect(await store.waiting(S)).toHaveLength(1);
    expect((await store.asks(S))[0]).toMatchObject({ status: "done", written: 1, dropped: { invalid: 0, alike: 2, reference: 0 } });
  });
});

describe("deciding", () => {
  it("keeps a draft out of the bank until it is approved, at the revision that was read", async () => {
    const [d] = await written("Which queue is first in, first out?");
    expect(await bank.list(S)).toEqual([]);
    const edited = await store.edit(S, d!.id, 1, draft("Which queue serves the oldest first?"), "u2", later(1));
    expect(edited).toMatchObject({ revision: 2, question: { id: d!.id, stem: "Which queue serves the oldest first?" } });
    expect(await store.edit(S, d!.id, 1, draft("Too late"), "u3", later(2))).toBeNull();
    expect(await store.approve(S, d!.id, 1, "u2", later(2))).toBeNull();

    const entry = await store.approve(S, d!.id, 2, "u2", later(3));
    expect(entry).toMatchObject({ source: "ai", uses: 0, seen: 0, topic: "Queues" });
    expect(entry!.question).toMatchObject({ id: entry!.id, stem: "Which queue serves the oldest first?" });
    expect((await bank.list(S)).map((e) => e.id)).toEqual([entry!.id]);
    expect(await store.approve(S, d!.id, 2, "u2", later(4))).toBeNull();
    expect(await store.discard(S, d!.id, "u2", later(4))).toBe(false);
    expect(await store.get(S, d!.id)).toMatchObject({ status: "approved" });
  });

  it("remembers what was thrown away, and shows no draft to another organisation or a candidate", async () => {
    const [a, b] = await written("One", "Two");
    expect(await store.discard(S, a!.id, "u2", T0)).toBe(true);
    expect((await store.waiting(S)).map((d) => d.id)).toEqual([b!.id]);
    expect((await store.stems(S)).map((q) => q.stem).sort()).toEqual(["One", "Two"]);
    for (const scope of [OTHER, candidateScope(orgId("default"), attemptId("a1"))]) {
      expect(await store.waiting(scope)).toEqual([]);
      expect(await store.asks(scope)).toEqual([]);
      expect(await store.approve(scope, b!.id, 1, "u9", T0)).toBeNull();
    }
  });
});

describe("how often a bank question is used", () => {
  it("counts the exams that hold it as they are saved, and the people given it", async () => {
    const [a, b, c] = await bank.add(S, ["A", "B", "C"].map((s) => ({ question: draft(s).question, topic: "", difficulty: "easy" as const, tags: [] })), { by: "u1" });
    const ledger = new LedgerStore(sql);
    const exam = (id: string, ...ids: string[]): Exam => ({ id: examId(id), title: id, questions: ids.map((q) => ({ ...draft(q).question, id: questionId(q) })) as never, policy: { durationMs: 60_000, allowRevision: true, vivaTriggerRatio: 0.7 } });
    const counts = async () => Object.fromEntries((await bank.every(S)).map((e) => [e.question.stem, [e.uses, e.seen]]));
    await ledger.createExam(S, exam("e1", a!.id, b!.id, "not-from-the-bank"));
    await ledger.createExam(S, exam("e1", a!.id, b!.id));
    await ledger.createExam(S, exam("e2", a!.id));
    expect(await counts()).toEqual({ A: [2, 0], B: [1, 0], C: [0, 0] });
    // Taken out of the exam again: it is not used there any more.
    await ledger.createExam(S, exam("e1", a!.id, c!.id));
    await ledger.countSeen(S, examId("e1"), [questionId(a!.id), questionId("not-from-the-bank")]);
    await ledger.countSeen(S, examId("e1"), [questionId(a!.id), questionId(c!.id)]);
    expect(await counts()).toEqual({ A: [2, 2], B: [0, 0], C: [1, 1] });
    expect((await bank.every(S)).find((e) => e.id === a!.id)!.lastUsedAt).not.toBeNull();
    expect((await bank.named(S, [a!.id, "nope"])).map((e) => e.id)).toEqual([a!.id]);
  });

  it("reads a bank larger than one page whole", async () => {
    await sql.transaction(
      (tx) => tx.query(`INSERT INTO bank_questions (org_id, id, question, topic) SELECT 'default', 'n' || lpad(n::text, 5, '0'), jsonb_build_object('id', n::text, 'kind', 'mcq', 'stem', 'S' || n), 't' FROM generate_series(1, 2100) n`),
      { "parikshaa.org_id": "default", "parikshaa.actor": "staff" },
    );
    expect(await bank.list(S)).toHaveLength(1000);
    // Page by page, each question comes once, though all were filed in the same moment.
    const ids: string[] = [];
    for (let offset = 0; offset < 2100; offset += 700) {
      const { items, total } = await bank.page(S, { kind: "mcq", fromLibrary: false }, { limit: 700, offset });
      expect(total).toBe(2100);
      ids.push(...items.map((e) => e.id));
    }
    expect(new Set(ids).size).toBe(2100);
    expect(await bank.page(S, { fromLibrary: true }, { limit: 5, offset: 0 })).toEqual({ items: [], total: 0 });
    expect(new Set((await bank.every(S)).map((e) => e.id)).size).toBe(2100);
  });
});
