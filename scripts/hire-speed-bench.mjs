/**
 * What Hire's busiest pages cost: the time of a request, how often it goes to the database, and how much is read there.
 * A company of 100 jobs, one of them with 1,000 applicants and the others with 50, beside another company as large.
 * Names and words are made up, always the same.
 *
 *   npm run build
 *   BENCH_DATABASE_URL=postgres://postgres@127.0.0.1:5432/postgres node scripts/hire-speed-bench.mjs [--json]
 *
 * It makes its own database on that server (hire_speed_bench, dropped first and at the end) and refuses a server that
 * is not on this machine: never a site's. The URL's user must be able to make a database.
 * BENCH_KEEP=1 leaves the database there, to look into a statement; BENCH_LOG=1 prints the server's errors.
 *
 * Each request goes through the whole server (`assemble`), signed in as an owner, on a connection with the runtime
 * role. "ms" is the median of fifteen after three to warm up. "trips" are the times the server waits for the database:
 * each statement, and each BEGIN and COMMIT; here one takes a tenth of a millisecond, and between two machines about
 * one. "blocks" are the 8 KB pages all its statements read, by EXPLAIN (ANALYZE, BUFFERS), and "in the database" is the
 * time they took there.
 */
import { assemble, hashPassword } from "../packages/api/dist/index.js";
import { fakeModel } from "../packages/api/dist/fake-model.js";
import { connect, IdentityStore, migrate } from "../packages/store/dist/index.js";

const DB = "hire_speed_bench";
const RUNS = 15;
const json = process.argv.includes("--json");
const given = process.env["BENCH_DATABASE_URL"];
if (given === undefined || given === "") {
  process.stderr.write("BENCH_DATABASE_URL is not set: a Postgres on this machine\n");
  process.exit(1);
}
const server = new URL(given);
if (!["127.0.0.1", "localhost", "[::1]"].includes(server.hostname)) {
  process.stderr.write(`Refused: ${server.hostname} is not this machine\n`);
  process.exit(1);
}
const own = new URL(given);
own.pathname = `/${DB}`;
const runtime = new URL(own);
runtime.username = "parikshaa_app";

const root = connect(given, { max: 1 });
await root.exec(`DROP DATABASE IF EXISTS ${DB}`);
await root.exec(`CREATE DATABASE ${DB}`);
const owner = connect(own.href, { max: 1 });

// --- the companies ----------------------------------------------------------------------------------------------------

const ROUNDS = [
  ["screen", "Screening"],
  ["assessment", "Online test"],
  ["ai_interview", "AI interview"],
  ["interview", "Interview"],
  ["final_check", "Final check"],
  ["offer", "Offer"],
];

