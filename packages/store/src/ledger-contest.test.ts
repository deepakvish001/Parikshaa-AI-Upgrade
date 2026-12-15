import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { attemptId, candidateId, displayNameProblem, examId, orgId, type Timestamp } from "@parikshaa/core";
import { LedgerStore, staffScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { DataKeys } from "./sealing.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * What erasing an attempt and keeping a contest's photos do to a proctored contest's rows (docs/learn/CONTEST.md §7.4,
 * §7.5, §9.5 #21; lane C1c): the device, the phone link, the warnings, the questions and the counts go with the
 * attempt, the registration's name becomes "Deleted #…" and the contest's exports are revoked; photos go once the
 * contest's keeping days are past, except those a case still rests on, and never past 180 days after the contest.
 */

const ORG = orgId("org-a");
const S = staffScope(ORG);
const HASH = "a".repeat(64);
const DAY = 86_400_000;
const ENDS = Date.parse("2026-12-20T12:00:00Z");

let db: PGlite;
let sql: SqlExecutor;
let ledger: LedgerStore;
let clock = ENDS;

/** As the database's owner, past row-level security, to set up and to look. */
async function raw<Row = Record<string, unknown>>(text: string): Promise<Row[]> {
  await db.exec(`RESET ROLE`);
  try {
    return (await db.query<Row>(text)).rows;
  } finally {
    await db.exec(`SET ROLE parikshaa_app`);
  }
}

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A')`, [ORG]);
  ledger = new LedgerStore(sql, { keys: new DataKeys(Buffer.alloc(32, 3).toString("base64")), clock: () => clock as Timestamp });
  await ledger.createExam(S, { id: examId("exam-1"), title: "Cup", questions: [], policy: { durationMs: 1, allowRevision: true, vivaTriggerRatio: 0.5, mode: "contest" } });
  for (const id of ["att-1", "att-2"]) {
    await ledger.createAttempt(S, attemptId(id), examId("exam-1"), candidateId(`learner:${id}`));
    await ledger.append(S, attemptId(id), { type: "attempt_started", attemptId: attemptId(id), examId: examId("exam-1"), candidateId: candidateId(`learner:${id}`) });
    await ledger.append(S, attemptId(id), { type: "attempt_submitted", attemptId: attemptId(id) });
  }
  await db.exec(`
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-1', 'org-a', 'one@x.in', 'One', 'x'), ('l-2', 'org-a', 'two@x.in', 'Two', 'x');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by, media_keep_days)
      VALUES ('org-a', 'ct-1', 'exam-1', 'cup', 'Cup', 'reviewing', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u-1', 30);
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
      VALUES ('org-a', 'reg-abc123', 'ct-1', 'l-1', 'Coder One', true, '${HASH}', 'open', 'inv-1', 'att-1'),
             ('org-a', 'reg-def456', 'ct-1', 'l-2', 'Coder Two', true, '${HASH}', 'open', 'inv-2', 'att-2');
    INSERT INTO contest_devices (org_id, attempt_id, device_hash, state, first_seen_at, last_seen_at, ip_hmac, ua_hash, origin_sealed)
      VALUES ('org-a', 'att-1', '${HASH}', 'active', now(), now(), '0123456789abcdef', '0123456789abcdef', 'sealed-origin'),
             ('org-a', 'att-2', '${HASH}', 'active', now(), now(), '0123456789abcdef', '0123456789abcdef', 'sealed-origin');
    INSERT INTO contest_eye_links (org_id, id, attempt_id, code_hash, expires_at) VALUES ('org-a', 'eye-1', 'att-1', '${HASH}', now() + interval '5 minutes');
    INSERT INTO contest_warnings (org_id, id, contest_id, attempt_id, message, sent_by) VALUES ('org-a', 'w-1', 'ct-1', 'att-1', 'Eyes on your screen, please.', 'u-inv');
    INSERT INTO contest_clarifications (org_id, id, contest_id, attempt_id, question) VALUES ('org-a', 'q-1', 'ct-1', 'att-1', 'Can n be 1?');
    INSERT INTO proctor_event_counts (org_id, attempt_id, kind, n, first_at, last_at) VALUES ('org-a', 'att-1', 'tab_hidden', 3, now(), now());
    INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, judged_at)
      VALUES ('org-a', 'sub-1', 'ct-1', 'att-1', 'A', 'q_A', now(), 'cpp', '${HASH}', 'accepted', now());
    INSERT INTO contest_export_jobs (org_id, id, contest_id, kind, requested_by, state, started_at, finished_at, object_key, bytes, sha256, wrapped_key, expires_at)
      VALUES ('org-a', 'job-1', 'ct-1', 'everything', 'u-1', 'ready', now(), now(), 'exports/org-a/ct-1/job-1-part1.bin', 10, '${HASH}', 'wrapped', now() + interval '7 days');
    INSERT INTO contest_export_jobs (org_id, id, contest_id, kind, requested_by, state) VALUES ('org-a', 'job-2', 'ct-1', 'data', 'u-1', 'failed');
  `);
  await db.exec(`SET ROLE parikshaa_app`);
}, 120_000); // every migration on a fresh PGlite: slow when the machine is shared

