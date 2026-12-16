import { copyFile, mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CASE_STATES, CONTEST_STATES, INTEGRITY_KINDS, PROCTOR_EVENT_KINDS, VERDICTS } from "@parikshaa/core";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migrations 0091-0095: the proctored coding contest's tables (docs/learn/CONTEST.md §4.1, §9.5 #1; lane C0a): the
 * contest and its problems, registrations, devices, the phone link and guardian consent, the new proctoring kinds and
 * counts, warnings, clarifications, pauses, submissions and counters, integrity cases, appeals and similarity pairs,
 * and export jobs. Each applies to a fresh database and to one with 0090's data; row-level security lets a learner see
 * only their own registration and cases, and a candidate only their own attempt's rows.
 */

const FILES = [
  "0091_exam_contests.sql",
  "0092_contest_registrations.sql",
  "0093_contest_proctoring.sql",
  "0094_integrity.sql",
  "0095_contest_exports.sql",
];

let db: PGlite;
let sql: SqlExecutor;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
});

afterEach(async () => {
  await db.close();
});

/** Every migration before 0091 applied, as on staging. */
async function withoutThem(): Promise<string> {
  const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0091-"));
  // Only those before: a later one (0106 changes exam_contests) comes after these, as it did on staging.
  for (const f of all.filter((f) => f < FILES[0]!)) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  return dir;
}

const LATER = "2026-12-20T10:00:00Z";
const LATER_END = "2026-12-20T12:00:00Z";
const HASH = "a".repeat(64);

