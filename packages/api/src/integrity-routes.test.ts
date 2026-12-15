import { createHash } from "node:crypto";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { attemptId, candidateId, examId, orgId, type Exam, type Timestamp } from "@parikshaa/core";
import { DataKeys, IdentityStore, LedgerStore, PracticeStore, ProctorStore, candidateScope, pgliteExecutor, staffScope, type SqlExecutor } from "@parikshaa/store";
import { contestStores } from "./contest-wiring.js";
import type { EmailMessage, Mailer } from "./delivery.js";
import { IntegrityService } from "./integrity.js";
import { DATA_KEY, PUBLIC_URL, addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * A contest's review over HTTP (docs/learn/CONTEST.md §5.2 #29-#37, #63-#66, §5.10, §5.11, §9.5 #17, #18, §12.1; lane
 * C1c): similarity run and decided (void stops a submission counting; a viewer may look but not decide), and an
 * integrity case's whole journey: a rule opens it, a reviewer confirms, someone else countersigns or disagrees (open
 * again, for a third person), the learner is told by email and only then sees it, appeals (late too), and a third
 * person hears the appeal. With one reviewer, one person may do it all, labelled single review, and an appeal waits a day.
 */

const ORG = orgId("org-a");
const SITE = "/practice/nit-practice";
const CONTEST = "/contests/ct-1";
const QUESTION = "q_AAAAAAAAAAAAAAAAAAAAAA";
const PHOTO = Buffer.from("\xff\xd8\xff\xe0 a webcam photo, as far as anyone storing it cares", "binary");

/** Two programs of their own: the first is copied by the second entrant. */
const ORIGINAL = `#include <bits/stdc++.h>
using namespace std;
int main() {
  long long n; cin >> n; vector<long long> a(n); for (auto &x : a) cin >> x;
  long long best = LLONG_MIN, run = 0;
  for (int i = 0; i < n; i++) { run = max(a[i], run + a[i]); best = max(best, run); if (run < 0 && i % 2 == 1) run = 0; }
  map<long long, int> seen; for (auto x : a) seen[x % 7]++;
  int most = 0; for (auto &[k, v] : seen) if (v > most) most = v;
  cout << best << " " << most << "\\n";
  while (n > 0) { n /= 3; best ^= n << 2; }
  return 0;
}`;
const COPY = ORIGINAL.replace(/best/g, "answer").replace(/run/g, "current").replace(/seen/g, "counts");
const OTHER = `#include <bits/stdc++.h>
using namespace std;
int main() {
  int t; scanf("%d", &t);
  while (t--) { string s; cin >> s; int z = 0; for (char ch : s) if (ch == '0') z++; else z = max(0, z - 1);
    printf("%d\\n", z); }
  set<pair<int, int>> pts; for (int i = 0; i < 10; ++i) pts.insert({i * i, -i});
  for (auto it = pts.begin(); it != pts.end(); ++it) if (it->first > 3) break;
  return 0;
}`;
const sha = (text: string) => createHash("sha256").update(text).digest("hex");

