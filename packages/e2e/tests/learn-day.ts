import { spawn, type ChildProcess } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, type APIRequestContext, type APIResponse } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
// The aptitude starter pack's questions (K2-8), as data: the pack waits for the owner's approval, so e2e files them itself.
import { APTITUDE_STARTER } from "@parikshaa/api/aptitude-pack";
import { appUrl, placeProblems, seedOrganisation } from "../src/database.js";
import { ownAddress, turnOnTwoStep } from "./support.js";

/**
 * A learner's day on a practice site of its own, for Learn's Aaj (tracker row
 * 140, K2-1) against the real API: a track of two lessons and three
 * multiple-choice problems (nothing needs the code runner), a plan made today
 * with no rest days (so its first day is today whatever the weekday), the
 * first lesson done, a wrong answer on the next problem, a problem of the day,
 * a company the learner aims for (one of its problems solved), and a contest
 * three days on. Everything the date changes is in `.ln-dated` on the page.
 */

/** What `mine` adds (K2-3): cards due today, lists and notes. */
export interface LearnMine {
  /** Due today, from a lesson quiz answered wrong, in the order Learn shows them: the problem with a note, then the one without. */
  readonly cards: readonly { readonly slug: string; readonly title: string }[];
  readonly bookmarked: { readonly slug: string; readonly title: string };
  /** The learner's own list and what is in it. */
  readonly list: { readonly name: string; readonly problems: readonly { readonly slug: string; readonly title: string }[] };
  /** The newest note: on a problem, in Markdown with code. */
  readonly note: { readonly slug: string; readonly title: string };
}

export interface LearnDay {
  /** The learner's session, for `parikshaa.practice.<site>.session`. */
  readonly token: string;
  /** The site's owner, signed in with their code, for what a test sets up afterwards. */
  readonly staff: { readonly authorization: string };
  /** The plan's track (K2-4): Sorting (a lesson done, a problem tried), Searching (a lesson, a problem), Graphs (a problem solved). */
  readonly track: { readonly slug: string; readonly title: string };
  /** Its two lessons: the first done, the second not yet (with a quiz when seeded with `mine`). */
  readonly lessons: readonly { readonly slug: string; readonly title: string }[];
  /** The problem the plan has the learner on now, answered wrong once. */
  readonly now: { readonly slug: string; readonly title: string };
  readonly potd: { readonly slug: string; readonly title: string };
  readonly company: string;
  readonly contest: string;
  /** Only when seeded with `mine`. */
  readonly mine: LearnMine | null;
  /** Only when seeded with `code` (K2-5): a code problem (Python and C++) outside the plan, with its first hint and an editorial. */
  readonly code: { readonly slug: string; readonly title: string } | null;
}

/** The code problem's right answer in Python, for e2e to submit: two pointers from both ends. */
export const PAIR_SOLUTION = [
  "n = int(input())",
  "a = list(map(int, input().split()))",
  "t = int(input())",
  "l, r = 0, n - 1",
  "while l < r:",
  "    s = a[l] + a[r]",
  "    if s == t:",
  "        print(l, r)",
  "        break",
  "    if s < t:",
  "        l += 1",
  "    else:",
  "        r -= 1",
  "else:",
  "    print(-1)",
].join("\n");

export const istDay = (offsetDays = 0): string => new Date(Date.now() + 5.5 * 3_600_000 + offsetDays * 86_400_000).toISOString().slice(0, 10);

async function ok(res: Promise<APIResponse>, status = 200): Promise<Record<string, unknown>> {
  const r = await res;
  expect(r.status(), await r.text()).toBe(status);
  return (await r.json()) as Record<string, unknown>;
}

