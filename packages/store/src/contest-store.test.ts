import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { CodeCounterStore } from "./code-counter-store.js";
import {
  ContestFull,
  ContestSlugTaken,
  ContestStore,
  DisplayNameTaken,
  GuardianConsentRequired,
  GuardianRefused,
  Judging,
  StaleContest,
  type ContestSettings,
  type JudgedVerdict,
} from "./contest-store.js";
import { candidateScope, staffScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** A proctored contest's own rows (docs/learn/CONTEST.md §4.3; migrations 0091-0093; lane C1a). Runs as `parikshaa_app`. */

const A = orgId("org-a");
const B = orgId("org-b");
const HASH = "a".repeat(64);
let db: PGlite;
let sql: SqlExecutor;
let contests: ContestStore;

const SETTINGS: ContestSettings = {
  title: "December Cup",
  description: "",
  visibility: "listed",
  rated: true,
  registrationOpensAt: null,
  registrationClosesAt: null,
  lobbyMinutes: 30,
  startsAt: "2026-12-20T10:00:00.000Z",
  endsAt: "2026-12-20T12:00:00.000Z",
  lateEntryMinutes: 15,
  scoring: "icpc",
  penaltyMinutes: 20,
  wrongPenaltyPoints: 0,
  freezeMinutes: 0,
  results: "after_review",
  feedback: "first_failure",
  maxSubmitsPerProblem: 50,
  languages: ["cpp", "python"],
  preset: "strict",
  eligibility: { kind: "list", emails: ["one@college.edu.in"] },
  capacity: null,
  adultsOnly: false,
  appealDays: 7,
  mediaKeepDays: 90,
  identityReviewTop: 100,
};

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-1', 'Contest', '{}'), ('org-a', 'exam-2', 'Other', '{}'), ('org-b', 'exam-1', 'B', '{}');
    INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES
      ('org-a', 'att-1', 'exam-1', 'learner:l-1'), ('org-a', 'att-2', 'exam-1', 'learner:l-2'), ('org-a', 'att-3', 'exam-1', 'learner:l-3');
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES
      ('l-1', 'org-a', 'one@college.edu.in', 'One', 'x'), ('l-2', 'org-a', 'two@college.edu.in', 'Two', 'x'), ('l-3', 'org-a', 'three@college.edu.in', 'Three', 'x');
  `);
  await db.exec(`SET ROLE parikshaa_app`);
  contests = new ContestStore(sql);
}, 120_000); // every migration on a fresh PGlite: slow when the machine is shared

afterEach(async () => {
  await db.close();
});

const make = (id = "ct-1", slug = "december-cup", examId = "exam-1", overrides: Partial<ContestSettings> = {}) =>
  contests.create(staffScope(A), { ...SETTINGS, ...overrides, id, slug, examId, createdBy: "u-owner" });

const register = (learnerId: string, displayName: string, extra: { adult?: boolean; birthYear?: number | null } = {}) =>
  contests.register(practiceLearner(A, learnerId), {
    id: `r-${learnerId}`,
    contestId: "ct-1",
    learnerId,
    displayName,
    adultDeclared: extra.adult ?? true,
    birthYear: extra.birthYear ?? null,
    rulesVersion: HASH,
    eligibilityBasis: "open",
  });

const verdict = (v: Partial<JudgedVerdict> = {}): JudgedVerdict => ({
  verdict: "wrong_answer",
  passed: 1,
  total: 3,
  score: null,
  verdicts: "AW",
  timesMs: [10, 12],
  maxTimeMs: 12,
  maxMemoryKb: 2048,
  firstFailed: 2,
  stoppedEarly: true,
  runnerMs: 40,
  judgedAt: new Date("2026-12-20T10:05:00Z"),
  ...v,
});

describe("ContestStore: the contest", () => {
  it("is made, read, changed against what was seen, and moved between states", async () => {
    const made = await make();
    expect(made).toMatchObject({ id: "ct-1", examId: "exam-1", slug: "december-cup", state: "draft", eligibility: SETTINGS.eligibility, languages: ["cpp", "python"] });
    await expect(make("ct-2", "december-cup", "exam-2")).rejects.toBeInstanceOf(ContestSlugTaken);
    expect(await contests.get(staffScope(B), "ct-1")).toBeNull();
    expect((await contests.byExam(staffScope(A), "exam-1"))?.id).toBe("ct-1");

    const changed = await contests.update(staffScope(A), "ct-1", made.updatedAt, { title: "Cup", freezeMinutes: 30 });
    expect(changed).toMatchObject({ title: "Cup", freezeMinutes: 30, description: "" });
    expect(Date.parse(changed.updatedAt)).toBeGreaterThan(Date.parse(made.updatedAt));
    await expect(contests.update(staffScope(A), "ct-1", made.updatedAt, { title: "Late" })).rejects.toBeInstanceOf(StaleContest);

    const at = new Date("2026-12-10T00:00:00Z");
    expect(await contests.move(staffScope(A), "ct-1", "scheduled", "live", "u", at)).toBeNull();
    const scheduled = await contests.move(staffScope(A), "ct-1", "draft", "scheduled", "u-owner", at);
    expect(scheduled).toMatchObject({ state: "scheduled", scheduledBy: "u-owner", scheduledAt: at.toISOString() });
    await expect(contests.move(staffScope(A), "ct-1", "scheduled", "published", "u", at)).rejects.toThrow(/does not move/);

    const later = await contests.postpone(staffScope(A), "ct-1", 45, "u", at);
    expect(later).toMatchObject({ startsAt: "2026-12-20T10:45:00.000Z", endsAt: "2026-12-20T12:45:00.000Z" });
    const back = await contests.move(staffScope(A), "ct-1", "scheduled", "draft", "u", at);
    expect(back).toMatchObject({ state: "draft", scheduledBy: null, scheduledAt: null });
    expect(await contests.postpone(staffScope(A), "ct-1", 5, "u", at)).toBeNull();
    const cancelled = await contests.move(staffScope(A), "ct-1", "draft", "cancelled", "u-owner", at, "Not needed");
    expect(cancelled).toMatchObject({ state: "cancelled", endedBy: "u-owner", endReason: "Not needed" });
  });

  it("lists an open contest when listed, and a ruled one, listed or not, only to those its rule lets in", async () => {
    const at = new Date();
    await db.exec(`RESET ROLE; INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-3', 'C', '{}'), ('org-a', 'exam-4', 'D', '{}'), ('org-a', 'exam-5', 'E', '{}'); SET ROLE parikshaa_app;`);
    await make("ct-1", "open-listed", "exam-1", { eligibility: { kind: "open" } });
    await make("ct-2", "open-unlisted", "exam-2", { eligibility: { kind: "open" }, visibility: "unlisted" });
    await make("ct-3", "invited-unlisted", "exam-3", { eligibility: { kind: "list", emails: [" Asha@Mail.com "] }, visibility: "unlisted" });
    await make("ct-4", "college-only", "exam-4", { eligibility: { kind: "domains", domains: ["@college.edu.in"] } });
    await make("ct-5", "class-only", "exam-5", { eligibility: { kind: "class", classId: "cls-1" } });
    for (const id of ["ct-1", "ct-2", "ct-3", "ct-4", "ct-5"]) await contests.move(staffScope(A), id, "draft", "scheduled", "u", at);
    const learner = practiceLearner(A, "l-1");
    const slugs = async (who: { email: string; classIds: string[] } | null) => (await contests.learnerList(learner, 10, who)).map((c) => c.slug).sort();
    expect(await slugs(null)).toEqual(["open-listed"]);
    expect(await slugs({ email: "asha@mail.com", classIds: [] })).toEqual(["invited-unlisted", "open-listed"]);
    expect(await slugs({ email: "ravi@college.edu.in", classIds: ["cls-1"] })).toEqual(["class-only", "college-only", "open-listed"]);
    expect(await slugs({ email: "ravi@sub.college.edu.in", classIds: [] })).toEqual(["open-listed"]);
  });

  it("shows a learner a scheduled, listed contest, never a draft, and never its list of addresses", async () => {
    await make();
    await make("ct-2", "november-cup", "exam-2", { startsAt: "2026-11-20T10:00:00.000Z", endsAt: "2026-11-20T12:00:00.000Z" });
    const learner = practiceLearner(A, "l-1");
    expect(await contests.bySlug(learner, "december-cup")).toBeNull();
    expect(await contests.learnerList(learner, 10)).toEqual([]);

    const at = new Date();
    await contests.move(staffScope(A), "ct-1", "draft", "scheduled", "u", at);
    await contests.move(staffScope(A), "ct-2", "draft", "scheduled", "u", at);
    await contests.move(staffScope(A), "ct-2", "scheduled", "live", "u", at);
    await contests.move(staffScope(A), "ct-2", "live", "ended", "u", at);
    const seen = await contests.bySlug(learner, "december-cup");
    expect(seen).toMatchObject({ slug: "december-cup", eligibilityKind: "list" });
    expect(JSON.stringify(seen)).not.toContain("one@college.edu.in");
    // Both are for a list of addresses: shown to an address on it (any case), to nobody else, never signed out.
    const one = { email: "One@College.edu.in", classIds: [] };
    expect((await contests.learnerList(learner, 10, one)).map((c) => c.slug)).toEqual(["december-cup", "november-cup"]);
    expect(JSON.stringify(await contests.learnerList(learner, 10, one))).not.toContain("one@college.edu.in");
    expect(await contests.learnerList(learner, 10, { email: "two@college.edu.in", classIds: [] })).toEqual([]);
    expect(await contests.learnerList(practiceLearner(A, null), 10)).toEqual([]);
    expect(await contests.learnerList(practiceLearner(B, null), 10, one)).toEqual([]);

    const summaries = await contests.summaries(staffScope(A));
    expect(summaries.map((s) => [s.id, s.problems, s.registered, s.openCases])).toEqual([
      ["ct-1", 0, 0, 0],
      ["ct-2", 0, 0, 0],
    ]);
  });

  it("keeps its problems by letter, in their places", async () => {
    await make();
    const problem = { letter: "B", questionId: `q_${"b".repeat(22)}`, sourceProblemId: "p-1", sourceStamp: "2026-12-01T00:00:00.000Z", points: 100, groups: [], checkedAt: null, textHiLatn: { stem: "Hinglish" }, position: 1 };
    await contests.putProblem(staffScope(A), "ct-1", problem);
    await contests.putProblem(staffScope(A), "ct-1", { ...problem, letter: "A", questionId: `q_${"a".repeat(22)}`, groups: [{ label: "All", points: 100, from: 1, to: 3 }], textHiLatn: null, position: 0 });
    await contests.putProblem(staffScope(A), "ct-1", { ...problem, points: 200 });
    expect((await contests.problems(staffScope(A), "ct-1")).map((p) => [p.letter, p.points, p.groups.length, p.textHiLatn])).toEqual([
      ["A", 100, 1, null],
      ["B", 200, 0, { stem: "Hinglish" }],
    ]);
    expect(await contests.markChecked(staffScope(A), "ct-1", "A", new Date("2026-12-11T00:00:00Z"))).toBe(true);
    expect((await contests.problems(staffScope(A), "ct-1"))[0]!.checkedAt).toBe("2026-12-11T00:00:00.000Z");
    expect(await contests.removeProblem(staffScope(A), "ct-1", "B")).toBe(true);
    expect(await contests.removeProblem(staffScope(A), "ct-1", "B")).toBe(false);
    expect((await contests.counts(staffScope(A), ["ct-1"])).get("ct-1")).toEqual({ problems: 1, registered: 0 });
  });
});

