/**
 * How long Learn's list, count and search queries take, before migration 0107 and after it, on a database of a real
 * site's shape: 2,839 problems (1,918 of them code, 1,674 with a Hinglish text of 10 to 40 KB, stored compressed and
 * out of line), 156 lessons of about 50 KB, 500 learners and 30,000 submissions. The words are made up, always the same.
 *
 *   npm run build
 *   BENCH_DATABASE_URL=postgres://postgres@127.0.0.1:5432/postgres node scripts/learn-speed-bench.mjs [--json]
 *
 * It makes its own database on that server (learn_speed_bench, dropped first and at the end) and refuses a server that
 * is not on this machine: never a site's. The URL's user must be able to make a database. Node 22.18 or later (it
 * reads the queries of before from a .ts file: packages/store/src/testing/learn-speed-reference.ts).
 *
 * Each time is EXPLAIN ANALYZE's execution time, the median of five after one to warm up, as parikshaa_app in the
 * scope the store uses (row-level security included). "After" are the statements the stores really run.
 * What EXPLAIN does not count is the reading of large values only to send them: before, "lessons for a list" sent every
 * body, some 8 MB.
 */
import { copyFile, mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  connect,
  LearnCatalogStore,
  LearnCountsStore,
  LearnSearchStore,
  migrate,
  MIGRATIONS_DIR,
  practiceLearner,
  practiceStaff,
  PracticeStore,
  PrepStore,
} from "../packages/store/dist/index.js";
import { reference } from "../packages/store/src/testing/learn-speed-reference.ts";

const DB = "learn_speed_bench";
const ORG = "org-bench";
const RUNS = 5;
const MIGRATION = "0107";
const json = process.argv.includes("--json");
const say = (line) => (json ? undefined : process.stdout.write(`${line}\n`));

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

// --- the site ---------------------------------------------------------------------------------------------------------