afterEach(async () => {
  await db.close();
});

describe("erasing a contest attempt", () => {
  it("takes its device, phone link, warnings, questions and counts, renames its registration and revokes the contest's exports", async () => {
    expect(await ledger.erase(S, attemptId("att-1"), "request")).toBe(true);
    for (const table of ["contest_devices", "contest_eye_links", "contest_warnings", "contest_clarifications", "proctor_event_counts"]) {
      expect(await raw(`SELECT attempt_id FROM ${table} WHERE attempt_id = 'att-1'`), table).toEqual([]);
    }
    expect(await raw(`SELECT id, display_name FROM contest_registrations ORDER BY id`)).toEqual([
      { id: "reg-abc123", display_name: "Deleted #reg-abc123" },
      { id: "reg-def456", display_name: "Coder Two" },
    ]);
    // The other entrant keeps theirs; the score stays.
    expect(await raw(`SELECT attempt_id FROM contest_devices`)).toEqual([{ attempt_id: "att-2" }]);
    expect(await raw(`SELECT id, verdict FROM contest_submissions`)).toEqual([{ id: "sub-1", verdict: "accepted" }]);
    expect(await raw(`SELECT id, state FROM contest_export_jobs ORDER BY id`)).toEqual([
      { id: "job-1", state: "revoked" },
      { id: "job-2", state: "failed" },
    ]);
    // Its key goes at once, as a revoke's does (export-job-store): the file can no longer be opened even before it is deleted.
    expect(await raw(`SELECT wrapped_key FROM contest_export_jobs WHERE id = 'job-1'`)).toEqual([{ wrapped_key: null }]);
    expect(await raw(`SELECT object_key FROM media_trash`)).toEqual([{ object_key: "exports/org-a/ct-1/job-1-part1.bin" }]);
  });

  it("never meets another entrant's name: the erased name is one nobody may choose, and ids end differently", async () => {
    // Another entrant named after the old scheme's name for att-1 ('Deleted ' and the id's last six), and a third whose
    // id ends like att-1's in its last six characters.
    await raw(`UPDATE contest_registrations SET display_name = 'Deleted abc123' WHERE id = 'reg-def456'`);
    await raw(`INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-3', 'org-a', 'three@x.in', 'Three', 'x')`);
    await ledger.createAttempt(S, attemptId("att-3"), examId("exam-1"), candidateId("learner:att-3"));
    await ledger.append(S, attemptId("att-3"), { type: "attempt_started", attemptId: attemptId("att-3"), examId: examId("exam-1"), candidateId: candidateId("learner:att-3") });
    await ledger.append(S, attemptId("att-3"), { type: "attempt_submitted", attemptId: attemptId("att-3") });
    await raw(`INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
               VALUES ('org-a', 'other-reg-abc123', 'ct-1', 'l-3', 'Coder Three', true, '${HASH}', 'open', 'inv-3', 'att-3')`);
    expect(await ledger.erase(S, attemptId("att-1"), "retention")).toBe(true);
    expect(await ledger.erase(S, attemptId("att-3"), "retention")).toBe(true);
    const names = await raw<{ id: string; display_name: string }>(`SELECT id, display_name FROM contest_registrations ORDER BY id`);
    expect(names).toEqual([
      { id: "other-reg-abc123", display_name: "Deleted #r-reg-abc123" },
      { id: "reg-abc123", display_name: "Deleted #reg-abc123" },
      { id: "reg-def456", display_name: "Deleted abc123" },
    ]);
    // "#" is not a name's character: no learner can register as an erased one.
    for (const { display_name } of names.filter((n) => n.display_name.includes("#"))) expect(displayNameProblem(display_name)).not.toBeNull();
  });

  it("leaves an attempt that is not a contest's as erasure always did", async () => {
    await ledger.createAttempt(S, attemptId("att-x"), examId("exam-1"), candidateId("c-x"));
    expect(await ledger.erase(S, attemptId("att-x"), "request")).toBe(true);
    expect(await raw(`SELECT state FROM contest_export_jobs WHERE id = 'job-1'`)).toEqual([{ state: "ready" }]);
  });
});

