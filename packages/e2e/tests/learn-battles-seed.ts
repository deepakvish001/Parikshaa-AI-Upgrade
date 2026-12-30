import type { APIRequestContext } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { DEFAULT_LEARN_CONFIG, EMPTY_PROBLEM_EXTRAS, orgId, type CodeQuestion } from "@parikshaa/core";
import { connect, PracticeStore } from "@parikshaa/store";
import { ownerUrl, seedOrganisation } from "../src/database.js";
import { SUM_SOLUTION } from "../src/contest-seed.js";
import { ok } from "./learn-planner-seed.js";
import { turnOnTwoStep } from "./support.js";

/** The site's problems, each the sum of two numbers under a name of its own: a battle takes one its two sides have not met. */
export const PROBLEMS = {
  easy: ["Add two marks", "Join two queues", "Two bills, one total", "Add two runs", "Join two rows", "Two trips, one total"],
  medium: ["Two shelves of books", "Two halls of seats"],
} as const;
const EDITORIAL = `## Problem\n\nPrint the sum of two numbers.\n\n## Writing The Solution\n\n\`\`\`python\n${SUM_SOLUTION}\`\`\`\n`;

/** A practice site with Battles on (screen `battles`), messages between friends too, and problems on arrays. */
export async function seedBattles(request: APIRequestContext, site: string): Promise<void> {
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const staff = (await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password }))["token"] as string;
  await turnOnTwoStep(request, staff, owner.password);
  await ok(request, "put", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true }, staff);
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const practice = new PracticeStore(sql);
    let position = 0;
    for (const difficulty of ["easy", "medium"] as const)
      for (const title of PROBLEMS[difficulty]) {
        const slug = title.toLowerCase().replace(/[^a-z]+/g, "-");
        const question: CodeQuestion = {
          id: slug as never,
          kind: "code",
          stem: `${title}\n\nRead two whole numbers and print their sum.`,
          maxScore: 10,
          rubric: [],
          language: "python",
          languages: ["python", "cpp", "java"],
          tests: [
            { id: "s1", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 },
            ...[[2, 2], [40, 2], [7, 9], [100, 1], [0, 0], [5, 5], [12, 30]].map(([a, b], i) => ({ id: `h${i}`, input: `${a} ${b}\n`, expected: `${a! + b!}\n`, hidden: true, weight: 1 })),
          ],
        };
        await practice.addProblem(orgId(site), { slug, title, question, difficulty, tags: ["arrays"], editorial: EDITORIAL, hint: "", fromBank: null, position: position++, published: true, reserved: false, extras: { ...EMPTY_PROBLEM_EXTRAS, hints: ["What does the plus sign do?"] } } as never);
      }
  } finally {
    await sql.end();
  }
  await ok(
    request,
    "put",
    "/practice-admin/learn-config",
    { version: 0, config: { ...DEFAULT_LEARN_CONFIG, launch: false, features: { ...DEFAULT_LEARN_CONFIG.features, battleChat: true }, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "battles" || s.id === "practice" ? { ...s, state: "on" } : s)) } },
    staff,
  );
}
