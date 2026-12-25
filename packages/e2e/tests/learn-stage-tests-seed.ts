import type { APIRequestContext } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { EMPTY_PROBLEM_EXTRAS, orgId, type CodeQuestion } from "@parikshaa/core";
import { connect, LearnStageTestsStore, PracticeStore } from "@parikshaa/store";
import { ownerUrl, seedOrganisation } from "../src/database.js";
import { SUM_SOLUTION } from "../src/contest-seed.js";
import { ok } from "./learn-planner-seed.js";
import { turnOnTwoStep } from "./support.js";

/** The stage test the seed puts at the end of S0: 45 minutes, two sets of three problems, two to pass. */
export const TEST = { id: "checkpoint-s0-first", title: "First programs, on the clock" } as const;
/** Practice contests the seed puts after it, by stage: one set each. */
export const CONTESTS = [
  { id: "contest-s3-1", stage: "S3", title: "Practice contest S3, round 1", minutes: 90 },
  { id: "contest-s3-2", stage: "S3", title: "Practice contest S3, round 2", minutes: 90 },
  { id: "contest-s4-1", stage: "S4", title: "Practice contest S4, round 1", minutes: 100 },
  { id: "contest-team-s10-1", stage: "S10", title: "Team practice contest S10, round 1", minutes: 300 },
] as const;
export const SETS = [
  ["Add two marks", "Join two queues", "Two bills, one total"],
  ["Add two runs", "Join two rows", "Two trips, one total"],
] as const;
export const slugOf = (title: string): string => title.toLowerCase().replace(/[^a-z]+/g, "-");
const EDITORIAL = `## Problem\n\nPrint the sum of two numbers.\n\n## Writing The Solution\n\n\`\`\`python\n${SUM_SOLUTION}\`\`\`\n`;

/** A site whose main course has S0's first chapter with two problems, and a stage test after it. Each stage test's problem is kept out of Practice, as an import leaves it. */
export async function seedStageTest(request: APIRequestContext, site: string): Promise<void> {
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const staff = (await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password }))["token"] as string;
  await turnOnTwoStep(request, staff, owner.password);
  await ok(request, "put", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true }, staff);
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const org = orgId(site);
    const practice = new PracticeStore(sql);
    const add = async (title: string, position: number, reserved: boolean, related: readonly string[] = []): Promise<string> => {
      const slug = slugOf(title);
      const question: CodeQuestion = {
        id: slug as never,
        kind: "code",
        stem: `${title}\n\nRead two whole numbers and print their sum.`,
        maxScore: 10,
        rubric: [],
        language: "python",
        languages: ["python"],
        tests: [
          { id: "s1", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 },
          { id: "h1", input: "40 2\n", expected: "42\n", hidden: true, weight: 1 },
        ],
      };
      const extras = { ...EMPTY_PROBLEM_EXTRAS, hints: ["What does the plus sign do?"], related: [...related] };
      return (await practice.addProblem(org, { slug, title, question, difficulty: "easy", tags: ["input-output"], editorial: EDITORIAL, hint: "", fromBank: null, position, published: !reserved, reserved, extras } as never)).id;
    };
    const say = await add("Say hello", 0, false);
    const sum = await add("Sum of two", 1, false);
    const lesson = (await ok(request, "post", "/practice-admin/lessons", { slug: "hello-world-in-studio", title: "Your first program", body: "Read this first.", estMinutes: 10, published: true }, staff))["id"] as string;
    const track = await ok(request, "post", "/practice-admin/tracks", { slug: "dsa-cp", title: "DSA and CP", description: "", published: true, modules: [{ title: "Getting started", items: [{ lessonId: lesson }, { problemId: say }, { problemId: sum }] }] }, staff);
    const sets: string[][] = [];
    for (const set of SETS) {
      const ids: string[] = [];
      for (const title of set) ids.push(await add(title, 10 + ids.length, true, ["sum-of-two"]));
      sets.push(ids);
    }
    await new LearnStageTestsStore(sql).saveTests(org, [
      { id: TEST.id, kind: "test", trackId: track["id"] as string, afterModule: "Getting started", stage: "S0", position: 0, title: TEST.title, textLanguage: "en", titles: {}, minutes: 45, passPercent: 60, sets },
      ...CONTESTS.map((c, i) => ({ ...c, kind: "contest" as const, trackId: track["id"] as string, afterModule: "Getting started", position: 1 + i, textLanguage: "en" as const, titles: {}, passPercent: 60, sets: [sets[0]!] })),
    ]);
  } finally {
    await sql.end();
  }
}

/** The running attempt's clock brought to `seconds` from now, as 45 minutes going by would. */
export async function hurry(site: string, attempt: string, seconds: number): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.query(`UPDATE prep_checkpoint_attempts SET ends_at = now() + make_interval(secs => $3) WHERE org_id = $1 AND id = $2`, [site, attempt, seconds]);
  } finally {
    await sql.end();
  }
}