/** Two organisations, an exam and two attempts in the first, one in the second; two learners; some old proctoring. */
const seed = () =>
  sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-1', 'Contest exam', '{}'), ('org-b', 'exam-1', 'Theirs', '{}');
    INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES
      ('org-a', 'att-1', 'exam-1', 'learner:l-1'), ('org-a', 'att-2', 'exam-1', 'learner:l-2'), ('org-b', 'att-9', 'exam-1', 'c-9');
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES
      ('l-1', 'org-a', 'one@college.edu.in', 'One', 'x'), ('l-2', 'org-a', 'two@college.edu.in', 'Two', 'x');
    INSERT INTO proctor_events (org_id, attempt_id, id, kind, at) VALUES ('org-a', 'att-1', 'ev-old', 'tab_hidden', '2026-12-01T10:00:00Z');
    INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed) VALUES
      ('org-a', 'att-1', 'm-old', 'snapshot', '2026-12-01T10:00:00Z', '${HASH}', '\\x00');
  `);

/** A scheduled contest on exam-1 of org-a, its problem, and both learners registered, the first with an attempt. */
const contest = () =>
  sql.exec(`
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
      VALUES ('org-a', 'ct-1', 'exam-1', 'december-cup', 'December Cup', 'scheduled', '${LATER}', '${LATER_END}', 'strict', 'u-owner');
    INSERT INTO exam_contest_problems (org_id, contest_id, letter, question_id, points, position)
      VALUES ('org-a', 'ct-1', 'A', 'q_${"A".repeat(22)}', 100, 0);
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
      VALUES ('org-a', 'r-1', 'ct-1', 'l-1', 'Coder One', true, '${HASH}', 'open', 'inv-1', 'att-1'),
             ('org-a', 'r-2', 'ct-1', 'l-2', 'Coder Two', true, '${HASH}', 'open', NULL, NULL);
  `);

const scope = (org: string, actor: string, ids: { attempt?: string; learner?: string } = {}): TransactionSettings => ({
  "parikshaa.org_id": org,
  "parikshaa.actor": actor,
  "parikshaa.attempt_id": ids.attempt ?? "",
  "parikshaa.learner_id": ids.learner ?? "",
});
const staff = scope("org-a", "staff");
const learner = (id: string) => scope("org-a", "learner", { learner: id });
const candidate = (attempt: string) => scope("org-a", "candidate", { attempt });

/** A query as the application's role, in a scope. */
const as = <Row = Record<string, unknown>>(settings: TransactionSettings, text: string, params: readonly unknown[] = []) =>
  sql.transaction((tx) => tx.query<Row>(text, params), settings);

describe("migrations 0091-0095 (proctored contests)", () => {
  it("apply after 0090 as staging takes them: old photos and events kept, as the page's, and every organisation asks 3 reviewers", async () => {
    const dir = await withoutThem();
    await seed();
    const events = await sql.query(`SELECT * FROM proctor_events ORDER BY id`);
    const media = await sql.query(`SELECT * FROM proctor_media ORDER BY id`);

    for (const f of FILES) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    expect(await pendingMigrations(sql, dir)).toEqual(FILES);
    expect((await migrate(sql, dir)).applied).toEqual(FILES);

    expect(await sql.query(`SELECT * FROM proctor_events ORDER BY id`)).toEqual(events.map((e) => ({ ...(e as object), detail: null, source: "page" })));
    expect(await sql.query(`SELECT * FROM proctor_media ORDER BY id`)).toEqual(
      media.map((m) => ({ ...(m as object), trigger: null, event_id: null, bytes: null, eye_link_id: null })),
    );
    expect(await sql.query(`SELECT id, integrity_min_reviewers FROM organisations ORDER BY id`)).toEqual([
      { id: "default", integrity_min_reviewers: 3 },
      { id: "org-a", integrity_min_reviewers: 3 },
      { id: "org-b", integrity_min_reviewers: 3 },
    ]);
    // Their lock timeouts were their own (SET LOCAL).
    expect((await sql.query<{ lock_timeout: string }>(`SHOW lock_timeout`))[0]!.lock_timeout).toBe("0");
  });

  it("each wait at most 5 s for a lock, before anything else", async () => {
    for (const f of FILES) {
      const text = await readFile(join(MIGRATIONS_DIR, f), "utf8");
      const statements = text.split("\n").filter((line) => line.trim() !== "" && !line.startsWith("--"));
      expect(statements[0], f).toBe("SET LOCAL lock_timeout = '5s';");
    }
  });

  it("take exactly the kinds, states and verdicts core names (contest.ts, integrity.ts)", async () => {
    await migrate(sql);
    const listed = async (table: string, constraint: string) => {
      const [row] = await sql.query<{ def: string }>(
        `SELECT pg_get_constraintdef(c.oid) AS def FROM pg_constraint c JOIN pg_class t ON t.oid = c.conrelid WHERE t.relname = $1 AND c.conname = $2`,
        [table, constraint],
      );
      return [...row!.def.matchAll(/'([a-z_]+)'::text/g)].map((m) => m[1]).sort();
    };
    expect(await listed("proctor_events", "proctor_events_kind_check")).toEqual([...PROCTOR_EVENT_KINDS].sort());
    expect(await listed("integrity_cases", "integrity_cases_kind_check")).toEqual([...INTEGRITY_KINDS].sort());
    expect(await listed("integrity_cases", "integrity_cases_state_check")).toEqual([...CASE_STATES].sort());
    expect(await listed("exam_contests", "exam_contests_state_check")).toEqual([...CONTEST_STATES].sort());
    expect(await listed("contest_submissions", "contest_submissions_verdict_check")).toEqual([...VERDICTS].sort());
  });

  it("put row-level security on every new table", async () => {
    await migrate(sql);
    const tables = [
      "exam_contests",
      "exam_contest_problems",
      "contest_registrations",
      "contest_devices",
      "contest_eye_links",
      "contest_guardian_consents",
      "proctor_event_counts",
      "contest_warnings",
      "contest_clarifications",
      "contest_pauses",
      "contest_submissions",
      "attempt_code_counters",
      "integrity_cases",
      "integrity_appeals",
      "contest_similarity",
      "contest_export_jobs",
    ];
    const rows = await sql.query<{ relname: string; relrowsecurity: boolean }>(
      `SELECT relname, relrowsecurity FROM pg_class WHERE relname = ANY($1::text[]) AND relkind = 'r' ORDER BY relname`,
      [tables],
    );
    expect(rows).toEqual([...tables].sort().map((relname) => ({ relname, relrowsecurity: true })));
  });
});

describe("a contest and its problems (0091)", () => {
  beforeEach(async () => {
    await migrate(sql);
    await seed();
    await contest();
    await sql.exec(`SET ROLE parikshaa_app`);
  });

  it("are a learner's to read once scheduled, never as a draft or cancelled, and never the problems", async () => {
    await sql.exec(`RESET ROLE`);
    await sql.exec(`INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-2', 'x', '{}'), ('org-a', 'exam-3', 'x', '{}');
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by) VALUES
        ('org-a', 'ct-draft', 'exam-2', 'draft-cup', 'Draft', 'draft', '${LATER}', '${LATER_END}', 'standard', 'u'),
        ('org-a', 'ct-gone', 'exam-3', 'gone-cup', 'Gone', 'cancelled', '${LATER}', '${LATER_END}', 'standard', 'u');`);
    await sql.exec(`SET ROLE parikshaa_app`);
    for (const who of [scope("org-a", "learner"), learner("l-1")]) {
      expect(await as(who, `SELECT id FROM exam_contests ORDER BY id`)).toEqual([{ id: "ct-1" }]);
      expect(await as(who, `SELECT letter FROM exam_contest_problems`)).toEqual([]);
      expect(await as(who, `UPDATE exam_contests SET title = 'Mine' RETURNING id`)).toEqual([]);
    }
    expect(await as(scope("org-b", "learner"), `SELECT id FROM exam_contests`)).toEqual([]);
    expect(await as(candidate("att-1"), `SELECT id FROM exam_contests`)).toEqual([]);
    expect(await as(staff, `SELECT id FROM exam_contests ORDER BY id`)).toEqual([{ id: "ct-1" }, { id: "ct-draft" }, { id: "ct-gone" }]);
  });

  it("hold their shape: one contest per exam, a slug per organisation, at most 12 hours, a freeze inside it, random question ids", async () => {
    const add = (fields: Record<string, unknown>) => {
      const row = { org_id: "org-a", id: "ct-x", exam_id: "exam-1", slug: "x-cup", title: "X", starts_at: LATER, ends_at: LATER_END, preset: "strict", created_by: "u", ...fields };
      const names = Object.keys(row);
      return as(staff, `INSERT INTO exam_contests (${names.join(", ")}) VALUES (${names.map((_, i) => `$${i + 1}`).join(", ")})`, Object.values(row));
    };
    await expect(add({})).rejects.toThrow(/exam_contests_org_id_exam_id_key/);
    await sql.exec(`RESET ROLE`);
    await sql.exec(`INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-2', 'x', '{}')`);
    await sql.exec(`SET ROLE parikshaa_app`);
    await expect(add({ exam_id: "exam-2", slug: "december-cup" })).rejects.toThrow(/exam_contests_org_id_slug_key/);
    await expect(add({ exam_id: "exam-2", ends_at: "2026-12-20T22:00:01Z" })).rejects.toThrow(/check/);
    await expect(add({ exam_id: "exam-2", freeze_minutes: 120 })).rejects.toThrow(/check/);
    await expect(add({ exam_id: "exam-2", slug: "Not A Slug" })).rejects.toThrow(/check/);
    await expect(add({ exam_id: "exam-2", preset: "lenient" })).rejects.toThrow(/check/);
    await add({ exam_id: "exam-2", freeze_minutes: 119, adults_only: true });
    expect(await as(staff, `SELECT adults_only, rated, lobby_minutes, scoring, results, feedback, languages FROM exam_contests WHERE id = 'ct-1'`)).toEqual([
      { adults_only: false, rated: true, lobby_minutes: 30, scoring: "icpc", results: "after_review", feedback: "first_failure", languages: ["cpp", "java", "python"] },
    ]);
    const problem = (letter: string, questionId: string) =>
      as(staff, `INSERT INTO exam_contest_problems (org_id, contest_id, letter, question_id, position) VALUES ('org-a', 'ct-1', $1, $2, 1)`, [letter, questionId]);
    await expect(problem("B", "two-sum")).rejects.toThrow(/check/);
    await expect(problem("b", `q_${"B".repeat(22)}`)).rejects.toThrow(/check/);
    await expect(problem("B", `q_${"A".repeat(22)}`)).rejects.toThrow(/exam_contest_problems_org_id_contest_id_question_id_key/);
    await problem("B", `q_${"b-_9".repeat(5)}xy`);
  });
});

