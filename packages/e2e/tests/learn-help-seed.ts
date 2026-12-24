import { expect, type APIRequestContext } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core";
import { seedPrepOrganisation } from "../src/database.js";
import { turnOnTwoStep } from "./support.js";

export const LEARNER_PASSWORD = "a learner's long password";
const unique = () => Math.random().toString(36).slice(2, 8);

/** A practice site of its own with the account area, help, reports and the status notice on (TP5, lane E). */
export async function openHelpSite(request: APIRequestContext) {
  const owner = await seedPrepOrganisation(hashPassword);
  const login = await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } });
  expect(login.status(), await login.text()).toBe(200);
  const headers = { authorization: `Bearer ${(await login.json()).token as string}` };
  const { recoveryCodes } = await turnOnTwoStep(request, headers.authorization.slice(7), owner.password);
  const slug = `help-${unique()}`;
  const put = async (path: string, data: object) => {
    const res = await request.put(`/api/practice-admin${path}`, { headers, data });
    expect(res.status(), await res.text()).toBe(200);
  };
  await put("/site", { slug, title: "Help College", welcome: "", open: true });
  const config: LearnConfig = {
    ...DEFAULT_LEARN_CONFIG,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (["account", "help", "reports"].includes(s.id) ? { ...s, state: "on" } : s)),
    features: { ...DEFAULT_LEARN_CONFIG.features, reportProblem: true, outageCard: true },
  };
  await put("/learn-config", { config, version: 0 });
  const post = async (path: string, data: object) => {
    const res = await request.post(`/api${path}`, { headers, data });
    expect(res.status(), await res.text()).toBe(201);
    return (await res.json()) as { id: string; slug: string };
  };
  const filed = await post("/bank", { question: { kind: "mcq", stem: "Queue order\n\nWhich comes out of a queue first?", maxScore: 1, rubric: [], options: ["The first in", "The last in"], correctIndex: 0 }, difficulty: "medium", tags: ["queues"] });
  const { slug: problem } = await post("/practice-admin/problems", { bankQuestionId: filed.id });
  return { slug, problem, headers, email: owner.email, password: owner.password, recoveryCode: recoveryCodes[0]! };
}
