import type { APIRequestContext } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { DEFAULT_LEARN_CONFIG, DEFAULT_PLANNER_CONFIG } from "@parikshaa/core";
import { seedOrganisation } from "../src/database.js";
import { ok } from "./learn-planner-seed.js";
import { turnOnTwoStep } from "./support.js";

/** For learn-planner-rest.spec.ts and visual/learn-planner-quiz.visual.ts: a track of one short sprint with questions, a lesson in two code languages, and a company that asks two problems the track does not have. */

const BOTH = ["## Reading a number", "```cpp\nint n; cin >> n;\n```", "```java\nint n = in.nextInt();\n```", "Then use it."].join("\n\n");

/** The site; answers with the staff's token. */
export async function seedPlannerRest(request: APIRequestContext, site: string): Promise<string> {
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const staff = (await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password }))["token"] as string;
  await turnOnTwoStep(request, staff, owner.password);
  await ok(request, "put", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true }, staff);
  const problem = async (question: object) => {
    const q = await ok(request, "post", "/bank", { question, difficulty: "easy" }, staff);
    return (await ok(request, "post", "/practice-admin/problems", { bankQuestionId: q["id"] }, staff))["id"] as string;
  };
  const lesson = await ok(request, "post", "/practice-admin/lessons", { title: "Reading input", body: BOTH, estMinutes: 20, published: true }, staff);
  const quiz = [];
  for (const [stem, options, correctIndex] of [
    ["Which search halves the range at each step?", ["Linear search", "Binary search"], 1],
    ["What does a queue give back first?", ["The oldest item", "The newest item"], 0],
  ] as const) quiz.push(await problem({ kind: "mcq", stem, maxScore: 1, rubric: [], options, correctIndex }));
  await ok(request, "post", "/practice-admin/tracks", { title: "Placement DSA", description: "", published: true, modules: [{ title: "First steps", items: [{ lessonId: lesson["id"] }, { problemId: quiz[0] }, { problemId: quiz[1] }] }] }, staff);
  const asked = [];
  for (const stem of ["Pair with a target sum", "Longest window under budget"]) {
    const tests = [{ id: "a", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "b", input: "2", expected: "2", hidden: true, weight: 1 }];
    asked.push(await problem({ kind: "code", stem, maxScore: 10, rubric: [], language: "cpp", languages: ["cpp", "java"], tests }));
  }
  const company = await ok(request, "post", "/practice-admin/companies", { name: "Acme Labs" }, staff);
  await ok(request, "post", `/practice-admin/companies/${company["id"] as string}/reports`, { problemIds: asked, reportedOn: new Date(Date.now() - 5 * 86_400_000).toISOString().slice(0, 10) }, staff);
  const dsa = DEFAULT_PLANNER_CONFIG.subjects[0]!;
  await ok(request, "put", "/practice-admin/planner", { version: 0, config: { ...DEFAULT_PLANNER_CONFIG, subjects: [{ ...dsa, name: "Placement DSA", source: { type: "track", slug: "placement-dsa" }, levels: [{ ...dsa.levels[0]!, id: "basics", label: "Start from the beginning", from: 1, to: null }] }], templates: [] } }, staff);
  const screens = DEFAULT_LEARN_CONFIG.screens.map((s) => (["plan", "companies", "revision", "account"].includes(s.id) ? { ...s, state: "on" } : s));
  await ok(request, "put", "/practice-admin/learn-config", { version: 0, config: { ...DEFAULT_LEARN_CONFIG, launch: false, screens, features: { ...DEFAULT_LEARN_CONFIG.features, planWizard: true } } }, staff);
  return staff;
}

/** A learner who aims at the company, with a saved draft at the review. */
export async function planLearner(request: APIRequestContext, site: string, email: string): Promise<{ readonly token: string; readonly draft: string }> {
  const { token } = await ok(request, "post", `/practice/${site}/signup`, { name: "Meera Iyer", email, password: "Practice-pass-1" });
  await ok(request, "put", `/practice/${site}/companies/acme-labs/target`, { on: true }, token as string);
  const deadline = new Date(Date.now() + 40 * 86_400_000).toISOString().slice(0, 10);
  const draft = { answers: { aim: "first-job", experience: "student", companies: "campus", region: "india" }, template: null, codeLang: "cpp", deadline, subjects: [{ subject: "dsa", level: "basics" }], dailyMinutes: 120, weekendMinutes: null, offDays: [], removed: [], onlyFits: false };
  const saved = await ok(request, "put", `/practice/${site}/planner/draft`, { step: "review", draft }, token as string);
  return { token: token as string, draft: saved["id"] as string };
}