describe("registrations, devices, the phone and a guardian (0092)", () => {
  beforeEach(async () => {
    await migrate(sql);
    await seed();
    await contest();
    await sql.exec(`SET ROLE parikshaa_app`);
  });

  it("let a learner read and add only their own registration", async () => {
    expect(await as(learner("l-2"), `SELECT id FROM contest_registrations`)).toEqual([{ id: "r-2" }]);
    expect(await as(scope("org-a", "learner"), `SELECT id FROM contest_registrations`)).toEqual([]);
    expect(await as(candidate("att-1"), `SELECT id FROM contest_registrations`)).toEqual([]);
    const register = (who: TransactionSettings, learnerId: string, extra = "") =>
      as(who, `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis${extra === "" ? "" : ", attempt_id, invitation_id"})
               VALUES ('org-a', 'r-new', 'ct-1', $1, 'Newcomer', true, '${HASH}', 'open'${extra})`, [learnerId]);
    await sql.exec(`RESET ROLE`);
    await sql.exec(`INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-3', 'org-a', 'three@x.in', 'Three', 'x')`);
    await sql.exec(`SET ROLE parikshaa_app`);
    await expect(register(learner("l-3"), "l-2")).rejects.toThrow(/row-level security/);
    await expect(register(learner("l-3"), "l-3", ", 'att-2', 'inv-2'")).rejects.toThrow(/row-level security/);
    await register(learner("l-3"), "l-3");
    expect(await as(learner("l-3"), `SELECT id, state FROM contest_registrations`)).toEqual([{ id: "r-new", state: "registered" }]);
  });

  it("let a learner change their registration only before the lobby, and never undo a disqualification", async () => {
    const withdraw = (who: string, id: string) =>
      as(learner(who), `UPDATE contest_registrations SET state = 'withdrawn', withdrawn_at = now() WHERE id = $1 RETURNING id`, [id]);
    // r-1 has entered: its attempt is linked.
    expect(await withdraw("l-1", "r-1")).toEqual([]);
    expect(await withdraw("l-1", "r-2")).toEqual([]);
    expect(await withdraw("l-2", "r-2")).toEqual([{ id: "r-2" }]);
    expect(
      await as(learner("l-2"), `UPDATE contest_registrations SET state = 'registered', withdrawn_at = NULL WHERE id = 'r-2' RETURNING state`),
    ).toEqual([{ state: "registered" }]);
    await expect(as(learner("l-2"), `UPDATE contest_registrations SET attempt_id = 'att-2', invitation_id = 'inv-2' WHERE id = 'r-2'`)).rejects.toThrow(
      /contest_registrations_learner_columns|row-level security/,
    );
    await as(staff, `UPDATE contest_registrations SET state = 'disqualified', disqualified_at = now(), disqualified_by = 'u', disqualified_reason = 'Proxy' WHERE id = 'r-2'`);
    expect(await as(learner("l-2"), `UPDATE contest_registrations SET state = 'registered', disqualified_at = NULL WHERE id = 'r-2' RETURNING id`)).toEqual([]);
    // Staff link the attempt; nobody changes the row's identity.
    await expect(as(staff, `UPDATE contest_registrations SET learner_id = 'l-1' WHERE id = 'r-2'`)).rejects.toThrow(/permission denied/);
  });

  it("let a learner change only the state, the name and the system check: never their age, the rules, the basis or the date", async () => {
    await as(staff, `UPDATE contest_registrations SET adult_declared = false, birth_year = 2012 WHERE id = 'r-2'`);
    const change = (set: string) => as(learner("l-2"), `UPDATE contest_registrations SET ${set} WHERE id = 'r-2' RETURNING id`);
    for (const set of [
      "adult_declared = true, birth_year = NULL",
      "birth_year = 1990",
      `rules_version = '${"b".repeat(64)}'`,
      "eligibility_basis = 'list'",
      "registered_at = '2020-01-01'",
    ]) {
      await expect(change(set), set).rejects.toThrow(/contest_registrations_learner_columns/);
    }
    expect(await change("display_name = 'Second Coder', checked_at = now(), check_result = '{\"camera\": true}'")).toEqual([{ id: "r-2" }]);
    expect(await change("state = 'withdrawn', withdrawn_at = now()")).toEqual([{ id: "r-2" }]);
    // Staff may, after the service's own checks.
    await as(staff, `UPDATE contest_registrations SET eligibility_basis = 'list' WHERE id = 'r-2'`);
    expect(await as(staff, `SELECT adult_declared, birth_year, display_name FROM contest_registrations WHERE id = 'r-2'`)).toEqual([
      { adult_declared: false, birth_year: 2012, display_name: "Second Coder" },
    ]);
  });

  it("let a learner register without a system check or a disqualification already written", async () => {
    await sql.exec(`RESET ROLE`);
    await sql.exec(`INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-3', 'org-a', 'three@x.in', 'Three', 'x')`);
    await sql.exec(`SET ROLE parikshaa_app`);
    const register = (extraColumns: string, extraValues: string) =>
      as(learner("l-3"), `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis${extraColumns})
                          VALUES ('org-a', 'r-3', 'ct-1', 'l-3', 'Three', true, '${HASH}', 'open'${extraValues})`);
    await expect(register(", checked_at, check_result", `, now(), '{"ok": true}'`)).rejects.toThrow(/row-level security/);
    await expect(register(", disqualified_by, disqualified_reason", `, 'me', 'nothing'`)).rejects.toThrow(/row-level security/);
    await register("", "");
  });

  it("keep scoreboard names readable, unique in the contest whatever their case, and free again once withdrawn", async () => {
    const rename = (name: string) => as(staff, `UPDATE contest_registrations SET display_name = $1 WHERE id = 'r-2'`, [name]);
    for (const bad of ["x", "a".repeat(41), " Padded", "Two‮owt", "Zero​width", "Bell\u0007", "a/b", "a\\b", "Line\nbreak"]) {
      await expect(rename(bad), JSON.stringify(bad)).rejects.toThrow(/check/);
    }
    // Nothing invisible: an Arabic letter mark, a soft hyphen, Hangul fillers, a Mongolian vowel separator, a
    // no-break space, a variation selector, a tag character.
    for (const bad of ["a\u061cb", "So\u00adft", "\u3164\u3164", "a\u180eb", "Non\u00a0break", "a\ufe0fb", "a\u{e0041}b"]) {
      await expect(rename(bad), JSON.stringify(bad)).rejects.toThrow(/check/);
    }
    // Composed only: the same name in two spellings is one name, and the index sees it.
    await rename("Jos\u00e9");
    await expect(rename("Jose\u0301")).rejects.toThrow(/check/);
    await rename("राहुल_K-99.x");
    await expect(rename("CODER ONE")).rejects.toThrow(/contest_registrations_name/);
    await as(staff, `UPDATE contest_registrations SET display_name = 'Jos\u00e9' WHERE id = 'r-1'`);
    await expect(rename("Jos\u00e9")).rejects.toThrow(/contest_registrations_name/);
    await as(staff, `UPDATE contest_registrations SET state = 'withdrawn', withdrawn_at = now() WHERE id = 'r-1'`);
    await rename("coder one");
    // A learner who is not an adult gives their year of birth.
    await expect(as(staff, `UPDATE contest_registrations SET adult_declared = false WHERE id = 'r-2'`)).rejects.toThrow(/check/);
    await as(staff, `UPDATE contest_registrations SET adult_declared = false, birth_year = 2011 WHERE id = 'r-2'`);
  });

  it("let a candidate read and write their own attempt's device and phone link, and nobody two active devices", async () => {
    const device = (who: TransactionSettings, attempt: string, hash: string, state = "active") =>
      as(who, `INSERT INTO contest_devices (org_id, attempt_id, device_hash, state, first_seen_at, last_seen_at, ip_hmac, ua_hash)
               VALUES ('org-a', $1, $2, $3, now(), now(), 'iiiiiiiiiiiiiiii', 'uuuuuuuuuuuuuuuu')`, [attempt, hash, state]);
    await device(candidate("att-1"), "att-1", "1".repeat(64));
    await expect(device(candidate("att-1"), "att-2", "2".repeat(64))).rejects.toThrow(/row-level security/);
    await expect(device(candidate("att-1"), "att-1", "3".repeat(64))).rejects.toThrow(/contest_devices_one_active/);
    await device(staff, "att-2", "2".repeat(64));
    expect(await as(candidate("att-1"), `SELECT attempt_id FROM contest_devices`)).toEqual([{ attempt_id: "att-1" }]);
    expect(await as(candidate("att-1"), `UPDATE contest_devices SET switches = 1 WHERE attempt_id = 'att-2' RETURNING 1`)).toEqual([]);
    expect(await as(learner("l-1"), `SELECT attempt_id FROM contest_devices`)).toEqual([]);
    // Nor may the candidate make their device in use disappear from under the lock.
    expect(await as(candidate("att-1"), `DELETE FROM contest_devices RETURNING attempt_id`)).toEqual([]);
    expect(await as(staff, `SELECT count(*)::int AS n FROM contest_devices`)).toEqual([{ n: 2 }]);

    const link = (who: TransactionSettings, attempt: string, id: string) =>
      as(who, `INSERT INTO contest_eye_links (org_id, id, attempt_id, code_hash, expires_at) VALUES ('org-a', $1, $2, $3, now() + interval '5 minutes')`, [
        id,
        attempt,
        id.padEnd(64, "0"),
      ]);
    await link(candidate("att-1"), "att-1", "e1");
    await expect(link(candidate("att-1"), "att-2", "e2")).rejects.toThrow(/row-level security/);
    await expect(
      as(staff, `INSERT INTO contest_eye_links (org_id, id, attempt_id, code_hash, expires_at) VALUES ('org-a', 'e3', 'att-1', $1, now() + interval '11 minutes')`, ["e3".padEnd(64, "0")]),
    ).rejects.toThrow(/check/);
    // Paired only once confirmed on the laptop.
    await expect(as(candidate("att-1"), `UPDATE contest_eye_links SET state = 'paired', claimed_at = now() WHERE id = 'e1'`)).rejects.toThrow(/check/);
    await as(candidate("att-1"), `UPDATE contest_eye_links SET state = 'paired', claimed_at = now(), confirmed_at = now() WHERE id = 'e1'`);
    expect(await as(candidate("att-2"), `SELECT id FROM contest_eye_links`)).toEqual([]);
    expect(await as(candidate("att-1"), `DELETE FROM contest_eye_links RETURNING id`)).toEqual([]);
  });

  it("keep a guardian's consent in staff's hands: one live request, given only with the notice agreed to, never read by the learner", async () => {
    const ask = (id: string, codeHash = HASH) =>
      as(staff, `INSERT INTO contest_guardian_consents (org_id, id, registration_id, learner_id, channel, contact, code_hash, code_expires_at)
                 VALUES ('org-a', $1, 'r-2', 'l-2', 'email', 'parent@home.in', $2, now() + interval '10 minutes')`, [id, codeHash]);
    await expect(ask("g-1", "not-a-hex-hmac".padEnd(64, "!"))).rejects.toThrow(/check/);
    await ask("g-1");
    await expect(ask("g-2")).rejects.toThrow(/contest_guardian_consents_live/);
    // The minor whose consent it is reads neither the code's HMAC nor the guardian's contact: the service says where it stands.
    expect(await as(learner("l-2"), `SELECT id, contact, code_hash FROM contest_guardian_consents`)).toEqual([]);
    expect(await as(learner("l-1"), `SELECT id FROM contest_guardian_consents`)).toEqual([]);
    expect(await as(learner("l-2"), `UPDATE contest_guardian_consents SET state = 'given' RETURNING id`)).toEqual([]);
    // Five wrong codes in all lock it.
    await as(staff, `UPDATE contest_guardian_consents SET tries = 5 WHERE id = 'g-1'`);
    await expect(as(staff, `UPDATE contest_guardian_consents SET tries = 6 WHERE id = 'g-1'`)).rejects.toThrow(/check/);
    await expect(as(staff, `UPDATE contest_guardian_consents SET state = 'given', decided_at = now(), code_hash = NULL WHERE id = 'g-1'`)).rejects.toThrow(/check/);
    await as(staff, `UPDATE contest_guardian_consents SET state = 'given', decided_at = now(), code_hash = NULL, notice_version = 2, notice_hash = $1 WHERE id = 'g-1'`, [HASH]);
  });

  it("let nobody in who is not an adult without a guardian's consent given (§12.2)", async () => {
    await as(staff, `UPDATE contest_registrations SET adult_declared = false, birth_year = 2011 WHERE id = 'r-2'`);
    const enter = () => as(staff, `UPDATE contest_registrations SET invitation_id = 'inv-2', attempt_id = 'att-2' WHERE id = 'r-2'`);
    await expect(enter()).rejects.toThrow(/guardian_consent_required/);
    await as(staff, `INSERT INTO contest_guardian_consents (org_id, id, registration_id, learner_id, channel, contact, code_hash, code_expires_at)
                     VALUES ('org-a', 'g-1', 'r-2', 'l-2', 'email', 'parent@home.in', $1, now() + interval '10 minutes')`, [HASH]);
    await expect(enter()).rejects.toThrow(/guardian_consent_required/);
    await as(staff, `UPDATE contest_guardian_consents SET state = 'refused', decided_at = now(), code_hash = NULL WHERE id = 'g-1'`);
    await expect(enter()).rejects.toThrow(/guardian_consent_required/);
    await as(staff, `INSERT INTO contest_guardian_consents (org_id, id, registration_id, learner_id, channel, contact, state, notice_version, notice_hash, decided_at)
                     VALUES ('org-a', 'g-2', 'r-2', 'l-2', 'email', 'parent@home.in', 'given', 1, $1, now())`, [HASH]);
    await enter();
    // An adult's needs none (r-1 entered at the seed); nor is a registration let in at its making without one.
    await sql.exec(`RESET ROLE`);
    await sql.exec(`INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-3', 'org-a', 'three@x.in', 'Three', 'x')`);
    await sql.exec(`SET ROLE parikshaa_app`);
    await expect(
      as(staff, `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis, invitation_id)
                 VALUES ('org-a', 'r-3', 'ct-1', 'l-3', 'Three', false, 2012, '${HASH}', 'open', 'inv-3')`),
    ).rejects.toThrow(/guardian_consent_required/);
  });
});