export async function seedLearnDay(
  request: APIRequestContext,
  { org, site, learner, mine = false, code = false }: { readonly org: string; readonly site: string; readonly learner: { readonly name: string; readonly email: string }; readonly mine?: boolean; readonly code?: boolean },
): Promise<LearnDay> {
  const owner = await seedOrganisation(hashPassword, org, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  // Publishing Learn content needs two-step sign-in, the owner's too (P06, D32).
  await turnOnTwoStep(request, signedIn["token"] as string, owner.password);
  const staff = { authorization: `Bearer ${signedIn["token"] as string}` };
  await ok(request.put("/api/practice-admin/site", { headers: staff, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  // The tutor answers once staff have said what it may spend in a month.
  await ok(request.put("/api/practice-admin/plus", { headers: staff, data: { tutorCeilingUsd: 25 } }));
  // One quiz question right keeps a day here, so the one answered below makes today's streak (five by default, 0101).
  await ok(request.put("/api/practice-admin/engagement/rules", { headers: staff, data: { rules: { lesson: true, revision: true, quizRight: 1, lateDayOff: true, minAccountDays: 14, addressKeepDays: 30, rewardsNote: "" }, version: 0 } }));

  const problem = async (title: string, stem: string, options: string[], correctIndex: number, difficulty: "easy" | "medium" | "hard", tags: string[]) => {
    const filed = await ok(request.post("/api/bank", { headers: staff, data: { question: { kind: "mcq", stem: `${title}\n\n${stem}`, maxScore: 1, rubric: [], options, correctIndex }, difficulty, tags } }), 201);
    const made = (await ok(request.post("/api/practice-admin/problems", { headers: staff, data: { bankQuestionId: filed["id"] } }), 201)) as { id: string; slug: string };
    return { ...made, title };
  };
  const stable = await problem("Stable sorting", "Which of these sorts is **stable**?", ["Heap sort", "Merge sort"], 1, "easy", ["sorting"]);
  const search = await problem("Binary search", "How many comparisons does binary search make on 1,024 items, at most?", ["10", "11", "512"], 1, "medium", ["searching"]);
  const graph = await problem("Shortest paths", "Which algorithm finds shortest paths with negative edges?", ["Dijkstra", "Bellman–Ford"], 1, "hard", ["graphs"]);

  const lesson = async (title: string, body: string, estMinutes: number) =>
    (await ok(request.post("/api/practice-admin/lessons", { headers: staff, data: { title, body, estMinutes, published: true } }), 201)) as { id: string; slug: string };
  const sorting = await lesson("Stable sorting", "A sort is **stable** when equal keys keep their order.", 15);
  const searching = await lesson(
    "Searching a sorted array",
    [
      "In a sorted array, one look at the middle tells you which half cannot hold the key. Throw that half away and look again.",
      "## The loop",
      "1. Keep `lo` and `hi` around the part still in play.\n2. Look at `mid`; if it is too small, the key is to its right.\n3. Stop when the range is empty.",
      "```cpp\nint mid = lo + (hi - lo) / 2; // not (lo + hi) / 2, which can overflow\n```",
      "Each step halves the range, so 1,024 items take at most **11** looks.",
    ].join("\n\n"),
    20,
  );
  const track = await ok(
    request.post("/api/practice-admin/tracks", {
      headers: staff,
      data: {
        title: "DSA for placements",
        description: "Sorting, searching and graphs.",
        published: true,
        modules: [
          { title: "Sorting", items: [{ lessonId: sorting.id }, { problemId: stable.id }] },
          { title: "Searching", items: [{ lessonId: searching.id }, { problemId: search.id }] },
          { title: "Graphs", items: [{ problemId: graph.id }] },
        ],
      },
    }),
    201,
  );
  const today = istDay();
  await ok(request.put(`/api/practice-admin/potd/${today}`, { headers: staff, data: { problemId: search.id } }));
  // Yesterday's (solved today, so "later") and the day before's (answered wrong, so missed), for the calendar (K2-4).
  await ok(request.put(`/api/practice-admin/potd/${istDay(-1)}`, { headers: staff, data: { problemId: graph.id } }));
  await ok(request.put(`/api/practice-admin/potd/${istDay(-2)}`, { headers: staff, data: { problemId: stable.id } }));
  const company = await ok(request.post("/api/practice-admin/companies", { headers: staff, data: { name: "Infosys", about: "Online test, then two technical rounds and HR." } }), 201);
  await ok(request.post(`/api/practice-admin/companies/${company["id"] as string}/reports`, { headers: staff, data: { problemIds: [stable.id, search.id, graph.id], reportedOn: today } }), 201);
  // Three days on at 8 pm in India, for ninety minutes.
  const startsAt = `${istDay(3)}T14:30:00.000Z`;
  await ok(
    request.post("/api/practice-admin/contests", {
      headers: staff,
      data: { title: "Weekly Round 13", description: "Three problems, ninety minutes.", startsAt, endsAt: new Date(Date.parse(startsAt) + 90 * 60_000).toISOString(), problemIds: [graph.id] },
    }),
    201,
  );

  // A code problem for the workspace (K2-5): two examples and two hidden tests, run by the e2e stack's runner.
  let pair: { slug: string; title: string } | null = null;
  if (code) {
    const title = "Pair with target sum";
    const filed = await ok(
      request.post("/api/bank", {
        headers: staff,
        data: {
          question: {
            kind: "code",
            stem: `${title}\n\nThe array \`a\` is sorted. Print two positions \`i < j\` (from 0) whose values add up to **target**, or \`-1\` when no pair does.`,
            maxScore: 1,
            rubric: [],
            language: "python",
            languages: ["python", "cpp"],
            starter: "n = int(input())\n",
            starters: { python: "n = int(input())\n", cpp: "#include <bits/stdc++.h>\nint main() {}\n" },
            inputFormat: "`n`, then the `n` numbers of `a`, then `target`, each on its own line.",
            outputFormat: "`i j`, or `-1`.",
            constraints: "2 ≤ n ≤ 2 · 10⁵",
            tests: [
              { id: "t1", input: "6\n1 3 4 6 8 11\n10\n", expected: "2 3\n", weight: 1, hidden: false, explanation: "a[2] + a[3] = 4 + 6 = 10" },
              { id: "t2", input: "3\n2 5 9\n4\n", expected: "-1\n", weight: 1, hidden: false },
              { id: "t3", input: "2\n5 5\n10\n", expected: "0 1\n", weight: 1, hidden: true },
              { id: "t4", input: "4\n1 2 3 9\n12\n", expected: "2 3\n", weight: 1, hidden: true },
            ],
          },
          difficulty: "medium",
          tags: ["two pointers"],
        },
      }),
      201,
    );
    const editorial = ["Sort once, then walk in from both ends.", "## Brute force", "Try every pair: O(n²).", "## Optimal", "Move the left pointer up when the sum is small, the right one down when it is big: O(n).", "```python", PAIR_SOLUTION, "```"].join("\n\n");
    const made = (await ok(request.post("/api/practice-admin/problems", { headers: staff, data: { bankQuestionId: filed["id"], editorial, hint: "The array is sorted. What does a sum that is too small tell you?" } }), 201)) as { slug: string };
    pair = { slug: made.slug, title };
  }

  const signedUp = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: learner.name, email: learner.email, password: "practice every single day" } }), 201);
  const token = signedUp["token"] as string;
  const auth = { authorization: `Bearer ${token}` };
  // Solved before the plan, so the plan leaves it out; it counts for Infosys and today's streak.
  await ok(request.post(`/api/practice/${site}/problems/${graph.slug}/submit`, { headers: auth, data: { answer: "1" } }));
  await ok(request.put(`/api/practice/${site}/companies/${company["slug"] as string}/target`, { headers: auth, data: { on: true } }));
  await ok(
    request.post(`/api/practice/${site}/plan`, {
      headers: auth,
      data: { track: track["slug"], level: "intermediate", deadline: istDay(30), dailyMinutes: 60, offDays: [], goal: "Infosys, SDE" },
    }),
    201,
  );
  await ok(request.post(`/api/practice/${site}/lessons/${sorting.slug}/done`, { headers: auth }));
  await ok(request.post(`/api/practice/${site}/problems/${stable.slug}/submit`, { headers: auth, data: { answer: "0" } }));
  const day = {
    staff,
    token,
    track: { slug: track["slug"] as string, title: "DSA for placements" },
    lessons: [
      { slug: sorting.slug, title: "Stable sorting" },
      { slug: searching.slug, title: "Searching a sorted array" },
    ],
    now: { slug: stable.slug, title: stable.title }, potd: { slug: search.slug, title: search.title }, company: "Infosys", contest: "Weekly Round 13", code: pair };
  if (!mine) return { ...day, mine: null };

  // Revision, lists and notes (K2-3). A lesson's quiz answered wrong makes both its problems due today.
  await ok(request.put(`/api/practice-admin/lessons/${searching.id}/quiz`, { headers: staff, data: { problemIds: [stable.id, search.id] } }));
  await ok(request.post(`/api/practice/${site}/lessons/${searching.slug}/quiz`, { headers: auth, data: { answers: { [stable.slug]: "0", [search.slug]: "0" } } }));
  const list = "Before Infosys OA";
  await ok(request.put(`/api/practice/${site}/lists/Bookmarks/${search.slug}`, { headers: auth }));
  for (const p of [stable, graph]) await ok(request.put(`/api/practice/${site}/lists/${encodeURIComponent(list)}/${p.slug}`, { headers: auth }));
  // Oldest first: the problem's note is the newest, so the notes page opens on it.
  await ok(request.put(`/api/practice/${site}/notes/topic/${encodeURIComponent("Overflow checklist")}`, { headers: auth, data: { title: "Overflow checklist", body: "Test with **2^30 + 2^30** before submitting." } }));
  await ok(request.put(`/api/practice/${site}/notes/lesson/${sorting.slug}`, { headers: auth, data: { body: "Equal keys keep their order: merge sort yes, heap sort no." } }));
  await ok(
    request.put(`/api/practice/${site}/notes/problem/${search.slug}`, {
      headers: auth,
      data: { body: "1. Halve the range at every **step**.\n2. 1,024 items: at most 11 comparisons.\n\n```cpp\nint mid = lo + (hi - lo) / 2;\n```" },
    }),
  );
  return {
    ...day,
    mine: {
      cards: [search, stable].map((p) => ({ slug: p.slug, title: p.title })),
      bookmarked: { slug: search.slug, title: search.title },
      list: { name: list, problems: [stable, graph].map((p) => ({ slug: p.slug, title: p.title })) },
      note: { slug: search.slug, title: search.title },
    },
  };
}

