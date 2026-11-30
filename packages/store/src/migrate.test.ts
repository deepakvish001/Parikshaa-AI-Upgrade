import { copyFile, mkdtemp, readdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

let db: PGlite;
let sql: SqlExecutor;
let dir: string;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  dir = await mkdtemp(join(tmpdir(), "parikshaa-migrations-"));
});

afterEach(async () => {
  await db.close();
});

const write = (name: string, body: string) => writeFile(join(dir, name), body, "utf8");

describe("migrate", () => {
  it("applies migrations in filename order", async () => {
    await write("0002_second.sql", "ALTER TABLE widgets ADD COLUMN label text;");
    await write("0001_first.sql", "CREATE TABLE widgets (id int primary key);");

    const result = await migrate(sql, dir);

    expect(result.applied).toEqual(["0001_first.sql", "0002_second.sql"]);
    const columns = await sql.query<{ column_name: string }>(
      `SELECT column_name FROM information_schema.columns WHERE table_name = 'widgets' ORDER BY column_name`,
    );
    expect(columns.map((c) => c.column_name)).toEqual(["id", "label"]);
  });

  it("is idempotent across runs", async () => {
    await write("0001_first.sql", "CREATE TABLE widgets (id int primary key);");

    expect((await migrate(sql, dir)).applied).toEqual(["0001_first.sql"]);
    const second = await migrate(sql, dir);

    expect(second.applied).toEqual([]);
    expect(second.skipped).toEqual(["0001_first.sql"]);
  });

  it("applies a later migration added after the first run", async () => {
    await write("0001_first.sql", "CREATE TABLE widgets (id int primary key);");
    await migrate(sql, dir);

    await write("0002_second.sql", "CREATE TABLE gadgets (id int primary key);");
    expect((await migrate(sql, dir)).applied).toEqual(["0002_second.sql"]);
  });

  it("lists what is still to apply without changing anything", async () => {
    await write("0001_first.sql", "CREATE TABLE widgets (id int primary key);");
    await write("0002_second.sql", "CREATE TABLE gadgets (id int primary key);");
    // Before any run there is no record table, and listing does not make one.
    expect(await pendingMigrations(sql, dir)).toEqual(["0001_first.sql", "0002_second.sql"]);
    expect(await sql.query(`SELECT to_regclass('schema_migrations') AS t`)).toEqual([{ t: null }]);

    await migrate(sql, dir);
    await write("0003_third.sql", "CREATE TABLE gizmos (id int primary key);");
    expect(await pendingMigrations(sql, dir)).toEqual(["0003_third.sql"]);
    expect(await sql.query(`SELECT to_regclass('gizmos') AS t`)).toEqual([{ t: null }]);
  });

  it("records nothing when a migration fails", async () => {
    await write("0001_broken.sql", "CREATE TABLE widgets (id int primary key); SELECT nonexistent();");

    await expect(migrate(sql, dir)).rejects.toThrow();

    // The whole file runs in one transaction, so a failure halfway leaves
    // neither the partial schema nor a row claiming it was applied.
    const recorded = await sql.query(`SELECT name FROM schema_migrations`);
    expect(recorded).toEqual([]);
    const tables = await sql.query(
      `SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename = 'widgets'`,
    );
    expect(tables).toEqual([]);
  });

  it("applies this repository's own migrations", async () => {
    const { applied } = await migrate(sql);

    expect(applied).toEqual([
      "0001_init.sql",
      "0002_roles.sql",
      "0003_tenancy.sql",
      "0004_resilience.sql",
      "0005_question_bank.sql",
      "0006_invitations.sql",
      "0007_integrations.sql",
      "0008_invigilation.sql",
      "0009_privacy.sql",
      "0010_billing.sql",
      "0011_proctoring.sql",
      "0012_question_media.sql",
      "0013_practice.sql",
      "0014_staff_security.sql",
      "0015_practice_identity.sql",
      "0016_ats.sql",
      "0017_lti.sql",
      "0018_billing_more.sql",
      "0019_prep.sql",
      "0020_prep_plus.sql",
      "0021_prep_community.sql",
      "0022_exam_archive.sql",
      "0023_staff_email_verified.sql",
      "0024_attempt_feedback.sql",
      "0024_static_hint.sql",
      "0025_whatsapp.sql",
      "0026_exam_lab.sql",
      "0027_rechecks.sql",
      "0028_mark_reviews.sql",
      "0029_students_drives.sql",
      "0030_author_usage.sql",
      "0031_seats_attendance.sql",
      "0032_shortlists.sql",
      "0033_bank_transfer.sql",
      "0033_prep_coupons_invoices.sql",
      "0034_drive_apply.sql",
      "0034_prep_reminders.sql",
      "0035_course_outcomes.sql",
      "0035_prep_sprints.sql",
      "0036_company_v2.sql",
      "0036_interviews.sql",
      "0037_answer_scripts.sql",
      "0037_notes_draft.sql",
      "0038_campus.sql",
      "0038_drive_colleges.sql",
      "0039_offers.sql",
      "0040_proxy_checks.sql",
      "0041_plan_settings.sql",
      "0042_payments_v2.sql",
      "0043_sahayak_v2.sql",
      "0044_profiles.sql",
      "0045_community_v2.sql",
      "0046_learn_v2.sql",
      "0047_prep_push.sql",
      "0048_seal_records.sql",
      "0049_student_messages.sql",
      "0050_exam_reviews.sql",
      "0051_departments.sql",
      "0052_interview_panel.sql",
      "0053_accommodations.sql",
      "0054_prep_next.sql",
      "0055_remove_extras.sql",
      "0056_supabase_lockdown.sql",
      "0057_function_search_path.sql",
      "0058_supabase_service_role.sql",
      "0059_proctoring_v2.sql",
      "0060_ai_interviews.sql",
      "0061_ai_interview_resume.sql",
      "0062_ai_assist.sql",
      "0063_organisation_kind.sql",
      "0064_classes.sql",
      "0065_class_lab.sql",
      "0066_media_storage.sql",
      "0067_company_ids.sql",
      "0068_library.sql",
      "0069_code_timeline.sql",
      "0070_candidate_accounts.sql",
      "0071_hire.sql",
      "0072_hire_apply.sql",
      "0073_hire_pipeline.sql",
      "0074_hire_privacy.sql",
      "0075_content_uploads.sql",
      "0088_content_import.sql",
    ]);
    const tables = await sql.query<{ tablename: string }>(
      `SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename`,
    );
    expect(tables.map((t) => t.tablename)).toEqual(
      expect.arrayContaining([
        "answer_drafts",
        "api_keys",
        "bank_questions",
        "attempts",
        "audit_log",
        "exam_ledger",
        "exam_windows",
        "exams",
        "invitations",
        "model_usage",
        "organisations",
        "outbox",
        "schema_migrations",
        "staff_sessions",
        "staff_users",
        "students",
        "drives",
        "drive_applications",
        "exam_seats",
        "exam_attendance",
        "shortlists",
        "shortlist_decisions",
        "interviews",
        "drive_colleges",
        "attempt_origins",
        "identity_checks",
        "exam_reviews",
        "staff_departments",
        "exam_departments",
        "interview_scores",
        "accommodations",
        "candidate_accounts",
        "candidate_sessions",
        "candidate_codes",
        "candidate_links",
        "hire_jobs",
        "hire_rounds",
        "hire_applications",
        "hire_round_results",
        "hire_screenings",
        "hire_integrity",
        "hire_events",
        "hire_offers",
        "content_uploads",
        "content_upload_items",
        "content_items",
      ]),
    );
    // No function in public lets its caller choose where names resolve (0057).
    const loose = await sql.query<{ proname: string }>(
      `SELECT p.proname FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
        WHERE n.nspname = 'public' AND NOT EXISTS (SELECT 1 FROM unnest(coalesce(p.proconfig, '{}')) c WHERE c LIKE 'search_path=%')`,
    );
    expect(loose).toEqual([]);
    // Removed with the tech-only focus (0055).
    for (const gone of ["answer_scripts", "answer_script_pages", "exam_outcomes"]) expect(tables.map((t) => t.tablename)).not.toContain(gone);
  });

  it("counts an application's time in its round from when it was made, for those made before 0073 (H2c)", async () => {
    const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
    for (const f of all.filter((f) => f < "0073")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    await sql.exec(`
      INSERT INTO organisations (id, name) VALUES ('org-a', 'A');
      INSERT INTO hire_jobs (org_id, id, title) VALUES ('org-a', 'job-1', 'Backend engineer');
      INSERT INTO hire_applications (org_id, id, job_id, ref, name, email, email_hash, email_canonical_hash, source, status, created_at)
        VALUES ('org-a', 'app-1', 'job-1', 'A1', 'Asha', 's', 'e', 'e', 'link', 'active', '2026-09-01T10:00:00Z');
    `);
    for (const f of all.filter((f) => f >= "0073")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    const [row] = await sql.query<{ round_since: Date; rejection_line: string }>(
      `SELECT a.round_since, j.rejection_line FROM hire_applications a JOIN hire_jobs j ON j.org_id = a.org_id AND j.id = a.job_id`,
    );
    expect(new Date(row!.round_since).toISOString()).toBe("2026-09-01T10:00:00.000Z");
    expect(row!.rejection_line).toBe("");
  });

  it("lets only a company's own staff blank its events, and only a signed-in candidate look up invitations (H2d)", async () => {
    await migrate(sql);
    await sql.exec(`
      INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
      INSERT INTO hire_jobs (org_id, id, title) VALUES ('org-a', 'job-1', 'Backend engineer');
      INSERT INTO hire_applications (org_id, id, job_id, ref, name, email, email_hash, email_canonical_hash, source, status, claim_hash)
        VALUES ('org-a', 'app-1', 'job-1', 'A1', 'Asha', 's', 'e', 'e', 'import', 'invited', 'claim-1');
      INSERT INTO hire_events (org_id, id, application_id, kind, by, detail) VALUES ('org-a', 'e1', 'app-1', 'note', 'u1', '{"text": "sealed"}');
      SET ROLE parikshaa_app;
    `);
    const as = (settings: Record<string, string>, query: string) => sql.transaction((tx) => tx.query(query), settings);
    const staff = (org: string) => ({ "parikshaa.org_id": org, "parikshaa.actor": "staff" });
    const applicant = { "parikshaa.org_id": "", "parikshaa.actor": "applicant", "parikshaa.candidate_id": "c1" };
    await expect(as(staff("org-b"), `SELECT hire_erase_events('org-a', 'app-1')`)).rejects.toThrow(/only staff/);
    await expect(as(applicant, `SELECT hire_erase_events('org-a', 'app-1')`)).rejects.toThrow(/only staff/);
    expect(await as(staff("org-a"), `SELECT hire_erase_events('org-a', 'app-1') AS n`)).toEqual([{ n: 1 }]);
    expect(await as(staff("org-a"), `SELECT detail FROM hire_events`)).toEqual([{ detail: {} }]);
    await expect(as(staff("org-a"), `SELECT * FROM hire_claimable('claim-1')`)).rejects.toThrow(/signed-in candidate/);
    expect(await as(applicant, `SELECT * FROM hire_claimable('claim-1')`)).toEqual([{ org_id: "org-a", application_id: "app-1" }]);
    expect(await as(applicant, `SELECT * FROM hire_claimable('other')`)).toEqual([]);
    // A claimed invitation keeps no claim hash, and an erased application says why.
    await expect(as(staff("org-a"), `UPDATE hire_applications SET status = 'active' WHERE id = 'app-1'`)).rejects.toThrow(/claim_hash/);
    await expect(as(staff("org-a"), `UPDATE hire_applications SET erased_at = now() WHERE id = 'app-1'`)).rejects.toThrow(/erased_reason/);
  });

  it("leaves Supabase's API roles, the secret key's included, no privilege on any table, then or later", async () => {
    // What a Supabase project does before our first migration: two API roles
    // that receive every privilege on whatever is created in public.
    await sql.exec(`
      CREATE ROLE anon NOLOGIN;
      CREATE ROLE authenticated NOLOGIN;
      CREATE ROLE service_role NOLOGIN BYPASSRLS;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
    `);
    await migrate(sql);
    await sql.exec(`CREATE TABLE later_table (id int)`);

    const granted = await sql.query<{ grantee: string; table_name: string }>(
      `SELECT grantee, table_name FROM information_schema.role_table_grants
        WHERE table_schema = 'public' AND grantee IN ('anon', 'authenticated', 'service_role')`,
    );
    expect(granted).toEqual([]);
    const usable = await sql.query<{ n: number }>(
      `SELECT count(*)::int AS n FROM pg_tables t
        WHERE t.schemaname = 'public'
          AND (has_table_privilege('anon', format('%I.%I', t.schemaname, t.tablename), 'SELECT')
            OR has_table_privilege('authenticated', format('%I.%I', t.schemaname, t.tablename), 'INSERT')
            OR has_table_privilege('service_role', format('%I.%I', t.schemaname, t.tablename), 'SELECT'))`,
    );
    expect(usable[0]!.n).toBe(0);
  });
});