describe("proctoring, invigilation and the judge (0093)", () => {
  beforeEach(async () => {
    await migrate(sql);
    await seed();
    await contest();
    await sql.exec(`SET ROLE parikshaa_app`);
  });

  const event = (who: TransactionSettings, id: string, kind: string, source = "page", detail: unknown = null) =>
    as(who, `INSERT INTO proctor_events (org_id, attempt_id, id, kind, at, source, detail) VALUES ('org-a', 'att-1', $1, $2, now(), $3, $4::jsonb)`, [
      id,
      kind,
      source,
      detail === null ? null : JSON.stringify(detail),
    ]);

  it("take the new kinds of event with a small detail, from the page or the phone; the server's only from staff", async () => {
    await event(candidate("att-1"), "e-1", "paste_blocked", "page", { chars: 412, clientAt: "2026-12-20T10:05:00Z" });
    await event(candidate("att-1"), "e-2", "camera_off", "phone");
    await expect(event(candidate("att-1"), "e-3", "device_cloned", "server")).rejects.toThrow(/row-level security/);
    await event(staff, "e-3", "device_cloned", "server", { switches: 3 });
    await event(staff, "e-4", "judge_budget_spent", "server");
    await expect(event(staff, "e-5", "telepathy")).rejects.toThrow(/proctor_events_kind_check/);
    await expect(event(staff, "e-5", "blur", "page", ["not", "an", "object"])).rejects.toThrow(/proctor_events_detail_ok/);
    await expect(event(staff, "e-5", "blur", "page", { note: "x".repeat(2000) })).rejects.toThrow(/proctor_events_detail_ok/);
    await expect(event(staff, "e-5", "blur", "satellite")).rejects.toThrow(/proctor_events_source_ok/);
    // Still written and never read back by the candidate.
    expect(await as(candidate("att-1"), `SELECT id FROM proctor_events`)).toEqual([]);
  });

  it("take screen, phone and room pictures, a phone's only with its pairing, and say what took them", async () => {
    const photo = (id: string, kind: string, extra: { trigger?: string; link?: string } = {}) =>
      as(candidate("att-1"), `INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed, trigger, bytes, eye_link_id)
                               VALUES ('org-a', 'att-1', $1, $2, now(), $3, '\\x00', $4, 1200, $5)`, [id, kind, HASH, extra.trigger ?? null, extra.link ?? null]);
    await photo("p-1", "screen", { trigger: "event:blur" });
    await photo("p-2", "snapshot", { trigger: "interval" });
    await expect(photo("p-3", "phone")).rejects.toThrow(/proctor_media_phone_link/);
    await photo("p-3", "phone", { link: "e1" });
    await photo("p-4", "room", { link: "e1" });
    await expect(photo("p-5", "screen", { trigger: "Event: Blur!" })).rejects.toThrow(/proctor_media_trigger_ok/);
    await expect(photo("p-5", "x-ray")).rejects.toThrow(/proctor_media_kind_check/);
  });

  it("count events in the staff scope only, by kind and by the counts the rules derive", async () => {
    const count = (who: TransactionSettings, kind: string) =>
      as(who, `INSERT INTO proctor_event_counts (org_id, attempt_id, kind, n, away_ms, first_at, last_at) VALUES ('org-a', 'att-1', $1, 1, 2500, now(), now())
               ON CONFLICT (org_id, attempt_id, kind) DO UPDATE SET n = proctor_event_counts.n + 1 RETURNING n`, [kind]);
    expect(await count(staff, "blur.long")).toEqual([{ n: 1 }]);
    expect(await count(staff, "blur.long")).toEqual([{ n: 2 }]);
    await count(staff, "fullscreen_exit.counted");
    // The phone's and the server's under their own keys; a span still open keeps when it began.
    await count(staff, "tab_hidden.phone");
    await as(staff, `INSERT INTO proctor_event_counts (org_id, attempt_id, kind, n, open_since, first_at, last_at)
                     VALUES ('org-a', 'att-1', 'camera_off.server', 1, now() - interval '45 seconds', now(), now())`);
    expect(await as(staff, `SELECT kind, away_ms, open_since IS NOT NULL AS open FROM proctor_event_counts WHERE kind LIKE '%.%' ORDER BY kind`)).toEqual([
      { kind: "blur.long", away_ms: 2500, open: false },
      { kind: "camera_off.server", away_ms: 0, open: true },
      { kind: "fullscreen_exit.counted", away_ms: 2500, open: false },
      { kind: "tab_hidden.phone", away_ms: 2500, open: false },
    ]);
    await expect(count(staff, "Blur Long")).rejects.toThrow(/check/);
    await expect(count(candidate("att-1"), "blur")).rejects.toThrow(/row-level security/);
    expect(await as(candidate("att-1"), `SELECT kind FROM proctor_event_counts`)).toEqual([]);
  });

  it("let a candidate read and acknowledge their own warnings, and ask questions only staff answer", async () => {
    await as(staff, `INSERT INTO contest_warnings (org_id, id, contest_id, attempt_id, message, sent_by) VALUES
                     ('org-a', 'w-1', 'ct-1', 'att-1', 'Face the camera, please', 'u-inv'), ('org-a', 'w-2', 'ct-1', 'att-2', 'Stay in full screen', 'u-inv')`);
    expect(await as(candidate("att-1"), `SELECT id FROM contest_warnings`)).toEqual([{ id: "w-1" }]);
    expect(await as(candidate("att-1"), `UPDATE contest_warnings SET acked_at = now() WHERE id IN ('w-1', 'w-2') RETURNING id`)).toEqual([{ id: "w-1" }]);
    await expect(as(candidate("att-1"), `UPDATE contest_warnings SET message = 'Nothing' WHERE id = 'w-1'`)).rejects.toThrow(/permission denied/);

    const ask = (who: TransactionSettings, id: string, attempt: string, answer: string | null = null) =>
      as(who, `INSERT INTO contest_clarifications (org_id, id, contest_id, attempt_id, letter, question, answer, answered_by, answered_at)
               VALUES ('org-a', $1, 'ct-1', $2, 'A', 'Is n at most 10^5?', $3, $4, $5)`, [id, attempt, answer, answer === null ? null : "u", answer === null ? null : new Date().toISOString()]);
    await ask(candidate("att-1"), "c-1", "att-1");
    await expect(ask(candidate("att-1"), "c-2", "att-2")).rejects.toThrow(/row-level security/);
    await expect(ask(candidate("att-1"), "c-2", "att-1", "Yes")).rejects.toThrow(/row-level security/);
    await ask(staff, "c-2", "att-2");
    expect(await as(candidate("att-1"), `SELECT id FROM contest_clarifications`)).toEqual([{ id: "c-1" }]);
    expect(await as(candidate("att-1"), `UPDATE contest_clarifications SET answer = 'Yes' RETURNING id`)).toEqual([]);
    await expect(as(staff, `UPDATE contest_clarifications SET to_all = true WHERE id = 'c-1'`)).rejects.toThrow(/check/);
    await as(staff, `UPDATE contest_clarifications SET answer = 'Yes', answered_by = 'u', answered_at = now(), to_all = true WHERE id = 'c-1'`);
  });

  it("hold one open pause of the contest and of each attempt", async () => {
    const pause = (id: string, attempt: string | null) =>
      as(staff, `INSERT INTO contest_pauses (org_id, id, contest_id, attempt_id, started_at, reason, started_by) VALUES ('org-a', $1, 'ct-1', $2, now(), 'Judge is down', 'u')`, [id, attempt]);
    await pause("p-1", null);
    await expect(pause("p-2", null)).rejects.toThrow(/contest_pauses_open/);
    await pause("p-2", "att-1");
    await expect(pause("p-3", "att-1")).rejects.toThrow(/contest_pauses_open/);
    await pause("p-3", "att-2");
    await as(staff, `UPDATE contest_pauses SET ended_at = now(), ended_by = 'u' WHERE id = 'p-1'`);
    await pause("p-4", null);
    expect(await as(candidate("att-1"), `SELECT id FROM contest_pauses`)).toEqual([]);
  });

  it("keep one submission of an attempt in the judge at a time (contest_submissions_one_pending)", async () => {
    const submit = (id: string, attempt: string) =>
      as(staff, `INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict)
                 VALUES ('org-a', $1, 'ct-1', $2, 'A', 'q_${"A".repeat(22)}', now(), 'cpp', $3, 'pending') RETURNING seq`, [id, attempt, HASH]);
    const [first] = await submit("s-1", "att-1");
    await expect(submit("s-2", "att-1")).rejects.toThrow(/contest_submissions_one_pending/);
    await submit("s-2", "att-2");
    await expect(as(staff, `UPDATE contest_submissions SET verdict = 'accepted' WHERE id = 's-1'`)).rejects.toThrow(/check/);
    await expect(as(staff, `UPDATE contest_submissions SET verdict = 'accepted', judged_at = now(), verdicts = 'AAX' WHERE id = 's-1'`)).rejects.toThrow(/check/);
    await as(staff, `UPDATE contest_submissions SET verdict = 'wrong_answer', judged_at = now(), verdicts = 'AAW', passed = 2, total = 3, first_failed = 3, stopped_early = true WHERE id = 's-1'`);
    const [next] = await submit("s-3", "att-1");
    expect(Number(next!.seq)).toBeGreaterThan(Number(first!.seq));
    // The candidate reads their own; writes none.
    expect(await as(candidate("att-1"), `SELECT id FROM contest_submissions ORDER BY seq`)).toEqual([{ id: "s-1" }, { id: "s-3" }]);
    await expect(
      as(candidate("att-1"), `INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict)
                               VALUES ('org-a', 's-9', 'ct-1', 'att-1', 'A', 'q', now(), 'cpp', $1, 'accepted')`, [HASH]),
    ).rejects.toThrow(/row-level security|check/);
  });

  it("count runs and submits per question in the attempt's own scope, up to a limit, across processes", async () => {
    const bump = (who: TransactionSettings, attempt: string, max: number) =>
      as<{ runs: number }>(who, `INSERT INTO attempt_code_counters (org_id, attempt_id, question_id, runs) VALUES ('org-a', $1, 'q-1', 1)
               ON CONFLICT (org_id, attempt_id, question_id) DO UPDATE SET runs = attempt_code_counters.runs + 1
                WHERE attempt_code_counters.runs < $2 RETURNING runs`, [attempt, max]);
    expect(await bump(candidate("att-1"), "att-1", 2)).toEqual([{ runs: 1 }]);
    expect(await bump(candidate("att-1"), "att-1", 2)).toEqual([{ runs: 2 }]);
    expect(await bump(candidate("att-1"), "att-1", 2)).toEqual([]);
    await expect(bump(candidate("att-1"), "att-2", 2)).rejects.toThrow(/row-level security/);
  });
});