/** What `seedLearnSql` makes (K2-7). */
export interface LearnSql {
  readonly token: string;
  /** The SQL starter pack's track, the learner's plan. */
  readonly track: { readonly slug: string; readonly title: string };
  /** Its first problem: one table, `World`, of four rows in the visible test. */
  readonly problem: { readonly slug: string; readonly title: string };
}

/** Big countries' answer from the pack itself, and a wrong one that drops the population rule (Nepal goes missing). */
export const BIG_COUNTRIES = {
  right: "SELECT name, population, area FROM World WHERE area >= 3000000 OR population >= 25000000;",
  wrong: "SELECT name, population, area FROM World WHERE area > 3000000;",
  typo: "SELECT nme FROM World;",
} as const;

/**
 * SQL in Learn (tracker row 140, K2-7) on a practice site of its own: the
 * site takes in the SQL starter pack (the repo's own content: eight problems,
 * each with its tables, tests and approaches, and their track), and a learner
 * signs up with a plan on that track. Nothing made up: the problems are the
 * pack's, run by the e2e stack's judge on SQLite.
 */
export async function seedLearnSql(
  request: APIRequestContext,
  { org, site, learner }: { readonly org: string; readonly site: string; readonly learner: { readonly name: string; readonly email: string } },
): Promise<LearnSql> {
  const owner = await seedOrganisation(hashPassword, org, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  // Publishing Learn content needs two-step sign-in, the owner's too (P06, D32).
  await turnOnTwoStep(request, signedIn["token"] as string, owner.password);
  const staff = { authorization: `Bearer ${signedIn["token"] as string}` };
  await ok(request.put("/api/practice-admin/site", { headers: staff, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const pack = await ok(request.post("/api/practice-admin/starter-packs/sql-starter", { headers: staff }), 201);
  const signedUp = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: learner.name, email: learner.email, password: "practice every single day" } }), 201);
  const token = signedUp["token"] as string;
  await ok(
    request.post(`/api/practice/${site}/plan`, {
      headers: { authorization: `Bearer ${token}` },
      data: { track: pack["track"], level: "beginner", deadline: istDay(30), dailyMinutes: 60, offDays: [], goal: "SQL for the OA" },
    }),
    201,
  );
  return { token, track: { slug: pack["track"] as string, title: "SQL, from SELECT to window functions" }, problem: { slug: "big-countries", title: "Big countries" } };
}