describe("a contest's review, over HTTP", () => {
  let db: PGlite;
  let sql: SqlExecutor;
  let app: FastifyInstance;
  let identity: IdentityStore;
  let integrity: IntegrityService;
  let clock = Date.now();
  const sent: EmailMessage[] = [];
  let mailDown = false;
  const mailer: Mailer = {
    send: async (message) => {
      if (mailDown) throw new Error("The mail server is down");
      sent.push(message);
    },
  };
  const tokens: Record<string, string> = {};
  let learner = "";
  let learnerId = "";

  const call = (method: string, url: string, token: string | null, body?: object) =>
    app.inject({ method: method as "GET", url, headers: token === null ? {} : bearer(token), ...(body === undefined ? {} : { payload: body }) });
  /** As the learner, half a minute after their last request: their limits (§5.2) are not what is tested here. */
  const asLearner = (method: string, url: string, body?: object) => {
    vi.setSystemTime(Date.now() + 30_000);
    return call(method, url, learner, body);
  };
  const asOwner = async <T>(fn: () => Promise<T>): Promise<T> => {
    await db.exec(`RESET ROLE`);
    try {
      return await fn();
    } finally {
      await db.exec(`SET ROLE parikshaa_app`);
    }
  };

  beforeAll(async () => {
    db = await freshDatabase();
    sql = pgliteExecutor(db);
    ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, mailer, now: () => clock as Timestamp }));
    const org = await addOrganisation(identity, "org-a", "NIT Trichy");
    for (const [email, role] of [
      ["owner@nit.test", "owner"],
      ["rev-a@nit.test", "reviewer"],
      ["rev-b@nit.test", "reviewer"],
      ["inv@nit.test", "invigilator"],
      ["viewer@nit.test", "viewer"],
      ["content@nit.test", "content_reviewer"],
    ] as const) {
      await addStaff(identity, org, email, role);
    }
    await db.exec(`SET ROLE parikshaa_app`);
    for (const who of ["owner", "rev-a", "rev-b", "inv", "viewer", "content"]) tokens[who] = await signIn(app, `${who}@nit.test`);
    for (const who of ["owner", "rev-a", "rev-b", "content"]) await enrolTotp(app, tokens[who]!);
    expect((await call("PUT", "/practice-admin/site", tokens["owner"]!, { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true })).statusCode).toBe(200);
    const signup = await call("POST", `${SITE}/signup`, null, { name: "Asha", email: "asha@example.com", password: "a long enough password" });
    expect(signup.statusCode, signup.payload).toBe(201);
    learner = (signup.json() as { token: string }).token;

    // The contest, as lane C1a's service leaves it once it has ended: its exam, three entrants, their code.
    const keys = new DataKeys(DATA_KEY);
    const ledger = new LedgerStore(sql, { keys, clock: () => clock as Timestamp });
    const proctor = new ProctorStore(sql, keys);
    const S = staffScope(ORG);
    const exam: Exam = {
      id: examId("exam-ct"),
      title: "December Cup",
      questions: [{ id: QUESTION as never, kind: "code", stem: "Sum it.", maxScore: 100, rubric: [], language: "cpp", languages: ["cpp"], starter: "#include <bits/stdc++.h>\nint main() {}" }],
      policy: { durationMs: 2 * 3_600_000, allowRevision: true, vivaTriggerRatio: 0.5, mode: "contest", proctoring: { identity: false, snapshotEverySeconds: 60, browserEvents: true } },
    };
    await ledger.createExam(S, exam);
    learnerId = (await asOwner(() => db.query<{ id: string }>(`SELECT id FROM learners WHERE email = 'asha@example.com'`))).rows[0]!.id;
    const ends = new Date(clock - 3_600_000).toISOString();
    const starts = new Date(clock - 3 * 3_600_000).toISOString();
    await asOwner(() =>
      db.exec(`
        INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-2', 'org-a', 'two@example.com', 'Two', 'x'), ('l-3', 'org-a', 'three@example.com', 'Three', 'x');
        INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
          VALUES ('org-a', 'ct-1', 'exam-ct', 'december-cup', 'December Cup', 'reviewing', '${starts}', '${ends}', 'strict', 'u-owner');
      `),
    );
    const entrants = [
      ["att-1", learnerId, "Asha K", ORIGINAL],
      ["att-2", "l-2", "Coder Two", COPY],
      ["att-3", "l-3", "Coder Three", OTHER],
    ] as const;
    for (const [id, who, name, source] of entrants) {
      await ledger.createAttempt(S, attemptId(id), exam.id, candidateId(`learner:${who}`));
      await ledger.append(S, attemptId(id), { type: "attempt_started", attemptId: attemptId(id), examId: exam.id, candidateId: candidateId(`learner:${who}`) });
      const answer = JSON.stringify({ language: "cpp", source });
      await ledger.append(S, attemptId(id), { type: "answer_submitted", attemptId: attemptId(id), response: { questionId: QUESTION as never, answer, submittedAt: (clock - 2 * 3_600_000) as Timestamp } });
      await asOwner(() =>
        sql.query(
          `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
           VALUES ('org-a', $1, 'ct-1', $2, $3, true, $4, 'open', $5, $6)`,
          [`reg-${id}`, who, name, "a".repeat(64), `inv-${id}`, id],
        ),
      );
      await asOwner(() =>
        sql.query(
          `INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, judged_at)
           VALUES ('org-a', $1, 'ct-1', $2, 'A', $3, $4, 'cpp', $5, 'accepted', $4)`,
          [`sub-${id}`, id, QUESTION, new Date(clock - 2 * 3_600_000).toISOString(), sha(source)],
        ),
      );
    }
    // Asha left the tab sixteen times; a webcam photo was taken a minute after one of them.
    const leftAt = clock - 2.5 * 3_600_000;
    await asOwner(async () => {
      for (let i = 0; i < 16; i++) {
        await sql.query(`INSERT INTO proctor_events (org_id, attempt_id, id, kind, at) VALUES ('org-a', 'att-1', $1, 'tab_hidden', $2)`, [`ev-${i}`, new Date(leftAt + i * 300_000).toISOString()]);
      }
      await sql.query(
        `INSERT INTO proctor_event_counts (org_id, attempt_id, kind, n, away_ms, first_at, last_at) VALUES ('org-a', 'att-1', 'tab_hidden', 16, 90000, $1, $2)`,
        [new Date(leftAt).toISOString(), new Date(leftAt + 15 * 300_000).toISOString()],
      );
    });
    await proctor.addMedia(candidateScope(ORG, attemptId("att-1")), "att-1", "snapshot", PHOTO, new Date(leftAt + 60_000));

    vi.useFakeTimers({ toFake: ["Date"] });
    integrity = new IntegrityService({
      store: contestStores(sql).integrity,
      ledger,
      proctor,
      practice: new PracticeStore(sql),
      identity: new IdentityStore(sql),
      mailer,
      audit: async () => undefined,
      publicUrl: PUBLIC_URL,
      now: () => clock,
    });
  }, 120_000); // every migration on a fresh PGlite: slow when the machine is shared

  afterAll(async () => {
    vi.useRealTimers();
    await app.close();
    await db.close();
  });

  it("finds the copy across the contest; anyone with attempt:review sees it, only someone who may decide decides it", async () => {
    const run = await call("POST", `${CONTEST}/similarity/run`, tokens["rev-a"]!);
    expect(run.statusCode, run.payload).toBe(200);
    expect(run.json()).toEqual({ pairs: 1, added: 1 });
    // A person asks at most once a minute (the sweep runs it at the end anyway); pairs found before keep their decisions.
    const again = await call("POST", `${CONTEST}/similarity/run`, tokens["rev-a"]!);
    expect(again.statusCode).toBe(429);
    expect(again.json()).toMatchObject({ error: "too_often" });
    clock += 60_000;
    expect((await call("POST", `${CONTEST}/similarity/run`, tokens["rev-a"]!)).json()).toEqual({ pairs: 1, added: 0 });

    const list = await call("GET", `${CONTEST}/similarity?letter=A`, tokens["viewer"]!);
    expect(list.statusCode, list.payload).toBe(200);
    const [pair] = (list.json() as { pairs: { a: { submissionId: string; displayName: string }; b: { displayName: string }; kind: string; decision: string; similarity: number }[] }).pairs;
    expect(pair).toMatchObject({ kind: "copy", decision: "pending", a: { submissionId: "sub-att-1", displayName: "Asha K" }, b: { displayName: "Coder Two" } });
    expect(pair!.similarity).toBeGreaterThan(0.9);

    const url = `${CONTEST}/similarity/A/sub-att-1/sub-att-2`;
    expect((await call("PUT", url, tokens["viewer"]!, { decision: "cleared", reason: "Both wrote Kadane's algorithm." })).statusCode).toBe(403);
    // A case on each side also needs attempt:extend, which a reviewer has not.
    const asCase = await call("PUT", url, tokens["rev-a"]!, { decision: "case", reason: "Line for line, renamed." });
    expect(asCase.statusCode).toBe(403);
    expect((await call("PUT", `${CONTEST}/similarity/B/sub-att-1/sub-att-2`, tokens["rev-a"]!, { decision: "void_b", reason: "Copied." })).statusCode).toBe(404);

    const voided = await call("PUT", url, tokens["rev-a"]!, { decision: "void_b", reason: "Line for line, the names changed." });
    expect(voided.statusCode, voided.payload).toBe(204);
    expect((await call("PUT", url, tokens["rev-a"]!, { decision: "cleared", reason: "Changed my mind." })).json()).toMatchObject({ error: "pair_decided" });
    const rows = await asOwner(() => db.query<{ id: string; voided_by: string | null }>(`SELECT id, voided_by FROM contest_submissions ORDER BY id`));
    expect(rows.rows.map((r) => [r.id, r.voided_by !== null])).toEqual([
      ["sub-att-1", false],
      ["sub-att-2", true],
      ["sub-att-3", false],
    ]);
    expect(await integrity.pendingPairs(ORG, "ct-1")).toBe(0);
  });

  it("takes a case from a rule's observation to a final decision, each step by someone else, and the learner sees it only once countersigned", async () => {
    const opened = await integrity.evaluate(ORG, "att-1");
    expect(opened).toEqual([expect.objectContaining({ kind: "tab_switches", severity: "high", rule: "tab_switches>15", state: "open", round: 1, learnerId })]);
    const caseId = opened[0]!.id;
    expect(await integrity.evaluate(ORG, "att-1")).toEqual([]);
    const caseUrl = `${CONTEST}/integrity/${caseId}`;

    // An invigilator watches; a case is a reviewer's to read.
    expect((await call("GET", caseUrl, tokens["inv"]!)).statusCode).toBe(403);
    const queue = await call("GET", `${CONTEST}/integrity?state=open`, tokens["rev-a"]!);
    expect(queue.json()).toMatchObject({ cases: [{ id: caseId, displayName: "Asha K", kind: "tab_switches", state: "open" }] });
    const detail = await call("GET", caseUrl, tokens["rev-a"]!);
    expect(detail.json()).toMatchObject({ id: caseId, minReviewers: 3, singleReview: false, appeal: null, openedBy: null });
    expect((detail.json() as { evidence: { type: string }[] }).evidence.some((e) => e.type === "media")).toBe(true);

    const reason = "Sixteen switches to another tab, each a few minutes apart.";
    const confirmed = await call("POST", `${caseUrl}/decision`, tokens["rev-a"]!, { outcome: "confirm", reason });
    expect(confirmed.json()).toMatchObject({ state: "confirmed", decidedBy: expect.any(String) });
    expect((await call("POST", `${caseUrl}/decision`, tokens["rev-a"]!, { outcome: "clear", reason })).json()).toMatchObject({ error: "case_not_open" });
    // Confirmed is not countersigned: the learner sees nothing yet.
    expect((await asLearner("GET", `${SITE}/integrity`)).json()).toEqual({ cases: [] });
    expect((await call("POST", `${caseUrl}/countersign`, tokens["rev-a"]!, { agree: true, reason: "Agreed." })).json()).toMatchObject({ error: "same_person" });

    const disputed = await call("POST", `${caseUrl}/countersign`, tokens["rev-b"]!, { agree: false, reason: "The photos show the statement, not another tab." });
    expect(disputed.json()).toMatchObject({ state: "open", history: [{ outcome: "confirmed", disputeReason: "The photos show the statement, not another tab." }] });
    // Back open, for a third person: neither the one who decided nor the one who disputed.
    for (const who of ["rev-a", "rev-b"]) expect((await call("POST", `${caseUrl}/decision`, tokens[who]!, { outcome: "confirm", reason })).json()).toMatchObject({ error: "same_person" });
    expect((await call("POST", `${caseUrl}/decision`, tokens["owner"]!, { outcome: "confirm", reason })).json()).toMatchObject({ state: "confirmed" });
    expect(sent).toEqual([]);

    const signed = await call("POST", `${caseUrl}/countersign`, tokens["rev-a"]!, { agree: true, reason: "Agreed on looking again." });
    expect(signed.json()).toMatchObject({ state: "confirmed", notifiedAt: new Date(clock).toISOString(), appealDeadline: new Date(clock + 7 * 86_400_000).toISOString() });
    expect(sent).toEqual([expect.objectContaining({ to: "asha@example.com", subject: "December Cup: a review finding, and how to appeal" })]);
    expect(sent[0]!.text).toContain(`${PUBLIC_URL}/practice/nit-practice/contest/december-cup/integrity/${caseId}`);
    expect(sent[0]!.text).not.toMatch(/cheat/i);

    const mine = await asLearner("GET", `${SITE}/integrity`);
    expect(mine.json()).toMatchObject({ cases: [{ id: caseId, contest: { slug: "december-cup", title: "December Cup" }, kind: "tab_switches", state: "confirmed" }] });
    const view = await asLearner("GET", `${SITE}/integrity/${caseId}`);
    expect(view.statusCode, view.payload).toBe(200);
    const seen = view.json() as { found: { kind: string; count: number }[]; photos: { mediaId: string }[]; canAppeal: boolean; appealLate: boolean; singleReview: boolean; decisionReason: string };
    expect(seen).toMatchObject({ canAppeal: true, appealLate: false, singleReview: false, decisionReason: reason });
    expect(seen.found).toEqual([expect.objectContaining({ kind: "tab_hidden" })]);
    expect(seen.photos).toHaveLength(1);
    const photo = await asLearner("GET", `${SITE}/integrity/${caseId}/evidence/${seen.photos[0]!.mediaId}`);
    expect(photo.statusCode).toBe(200);
    expect(photo.headers["content-type"]).toBe("image/jpeg");
    expect(photo.headers["cache-control"]).toBe("private, max-age=300");
    expect(Buffer.from(photo.rawPayload).equals(PHOTO)).toBe(true);
    expect((await asLearner("GET", `${SITE}/integrity/${caseId}/evidence/not-in-it`)).statusCode).toBe(404);

    // Eight days on, the appeal is late, and still heard.
    clock += 8 * 86_400_000;
    const appealed = await asLearner("POST", `${SITE}/integrity/${caseId}/appeal`, { body: "I was reading the statement in another tab, as the rules allowed." });
    expect(appealed.statusCode, appealed.payload).toBe(200);
    expect(appealed.json()).toMatchObject({ state: "appealed", canAppeal: false, appeal: { late: true, outcome: null } });
    await expect(integrity.appeal(ORG, learnerId, caseId, "And again, the same reasons as before.")).rejects.toMatchObject({ code: "not_appealable", status: 409 });

    // Heard by someone who neither decided it nor countersigned it.
    for (const who of ["owner", "rev-a"]) {
      expect((await call("POST", `${caseUrl}/appeal-decision`, tokens[who]!, { outcome: "upheld", reason: "The timeline shows other tabs." })).json()).toMatchObject({ error: "same_person" });
    }
    const heard = await call("POST", `${caseUrl}/appeal-decision`, tokens["rev-b"]!, { outcome: "overturned", reason: "The rules allowed the statement in a second tab." });
    expect(heard.json()).toMatchObject({ state: "overturned", finalAt: new Date(clock).toISOString(), appeal: { outcome: "overturned" } });
    expect(sent.at(-1)).toMatchObject({ to: "asha@example.com", subject: "December Cup: your appeal has been heard" });
    expect((await asLearner("GET", `${SITE}/integrity/${caseId}`)).json()).toMatchObject({ state: "overturned", appeal: { outcome: "overturned" } });
  });

  it("never shows a learner a cleared case, nor another learner's", async () => {
    const opened = await call("POST", `${CONTEST}/integrity`, tokens["inv"]!, { attemptId: "att-1", summary: "Looked down at a phone twice.", evidence: [] });
    expect(opened.statusCode, opened.payload).toBe(201);
    const manual = opened.json() as { id: string; kind: string; severity: string; origin: string };
    expect(manual).toMatchObject({ kind: "manual", severity: "warn", origin: "person" });
    expect((await call("POST", `${CONTEST}/integrity`, tokens["inv"]!, { attemptId: "att-elsewhere", summary: "Someone else.", evidence: [] })).statusCode).toBe(404);
    await call("POST", `${CONTEST}/integrity/${manual.id}/decision`, tokens["rev-a"]!, { outcome: "clear", reason: "A calculator on the desk, allowed by the rules." });
    const theirs = await call("POST", `${CONTEST}/integrity`, tokens["inv"]!, { attemptId: "att-3", summary: "Someone else in the room.", evidence: [] });
    const other = theirs.json() as { id: string };
    await call("POST", `${CONTEST}/integrity/${other.id}/decision`, tokens["rev-a"]!, { outcome: "confirm", reason: "A second person is in three of the webcam photos." });
    await call("POST", `${CONTEST}/integrity/${other.id}/countersign`, tokens["rev-b"]!, { agree: true, reason: "Agreed." });

    const ids = ((await asLearner("GET", `${SITE}/integrity`)).json() as { cases: { id: string }[] }).cases.map((c) => c.id);
    expect(ids).not.toContain(manual.id);
    expect(ids).not.toContain(other.id);
    expect((await asLearner("GET", `${SITE}/integrity/${manual.id}`)).statusCode).toBe(404);
    expect((await asLearner("GET", `${SITE}/integrity/${other.id}`)).statusCode).toBe(404);
    expect((await asLearner("POST", `${SITE}/integrity/${other.id}/appeal`, { body: "Not my case at all, but let me try." })).statusCode).toBe(404);
  });

  it("with one reviewer: one person may take every step, labelled a single review, an appeal decided no sooner than a day; told when they open it if no email went", async () => {
    expect((await call("GET", "/integrity/reviewers", tokens["content"]!)).json()).toEqual({ minReviewers: 3, eligible: 3 });
    expect((await call("PUT", "/integrity/reviewers", tokens["rev-a"]!, { minReviewers: 1 })).statusCode).toBe(403);
    expect((await call("PUT", "/integrity/reviewers", tokens["owner"]!, { minReviewers: 1 })).json()).toEqual({ minReviewers: 1, eligible: 3 });

    const opened = (await call("POST", `${CONTEST}/integrity`, tokens["owner"]!, { attemptId: "att-1", summary: "A phone on the desk in the photos.", evidence: [] })).json() as { id: string };
    const url = `${CONTEST}/integrity/${opened.id}`;
    await call("POST", `${url}/decision`, tokens["owner"]!, { outcome: "confirm", reason: "A phone lit up beside the keyboard in four photos." });
    mailDown = true;
    const signed = await call("POST", `${url}/countersign`, tokens["owner"]!, { agree: true, reason: "Agreed." });
    mailDown = false;
    expect(signed.json()).toMatchObject({ state: "confirmed", singleReview: true, notifiedAt: null, notifyTries: 1 });

    const seen = await asLearner("GET", `${SITE}/integrity/${opened.id}`);
    expect(seen.json()).toMatchObject({ singleReview: true, notifiedAt: new Date(clock).toISOString(), canAppeal: true, appealDeadline: new Date(clock + 7 * 86_400_000).toISOString() });
    await asLearner("POST", `${SITE}/integrity/${opened.id}/appeal`, { body: "The phone was switched off and face down the whole time." });
    const early = await call("POST", `${url}/appeal-decision`, tokens["owner"]!, { outcome: "upheld", reason: "The phone's screen is lit in the photos." });
    expect(early.statusCode).toBe(409);
    expect(early.json()).toMatchObject({ error: "too_soon" });
    expect((early.json() as { message: string }).message).toContain(new Date(clock + 86_400_000).toISOString());
    clock += 86_400_000;
    expect((await call("POST", `${url}/appeal-decision`, tokens["owner"]!, { outcome: "upheld", reason: "The phone's screen is lit in the photos." })).json()).toMatchObject({
      state: "upheld",
      singleReview: true,
    });
    await call("PUT", "/integrity/reviewers", tokens["owner"]!, { minReviewers: 3 });
  });
});