describe("keeping a contest's photos (§7.4)", () => {
  const photo = (id: string, attempt: string, kind = "snapshot") =>
    raw(`INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed, object_key) VALUES ('org-a', '${attempt}', '${id}', '${kind}', '2026-12-20T11:00:00Z', '${HASH}', NULL, 'photos/${id}.bin')`);

  it("keeps every photo until the results are published and their keeping days have passed", async () => {
    await photo("m-1", "att-1");
    await photo("m-2", "att-2", "screen");
    expect(await ledger.dropContestMedia(S, (ENDS + 100 * DAY) as Timestamp)).toBe(0);
    await raw(`UPDATE exam_contests SET results_published_at = '2026-12-22T12:00:00Z', results_published_by = 'u-1' WHERE id = 'ct-1'`);
    expect(await ledger.dropContestMedia(S, (Date.parse("2026-12-22T12:00:00Z") + 29 * DAY) as Timestamp)).toBe(0);
    expect(await ledger.dropContestMedia(S, (Date.parse("2026-12-22T12:00:00Z") + 30 * DAY) as Timestamp)).toBe(2);
    expect(await raw(`SELECT id FROM proctor_media`)).toEqual([]);
    expect((await raw<{ object_key: string }>(`SELECT object_key FROM media_trash ORDER BY object_key`)).map((r) => r.object_key)).toEqual(["photos/m-1.bin", "photos/m-2.bin"]);
    expect(await raw(`SELECT attempt_id, origin_sealed FROM contest_devices ORDER BY attempt_id`)).toEqual([
      { attempt_id: "att-1", origin_sealed: null },
      { attempt_id: "att-2", origin_sealed: null },
    ]);
  });

  it("keeps the photos a case rests on until it is final and thirty days more, and never past its evidence's end", async () => {
    await photo("m-held", "att-1");
    await photo("m-free", "att-1");
    await raw(`UPDATE exam_contests SET results_published_at = '2026-12-21T12:00:00Z', results_published_by = 'u-1' WHERE id = 'ct-1'`);
    await raw(`INSERT INTO integrity_cases (org_id, id, contest_id, exam_id, attempt_id, learner_id, kind, severity, origin, summary, evidence, evidence_until)
               VALUES ('org-a', 'case-1', 'ct-1', 'exam-1', 'att-1', 'l-1', 'no_face', 'high', 'rule', 'No face for 6 min',
                       '[{"type":"media","id":"m-held","at":"2026-12-20T11:00:00Z"}]', '2027-06-18T12:00:00Z')`);
    const later = (Date.parse("2026-12-21T12:00:00Z") + 60 * DAY) as Timestamp;
    expect(await ledger.dropContestMedia(S, later)).toBe(1);
    expect(await raw(`SELECT id FROM proctor_media`)).toEqual([{ id: "m-held" }]);
    expect(await raw(`SELECT origin_sealed FROM contest_devices WHERE attempt_id = 'att-1'`)).toEqual([{ origin_sealed: "sealed-origin" }]);

    // Decided and final: thirty days more, then it goes.
    await raw(`UPDATE integrity_cases SET state = 'cleared', decided_at = '2027-02-01T00:00:00Z', decided_by = 'u-1', decision_reason = 'A shadow on the camera.' WHERE id = 'case-1'`);
    expect(await ledger.dropContestMedia(S, later)).toBe(1);

    // A case still open past its evidence's end holds nothing.
    await photo("m-old", "att-2");
    await raw(`INSERT INTO integrity_cases (org_id, id, contest_id, exam_id, attempt_id, learner_id, kind, severity, origin, summary, evidence, evidence_until)
               VALUES ('org-a', 'case-2', 'ct-1', 'exam-1', 'att-2', 'l-2', 'manual', 'warn', 'person', 'Looked away',
                       '[{"type":"media","id":"m-old","at":"2026-12-20T11:00:00Z"}]', '2027-06-18T12:00:00Z')`);
    expect(await ledger.dropContestMedia(S, Date.parse("2027-06-18T12:00:00Z") as Timestamp)).toBe(1);
  });

  it("takes every photo of a contest 180 days after its end, its results published or not", async () => {
    await photo("m-1", "att-1");
    expect(await ledger.dropContestMedia(S, (ENDS + 179 * DAY) as Timestamp)).toBe(0);
    expect(await ledger.dropContestMedia(S, (ENDS + 180 * DAY) as Timestamp)).toBe(1);
  });
});