/** What `seedLearnAptitude` makes (K2-8). */
export interface LearnAptitude {
  readonly token: string;
  /** Answered wrong once (option B), so it is a miss, the explanation shut at 1/3. Its right option is A. */
  readonly miss: { readonly slug: string; readonly title: string; readonly topic: string; readonly options: readonly string[] };
  /** A reading question with its passage. */
  readonly reading: { readonly slug: string; readonly title: string; readonly topic: string; readonly passage: string };
}

/**
 * Aptitude in Learn (tracker row 140, K2-8) on a practice site of its own:
 * the aptitude starter pack's ten questions (the content kit's samples, as the
 * pack holds them; the pack itself waits for the owner's approval, so they go
 * in through the bank), each with its tags, explanation and shortcut, and a
 * learner who got one right (time and work) and one wrong (the price question,
 * option B), so the hub shows both and the misses hold one.
 */
export async function seedLearnAptitude(
  request: APIRequestContext,
  { org, site, learner }: { readonly org: string; readonly site: string; readonly learner: { readonly name: string; readonly email: string } },
): Promise<LearnAptitude> {
  const owner = await seedOrganisation(hashPassword, org, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  // Publishing Learn content needs two-step sign-in, the owner's too (P06, D32).
  await turnOnTwoStep(request, signedIn["token"] as string, owner.password);
  const staff = { authorization: `Bearer ${signedIn["token"] as string}` };
  await ok(request.put("/api/practice-admin/site", { headers: staff, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  for (const q of APTITUDE_STARTER.questions) {
    const filed = await ok(request.post("/api/bank", { headers: staff, data: { question: { maxScore: 1, rubric: [], ...q.question }, difficulty: q.difficulty, tags: q.tags } }), 201);
    await ok(request.post("/api/practice-admin/problems", { headers: staff, data: { bankQuestionId: filed["id"], slug: q.slug, title: q.title, difficulty: q.difficulty, tags: q.tags, editorial: q.editorial } }), 201);
  }
  const signedUp = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: learner.name, email: learner.email, password: "practice every single day" } }), 201);
  const token = signedUp["token"] as string;
  const auth = { authorization: `Bearer ${token}` };
  await ok(request.post(`/api/practice/${site}/problems/apt-quant-two-tailors/submit`, { headers: auth, data: { answer: "0" } }));
  await ok(request.post(`/api/practice/${site}/problems/apt-quant-price-rise-then-fall/submit`, { headers: auth, data: { answer: "1" } }));
  const price = APTITUDE_STARTER.questions.find((q) => q.slug === "apt-quant-price-rise-then-fall")!;
  const reading = APTITUDE_STARTER.questions.find((q) => q.slug === "apt-verbal-rc-mess-committee")!;
  return {
    token,
    miss: { slug: price.slug, title: price.title, topic: "aptitude-quant-percentages", options: price.question.kind === "mcq" ? price.question.options : [] },
    reading: { slug: reading.slug, title: reading.title, topic: "aptitude-verbal-reading-comprehension", passage: reading.question.kind === "mcq" ? (reading.question.passage?.title ?? "") : "" },
  };
}

