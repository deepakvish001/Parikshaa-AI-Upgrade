import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { appUrl } from "../src/database.js";
import { seedLearnSite, type LearnSite } from "../src/learn-site.js";
import { holds, origin } from "./score.js";

/**
 * Learn on the same slow phone as lighthouse.perf.ts: what a visitor opens before signing up (the site's front page,
 * the courses, a lesson, the plans), and Aaj as a signed-in learner opens it each day. A site of its own with every
 * built page on (learn-site.ts), so what a page carries is what it will once the owner has opened everything.
 *
 * The performance floor stands a little under what was measured when it was set (24 Dec 2026, three runs on a busy
 * machine: 50 to 61; the candidate's page scored 92 beside them). Most of it is the wait for Learn's own chunks, asked
 * for only once the site's first script has run. Raise it as that gets shorter; accessibility and best practices were 100.
 */
let made: LearnSite;
test.beforeAll(async () => {
  made = await seedLearnSite(`${origin}/api`, hashPassword, { learners: 1, modules: 3, lessons: 3 });
  // The starter front page, put up as the operator does (learn-landing-cli.ts).
  const up = spawnSync(process.execPath, [fileURLToPath(new URL("../../api/dist/learn-landing-cli.js", import.meta.url)), "--site", made.site, "--on", "--confirm"], { encoding: "utf8", env: { ...process.env, DATABASE_URL: appUrl } });
  expect(up.status, up.stderr).toBe(0);
});

/** Learn itself, not the older pages: a production build opens it by itself (web/src/learn/flag.ts). */
const LEARN = { "parikshaa.flag.learn_v2": "1" };
const FLOORS = { performance: 0.45, accessibility: 1, "best-practices": 0.95 } as const;

const PAGES: readonly (readonly [string, () => string])[] = [
  ["Learn's front page", () => ""],
  ["the courses", () => "/courses"],
  ["a lesson", () => `/lessons/${made.lessons[0]!.slug}`],
  ["the plans", () => "/pricing"],
];
for (const [name, path] of PAGES) test(`${name}, signed out, scores its floors on a slow phone`, () => holds(name, `/practice/${made.site}${path()}`, FLOORS, LEARN));

test("Aaj, signed in, scores its floors on a slow phone", () =>
  holds("Aaj", `/practice/${made.site}`, FLOORS, { ...LEARN, [`parikshaa.practice.${made.site}.session`]: made.learners[0]!.token }));
