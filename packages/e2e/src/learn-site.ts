import { randomBytes } from "node:crypto";
import { DEFAULT_LEARN_CONFIG, LEARN_FEATURE_IDS, type LearnFeatureId, type LearnScreenId } from "@parikshaa/core";
import { ContestApi, seedLearners, totpNow } from "./contest-seed.js";
import { seedOrganisation } from "./database.js";

/**
 * A Learn site with every built page switched on, a course of its own size and learners who each have a plan: what the
 * load run (learn-load.ts), Lighthouse (perf/) and a local run of staging's page visits (staging/, `learn-site-cli.ts`)
 * open. Made through the API as staff make it; only the learners go straight into the database (contest-seed.ts).
 */

/** The built screens a learner may open (screens.ts `screenIsReal`, but for the AI's). */
const SCREENS: readonly LearnScreenId[] = [
  "aaj", "plan", "revision", "courses", "roadmap", "core-cs", "blog", "practice", "ml", "web", "fde", "lld", "hld", "study-plans", "sheet", "sql", "aptitude", "potd", "contests", "companies", "experiences", "profile",
  "achievements", "leaderboard", "ide", "hall-of-fame", "pricing", "referral", "help", "lists", "notes", "saved-code", "reports", "posts", "account",
];
/** What would change what the others see: a page of its own at the site's address, and a sign-in that ends the last one. */
const LEFT_OFF: ReadonlySet<LearnFeatureId> = new Set<LearnFeatureId>(["oneDevice", "termsPage", "privacyPage", "refundPage"]);

export interface LearnSite {
  readonly org: string;
  readonly site: string;
  readonly owner: ContestApi;
  readonly course: string;
  /** Every lesson has a quiz: its questions' slugs, each with the option that is right. */
  readonly lessons: readonly { readonly slug: string; readonly quiz: Readonly<Record<string, string>> }[];
  /** A code problem in practice. */
  readonly problem: string;
  readonly learners: readonly { readonly email: string; readonly name: string; readonly token: string }[];
}

const WORDS = ["arrays", "strings", "stacks", "queues", "trees", "graphs", "sorting", "searching"] as const;
const PROSE = "One look at the middle of a sorted array tells which half cannot hold the key, so that half is never read again. ";

export async function seedLearnSite(base: string, hash: (password: string) => Promise<string>, options: { readonly learners: number; readonly modules?: number; readonly lessons?: number }): Promise<LearnSite> {
  const tag = `${Date.now().toString(36)}${randomBytes(3).toString("hex")}`;
  const org = `e2e-learn-${tag}`;
  const site = `learn-${tag}`;
  const account = await seedOrganisation(hash, org, "Nalanda Institute of Technology");
  const anonymous = new ContestApi(base);
  const owner = anonymous.as((await anonymous.json<{ token: string }>("POST", "/auth/login", account)).token);
  const { secret } = await owner.json<{ secret: string }>("POST", "/auth/2fa/setup");
  await owner.json("POST", "/auth/2fa/enable", { code: totpNow(secret), password: account.password });
  await owner.json("PUT", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true });

  const modules = options.modules ?? 6;
  const perModule = options.lessons ?? 4;
  const lessons: { slug: string; quiz: Record<string, string> }[] = [];
  const built: { title: string; items: { lessonId?: string; problemId?: string }[] }[] = [];
  for (let m = 0; m < modules; m += 1) {
    const topic = WORDS[m % WORDS.length]!;
    const items: { lessonId?: string; problemId?: string }[] = [];
    for (let l = 0; l < perModule; l += 1) {
      const name = `${topic} ${m + 1}.${l + 1}`;
      const lesson = await owner.json<{ id: string; slug: string }>("POST", "/practice-admin/lessons", {
        title: `Lesson on ${name}`,
        body: Array.from({ length: 6 }, (_, i) => `## Part ${i + 1}\n\n${PROSE.repeat(5)}\n\n\`\`\`cpp\nint mid = lo + (hi - lo) / 2;\n\`\`\``).join("\n\n"),
        estMinutes: 15,
        published: true,
      });
      const quiz: Record<string, string> = {};
      const ids: string[] = [];
      for (let q = 0; q < 2; q += 1) {
        const filed = await owner.json<{ id: string }>("POST", "/bank", {
          question: { kind: "mcq", stem: `Question ${q + 1} on ${name}\n\nWhich one is right?`, maxScore: 1, rubric: [], options: ["This one", "Not this", "Nor this"], correctIndex: 0 },
          difficulty: "easy",
          tags: [topic],
        });
        const made = await owner.json<{ id: string; slug: string }>("POST", "/practice-admin/problems", { bankQuestionId: filed.id });
        ids.push(made.id);
        quiz[made.slug] = "0";
      }
      await owner.json("PUT", `/practice-admin/lessons/${lesson.id}/quiz`, { problemIds: ids });
      items.push({ lessonId: lesson.id });
      lessons.push({ slug: lesson.slug, quiz });
    }
    built.push({ title: `Module ${m + 1}: ${topic}`, items });
  }
  const filed = await owner.json<{ id: string }>("POST", "/bank", {
    question: { kind: "code", stem: "Echo a number\n\nRead a number and print it.", maxScore: 1, rubric: [], language: "python", languages: ["python"], tests: [{ id: "t", input: "1\n", expected: "1\n", hidden: false, weight: 1 }, { id: "h", input: "7\n", expected: "7\n", hidden: true, weight: 1 }], limits: { timeMs: 3000 } },
    difficulty: "easy",
    tags: ["input"],
  });
  const problem = await owner.json<{ id: string; slug: string }>("POST", "/practice-admin/problems", { bankQuestionId: filed.id, editorial: "Read it, then print it.", hint: "`input()` reads a line." });
  built[0]!.items.push({ problemId: problem.id });
  // The built-in catalog's own track, so its courses open.
  const course = await owner.json<{ slug: string }>("POST", "/practice-admin/tracks", { slug: "dsa-cp", title: "DSA for placements", description: "Arrays to graphs.", published: true, modules: built });

  // The tutor and its helper in projects are not turned on without it.
  await owner.json("PUT", "/practice-admin/plus", { tutorCeilingUsd: 25 });
  const { config, version } = await owner.json<{ config: typeof DEFAULT_LEARN_CONFIG; version: number }>("GET", "/practice-admin/learn-config");
  await owner.json("PUT", "/practice-admin/learn-config", {
    config: {
      ...config,
      launch: false,
      screens: config.screens.map((s) => ({ ...s, state: SCREENS.includes(s.id) ? "on" : s.state })),
      features: Object.fromEntries(LEARN_FEATURE_IDS.map((id) => [id, !LEFT_OFF.has(id)])),
    },
    version,
  });

  const learners = await seedLearners(org, options.learners, "Asha", hash);
  const deadline = new Date(Date.now() + 5.5 * 3_600_000 + 60 * 86_400_000).toISOString().slice(0, 10);
  for (let i = 0; i < learners.length; i += 20)
    await Promise.all(learners.slice(i, i + 20).map((l) => anonymous.as(l.token).json("POST", `/practice/${site}/plan`, { track: course.slug, level: "beginner", deadline, dailyMinutes: 60, offDays: [], goal: "" }, 201)));
  return { org, site, owner, course: course.slug, lessons, problem: problem.slug, learners };
}