/** What `seedLearnLaunch` makes (the launch preview, packages/web/src/learn/launch.ts). */
export interface LearnLaunch {
  readonly session: string;
  /** The next thing to do in the course's order: S0's problem answered wrong. */
  readonly next: { readonly slug: string; readonly title: string };
}

/**
 * The launch track (DSA + CP, `dsa-cp`, every course's) on a practice site
 * of its own, as the stage bundles place it: lessons with the curriculum's
 * chapter slugs, multiple-choice problems after them, and code problems
 * (filed, never run: nothing needs the code runner): Hello's hands-on task in
 * C++ and in Java, and a problem in Python, C++ and Java. Hello's lesson
 * holds both languages' code and a section about Java only. S1's module is
 * made first, before S0's two, so a course's order has to come from the
 * curriculum and not the track. A learner has read S0's first three
 * lessons, solved one problem and answered the next one wrong. `trees`: S6's
 * first module too, as its bundle publishes it before its lessons are
 * written: three problems of its first chapter, one of its second.
 */
export async function seedLearnLaunch(
  request: APIRequestContext,
  { org, site, learner, trees = false }: { readonly trees?: boolean; readonly org: string; readonly site: string; readonly learner: { readonly name: string; readonly email: string } },
): Promise<LearnLaunch> {
  const owner = await seedOrganisation(hashPassword, org, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  // Publishing Learn content needs two-step sign-in, the owner's too (P06, D32).
  await turnOnTwoStep(request, signedIn["token"] as string, owner.password);
  const staff = { authorization: `Bearer ${signedIn["token"] as string}` };
  await ok(request.put("/api/practice-admin/site", { headers: staff, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const lesson = async (slug: string, title: string, body: string) =>
    (await ok(request.post("/api/practice-admin/lessons", { headers: staff, data: { slug, title, body, estMinutes: 40, published: true } }), 201)) as { id: string; slug: string };
  const problem = async (slug: string, title: string, stem: string, options: string[], correctIndex: number) => {
    const filed = await ok(request.post("/api/bank", { headers: staff, data: { question: { kind: "mcq", stem: `${title}\n\n${stem}`, maxScore: 1, rubric: [], options, correctIndex }, difficulty: "easy", tags: ["basics"] } }), 201);
    return (await ok(request.post("/api/practice-admin/problems", { headers: staff, data: { bankQuestionId: filed["id"], slug, title, difficulty: "easy", tags: ["basics"] } }), 201)) as { id: string; slug: string };
  };
  /** A code problem in the given languages (each a starter); filed, not run: nothing here needs the code runner. */
  const code = async (slug: string, title: string, languages: readonly string[]) => {
    const starters = Object.fromEntries(languages.map((l) => [l, l === "java" ? "public class Main {\n  public static void main(String[] args) {\n  }\n}\n" : l === "cpp" ? "int main() {\n}\n" : "# yahan likho\n"]));
    const question = {
      kind: "code",
      stem: `${title}\n\nPrint Hello.`,
      maxScore: 10,
      rubric: [],
      language: languages[0],
      languages,
      starters,
      tests: [
        { id: "t1", input: "", expected: "Hello\n", hidden: false, weight: 1 },
        { id: "t2", input: "\n", expected: "Hello\n", hidden: true, weight: 1 },
      ],
    };
    const filed = await ok(request.post("/api/bank", { headers: staff, data: { question, difficulty: "easy", tags: ["basics"] } }), 201);
    return (await ok(request.post("/api/practice-admin/problems", { headers: staff, data: { bankQuestionId: filed["id"], slug, title, difficulty: "easy", tags: ["basics"] } }), 201)) as { id: string; slug: string };
  };
  const howTo = await lesson("how-to-learn-coding", "How to learn coding", "A little every day, and every mistake written down.");
  const program = await lesson("what-is-a-program", "What is a program", "A program is a list of exact steps a computer follows.");
  // Both languages side by side, as the stage bundles write a lesson (content-publish.ts `lessonBody`).
  const hello = await lesson(
    "hello-world-in-studio",
    "Hello world in the Studio",
    [
      "Your first program prints one line.",
      "## Worked examples (C++ and Java)",
      '```cpp\n#include <iostream>\nint main() { std::cout << "Hello\\n"; }\n```',
      "*Example 1 in C++.*",
      '```java\npublic class Main { public static void main(String[] a) { System.out.println("Hello"); } }\n```',
      "*Example 1 in Java.*",
      "## The shape of a Java program",
      "A class named Main, and its `main`.",
      "",
    ].join("\n\n"),
  );
  const errors = await lesson("errors-are-friends", "Errors are friends", "Read the first error message first.");
  const variables = await lesson("variables-and-data-types", "Variables and data types", "A variable is a named box for a value.");
  const printLine = await problem("print-one-line", "Print one line", "Which statement prints `Hello` and a new line in C++?", ['cout << "Hello" << endl;', 'print("Hello")'], 0);
  const twoLines = await problem("two-lines-of-hello", "Two lines of hello", 'How many lines does `cout << "a\\nb";` print?', ["1", "2"], 1);
  // The lesson's hands-on task in each language (one language each, as content-publish.ts makes them), and a problem in three.
  const bracesCpp = await code("hello-braces-cpp", "Hello with braces (C++)", ["cpp"]);
  const bracesJava = await code("hello-braces-java", "Hello with braces (Java)", ["java"]);
  const firstError = await problem("read-the-first-error", "Read the first error", "Which error do you fix first?", ["The first one", "The last one"], 0);
  const sayHello = await code("say-hello-name", "Say hello to a name", ["python", "cpp", "java"]);
  const treeProblems = trees
    ? [await code("mirror-a-family-chart", "Mirror a family chart", ["cpp", "java"]), await code("count-the-leaf-rooms", "Count the leaf rooms", ["cpp", "java"]), await code("read-a-menu-in-order", "Read a menu in order", ["cpp", "java"]), await code("queue-at-the-clinic", "Queue at the clinic", ["cpp", "java"])]
    : [];
  const boxes = await problem("boxes-and-values", "Boxes and values", "Which type holds 3.5?", ["int", "double"], 1);
  await ok(
    request.post("/api/practice-admin/tracks", {
      headers: staff,
      data: {
        slug: "dsa-cp",
        title: "DSA + competitive programming",
        description: "From your first program to contests and interviews, in C++ and Java.",
        published: true,
        modules: [
          { title: "Storing, reading and calculating data", items: [{ lessonId: variables.id }, { problemId: boxes.id }] },
          { title: "How to learn", items: [{ lessonId: howTo.id }, { lessonId: program.id }] },
          {
            title: "First program and first mistakes",
            items: [
              { lessonId: hello.id },
              { problemId: printLine.id },
              { problemId: twoLines.id },
              { problemId: bracesCpp.id },
              { problemId: bracesJava.id },
              { lessonId: errors.id },
              { problemId: firstError.id },
              { problemId: sayHello.id },
            ],
          },
          ...(trees ? [{ title: "Binary trees", items: treeProblems.map((p) => ({ problemId: p.id })) }] : []),
        ],
      },
    }),
    201,
  );
  // A hundred positions a chapter, as the stage bundles place them (docs/content/curriculum/FACTORY.md).
  if (trees) await placeProblems(org, Object.fromEntries(treeProblems.map((p, i) => [p.slug, i < 3 ? i + 1 : 101])));
  const signedUp = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: learner.name, email: learner.email, password: "practice every single day" } }), 201);
  const session = signedUp["token"] as string;
  const auth = { authorization: `Bearer ${session}` };
  for (const read of [howTo, program, hello]) await ok(request.post(`/api/practice/${site}/lessons/${read.slug}/done`, { headers: auth }));
  await ok(request.post(`/api/practice/${site}/problems/${printLine.slug}/submit`, { headers: auth, data: { answer: "0" } }));
  await ok(request.post(`/api/practice/${site}/problems/${twoLines.slug}/submit`, { headers: auth, data: { answer: "0" } }));
  return { session, next: { slug: twoLines.slug, title: "Two lines of hello" } };
}

