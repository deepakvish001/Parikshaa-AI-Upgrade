import { expect, type APIRequestContext } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { DEFAULT_LEARN_CONFIG, DEFAULT_PLANNER_CONFIG } from "@parikshaa/core";
import { seedOrganisation } from "../src/database.js";
import { turnOnTwoStep } from "./support.js";

/** A practice site with the planner on (TP3), over one small track: for learn-planner.spec.ts and visual/learn-planner.visual.ts. */

export async function ok(request: APIRequestContext, method: "post" | "put", url: string, data: object, token?: string): Promise<Record<string, any>> {
  const res = await request[method](`/api${url}`, { data, ...(token === undefined ? {} : { headers: { authorization: `Bearer ${token}` } }) });
  expect(res.status(), `${url}: ${await res.text()}`).toBeLessThan(300);
  return (await res.json()) as Record<string, any>;
}

/** The site, its track of nine items and the planner over it; `planPage`: with the page "What are you preparing for?" in place of the older landing. */
export async function seedPlanner(request: APIRequestContext, site: string, planPage = false): Promise<void> {
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const { token } = await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password });
  await turnOnTwoStep(request, token as string, owner.password);
  const staff = token as string;
  await ok(request, "put", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true }, staff);
  const modules = [];
  for (const topic of ["Sorting", "Searching", "Trees"]) {
    const lesson = await ok(request, "post", "/practice-admin/lessons", { title: `${topic}: the idea`, body: "Read this once, then solve.", estMinutes: 45, published: true }, staff);
    const q = await ok(request, "post", "/bank", { question: { kind: "mcq", stem: `${topic}: which holds?`, maxScore: 1, rubric: [], options: ["This", "That"], correctIndex: 1 }, difficulty: "easy" }, staff);
    const problem = await ok(request, "post", "/practice-admin/problems", { bankQuestionId: q["id"] }, staff);
    const more = await ok(request, "post", "/practice-admin/lessons", { title: `${topic}: practice notes`, body: "More of it.", estMinutes: 45, published: true }, staff);
    modules.push({ title: topic, items: [{ lessonId: lesson["id"] }, { problemId: problem["id"] }, { lessonId: more["id"] }] });
  }
  await ok(request, "post", "/practice-admin/tracks", { title: "Placement DSA", description: "", published: true, modules }, staff);
  const dsa = DEFAULT_PLANNER_CONFIG.subjects[0]!;
  await ok(request, "put", "/practice-admin/planner", { version: 0, config: { ...DEFAULT_PLANNER_CONFIG, subjects: [{ ...dsa, name: "Placement DSA", source: { type: "track", slug: "placement-dsa" }, levels: [{ ...dsa.levels[0]!, id: "basics", label: "Start from the beginning", from: 1, to: null }] }, ...DEFAULT_PLANNER_CONFIG.subjects.slice(1)], templates: DEFAULT_PLANNER_CONFIG.templates.filter((t) => t.id === "campus") } }, staff);
  await ok(
    request,
    "put",
    "/practice-admin/learn-config",
    { version: 0, config: { ...DEFAULT_LEARN_CONFIG, launch: false, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "plan" ? { ...s, state: "on" } : s)), features: { ...DEFAULT_LEARN_CONFIG.features, planWizard: true, taskBar: true, planPage } } },
    staff,
  );
}
