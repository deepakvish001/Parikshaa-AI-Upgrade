import { test } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedLearnSite, type LearnSite } from "../src/learn-site.js";
import { holds, origin } from "./score.js";

/**
 * Learn on the same slow phone as lighthouse.perf.ts: what a visitor opens before signing up (the site's front page,
 * the courses, a lesson, the plans), and Aaj as a signed-in learner opens it each day. A site of its own with every
 * built page on (learn-site.ts), so what a page carries is what it will once the owner has opened everything.
 *
 * The floors stand a little under what was measured when they were set; raise them as the pages get lighter.
 */
test.describe.configure({ mode: "serial" });

let made: LearnSite;
test.beforeAll(async () => {
  made = await seedLearnSite(`${origin}/api`, hashPassword, { learners: 1, modules: 3, lessons: 3 });
});

/** Learn itself, not the older pages: a production build opens it by itself (web/src/learn/flag.ts). */
const LEARN = { "parikshaa.flag.learn_v2": "1" };
const FLOORS = { performance: 0.7, accessibility: 1, "best-practices": 0.95 } as const;

const PAGES: readonly (readonly [string, () => string])[] = [
  ["Learn's front page", () => ""],
  ["the courses", () => "/courses"],
  ["a lesson", () => `/lessons/${made.lessons[0]!.slug}`],
  ["the plans", () => "/pricing"],
];
for (const [name, path] of PAGES) test(`${name}, signed out, scores its floors on a slow phone`, () => holds(name, `/practice/${made.site}${path()}`, FLOORS, LEARN));

test("Aaj, signed in, scores its floors on a slow phone", () =>
  holds("Aaj", `/practice/${made.site}`, FLOORS, { ...LEARN, [`parikshaa.practice.${made.site}.session`]: made.learners[0]!.token }));