/** The repository's root, for the stage folders and the built CLIs. */
const ROOT = fileURLToPath(new URL("../../../", import.meta.url));

/** A child process to its end: its exit code and everything it printed. */
function finished(child: ChildProcess): Promise<{ code: number | null; out: string }> {
  let out = "";
  child.stdout?.on("data", (d) => (out += d));
  child.stderr?.on("data", (d) => (out += d));
  return new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("close", (code) => resolve({ code, out }));
  });
}

const freePort = () =>
  new Promise<number>((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => resolve(typeof address === "object" && address !== null ? address.port : 0));
    });
  });

/** What `seedLaunchImport` makes. */
export interface LaunchImport {
  readonly session: string;
  /** The import's report, as the Content import (VM) workflow prints it. */
  readonly report: string;
}

/**
 * A stage of the launch course (content/launch/<stage>) put on a practice
 * site of its own the way staging gets it (docs/STAGING.md §2a): the built
 * import CLI (packages/api/dist/content-import-cli.js) with `--publish
 * --gates produce`, on this suite's database as the API's own role, and a
 * runner service from packages/runner/dist/main.js on this machine
 * (RUNNER_ISOLATION=unsafe-none, as the e2e server's E2E_RUNNER=local: only
 * the repository's own code runs). Then a learner signs up, with nothing done.
 * Run as root, a runner drops each run to uids 61000 and up and clears them
 * with `pkill -u` afterwards, so two such runners on one machine kill each
 * other's runs: as root, run one browser project at a time (CI's user is not
 * root, and its runners share nothing).
 */