/** A company's jobs and applicants, written straight into its tables: 1,000 to the first job, 50 to each of the others. */
async function fill(org) {
  await owner.query(
    `INSERT INTO hire_jobs (org_id, id, title, location, status, public_code, description, skills_must, created_at, published_at)
     SELECT $1, $1 || '-j' || j, 'Engineer ' || j, 'Pune', CASE WHEN j % 10 = 8 THEN 'paused' WHEN j % 10 = 9 THEN 'closed' ELSE 'open' END,
            'JOBS' || j, repeat('What the work is like, and what we look for. ', 60), '{Go,PostgreSQL}', now() - make_interval(days => 60, hours => j), now() - make_interval(days => 59)
       FROM generate_series(1, 100) j`,
    [org],
  );
  for (const [i, [kind, title]] of ROUNDS.entries()) {
    await owner.query(`INSERT INTO hire_rounds (org_id, id, job_id, position, kind, title) SELECT $1, $1 || '-j' || j || '-r' || $2::int, $1 || '-j' || j, $2::int, $3, $4 FROM generate_series(1, 100) j`, [org, i, kind, title]);
  }
  // How far each came (at), and whether they are still in it. A resume of some 6 KB, kept out of line as real ones are.
  await owner.query(
    `CREATE TEMP TABLE people AS
     SELECT j, n, $1 || '-a' || j || '-' || n AS id, least(5, floor(ln(1 / (1 - ((n * 7919 + j * 31) % 1000) / 1000.0)) * 1.6))::int AS at, (n * 104729 + j) % 100 AS luck
       FROM generate_series(1, 100) j CROSS JOIN LATERAL generate_series(1, CASE WHEN j = 1 THEN 1000 ELSE 50 END) n`,
    [org],
  );
  await owner.query(
    `INSERT INTO hire_applications (org_id, id, job_id, ref, name, email, email_hash, email_canonical_hash, source, source_tag, consent_version, round_id, round_since, status, reject_reason, decided_at, created_at, resume_text)
     SELECT $1, id, $1 || '-j' || j, 'A' || j || 'X' || n, 'Applicant ' || n, 'sealed', 'h' || id, 'h' || id, (ARRAY['link','careers','referral'])[1 + n % 3], CASE WHEN n % 3 = 0 THEN 'linkedin' END, 'hire-2',
            $1 || '-j' || j || '-r' || at, now() - make_interval(hours => (n * 13) % 200),
            CASE WHEN luck < 45 THEN 'rejected' WHEN at = 5 AND luck > 90 THEN 'hired' ELSE 'active' END, CASE WHEN luck < 45 THEN 'skills' END,
            CASE WHEN luck < 45 THEN now() - interval '2 days' END, now() - make_interval(hours => 300 + (n * 17) % 1000),
            (SELECT string_agg(md5(id || k), '') FROM generate_series(1, 190) k)
       FROM people`,
    [org],
  );
  await owner.query(
    `INSERT INTO hire_round_results (org_id, application_id, round_id, status, score, detail)
     SELECT $1, id, $1 || '-j' || j || '-r' || r, CASE WHEN r < at THEN 'passed' WHEN luck < 45 THEN 'failed' WHEN luck % 3 = 0 THEN 'done' ELSE 'pending' END,
            CASE WHEN r < at OR luck % 3 = 0 THEN 40 + (n * 37 + r) % 60 END, CASE WHEN r = 1 THEN '{"sections": [{"title": "Code", "percent": 61}, {"title": "SQL", "percent": 72}]}'::jsonb ELSE '{}' END
       FROM people CROSS JOIN LATERAL generate_series(0, at) r`,
    [org],
  );
  await owner.query(
    `INSERT INTO hire_events (org_id, id, application_id, at, kind, round_id, by, candidate_visible)
     SELECT $1, id || '-e' || r, id, now() - make_interval(hours => 300 - r * 40 + (n * 17) % 50), CASE WHEN r = 0 THEN 'applied' ELSE 'moved' END, $1 || '-j' || j || '-r' || r, 'system', true
       FROM people CROSS JOIN LATERAL generate_series(0, at) r
     UNION ALL SELECT $1, id || '-x', id, now() - interval '2 days', 'rejected', $1 || '-j' || j || '-r' || at, 'system', true FROM people WHERE luck < 45
     UNION ALL SELECT $1, id || '-n' || k, id, now() - make_interval(hours => k), 'mail_sent', NULL, 'system', false FROM people CROSS JOIN generate_series(1, 3) k`,
    [org],
  );
  await owner.query(`INSERT INTO hire_screenings (org_id, application_id, status, score, recommendation, result) SELECT $1, id, 'done', luck, CASE WHEN luck > 60 THEN 'advance' ELSE 'hold' END, jsonb_build_object('sealed', $2::text) FROM people`, [org, JSON.stringify({ skills: [], experienceYears: 3, experienceFit: "within", answered: { given: 0, asked: 0 }, flags: [], signs: [], summary: "Has done such work. ".repeat(40) })]);
  await owner.query(`INSERT INTO hire_integrity (org_id, application_id, level, reasons) SELECT $1, id, CASE WHEN luck % 11 = 0 THEN 'review' ELSE 'clear' END, '[]' FROM people WHERE at > 0`, [org]);
  await owner.query(`INSERT INTO hire_offers (org_id, id, application_id, ctc_lpa, expires_on, title, created_by) SELECT $1, id || '-o', id, 18, current_date + 5, 'Engineer', 'system' FROM people WHERE at = 5 AND luck >= 45`, [org]);
  await owner.exec(`DROP TABLE people`);
}

const PASSWORD = "bench password, long enough";
await migrate(owner);
const identity = new IdentityStore(owner);
for (const org of ["acme", "beta"]) {
  await identity.createOrganisation(org, `Company ${org}`);
  await identity.createUser({ orgId: org, email: `owner@${org}.test`, name: "Owner", role: "owner", passwordHash: await hashPassword(PASSWORD) });
  await identity.createUser({ orgId: org, email: `manager@${org}.test`, name: "Manager", role: "hiring_manager", passwordHash: await hashPassword(PASSWORD) });
  await fill(org);
  // A hiring manager with twenty of the jobs, the largest among them.
  await owner.query(`UPDATE hire_jobs SET managers = ARRAY[(SELECT id FROM staff_users WHERE org_id = $1 AND role = 'hiring_manager')] WHERE org_id = $1 AND substr(id, length($1) + 3)::int <= 20`, [org]);
}
const ONE = "acme-a1-17";
await owner.exec("VACUUM ANALYZE");

// --- the server, with its way to the database watched --------------------------------------------------------------------