/** The same numbers every run (mulberry32). */
function random(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const next = random(107);
const int = (from, to) => from + Math.floor(next() * (to - from + 1));
const pick = (list) => list[Math.floor(next() * list.length)];
const syllables = "ka ra ma sa ta na pa la va ja ga da ha ba cha sha ki ri mi si ti ni pi li vi ji gi di hi bi ko ro mo so to no po lo tree sort heap node list path sum max min dp graph".split(" ");
const WORDS = Array.from({ length: 4000 }, () => Array.from({ length: int(1, 4) }, () => pick(syllables)).join(""));
const TOPICS = ["two", "sum", "array", "tree", "graph", "list", "binary", "search", "longest", "path", "string", "stack", "queue", "minimum", "maximum", "rotate", "reverse", "merge", "interval", "matrix"];
/** Prose of about `bytes`. */
function prose(bytes) {
  const out = [];
  for (let n = 0; n < bytes; ) {
    const w = next() < 0.04 ? `${pick(WORDS)}.\n` : pick(WORDS);
    out.push(w);
    n += w.length + 1;
  }
  return out.join(" ");
}
const TAGS = Array.from({ length: 420 }, (_, i) => (i < TOPICS.length ? TOPICS[i] : `${pick(WORDS)} ${pick(WORDS)}`));
const title = () => [pick(TOPICS), pick(TOPICS), pick(WORDS), pick(WORDS)].join(" ").replace(/^./, (c) => c.toUpperCase());

/** Rows of a table in one statement, 200 at a time. */
async function insert(sql, table, columns, rows) {
  for (let from = 0; from < rows.length; from += 200) {
    const part = rows.slice(from, from + 200);
    const params = part.flat();
    const values = part.map((r, i) => `(${r.map((_, j) => `$${i * r.length + j + 1}`).join(", ")})`).join(", ");
    await sql.query(`INSERT INTO ${table} (${columns}) VALUES ${values}`, params);
  }
}

async function seed(sql) {
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'Bench'), ('org-other', 'Other')`, [ORG]);
  const kinds = Array.from({ length: 2839 }, (_, i) => (i < 1918 ? "code" : "mcq"));
  const problems = kinds.map((kind, i) => {
    const question =
      kind === "code"
        ? { id: `p-${i}`, kind, stem: prose(int(1200, 4000)), maxScore: 1, rubric: [], language: i % 9 === 0 ? "sql" : "cpp", ...(i % 9 === 0 ? {} : { languages: ["cpp", "java", "python"] }), storedTests: { samples: [{ id: "t1", input: prose(200), expected: prose(100) }] } }
        : { id: `p-${i}`, kind, stem: prose(int(200, 700)), maxScore: 1, rubric: [], options: ["a", "b", "c", "d"].map((o) => `${o} ${pick(WORDS)}`), correctIndex: 1 };
    const translations = i < 1674 ? { "hi-Latn": { title: title(), stem: prose(int(1500, 5000)), editorial: prose(int(8000, 35000)), hint: prose(150) } } : {};
    const tags = Array.from({ length: int(3, 8) }, () => pick(TAGS));
    return [ORG, `p-${i}`, `problem-${i}`, title(), JSON.stringify(question), pick(["easy", "medium", "hard"]), tags, prose(int(4000, 14000)), i, i % 40 !== 0, JSON.stringify(translations)];
  });
  await insert(sql, "practice_problems", "org_id, id, slug, title, question, difficulty, tags, editorial, position, published, translations", problems);
  const lessons = Array.from({ length: 156 }, (_, i) => {
    const body = prose(int(25000, 60000));
    return [ORG, `l-${i}`, `lesson-${i}`, title(), body, 20, i % 40 !== 0, JSON.stringify({ "hi-Latn": { title: title(), body: prose(int(25000, 60000)) } })];
  });
  await insert(sql, "prep_lessons", "org_id, id, slug, title, body, est_minutes, published, translations", lessons);
  const quiz = lessons.flatMap((_, l) => Array.from({ length: 5 }, (_x, q) => [ORG, `l-${l}`, q, `p-${1918 + ((l * 5 + q) % 921)}`]));
  await insert(sql, "prep_lesson_quiz", "org_id, lesson_id, position, problem_id", quiz);
  await insert(sql, "prep_tracks", "org_id, id, slug, title, position, published", [0, 1, 2].map((t) => [ORG, `t-${t}`, `track-${t}`, title(), t, true]));
  await insert(sql, "prep_modules", "org_id, id, track_id, title, position", Array.from({ length: 120 }, (_, m) => [ORG, `m-${m}`, `t-${m % 3}`, title(), m]));
  await insert(sql, "prep_items", "org_id, id, module_id, position, problem_id, lesson_id", [
    ...Array.from({ length: 2400 }, (_, i) => [ORG, `i-${i}`, `m-${i % 120}`, 1 + Math.floor(i / 120), `p-${i}`, null]),
    ...lessons.slice(0, 120).map((_, l) => [ORG, `il-${l}`, `m-${l}`, 0, null, `l-${l}`]),
  ]);
  await insert(sql, "learners", "id, org_id, email, name, password_hash", Array.from({ length: 500 }, (_, i) => [`u-${i}`, ORG, `u${i}@example.com`, `Learner ${i}`, "x"]));
  await insert(
    sql,
    "practice_submissions",
    "org_id, id, learner_id, problem_id, answer, status, passed, total, created_at",
    Array.from({ length: 30000 }, (_, i) => [ORG, `s-${i}`, `u-${int(0, 499)}`, `p-${int(0, 2838)}`, "{}", next() < 0.5 ? "passed" : "failed", 1, 1, new Date(Date.now() - int(0, 90) * 86_400_000).toISOString()]),
  );
}

// --- the timing --------------------------------------------------------------------------------------------------------

const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];

async function timed(tx, text, params) {
  const times = [];
  for (let i = 0; i <= RUNS; i++) {
    const [row] = await tx.query(`EXPLAIN (ANALYZE, TIMING OFF, FORMAT JSON) ${text}`, params);
    if (i > 0) times.push(row["QUERY PLAN"][0]["Execution Time"]);
  }
  return median(times);
}

/** An executor that times each statement a store runs, and still answers it. */
function timing(sql, log) {
  const wrap = (tx) => ({
    async query(text, params = []) {
      if (/^\s*(SELECT|WITH)\b/i.test(text)) log.push(await timed(tx, text, params));
      return tx.query(text, params);
    },
    exec: (text) => tx.exec(text),
    transaction: (fn, settings) => tx.transaction((inner) => fn(wrap(inner)), settings),
  });
  return wrap(sql);
}

const scoped = (sql, actor, fn) =>
  sql.transaction(fn, { "parikshaa.org_id": ORG, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

const admin = connect(given, { max: 1 });
let sql;
const dir = await mkdtemp(join(tmpdir(), "learn-speed-"));
try {
  await admin.exec(`DROP DATABASE IF EXISTS ${DB}`);
  await admin.exec(`CREATE DATABASE ${DB}`);
  sql = connect(own.href, { max: 1 });
  for (const f of await readdir(MIGRATIONS_DIR)) if (f.endsWith(".sql") && f < MIGRATION) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await seed(sql);
  await sql.exec("VACUUM (ANALYZE)");
  const [size] = await sql.query(
    `SELECT pg_size_pretty(pg_relation_size('practice_problems')) AS heap, pg_size_pretty(pg_total_relation_size('practice_problems')) AS total,
            pg_size_pretty(sum(pg_column_size(translations))) AS translations, pg_size_pretty(pg_total_relation_size('prep_lessons')) AS lessons FROM practice_problems`,
  );
  say(`practice_problems: ${size.heap} of rows, ${size.total} in all, ${size.translations} of translations as stored; prep_lessons ${size.lessons}`);

  const ids = Array.from({ length: 2400 }, (_, i) => `p-${i}`);
  const since = new Date(Date.now() - 30 * 86_400_000);
  const org = ORG;
  const patterns = [["two-pointers", "array"], ["graph"], ["tree", "binary"], ["stack"], ["dp"], ["string"], ["matrix"], ["interval"]];
  const learnerScope = practiceLearner(org, null);
  const search = (s) => new LearnSearchStore(s);
  const practice = (s) => new PracticeStore(s);
  const prep = (s) => new PrepStore(s);
  /** Name, the scope and statements of before, and the store call of today. */
  const cases = [
    ["search problems: two sum", "learner", [reference.searchProblems(org, null, "two sum", "two sum", 8)], (s) => search(s).problems(org, null, { text: "two sum", like: "two sum" }, 8)],
    ["search problems: tree (many)", "learner", [reference.searchProblems(org, null, "tree", "tree", 8)], (s) => search(s).problems(org, null, { text: "tree", like: "tree" }, 8)],
    ["search problems: nothing found", "learner", [reference.searchProblems(org, null, "zzzz", "zzzz", 8)], (s) => search(s).problems(org, null, { text: "zzzz", like: "zzzz" }, 8)],
    ["search lessons: tree", "learner", [reference.searchLessons(org, "tree", "tree", 8)], (s) => search(s).lessons(org, { text: "tree", like: "tree" }, 8)],
    ["search topics: 8 patterns", "learner", patterns.map((w) => reference.patternProblems(org, w)), (s) => search(s).patternsProblems(org, patterns)],
    ["search topics: tags", "learner", null, (s) => search(s).tags(org, { text: "tree", like: "tree" }, 8)],
    ["counts", "staff", [reference.counts(org)], (s) => new LearnCountsStore(s).counts(org)],
    ["topic counts", "staff", [reference.topicCounts(org, since)], (s) => new LearnCountsStore(s).topicCounts(org, since)],
    ["catalog headline", "staff", [reference.headline(org)], (s) => new LearnCatalogStore(s).headline(org)],
    ["learners on a sheet (2,400 items)", "staff", null, (s) => new LearnCatalogStore(s).activeLearners(org, { problemSlugs: ids.map((id) => id.replace("p-", "problem-")), lessonSlugs: ["lesson-1"] }, since)],
    ["problem briefs", "learner", [reference.problemBriefs(org)], (s) => practice(s).problemBriefs(learnerScope)],
    ["problem briefs by ids (2,400)", "learner", [reference.problemBriefsByIds(org, ids)], (s) => practice(s).problemBriefsByIds(learnerScope, ids)],
    ["problem titles", "learner", [reference.titles("practice_problems", org)], (s) => practice(s).problemTitles(learnerScope)],
    ["lesson titles", "learner", [reference.titles("prep_lessons", org)], (s) => prep(s).lessonTitles(learnerScope)],
    ["lessons for a list", "learner", [reference.lessons(org)], (s) => prep(s).lessonBriefs(learnerScope)],
    ["lesson quiz counts", "learner", [reference.lessonQuizCounts(org)], (s) => prep(s).lessonQuizCounts(learnerScope)],
    ["tracks", "learner", null, (s) => prep(s).tracks(learnerScope, { withTranslations: true })],
    ["published stamp (every cached read)", "learner", null, (s) => prep(s).publishedStamp(learnerScope)],
    ["all problems, whole (staff)", "staff", null, (s) => practice(s).problems(practiceStaff(org))],
  ];

  await sql.exec("SET ROLE parikshaa_app");
  const before = [];
  for (const [, actor, queries] of cases) {
    if (queries === null) before.push(null);
    else before.push(await scoped(sql, actor, async (tx) => (await queries.reduce(async (sum, q) => (await sum) + (await timed(tx, q.text, q.params)), Promise.resolve(0)))));
  }
  await sql.exec("RESET ROLE");
  const started = performance.now();
  const { applied } = await migrate(sql);
  const migration = performance.now() - started;
  say(`migrated ${applied.join(", ")} in ${Math.round(migration)} ms\n`);
  await sql.exec("ANALYZE");
  await sql.exec("SET ROLE parikshaa_app");
  const rows = [];
  for (const [i, [name, , , run]] of cases.entries()) {
    const log = [];
    await run(timing(sql, log));
    rows.push({ name, before: before[i], after: log.reduce((a, b) => a + b, 0) });
  }
  if (json) process.stdout.write(`${JSON.stringify({ size, migrationMs: migration, rows }, null, 2)}\n`);
  else {
    const ms = (n) => (n === null ? "-" : `${n.toFixed(1)} ms`);
    say(`${"query".padEnd(38)}${"before".padStart(12)}${"after".padStart(12)}`);
    for (const r of rows) say(`${r.name.padEnd(38)}${ms(r.before).padStart(12)}${ms(r.after).padStart(12)}`);
  }
} finally {
  await sql?.end();
  if (!process.argv.includes("--keep")) await admin.exec(`DROP DATABASE IF EXISTS ${DB}`);
  await admin.end();
  await rm(dir, { recursive: true, force: true });
}
