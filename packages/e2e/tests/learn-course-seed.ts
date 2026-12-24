import { hashPassword } from "@parikshaa/api/passwords";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core";
import { seedOrganisation } from "../src/database.js";
import { ok } from "./learn-planner-seed.js";
import { turnOnTwoStep } from "./support.js";

/** A site with the course (two stages of it, later one first in the track) and a problem outside it. */
export async function seedCourse(request: Parameters<typeof ok>[0], site: string): Promise<void> {
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const staff = (await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password }))["token"] as string;
  await turnOnTwoStep(request, staff, owner.password);
  await ok(request, "put", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true }, staff);
  const problem = async (title: string, difficulty: string, tags: string[]) => {
    const tests = [{ id: "sample", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 }, { id: "big", input: "4 5\n", expected: "9\n", hidden: true, weight: 1 }];
    const q = await ok(request, "post", "/bank", { question: { kind: "code", stem: `${title}\n\nRead the input and print the answer.`, maxScore: 10, rubric: [], language: "python", languages: ["python", "cpp"], tests }, difficulty, tags }, staff);
    return { problemId: (await ok(request, "post", "/practice-admin/problems", { bankQuestionId: q["id"], title }, staff))["id"] as string };
  };
  const lesson = async (slug: string, title: string) => ({ lessonId: (await ok(request, "post", "/practice-admin/lessons", { slug, title, body: "Read this first.", estMinutes: 10, published: true }, staff))["id"] as string });
  const loops = [await lesson("for-loop", "The for loop"), await problem("Count to ten", "easy", ["loops"]), await problem("Print a grid", "hard", ["loops"]), await problem("Sum of digits", "medium", ["loops"])];
  await problem("Clean a table", "easy", ["pandas"]);
  const first = [await lesson("hello-world-in-studio", "Your first program"), await problem("Say hello", "easy", ["output"])];
  await ok(request, "post", "/practice-admin/tracks", { slug: "dsa-cp", title: "DSA and CP", description: "", published: true, modules: [{ title: "Doing things again and again: loops", items: loops }, { title: "First program and first mistakes", items: first }] }, staff);
  await ok(request, "put", "/practice-admin/learn-config", { version: 0, config: { ...DEFAULT_LEARN_CONFIG, launch: false, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "practice" ? { ...s, state: "on" } : s)) } }, staff);
}