const db = connect(runtime.href, { max: 10 });
let trips = 0;
/** The statements of the request being watched, each with the settings it ran under. */
let said = null;
const watched = (sql, settings) => ({
  query(text, params = []) {
    trips++;
    said?.push({ text, params, settings });
    return sql.query(text, params);
  },
  exec: (text) => sql.exec(text),
  transaction(fn, more) {
    trips += 2;
    const all = { ...settings, ...more };
    return sql.transaction((tx) => fn(watched(tx, all)), more);
  },
});
const { app } = assemble({
  sql: watched(db, {}),
  client: fakeModel().client,
  secret: "bench-secret-".repeat(4),
  dataKey: Buffer.alloc(32, 5).toString("base64"),
  publicUrl: "http://localhost",
  hireGrievance: { name: "Grievance officer", email: "grievance@bench.test" },
  server: { rateLimits: false, ...(process.env["BENCH_LOG"] === undefined ? {} : { log: { level: "error" } }) },
});
const signIn = async (who) => {
  const answer = await app.inject({ method: "POST", url: "/auth/login", payload: { email: `${who}@acme.test`, password: PASSWORD } });
  if (answer.statusCode !== 200) throw new Error(`Signing in: ${answer.payload}`);
  return { authorization: `Bearer ${answer.json().token}` };
};
const asOwner = await signIn("owner");
const asManager = await signIn("manager");
const company = (await identity.getOrganisation("acme")).publicId;

const PAGES = [
  ["Hiring home", "/hire/home"],
  ["Jobs", "/hire/jobs"],
  ["Hiring home, as a manager of 20 jobs", "/hire/home", asManager],
  ["Jobs, as a manager of 20 jobs", "/hire/jobs", asManager],
  ["Pipeline, 1,000 applicants", "/hire/jobs/acme-j1/applications"],
  ["Pipeline, one round", "/hire/jobs/acme-j1/applications?round=acme-j1-r1&status=active"],
  ["Job report", "/hire/jobs/acme-j1/report"],
  ["Interviews, all jobs", "/hire/applications?kind=interview&kind=final_check"],
  ["Offers, all jobs", "/hire/applications?kind=offer"],
  ["One applicant", `/hire/applications/${ONE}`],
  ["Public job page", `/hire/public/jobs/${company}/JOBS1`],
  ["Careers page", `/hire/public/careers/${company}`],
];

const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const blocksOf = (plan) => (plan["Shared Hit Blocks"] ?? 0) + (plan["Shared Read Blocks"] ?? 0);
const rows = [];
for (const [name, url, headers = asOwner] of PAGES) {
  const times = [];
  let answer;
  for (let i = 0; i < RUNS + 3; i++) {
    const from = performance.now();
    answer = await app.inject({ method: "GET", url, headers });
    if (i >= 3) times.push(performance.now() - from);
    if (answer.statusCode !== 200) throw new Error(`${url}: ${answer.statusCode} ${answer.payload.slice(0, 200)}`);
  }
  trips = 0;
  said = [];
  await app.inject({ method: "GET", url, headers });
  const went = trips;
  const statements = said;
  said = null;
  let blocks = 0;
  let inside = 0;
  const heavy = [];
  for (const s of statements) {
    if (!/^\s*(SELECT|WITH)/i.test(s.text)) continue;
    const [r] = await db.transaction((tx) => tx.query(`EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) ${s.text}`, s.params), s.settings);
    const plan = Object.values(r)[0][0];
    blocks += blocksOf(plan.Plan);
    inside += plan["Execution Time"];
    heavy.push([plan["Execution Time"], blocksOf(plan.Plan), s.text.replace(/\s+/g, " ").trim().slice(0, 110)]);
  }
  rows.push({ page: name, ms: Number(median(times).toFixed(1)), trips: went, statements: statements.length, blocks, database: Number(inside.toFixed(1)), kb: Math.round(answer.payload.length / 1024), heaviest: heavy.sort((a, b) => b[0] - a[0]).slice(0, 3) });
}
await app.close();
await db.end();
await owner.end();
if (process.env["BENCH_KEEP"] === undefined) await root.exec(`DROP DATABASE ${DB}`);
await root.end();

if (json) process.stdout.write(`${JSON.stringify(rows, null, 2)}\n`);
else {
  process.stdout.write("| Page | ms | Trips | Blocks | In the database, ms | Answer, KB |\n|---|---|---|---|---|---|\n");
  for (const r of rows) process.stdout.write(`| ${r.page} | ${r.ms} | ${r.trips} | ${r.blocks.toLocaleString("en-IN")} | ${r.database} | ${r.kb} |\n`);
}