describe("ContestStore: registrations", () => {
  it("takes a place of a contest with a capacity while one is left, in the staff scope alone; its own holder takes no second", async () => {
    await make();
    const draft = (learnerId: string, displayName: string) => ({ id: `r-${learnerId}`, contestId: "ct-1", learnerId, displayName, adultDeclared: true, birthYear: null, rulesVersion: "a".repeat(64), eligibilityBasis: "open" });
    await contests.register(practiceStaff(A), draft("l-1", "Coder One"), 1);
    await contests.register(practiceStaff(A), draft("l-1", "Coder Uno"), 1);
    await expect(contests.register(practiceStaff(A), draft("l-2", "Coder Two"), 1)).rejects.toBeInstanceOf(ContestFull);
    expect(await contests.registration(practiceStaff(A) as never, "ct-1", "l-2")).toBeNull();
    await expect(contests.register(practiceLearner(A, "l-2"), draft("l-2", "Coder Two"), 9)).rejects.toThrow(/staff scope/);
  });

  it("says whether any contest is live, made from practice problems or not", async () => {
    await make();
    const staff = staffScope(A);
    expect([await contests.anyLive(staff), (await contests.liveSourceProblems(staff)).size]).toEqual([false, 0]);
    await sql.transaction((tx) => tx.query(`UPDATE exam_contests SET state = 'live' WHERE id = 'ct-1'`), { "parikshaa.org_id": A, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
    expect([await contests.anyLive(staff), (await contests.liveSourceProblems(staff)).size, await contests.anyLive(staffScope(B))]).toEqual([true, 0, false]);
  });

  it("registers a learner once, by a name nobody else in the contest has, and lets them withdraw and come back", async () => {
    await make();
    const one = await register("l-1", "Coder One");
    expect(one).toMatchObject({ state: "registered", displayName: "Coder One", invitationId: null });
    await expect(register("l-2", "coder one")).rejects.toBeInstanceOf(DisplayNameTaken);
    await register("l-2", "Coder Two");

    // A learner reads their own registration only.
    expect(await contests.registration(practiceLearner(A, "l-1"), "ct-1", "l-2")).toBeNull();
    expect((await contests.registration(practiceLearner(A, "l-2"), "ct-1", "l-2"))?.displayName).toBe("Coder Two");

    expect(await contests.saveCheck(practiceLearner(A, "l-1"), "ct-1", { ok: true }, new Date("2026-12-12T00:00:00Z"))).toBe(true);
    expect(await contests.withdraw(practiceLearner(A, "l-1"), "ct-1", new Date("2026-12-13T00:00:00Z"))).toBe(true);
    expect(await contests.withdraw(practiceLearner(A, "l-1"), "ct-1", new Date())).toBe(false);
    // Their name is free while they are away.
    await register("l-3", "Coder One").then(() => contests.withdraw(practiceLearner(A, "l-3"), "ct-1", new Date()));
    const again = await register("l-1", "Coder One");
    expect(again).toMatchObject({ id: "r-l-1", state: "registered", withdrawnAt: null, checkedAt: "2026-12-12T00:00:00.000Z" });

    // Another age or other rules: not in the learner's scope (the trigger), in staff's.
    await contests.withdraw(practiceLearner(A, "l-1"), "ct-1", new Date());
    const draft = { id: "r-l-1", contestId: "ct-1", learnerId: "l-1", displayName: "Coder One", adultDeclared: false, birthYear: 2010, rulesVersion: "b".repeat(64), eligibilityBasis: "open" };
    await expect(contests.register(practiceLearner(A, "l-1"), draft)).resolves.toMatchObject({ adultDeclared: true });
    await contests.withdraw(practiceLearner(A, "l-1"), "ct-1", new Date());
    expect(await contests.register(practiceStaff(A), draft)).toMatchObject({ adultDeclared: false, birthYear: 2010, rulesVersion: "b".repeat(64) });

    expect(await contests.registrationCounts(staffScope(A), "ct-1")).toEqual({ registered: 2, checked: 1, entered: 0, withdrawn: 1, disqualified: 0 });
    const page = await contests.registrations(staffScope(A), "ct-1", { page: 1, size: 10 });
    expect(page.total).toBe(3);
    // Registered again in staff's scope: when they registered is then.
    expect(page.rows.map((r) => [r.learnerName, r.state, r.attemptState, r.device, r.guardianState])).toEqual([
      ["Two", "registered", null, null, null],
      ["Three", "withdrawn", null, null, null],
      ["One", "registered", null, null, null],
    ]);
  });

  it("links the lobby's invitation and attempt, and lets nobody under 18 in without a guardian's consent", async () => {
    await make();
    await register("l-1", "Coder One");
    await register("l-2", "Young One", { adult: false, birthYear: 2011 });
    expect(await contests.linkInvitation(staffScope(A), "r-l-1", "inv-1")).toBe(true);
    expect(await contests.linkInvitation(staffScope(A), "r-l-1", "inv-x")).toBe(false);
    await contests.linkAttempt(staffScope(A), "r-l-1", "inv-1", "att-1");
    expect((await contests.registrationOfAttempt(staffScope(A), "att-1"))?.learnerId).toBe("l-1");
    // In the lobby now: no withdrawing.
    expect(await contests.withdraw(practiceLearner(A, "l-1"), "ct-1", new Date())).toBe(false);

    await expect(contests.linkInvitation(staffScope(A), "r-l-2", "inv-2")).rejects.toBeInstanceOf(GuardianConsentRequired);
    const at = new Date("2026-12-12T10:00:00Z");
    const asked = await contests.askGuardian(
      staffScope(A),
      { id: "g-1", registrationId: "r-l-2", learnerId: "l-2", channel: "email", contact: "parent@mail.in", guardianName: "Parent", codeHash: "1".repeat(64), codeExpiresAt: new Date(at.getTime() + 3600_000) },
      at,
    );
    expect(asked).toMatchObject({ state: "pending", sends: 1, tries: 0 });
    expect(await contests.checkGuardianCode(staffScope(A), "g-1", "2".repeat(64), at)).toBe("wrong");
    expect(await contests.checkGuardianCode(staffScope(A), "g-1", "1".repeat(64), at)).toBe("ok");
    expect(await contests.resendGuardian(staffScope(A), "g-1", "3".repeat(64), new Date(at.getTime() + 3600_000), at)).toMatchObject({ sends: 2, tries: 1 });
    expect(await contests.tryGuardianCode(staffScope(A), "g-1", "1".repeat(64), { version: 1, hash: HASH }, at)).toBe("wrong");
    expect(await contests.tryGuardianCode(staffScope(A), "g-1", "3".repeat(64), { version: 1, hash: HASH }, new Date(at.getTime() + 7200_000))).toBe("expired");
    expect(await contests.tryGuardianCode(staffScope(A), "g-1", "3".repeat(64), { version: 1, hash: HASH }, at)).toBe("given");
    expect(await contests.guardian(staffScope(A), "r-l-2")).toMatchObject({ state: "given", noticeHash: HASH, tries: 2 });
    expect(await contests.linkInvitation(staffScope(A), "r-l-2", "inv-2")).toBe(true);

    // Five wrong codes lock a request.
    await register("l-3", "Young Two", { adult: false, birthYear: 2012 });
    await contests.askGuardian(staffScope(A), { id: "g-2", registrationId: "r-l-3", learnerId: "l-3", channel: "phone", contact: "+919999999999", guardianName: "P", codeHash: "4".repeat(64), codeExpiresAt: new Date(at.getTime() + 3600_000) }, at);
    const tries = [];
    for (let i = 0; i < 5; i++) tries.push(await contests.tryGuardianCode(staffScope(A), "g-2", "5".repeat(64), { version: 1, hash: HASH }, at));
    expect(tries).toEqual(["wrong", "wrong", "wrong", "wrong", "locked"]);
    expect(await contests.tryGuardianCode(staffScope(A), "g-2", "4".repeat(64), { version: 1, hash: HASH }, at)).toBe("locked");
    expect(await contests.refuseGuardian(staffScope(A), "g-2", at)).toBe(true);
    expect(await contests.guardian(staffScope(A), "r-l-3")).toMatchObject({ state: "refused", askAgainAt: null });
    // The refusal stands until staff let them ask once more; a later one stands again.
    const another = (id: string) => contests.askGuardian(staffScope(A), { id, registrationId: "r-l-3", learnerId: "l-3", channel: "email", contact: "other@mail.in", guardianName: "O", codeHash: "6".repeat(64), codeExpiresAt: new Date(at.getTime() + 3600_000) }, at);
    await expect(another("g-3")).rejects.toBeInstanceOf(GuardianRefused);
    expect(await contests.guardianById(staffScope(A), "g-3")).toBeNull();
    expect(await contests.allowGuardianAgain(staffScope(A), "r-l-3", "u-rev", at)).toBe("g-2");
    expect(await contests.allowGuardianAgain(staffScope(A), "r-l-3", "u-rev", at)).toBeNull();
    expect(await another("g-3")).toMatchObject({ state: "pending", askAgainAt: null });
    expect(await contests.refuseGuardian(staffScope(A), "g-3", at)).toBe(true);
    await expect(another("g-4")).rejects.toBeInstanceOf(GuardianRefused);
    expect(await contests.allowGuardianAgain(staffScope(A), "r-l-3", "u-rev", at)).toBe("g-3");

    expect(await contests.disqualify(staffScope(A), "r-l-1", "u-rev", "Someone else sat it", at)).toBe(true);
    expect(await contests.disqualify(staffScope(A), "r-l-1", "u-rev", "Again", at)).toBe(false);
    expect((await contests.registration(staffScope(A), "ct-1", "l-1"))?.state).toBe("disqualified");

    expect(await contests.forgetLearner(staffScope(A), "l-3", at)).toBe(3);
    expect((await contests.registration(staffScope(A), "ct-1", "l-3"))?.displayName).toBe("Deleted rl3");
    expect(await contests.guardian(staffScope(A), "r-l-3")).toMatchObject({ contact: "", guardianName: "" });

    // A decided request's page is there while its link was to work, and a replaced one's is not at all.
    const week = new Date(at.getTime() + 7 * 86_400_000);
    expect([await contests.checkGuardianCode(staffScope(A), "g-1", "3".repeat(64), at), await contests.checkGuardianCode(staffScope(A), "g-1", "3".repeat(64), week)]).toEqual(["decided", "expired"]);
    const again = (n: number, contact = `p${n}@mail.in`, when = at) =>
      contests.askGuardian(staffScope(A), { id: `g-3-${n}`, registrationId: "r-l-3", learnerId: "l-3", channel: "email", contact, guardianName: "P", codeHash: "6".repeat(64), codeExpiresAt: new Date(when.getTime() + 3600_000) }, when);
    await again(1);
    await again(2);
    expect([await contests.checkGuardianCode(staffScope(A), "g-3-1", "6".repeat(64), at), await contests.checkGuardianCode(staffScope(A), "g-3-2", "6".repeat(64), at)]).toEqual(["wrong", "ok"]);
    // Ten links in a day for one learner, however many requests they make of them: four by now.
    for (let n = 3; n <= 8; n++) expect(await again(n), `ask ${n}`).not.toBeNull();
    expect(await again(10)).toBeNull();
    expect((await contests.guardian(staffScope(A), "r-l-3"))?.state).toBe("pending");
    expect(await again(11, "p11@mail.in", week)).not.toBeNull();
  });
});

describe("ContestStore: submissions and the board", () => {
  it("reads 2,000 entrants' 20,000 submissions for the board at once, on tables the planner has no statistics for", async () => {
    // The board's rows once joined the registrations' lifecycle (a ledger subquery a row): on a table not analysed yet the
    // planner chose a nested loop, 20-27 s on Postgres 16 and 24 s here (C1a review). Now one scan of the contest's rows.
    await make("ct-big", "big-cup");
    const N = 2000;
    await db.exec(`RESET ROLE`);
    await db.exec(`
      INSERT INTO learners (id, org_id, email, name, password_hash) SELECT 'bl-' || g, 'org-a', 'bl' || g || '@x.in', 'L' || g, 'x' FROM generate_series(1, ${N}) g;
      INSERT INTO attempts (org_id, id, exam_id, candidate_id) SELECT 'org-a', 'batt-' || g, 'exam-1', 'learner:bl-' || g FROM generate_series(1, ${N}) g;
      INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, attempt_id, invitation_id)
        SELECT 'org-a', 'br-' || g, 'ct-big', 'bl-' || g, 'Name ' || g, true, '${HASH}', 'open', 'batt-' || g, 'binv-' || g FROM generate_series(1, ${N}) g;
      INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, judged_at)
        SELECT 'org-a', 'bs-' || g || '-' || k, 'ct-big', 'batt-' || g, 'A', 'q', now(), 'cpp', '${HASH}', 'wrong_answer', now() FROM generate_series(1, ${N}) g, generate_series(1, 10) k;
    `);
    await db.exec(`SET ROLE parikshaa_app`);
    const started = performance.now();
    const [rows, entrants] = await Promise.all([contests.boardRows(staffScope(A), "ct-big"), contests.entrants(staffScope(A), "ct-big")]);
    const took = performance.now() - started;
    expect(rows).toHaveLength(N * 10);
    expect(entrants).toHaveLength(N);
    // Measured 0.3 s on PGlite; room for a machine busy with other suites.
    expect(took).toBeLessThan(8_000);
  }, 120_000);

  it("keeps one submission of an attempt in the judge, its verdict, and what the board counts", async () => {
    await make();
    await register("l-1", "Coder One");
    await register("l-2", "Coder Two");
    await contests.linkAttempt(staffScope(A), "r-l-1", "inv-1", "att-1");
    await contests.linkAttempt(staffScope(A), "r-l-2", "inv-2", "att-2");
    const draft = (id: string, attemptId: string, at: string) => ({
      id,
      contestId: "ct-1",
      attemptId,
      letter: "A",
      questionId: `q_${"a".repeat(22)}`,
      at: new Date(at),
      language: "cpp",
      codeSha256: HASH,
      afterEnd: false,
    });
    const first = await contests.addSubmission(staffScope(A), draft("s-1", "att-1", "2026-12-20T10:05:00Z"));
    await expect(contests.addSubmission(staffScope(A), draft("s-2", "att-1", "2026-12-20T10:06:00Z"))).rejects.toBeInstanceOf(Judging);
    await contests.addSubmission(staffScope(A), draft("s-3", "att-2", "2026-12-20T10:07:00Z"));
    expect((await contests.pending(staffScope(A), new Date("2026-12-20T10:06:00Z"), 10)).map((s) => s.id)).toEqual(["s-1"]);

    expect(await contests.setVerdict(staffScope(A), "s-1", verdict())).toBe(true);
    expect(await contests.setVerdict(staffScope(A), "s-1", verdict())).toBe(false);
    const second = await contests.addSubmission(staffScope(A), draft("s-2", "att-1", "2026-12-20T10:08:00Z"));
    expect(second.seq).toBeGreaterThan(first.seq);
    await contests.setVerdict(staffScope(A), "s-2", verdict({ verdict: "accepted", passed: 3, verdicts: "AAA", firstFailed: null, stoppedEarly: false, runnerMs: 60 }));
    expect(await contests.runnerMs(staffScope(A), "att-1")).toBe(100);
    expect(await contests.submission(staffScope(A), "s-1")).toMatchObject({ verdict: "wrong_answer", timesMs: [10, 12], stoppedEarly: true, firstFailed: 2 });

    // A candidate reads their own only.
    expect(await contests.submission(candidateScope(A, "att-2" as never), "s-1")).toBeNull();
    expect((await contests.attemptSubmissions(candidateScope(A, "att-1" as never), "att-1")).map((s) => s.id)).toEqual(["s-2", "s-1"]);

    expect((await contests.boardRows(staffScope(A), "ct-1")).map((r) => r.attemptId + r.verdict)).toEqual(["att-1wrong_answer", "att-2pending", "att-1accepted"]);
    expect((await contests.boardRows(staffScope(A), "ct-1", new Date("2026-12-20T10:06:00Z"))).map((r) => r.seq)).toEqual([first.seq]);
    const version = await contests.boardVersion(staffScope(A), "ct-1");
    expect(version).toMatchObject({ judged: 2, voided: 0, setAside: 0 });

    // A rejudge that changes a verdict leaves every count as it was, but not the version's digest (§5.8: clients refetch).
    expect(await contests.requeue(staffScope(A), "s-2")).toBe(true);
    await contests.setVerdict(staffScope(A), "s-2", verdict({ verdict: "wrong_answer", passed: 1, verdicts: "AW", firstFailed: 2 }));
    const rejudged = await contests.boardVersion(staffScope(A), "ct-1");
    expect({ ...rejudged, verdicts: 0 }).toEqual({ ...version, verdicts: 0 });
    expect(rejudged.verdicts).not.toBe(version.verdicts);
    await contests.requeue(staffScope(A), "s-2");
    await contests.setVerdict(staffScope(A), "s-2", verdict({ verdict: "accepted", passed: 3, verdicts: "AAA", firstFailed: null, stoppedEarly: false, runnerMs: 60 }));
    expect(await contests.boardVersion(staffScope(A), "ct-1")).toEqual(version);

    expect(await contests.voidSubmission(staffScope(A), "s-1", "u-rev", "Copied", new Date())).toBe(true);
    await contests.disqualify(staffScope(A), "r-l-2", "u-rev", "Proxy", new Date());
    // A voided submission is gone from the rows; a disqualified learner's are set aside by entrants (the board keeps
    // only the attempts it is given), never by a join here.
    expect((await contests.boardRows(staffScope(A), "ct-1")).map((r) => r.attemptId + r.verdict)).toEqual(["att-2pending", "att-1accepted"]);
    expect(await contests.boardVersion(staffScope(A), "ct-1")).toMatchObject({ voided: 1, setAside: 1 });
    expect((await contests.entrants(staffScope(A), "ct-1")).map((e) => [e.displayName, e.setAside, e.setAsideReason])).toEqual([
      ["Coder One", null, null],
      ["Coder Two", "disqualified", "Proxy"],
    ]);

    // A rejudge: back to pending, once nothing else of the attempt is.
    expect(await contests.requeue(staffScope(A), "s-2")).toBe(true);
    expect(await contests.requeue(staffScope(A), "s-1")).toBe(false);
    expect((await contests.submissions(staffScope(A), "ct-1", { after: first.seq })).map((s) => s.id)).toEqual(["s-3", "s-2"]);
    expect((await contests.submissions(staffScope(A), "ct-1", { letter: "A", attemptId: "att-1" })).map((s) => s.id)).toEqual(["s-2", "s-1"]);
  });
});

describe("CodeCounterStore", () => {
  it("counts runs and submits up to the most allowed, the same in every process", async () => {
    const one = new CodeCounterStore(sql);
    const two = new CodeCounterStore(sql);
    const scope = candidateScope(A, "att-1" as never);
    expect(await one.bump(scope, "att-1", "q1", "submits", 2)).toBe(1);
    expect(await two.bump(scope, "att-1", "q1", "submits", 2)).toBe(2);
    expect(await one.bump(scope, "att-1", "q1", "submits", 2)).toBeNull();
    expect(await two.bump(scope, "att-1", "q1", "runs", 2)).toBe(1);
    expect(await one.bump(staffScope(A), "att-1", "q2", "runs", 0)).toBeNull();
    expect(await one.counts(staffScope(A), "att-1")).toEqual(new Map([["q1", { runs: 1, submits: 2 }]]));
    // Another attempt's counts are not the candidate's to touch.
    await expect(one.bump(scope, "att-2", "q1", "runs", 5)).rejects.toThrow();
  });
});
