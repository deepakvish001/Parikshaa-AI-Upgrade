import { parseArgs } from "node:util";
import type Anthropic from "@anthropic-ai/sdk";
import { runnerFromEnv } from "@parikshaa/runner";
import { connect, PracticeStore, practiceStaff, QuestionMedia, staffScope } from "@parikshaa/store";
import { assemble } from "./assemble.js";
import { seedContest } from "./contest-seed.js";
import { judgeSettingsFromEnv } from "./judge-queue.js";
import type { Actor } from "./staff-auth.js";
import { testsStorageFromEnv } from "./storage.js";

/**
 * Make a contest's draft from practice problems the site has, in one go (contest-seed.ts): unrated, the problems added
 * as A, B, ... and each checked against the dsa-starter pack's reference. It stops at the draft: a person with two-step
 * sign-in schedules it in the console (Contests → the contest → Schedule), which nothing here can do.
 *
 *   node packages/api/dist/contest-seed-cli.js --site demo --as owner@parikshaa.org \
 *     --slug dsa-cup-1 --title "DSA Cup 1" --starts-at 2026-12-16T14:30:00+05:30 --minutes 90 \
 *     --problems range-sum-queries,pairs-with-target-sum,longest-window-under-budget,subarrays-summing-to-k,count-inversions \
 *     [--emails a@x.in,b@y.in] [--preset standard|strict] [--languages python,cpp,java] [--mcqs]
 *
 * `--mcqs` adds the 15 test MCQs (content/contest-mcqs.ts; three with a picture, uploaded here) after the problems;
 * with it `--problems` may be left out, for a contest of MCQs alone.
 *
 * On the API's machine, inside the running API's container with its environment (the runtime role's DATABASE_URL, the
 * runner, the test bucket and the keys main.ts reads): `cd ~/parikshaa && sudo docker compose --env-file
 * /etc/parikshaa.env -f docker-compose.yml -f deploy/vm/external-db.yml exec -T api node
 * packages/api/dist/contest-seed-cli.js ...`. `--as` is
 * a staff member of the site's organisation who may set up contests (owner or content role): the audit log records
 * them as the one who made it.
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    as: { type: "string" },
    slug: { type: "string" },
    title: { type: "string" },
    description: { type: "string" },
    "starts-at": { type: "string" },
    minutes: { type: "string", default: "90" },
    problems: { type: "string" },
    emails: { type: "string" },
    preset: { type: "string", default: "standard" },
    languages: { type: "string", default: "python,cpp,java" },
    mcqs: { type: "boolean", default: false },
  },
});

const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};
const env = (name: string): string => process.env[name] ?? fail(`${name} is not set`);
const list = (text: string | undefined): string[] => (text ?? "").split(",").map((s) => s.trim()).filter((s) => s !== "");

const siteSlug = values.site ?? fail("--site is required");
const email = values.as ?? fail("--as is required: the staff member who makes it");
const startsAt = Date.parse(values["starts-at"] ?? fail("--starts-at is required, such as 2026-12-16T14:30:00+05:30"));
if (Number.isNaN(startsAt)) fail("--starts-at is not a time");
const minutes = Number.parseInt(values.minutes!, 10);
if (!(minutes >= 15 && minutes <= 24 * 60)) fail("--minutes is between 15 and 1440");
if (values.preset !== "standard" && values.preset !== "strict") fail("--preset is standard or strict");
const problems = list(values.problems);
if (problems.length === 0 && values.mcqs !== true) fail("--problems is required (practice addresses, comma separated), or --mcqs");
const emails = values.emails === undefined ? undefined : list(values.emails);

const sql = connect(env("DATABASE_URL"), { max: 2 });
try {
  const practice = new PracticeStore(sql);
  const site = (await practice.siteBySlug(siteSlug)) ?? fail(`No practice site ${siteSlug}`);
  const runner = runnerFromEnv(process.env);
  const testBlobs = testsStorageFromEnv(process.env);
  const { identity, contests } = assemble({
    sql,
    // Nothing here asks a model.
    client: {} as unknown as Anthropic,
    ...(runner === undefined ? {} : { runner }),
    judge: judgeSettingsFromEnv(process.env),
    testBlobs,
    secret: env("ATTEMPT_TOKEN_SECRET"),
    publicUrl: env("PUBLIC_URL"),
    dataKey: env("PARIKSHAA_DATA_KEY"),
  });
  const contest = contests.contest ?? fail("This build has no contest service");
  const user = (await identity.findUserByEmail(email)) ?? fail(`No staff account ${email}`);
  if (user.orgId !== site.orgId) fail(`${email} is not staff of ${siteSlug}'s organisation`);
  const actor: Actor = { kind: "user", id: user.id, orgId: user.orgId, role: user.role, name: user.name, email: user.email };
  const made = await seedContest(
    actor,
    {
      problems: () => practice.problems(practiceStaff(site.orgId)),
      contests: contest,
      ...(contests.mcq === undefined ? {} : { mcqs: contests.mcq }),
      upload: async (png) => (await new QuestionMedia(sql).add(staffScope(site.orgId), png)).media,
    },
    {
      slug: values.slug ?? fail("--slug is required"),
      title: values.title ?? fail("--title is required"),
      ...(values.description === undefined ? {} : { description: values.description }),
      startsAt: new Date(startsAt).toISOString(),
      endsAt: new Date(startsAt + minutes * 60_000).toISOString(),
      problems,
      languages: list(values.languages),
      preset: values.preset as "standard" | "strict",
      ...(emails === undefined ? {} : { emails }),
      mcqs: values.mcqs === true,
    },
  );
  process.stdout.write(`draft ${made.slug} (${made.id}) on ${siteSlug}\n`);
  for (const p of made.problems) process.stdout.write(`  ${p.letter} ${p.slug}: ${p.checked ? "checked" : "NOT checked"} ${p.passed}/${p.total}${p.note === undefined ? "" : ` (${p.note})`}\n`);
  if (made.mcqs !== undefined) process.stdout.write(`  ${made.mcqs} MCQs added\n`);
  process.stdout.write("Next: Console → Contests → this contest → Schedule (two-step sign-in).\n");
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