export async function seedLaunchImport(
  request: APIRequestContext,
  { org, site, stage, learner }: { readonly org: string; readonly site: string; readonly stage: string; readonly learner: { readonly name: string; readonly email: string } },
): Promise<LaunchImport> {
  const owner = await seedOrganisation(hashPassword, org, "Parikshaa launch preview");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  const staff = { authorization: `Bearer ${signedIn["token"] as string}` };
  await ok(request.put("/api/practice-admin/site", { headers: staff, data: { slug: site, title: "Parikshaa demo", welcome: "", open: true } }));

  const runnerToken = randomBytes(24).toString("hex");
  const port = await freePort();
  const work = mkdtempSync(join(tmpdir(), "e2e-runner-"));
  const runner = spawn(process.execPath, [join(ROOT, "packages/runner/dist/main.js")], {
    env: { ...process.env, RUNNER_ISOLATION: "unsafe-none", RUNNER_TOKEN: runnerToken, PORT: String(port), RUNNER_WORKDIR: work },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const runnerEnded = finished(runner);
  let report = "";
  try {
    await expect.poll(async () => (await fetch(`http://127.0.0.1:${port}/health`).catch(() => null))?.ok ?? false, { timeout: 30_000 }).toBe(true);
    const cli = spawn(
      process.execPath,
      [join(ROOT, "packages/api/dist/content-import-cli.js"), "--org", org, "--site", site, "--publish", "--gates", "produce", join(ROOT, "content/launch", stage)],
      { env: { ...process.env, DATABASE_URL: appUrl, RUNNER_URL: `http://127.0.0.1:${port}`, RUNNER_TOKEN: runnerToken }, stdio: ["ignore", "pipe", "pipe"] },
    );
    const { code, out } = await finished(cli);
    report = out;
    expect(code, out).toBe(0);
  } finally {
    runner.kill();
    await runnerEnded;
    rmSync(work, { recursive: true, force: true });
  }
  const signedUp = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: learner.name, email: learner.email, password: "practice every single day" } }), 201);
  return { session: signedUp["token"] as string, report };
}

// TP1 lanes: each lane's seeds and fixtures in its own block (TP1-PLAN §0.8).
// ---- TP1 L2a ----
// ---- end L2a ----
// ---- TP1 L2b ----
// ---- end L2b ----
// ---- TP1 L3 ----
// ---- end L3 ----
// ---- TP1 L4b ----
// ---- end L4b ----
// ---- TP1 L5a ----
// ---- end L5a ----
// ---- TP1 L5b ----
// ---- end L5b ----
