import { readFileSync } from "node:fs";
import { expect, type APIRequestContext, type APIResponse } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { APTITUDE_STARTER } from "@parikshaa/api/aptitude-pack";
import { seedOrganisation } from "../src/database.js";
import { ownAddress, turnOnTwoStep } from "./support.js";

/** TP7 (lane G) on a practice site of its own: its screens on, the content kit's sample topic with a set and a mock, a lesson with a module quiz, a core CS hub, and a learner. */
export interface LearnTools {
  readonly site: string;
  readonly token: string;
  readonly lesson: string;
  readonly owner: { readonly email: string; readonly password: string };
  /** The owner's own sign-in goes on in the console with one of these. */
  readonly recoveryCode: string;
  /** Switch these screens off again. */
  readonly off: (screens: readonly string[]) => Promise<void>;
}

const SAMPLE = JSON.parse(readFileSync(new URL("../../../content/samples/practice-tools/percentages.json", import.meta.url), "utf8")) as object;

async function ok(res: Promise<APIResponse>, status = 200) {
  const got = await res;
  expect(got.status(), await got.text()).toBe(status);
  return got.status() === 204 ? {} : ((await got.json()) as Record<string, any>);
}

export async function seedLearnTools(request: APIRequestContext, name: string): Promise<LearnTools> {
  const site = `learn-tools-${name}`;
  const owner = await seedOrganisation(hashPassword, `e2e-learn-tools-${name}`, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  const twoStep = await turnOnTwoStep(request, signedIn["token"], owner.password);
  const headers = { authorization: `Bearer ${signedIn["token"]}` };
  await ok(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const ids = new Map<string, string>();
  const extra = [{ slug: "cs-os-deadlock-1", title: "Four conditions", difficulty: "easy", tags: ["cs-os", "deadlock"], question: { kind: "mcq", stem: "Which is not needed for a deadlock?", options: ["Preemption", "Mutual exclusion", "Hold and wait", "Circular wait"], correctIndex: 0 }, editorial: "Preemption breaks a deadlock." }] as const;
  for (const q of [...APTITUDE_STARTER.questions, ...extra]) {
    const filed = await ok(request.post("/api/bank", { headers, data: { question: { maxScore: 1, rubric: [], ...q.question }, difficulty: q.difficulty, tags: q.tags } }), 201);
    const made = await ok(request.post("/api/practice-admin/problems", { headers, data: { bankQuestionId: filed["id"], slug: q.slug, title: q.title, difficulty: q.difficulty, tags: q.tags, editorial: q.editorial } }), 201);
    ids.set(q.slug, made["id"]);
  }
  const lesson = await ok(request.post("/api/practice-admin/lessons", { headers, data: { slug: "work-and-time", title: "Work and time", body: "Work per day, added up.", estMinutes: 10, published: true } }), 201);

  expect(await ok(request.post("/api/practice-admin/practice-tools/import", { headers, data: { kit: SAMPLE, dryRun: false } }))).toMatchObject({ problems: [], written: true });
  const { topics, sets } = await ok(request.get("/api/practice-admin/practice-tools", { headers }));
  const topic = await ok(request.get(`/api/practice-admin/aptitude-topics/${topics[0].id}`, { headers }));
  await ok(request.put(`/api/practice-admin/aptitude-topics/${topic["id"]}`, { headers, data: { slug: topic["slug"], section: topic["section"], textLanguage: "en", videoUrl: "", published: true, words: topic["words"], version: topic["version"] } }));
  for (const s of sets as { id: string }[]) {
    const { set, items } = await ok(request.get(`/api/practice-admin/sets/${s.id}`, { headers }));
    const { kind, topicId, number, afterLesson, textLanguage, title, summary, translations, minutes, passPercent, shuffle, instructions, version } = set;
    await ok(
      request.put(`/api/practice-admin/sets/${s.id}`, {
        headers,
        data: { kind, topicId, number, afterLesson, textLanguage, title, summary, translations, minutes, passPercent, shuffle, instructions, version, published: true, items: items.map((i: any) => ({ problemId: i.problemId, marks: i.marks, negative: i.negative })) },
      }),
    );
  }
  await ok(
    request.post("/api/practice-admin/sets", {
      headers,
      data: { kind: "module_quiz", topicId: null, number: null, afterLesson: lesson["slug"], textLanguage: "en", title: "Work and time quiz", summary: "", translations: {}, minutes: null, passPercent: 50, shuffle: false, instructions: null, published: true, items: [{ problemId: ids.get("apt-quant-two-tailors"), marks: 1, negative: 0 }] },
    }),
    201,
  );

  // The core CS page is a hub of the catalog, so the site has rows of its own first.
  await ok(request.post("/api/practice-admin/catalog/seed", { headers, data: { template: "dsa-cp-launch" } }));
  const node = async (data: object) => {
    const made = await ok(request.post("/api/practice-admin/catalog/nodes", { headers, data: { textLanguage: "en", ...data } }), 201);
    await ok(request.post(`/api/practice-admin/catalog/nodes/${made["id"]}/publish`, { headers, data: { version: made["version"] } }));
    return made["id"] as string;
  };
  const hub = await node({ kind: "hub", slug: "core-cs", title: "Core CS, in depth", subtitle: "Databases first, then the systems side." });
  const roadmap = await node({ kind: "roadmap", parentId: hub, slug: "core-cs", title: "Core CS" });
  const dbms = await node({ kind: "sheet", slug: "dbms", title: "Databases", subtitle: "Tables, keys, joins and transactions.", meta: { group: "cs", tone: "teal", label: "DBMS" } });
  const section = await node({ kind: "section", parentId: dbms, title: "To begin with" });
  await ok(request.put(`/api/practice-admin/catalog/nodes/${section}/items`, { headers, data: { items: [{ lessonId: lesson["id"] }, { problemId: ids.get("cs-os-deadlock-1") }] } }));
  const step = await node({ kind: "step", parentId: roadmap, title: "Start with databases", subtitle: "Every interview asks them." });
  await ok(request.put(`/api/practice-admin/catalog/steps/${step}/cards`, { headers, data: { cards: [{ targetId: dbms }] } }));

  const switches = async (screens: readonly string[], state: "on" | "off", features: readonly string[] = []) => {
    const { config, version } = await ok(request.get("/api/practice-admin/learn-config", { headers }));
    await ok(
      request.put("/api/practice-admin/learn-config", {
        headers,
        data: { version, config: { ...config, screens: config.screens.map((s: { id: string }) => (screens.includes(s.id) ? { ...s, state } : s)), features: { ...config.features, ...Object.fromEntries(features.map((f) => [f, true])) } } },
      }),
    );
  };
  await switches(["aptitude", "core-cs", "ide", "saved-code"], "on", ["moduleQuizzes"]);
  const signedUp = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: `asha.${name}@learners.e2e.test`, password: "practice every single day" } }), 201);
  return { site, token: signedUp["token"], lesson: lesson["slug"], owner, recoveryCode: twoStep.recoveryCodes[0]!, off: (screens) => switches(screens, "off") };
}