describe("integrity cases, appeals and similarity (0094)", () => {
  beforeEach(async () => {
    await migrate(sql);
    await seed();
    await contest();
    await sql.exec(`SET ROLE parikshaa_app`);
  });

  const open = (id: string, kind: string, learnerId = "l-1", attempt = "att-1") =>
    as(staff, `INSERT INTO integrity_cases (org_id, id, contest_id, exam_id, attempt_id, learner_id, kind, severity, origin, rule, summary, evidence_until)
               VALUES ('org-a', $1, 'ct-1', 'exam-1', $2, $3, $4, 'high', 'rule', 'tab_switches>15', 'Left the tab 17 times', now() + interval '180 days')`, [
      id,
      attempt,
      learnerId,
      kind,
    ]);

  it("show a learner their own cases only once confirmed and countersigned, never a cleared one", async () => {
    await open("case-1", "tab_switches");
    await open("case-2", "no_face");
    await open("case-3", "voice", "l-2", "att-2");
    const cases = () => as(learner("l-1"), `SELECT id FROM integrity_cases ORDER BY id`);
    expect(await cases()).toEqual([]);
    await as(staff, `UPDATE integrity_cases SET state = 'confirmed', decided_at = now(), decided_by = 'u-1', decision_reason = 'Seen on the screen photos' WHERE id IN ('case-1', 'case-3')`);
    await as(staff, `UPDATE integrity_cases SET state = 'cleared', decided_at = now(), decided_by = 'u-1' WHERE id = 'case-2'`);
    expect(await cases()).toEqual([]);
    // One person may decide and countersign, when the organisation asks one reviewer (§12.1): the service holds that.
    await as(staff, `UPDATE integrity_cases SET countersigned_at = now(), countersigned_by = 'u-1' WHERE id IN ('case-1', 'case-3')`);
    await expect(as(staff, `UPDATE integrity_cases SET countersigned_at = now(), countersigned_by = 'u-1' WHERE id = 'case-2'`)).rejects.toThrow(/check/);
    expect(await cases()).toEqual([{ id: "case-1" }]);
    expect(await as(learner("l-1"), `UPDATE integrity_cases SET state = 'overturned' RETURNING id`)).toEqual([]);
  });

  it("hold a case's journey: told only after the countersign, appealed only when countersigned, final only once told", async () => {
    await open("case-1", "tab_switches");
    await expect(as(staff, `UPDATE integrity_cases SET state = 'confirmed' WHERE id = 'case-1'`)).rejects.toThrow(/check/);
    await as(staff, `UPDATE integrity_cases SET state = 'confirmed', decided_at = now(), decided_by = 'u-1' WHERE id = 'case-1'`);
    await expect(as(staff, `UPDATE integrity_cases SET notified_at = now(), appeal_deadline = now() + interval '7 days' WHERE id = 'case-1'`)).rejects.toThrow(/check/);
    await expect(as(staff, `UPDATE integrity_cases SET state = 'appealed' WHERE id = 'case-1'`)).rejects.toThrow(/check/);
    await expect(as(staff, `UPDATE integrity_cases SET final_at = now() WHERE id = 'case-1'`)).rejects.toThrow(/check/);
    await as(staff, `UPDATE integrity_cases SET countersigned_at = now(), countersigned_by = 'u-2' WHERE id = 'case-1'`);
    await expect(as(staff, `UPDATE integrity_cases SET notified_at = now() WHERE id = 'case-1'`)).rejects.toThrow(/check/);
    await as(staff, `UPDATE integrity_cases SET notified_at = now(), appeal_deadline = now() + interval '7 days' WHERE id = 'case-1'`);
    await as(staff, `UPDATE integrity_cases SET final_at = now() WHERE id = 'case-1'`);
    // A new round of the same kind is a new case; the same round twice is not.
    await expect(open("case-1b", "tab_switches")).rejects.toThrow(/integrity_cases_org_id_attempt_id_kind_round_key/);
    await as(staff, `INSERT INTO integrity_cases (org_id, id, contest_id, exam_id, attempt_id, learner_id, kind, round, severity, origin, summary, evidence_until)
                     VALUES ('org-a', 'case-1b', 'ct-1', 'exam-1', 'att-1', 'l-1', 'tab_switches', 2, 'warn', 'rule', 'Again', now())`);
  });

  it("let a learner appeal only a case of their own they can see, and read only their own appeals", async () => {
    await open("case-1", "tab_switches");
    await open("case-3", "voice", "l-2", "att-2");
    const appeal = (who: string, id: string, caseId: string) =>
      as(learner(who), `INSERT INTO integrity_appeals (org_id, id, case_id, learner_id, body) VALUES ('org-a', $1, $2, $3, 'I was reading the statement aloud.')`, [
        id,
        caseId,
        who,
      ]);
    // Not yet countersigned: not theirs to see, so not to appeal.
    await expect(appeal("l-1", "ap-1", "case-1")).rejects.toThrow(/row-level security/);
    await as(staff, `UPDATE integrity_cases SET state = 'confirmed', decided_at = now(), decided_by = 'u-1', countersigned_at = now(), countersigned_by = 'u-2'`);
    await expect(appeal("l-1", "ap-1", "case-3")).rejects.toThrow(/row-level security/);
    await appeal("l-1", "ap-1", "case-1");
    await expect(appeal("l-1", "ap-2", "case-1")).rejects.toThrow(/integrity_appeals_org_id_case_id_key/);
    await expect(
      as(learner("l-1"), `INSERT INTO integrity_appeals (org_id, id, case_id, learner_id, body) VALUES ('org-a', 'ap-3', 'case-1', 'l-1', 'Too short')`),
    ).rejects.toThrow(/check/);
    expect(await as(learner("l-1"), `SELECT id FROM integrity_appeals`)).toEqual([{ id: "ap-1" }]);
    expect(await as(learner("l-2"), `SELECT id FROM integrity_appeals`)).toEqual([]);
    expect(await as(learner("l-1"), `UPDATE integrity_appeals SET outcome = 'overturned' RETURNING id`)).toEqual([]);
  });

  it("keep similarity pairs to staff, ordered a < b, between the contest's own submissions", async () => {
    await as(staff, `INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, judged_at)
                     VALUES ('org-a', 's-1', 'ct-1', 'att-1', 'A', 'q', now(), 'cpp', $1, 'accepted', now()),
                            ('org-a', 's-2', 'ct-1', 'att-2', 'A', 'q', now(), 'cpp', $1, 'accepted', now())`, [HASH]);
    const pair = (a: string, b: string) =>
      as(staff, `INSERT INTO contest_similarity (org_id, contest_id, letter, a_submission, b_submission, similarity, shared) VALUES ('org-a', 'ct-1', 'A', $1, $2, 0.91, 40)`, [a, b]);
    await expect(pair("s-2", "s-1")).rejects.toThrow(/check/);
    await expect(pair("s-1", "s-9")).rejects.toThrow(/foreign key/);
    await pair("s-1", "s-2");
    expect(await as(learner("l-1"), `SELECT 1 FROM contest_similarity`)).toEqual([]);
    expect(await as(candidate("att-1"), `SELECT 1 FROM contest_similarity`)).toEqual([]);
  });

  it("let an organisation ask 1 to 3 reviewers", async () => {
    await sql.exec(`RESET ROLE`);
    await sql.exec(`UPDATE organisations SET integrity_min_reviewers = 1 WHERE id = 'org-a'`);
    await expect(sql.exec(`UPDATE organisations SET integrity_min_reviewers = 0 WHERE id = 'org-a'`)).rejects.toThrow(/organisations_integrity_min_reviewers_ok/);
    await expect(sql.exec(`UPDATE organisations SET integrity_min_reviewers = 4 WHERE id = 'org-a'`)).rejects.toThrow(/organisations_integrity_min_reviewers_ok/);
  });
});

