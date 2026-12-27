import { hashPassword } from "@parikshaa/api";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core";
import { expect, type APIRequestContext, type Page } from "@playwright/test";
import { ripenLearner, seedOrganisation, verifyLearner } from "../src/database.js";
import { turnOnTwoStep } from "./support.js";

/** A site with the leaderboard and the discussion on, for community.spec.ts, learn-news.spec.ts, visual/social.visual.ts and visual/learn-news.visual.ts. */

const PASSWORD = "a long enough password";

export interface Seeded {
  readonly site: string;
  readonly org: string;
  readonly problem: string;
  readonly lesson: string;
  readonly learners: Readonly<Record<"asha" | "ravi" | "meena", string>>;
  /** A learner more, as the three are: with an account a fortnight old, a confirmed address and one lesson finished. */
  readonly another: (name: string) => Promise<string>;
  readonly moderator: { readonly email: string; readonly password: string; readonly codes: readonly string[]; readonly token: string };
  /** The owner's session: the help desk is theirs too. */
  readonly staff: string;
}

export async function ok(res: ReturnType<APIRequestContext["get"]>): Promise<Record<string, unknown>> {
  const r = await res;
  expect(r.ok(), await r.text()).toBe(true);
  return r.status() === 204 ? {} : ((await r.json()) as Record<string, unknown>);
}
export const bearer = (token: string) => ({ authorization: `Bearer ${token}` });

/** A site of this test's own with both switches on, a code problem, a lesson, three learners an account of a fortnight, and a Moderator with two-step sign-in. */
export async function seed(request: APIRequestContext, more: { readonly screens?: readonly string[]; readonly features?: Partial<typeof DEFAULT_LEARN_CONFIG.features> } = {}): Promise<Seeded> {
  const site = `community-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const { token } = (await ok(request.post("/api/auth/login", { data: owner }))) as { token: string };
  await turnOnTwoStep(request, token, owner.password);
  const headers = bearer(token);
  await ok(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const filed = await ok(
    request.post("/api/bank", {
      headers,
      data: {
        question: { kind: "code", stem: "Echo a number\n\nRead a number and print it.", maxScore: 1, rubric: [], language: "python", languages: ["python"], tests: [{ id: "t", input: "1\n", expected: "1\n", hidden: false, weight: 1 }, { id: "h", input: "7\n", expected: "7\n", hidden: true, weight: 1 }], limits: { timeMs: 3000 } },
        difficulty: "easy",
        tags: ["input"],
      },
    }),
  );
  const problem = (await ok(request.post("/api/practice-admin/problems", { headers, data: { bankQuestionId: filed["id"] } })))["slug"] as string;
  const lesson = (await ok(request.post("/api/practice-admin/lessons", { headers, data: { title: "Reading input", body: "A program reads its input line by line.", estMinutes: 5, published: true } })))["slug"] as string;
  const config = {
    ...DEFAULT_LEARN_CONFIG,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (["achievements", "leaderboard"].includes(s.id) || more.screens?.includes(s.id) === true ? { ...s, state: "on" } : s)),
    features: { ...DEFAULT_LEARN_CONFIG.features, leaderboard: true, discussion: true, ...more.features },
  };
  await ok(request.put("/api/practice-admin/learn-config", { headers, data: { config, version: 0 } }));
  await ok(request.put("/api/practice-admin/social/settings", { headers, data: { minMembers: 3, readOnly: false, houseRules: "Be kind. Mark solutions.", version: 0 } }));

  const learner = async (name: string) => {
    const email = `${name.toLowerCase()}@${site}.test`;
    const session = (await ok(request.post(`/api/practice/${site}/signup`, { data: { name, email, password: PASSWORD } })))["token"] as string;
    await ripenLearner(site, email, 1);
    await verifyLearner(site, email);
    await ok(request.post(`/api/practice/${site}/lessons/${lesson}/done`, { headers: bearer(session) }));
    return session;
  };
  const learners = { asha: await learner("Asha"), ravi: await learner("Ravi"), meena: await learner("Meena") };

  const moderator = { email: `mo@${site}.test`, password: "a moderator's password, long enough" };
  await ok(request.post("/api/staff", { headers, data: { ...moderator, name: "Mo", role: "moderator" } }));
  const signedIn = (await ok(request.post("/api/auth/login", { data: moderator })))["token"] as string;
  const { recoveryCodes } = await turnOnTwoStep(request, signedIn, moderator.password);
  return { site, org: site, problem, lesson, learners, another: learner, moderator: { ...moderator, codes: recoveryCodes, token: signedIn }, staff: token };
}

/** The page as one learner, in Learn. */
export async function as(page: Page, s: Pick<Seeded, "site">, token: string, path: string) {
  await page.goto(`/practice/${s.site}/signin?learn_v2=1`);
  await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${s.site}.session`, token]);
  await page.goto(`/practice/${s.site}/${path}`);
}