describe("export jobs (0095)", () => {
  beforeEach(async () => {
    await migrate(sql);
    await seed();
    await contest();
    await sql.exec(`
      INSERT INTO exams (org_id, id, title, definition) VALUES ('org-b', 'exam-2', 'x', '{}');
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
        VALUES ('org-b', 'ct-b', 'exam-2', 'b-cup', 'B Cup', 'ended', '${LATER}', '${LATER_END}', 'standard', 'u');
    `);
    await sql.exec(`SET ROLE parikshaa_app`);
  });

  const job = (org: string, id: string, contestId: string, at: string, fields: Record<string, unknown> = {}) => {
    const row = { org_id: org, id, contest_id: contestId, kind: "media", requested_by: "u", requested_at: at, ...fields };
    const names = Object.keys(row);
    return as(scope(org, "staff"), `INSERT INTO contest_export_jobs (${names.join(", ")}) VALUES (${names.map((_, i) => `$${i + 1}`).join(", ")})`, Object.values(row));
  };
  const next = (now: string, staleBefore: string) => sql.query(`SELECT * FROM contest_export_next($1, $2)`, [now, staleBefore]);

  it("hold their shape: one candidate's job names the attempt, ID photos only with a reason, at most 3 downloads, ready only when complete", async () => {
    await expect(job("org-a", "j-1", "ct-1", LATER, { kind: "candidate" })).rejects.toThrow(/check/);
    await expect(job("org-a", "j-1", "ct-1", LATER, { attempt_id: "att-1" })).rejects.toThrow(/check/);
    await job("org-a", "j-1", "ct-1", LATER, { kind: "candidate", attempt_id: "att-1" });
    await expect(job("org-a", "j-2", "ct-1", LATER, { include_id_photos: true, id_photos_reason: "audit" })).rejects.toThrow(/check/);
    await job("org-a", "j-2", "ct-1", LATER, { include_id_photos: true, id_photos_reason: "University asked for the record" });
    await expect(job("org-a", "j-3", "ct-1", LATER, { max_downloads: 5 })).rejects.toThrow(/check/);
    await expect(as(staff, `UPDATE contest_export_jobs SET state = 'ready' WHERE id = 'j-2'`)).rejects.toThrow(/check/);
    await expect(as(staff, `UPDATE contest_export_jobs SET downloads = 4 WHERE id = 'j-2'`)).rejects.toThrow(/check/);
    expect(await as(learner("l-1"), `SELECT id FROM contest_export_jobs`)).toEqual([]);
    expect(await as(scope("org-b", "staff"), `SELECT id FROM contest_export_jobs`)).toEqual([]);
  });

  it("hand a worker the oldest queued job of any organisation, once, then a running one gone quiet", async () => {
    await job("org-b", "j-b", "ct-b", "2026-12-21T09:00:00Z");
    await job("org-a", "j-a", "ct-1", "2026-12-21T09:01:00Z");
    expect(await next("2026-12-21T10:00:00Z", "2026-12-21T09:58:00Z")).toEqual([{ org_id: "org-b", id: "j-b", claim: 1 }]);
    expect(await next("2026-12-21T10:00:01Z", "2026-12-21T09:58:01Z")).toEqual([{ org_id: "org-a", id: "j-a", claim: 1 }]);
    expect(await next("2026-12-21T10:00:02Z", "2026-12-21T09:58:02Z")).toEqual([]);
    expect(await as(scope("org-b", "staff"), `SELECT state, started_at, heartbeat_at FROM contest_export_jobs`)).toEqual([
      { state: "running", started_at: new Date("2026-12-21T10:00:00Z"), heartbeat_at: new Date("2026-12-21T10:00:00Z") },
    ]);
    // j-b's worker goes quiet: past the stale mark it is taken again under a new claim, keeping when it first started.
    expect(await next("2026-12-21T10:05:00Z", "2026-12-21T10:00:00.5Z")).toEqual([{ org_id: "org-b", id: "j-b", claim: 2 }]);
    expect(await as(scope("org-b", "staff"), `SELECT started_at, heartbeat_at, claim FROM contest_export_jobs`)).toEqual([
      { started_at: new Date("2026-12-21T10:00:00Z"), heartbeat_at: new Date("2026-12-21T10:05:00Z"), claim: 2 },
    ]);
    // The first worker, slow but alive, beats with its old claim: nothing changes, and it learns it is not its job.
    const beat = (claim: number, at: string) =>
      as(scope("org-b", "staff"), `UPDATE contest_export_jobs SET heartbeat_at = $2, progress = 50 WHERE id = 'j-b' AND state = 'running' AND claim = $1 RETURNING claim`, [claim, at]);
    expect(await beat(1, "2026-12-21T10:05:30Z")).toEqual([]);
    expect(await beat(2, "2026-12-21T10:05:30Z")).toEqual([{ claim: 2 }]);
    await expect(next("2026-12-21T10:05:00Z", "2026-12-21T10:06:00Z")).rejects.toThrow(/goes quiet before now/);
  });
});
