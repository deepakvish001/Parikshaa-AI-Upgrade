import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, EMPTY_PROBLEM_EXTRAS, orgId, questionId, type CodeQuestion, type LearnConfig, type OrgId, type ProblemExtras } from "@parikshaa/core";
import { pgliteExecutor, practiceLearner, PracticeStore, PrepStore, type ProblemDraft } from "@parikshaa/store";
import { SHARES_PER_DAY as PREP_SHARES_PER_DAY } from "./prep.js";
import { SHARES_PER_DAY } from "./practice.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * A problem's extras on its page and its engagement (TP1 lane L4a; migration 0100): the editorial's lock on what
 * gives the answer away, never during a contest, similar problems, predict the output, likes through the site's floor
 * (a lesson's too), and peer solutions behind the site's switch and the editorial's lock, with staff's moderation.
 * Runs as `parikshaa_app`, so row-level security is live.
 */

let clock = Date.parse("2026-10-05T04:00:00Z");
const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const ORG: OrgId = orgId("org-a");

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let store: PracticeStore;
let configVersion = 0;

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
function call(method: Method, token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok(method: Method, token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return res.statusCode === 204 ? null : res.json();
}
async function signUp(name: string, email: string): Promise<{ token: string; id: string }> {
  const token = (await ok("POST", null, `${S}/signup`, { name, email, password: PASSWORD })).token as string;
  const learner = await store.learnerByEmail(ORG, email);
  return { token, id: learner!.id };
}
async function setConfig(patch: Partial<LearnConfig>) {
  await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, ...patch }, version: configVersion }, 200);
  configVersion++;
}

const code = (stem: string): CodeQuestion => ({
  id: questionId("q"),
  kind: "code",
  stem,
  maxScore: 10,
  rubric: [],
  language: "cpp",
  tests: [{ id: "t0", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 }],
});

const EXTRAS: ProblemExtras = {
  ...EMPTY_PROBLEM_EXTRAS,
  hints: ["Look at each value once.", "Keep a running total.", "Add each one, then print."],
  approaches: [{ name: "Optimal", time: "O(n)", space: "O(1)", summary: "One pass, a running total." }],
  related: ["missing-one", "draft-one", "pair-sums"],
  // The content format's labels, all lower case (CONTENT-FORMAT.md); publishing also puts them in the row's tags.
  patterns: ["prefix-sum", "running-total"],
  predict: { input: "2\n4 5", options: ["9", "20", "45", "4"], answer: 0, why: "It adds them: 4 + 5 = 9." },
  doubts: [{ q: "Can it overflow?", a: "Not within these limits." }],
  followUps: [{ q: "And for a stream?", a: "Keep the running total." }],
  facts: ["A running total is a prefix sum's last step."],
  video: { url: "https://player.vimeo.com/video/1" },
};
const HINGLISH = { hints: ["Har value ek baar dekho.", "Chalta total rakho.", "Har ek jodo, phir chhapo."], predict: { why: "Ye jodta hai: 4 + 5 = 9." } };

const draft = (slug: string, patch: Partial<ProblemDraft> = {}): ProblemDraft => ({
  slug,
  title: slug.replace(/-/g, " "),
  question: code(`Print the total (${slug}).`),
  difficulty: "easy",
  tags: ["arrays"],
  editorial: "## Idea\n\nAdd them up.",
  hint: "Look at each value once.",
  fromBank: null,
  position: 0,
  published: true,
  ...patch,
});

/** A submission of a learner's, as the judge would have kept it (`passed` or a wrong one). */
const submit = (learner: string, problemId: string, status: "passed" | "wrong_answer", source = "int main() { return 0; }") =>
  store.addSubmission(practiceLearner(ORG, learner), { problemId, contestId: null, language: "cpp", answer: JSON.stringify({ language: "cpp", source }), status, passed: status === "passed" ? 1 : 0, total: 1, timeMs: 5, memoryKb: 900 }, new Date(clock));

let total: { id: string; slug: string };
let pairs: { id: string; slug: string };

beforeEach(async () => {
  clock = Date.parse("2026-10-05T04:00:00Z");
  configVersion = 0;
  db = await freshDatabase();
  let identity;
  ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true }, 200);
  store = new PracticeStore(pgliteExecutor(db));
  total = await store.addProblem(ORG, draft("list-total", { level: "L2", extras: EXTRAS, tags: ["arrays", "prefix-sum", "running-total"], textLanguage: "en", translations: { "hi-Latn": { title: "List ka total", stem: "Total chhapo.", editorial: "## Idea\n\nJodo.", hint: HINGLISH.hints[0]!, extras: HINGLISH } } }));
  await store.addProblem(ORG, draft("draft-one", { published: false, position: 1 }));
  pairs = await store.addProblem(ORG, draft("pair-sums", { position: 2, tags: ["prefix-sum"] }));
  await store.addProblem(ORG, draft("running-sums", { position: 3, tags: ["prefix-sum", "arrays"] }));
  await store.addProblem(ORG, draft("graph-walk", { position: 4, tags: ["graphs"] }));
  await store.addProblem(ORG, draft("running-count", { position: 5, tags: ["running-total"] }));
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a problem's extras on its page", () => {
  it("serves every hint free, the predict question without its answer, doubts and facts; the rest once the editorial opens", async () => {
    const shut = await ok("GET", null, `${S}/problems/list-total`);
    expect(shut).toMatchObject({
      level: "L2",
      hints: EXTRAS.hints,
      hintCount: 3,
      predict: { input: "2\n4 5", options: ["9", "20", "45", "4"] },
      doubts: EXTRAS.doubts,
      facts: EXTRAS.facts,
      followUps: [{ q: "And for a stream?", a: null }],
      approaches: [],
      video: null,
      editorialLocked: true,
      // The related slugs that are published, in their order: never a draft, never one the site lacks.
      similar: [{ slug: "pair-sums", title: "pair sums", difficulty: "easy", status: null }],
      reactions: { up: null, mine: 0 },
    });
    expect(JSON.stringify(shut)).not.toMatch(/"why"|"answer":0|It adds them/);

    // Three wrong tries open the editorial, as its own lock does.
    const asha = await signUp("Asha", "asha@example.com");
    for (let i = 0; i < 3; i++) await submit(asha.id, total.id, "wrong_answer");
    const open = await ok("GET", asha.token, `${S}/problems/list-total`);
    expect(open).toMatchObject({ editorialLocked: false, followUps: [{ q: "And for a stream?", a: "Keep the running total." }], approaches: EXTRAS.approaches, video: EXTRAS.video, status: "attempted" });
  });

  it("serves the hints in the reading language, the rest of the extras the base's where the overlay has none", async () => {
    const hi = await ok("GET", null, `${S}/problems/list-total?textLang=hi-Latn`);
    expect(hi).toMatchObject({ textLanguage: "hi-Latn", hints: HINGLISH.hints, doubts: EXTRAS.doubts, predict: { options: EXTRAS.predict!.options } });
  });

  it("closes every extra, its similar problems and its companies while a contest that includes it runs", async () => {
    await ok("POST", owner, "/practice-admin/contests", { title: "Weekly", description: "", startsAt: new Date(clock - 60_000).toISOString(), endsAt: new Date(clock + 3_600_000).toISOString(), problemIds: [total.id] });
    expect(await ok("GET", null, `${S}/problems/list-total`)).toMatchObject({ hints: [], hintCount: 0, predict: null, doubts: [], facts: [], followUps: [], approaches: [], video: null, similar: [], companies: [] });
    expect((await call("POST", null, `${S}/problems/list-total/predict`, { choice: 0 })).json()).toMatchObject({ error: "contest_running" });
  });

  it("falls back to the problems sharing most of its patterns, with the learner's standing, when none it names is published", async () => {
    const asha = await signUp("Asha", "asha@example.com");
    await submit(asha.id, pairs.id, "passed");
    await submit(asha.id, total.id, "wrong_answer");
    await store.updateProblem(ORG, total.id, draft("list-total", { extras: { ...EXTRAS, related: ["draft-one"] }, tags: ["arrays", "prefix-sum", "running-total"] }));
    const page = await ok("GET", asha.token, `${S}/problems/list-total`);
    // pair-sums and running-sums share the site's "Prefix sums" and the label prefix-sum; running-count only the
    // label running-total, which no pattern of the list names; graph-walk nothing.
    expect(page.similar.map((p: { slug: string; status: string | null }) => [p.slug, p.status])).toEqual([
      ["pair-sums", "solved"],
      ["running-sums", null],
      ["running-count", null],
    ]);
    expect((await ok("GET", null, `${S}/problems/list-total`)).similar.map((p: { status: string | null }) => p.status)).toEqual([null, null, null]);
  });

  it("matches by the site's own pattern list, as staff set it", async () => {
    await store.updateProblem(ORG, total.id, draft("list-total", { extras: { ...EXTRAS, related: [], patterns: ["prefix-sum"] }, tags: ["prefix-sum"] }));
    await setConfig({ patterns: [{ name: "Walks", words: ["graphs", "prefix-sum"] }] });
    const page = await ok("GET", null, `${S}/problems/list-total`);
    expect(page.similar.map((p: { slug: string }) => p.slug)).toEqual(["pair-sums", "running-sums", "graph-walk"]);
  });

  it("gives a problem published before 0100 its author's one hint", async () => {
    expect(await ok("GET", null, `${S}/problems/pair-sums`)).toMatchObject({ level: null, hints: ["Look at each value once."], hintCount: 1, predict: null });
  });
});

describe("predict the output", () => {
  it("checks a choice and gives the answer and why, in the reading language asked for; 404 without a question", async () => {
    expect(await ok("POST", null, `${S}/problems/list-total/predict`, { choice: 2 }, 200)).toEqual({ correct: false, answer: 0, why: "It adds them: 4 + 5 = 9." });
    expect(await ok("POST", null, `${S}/problems/list-total/predict?textLang=hi-Latn`, { choice: 0 }, 200)).toEqual({ correct: true, answer: 0, why: "Ye jodta hai: 4 + 5 = 9." });
    expect((await call("POST", null, `${S}/problems/pair-sums/predict`, { choice: 0 })).json()).toMatchObject({ error: "no_predict" });
    expect((await call("POST", null, `${S}/problems/draft-one/predict`, { choice: 0 })).statusCode).toBe(404);
  });
});

describe("likes", () => {
  it("keeps a learner's own like or dislike, counts likes only, and shows the count only above the site's floor", async () => {
    const asha = await signUp("Asha", "asha@example.com");
    const ravi = await signUp("Ravi", "ravi@example.com");
    expect(await ok("PUT", asha.token, `${S}/problems/list-total/reaction`, { value: 1 }, 200)).toEqual({ up: null, mine: 1 });
    expect(await ok("PUT", ravi.token, `${S}/problems/list-total/reaction`, { value: -1 }, 200)).toEqual({ up: null, mine: -1 });
    await setConfig({ socialProofFloor: 1 });
    expect((await ok("GET", ravi.token, `${S}/problems/list-total`)).reactions).toEqual({ up: 1, mine: -1 });
    expect((await ok("GET", null, `${S}/problems/list-total`)).reactions).toEqual({ up: 1, mine: 0 });
    expect(await ok("PUT", asha.token, `${S}/problems/list-total/reaction`, { value: 0 }, 200)).toEqual({ up: null, mine: 0 });
    // Only what a learner can open.
    expect((await call("PUT", asha.token, `${S}/problems/draft-one/reaction`, { value: 1 })).statusCode).toBe(404);
  });

  it("likes a lesson, and its page says so", async () => {
    await new PrepStore(pgliteExecutor(db)).saveLesson(ORG, null, { slug: "running-totals", title: "Running totals", body: "Add as you go.", videoUrl: "", estMinutes: 10, published: true });
    const asha = await signUp("Asha", "asha@example.com");
    await setConfig({ socialProofFloor: 1 });
    expect(await ok("PUT", asha.token, `${S}/lessons/running-totals/reaction`, { value: 1 }, 200)).toEqual({ up: 1, mine: 1 });
    expect((await ok("GET", asha.token, `${S}/lessons/running-totals`)).reactions).toEqual({ up: 1, mine: 1 });
    expect((await ok("GET", null, `${S}/lessons/running-totals`)).reactions).toEqual({ up: 1, mine: 0 });
  });
});

describe("peer solutions", () => {
  it("are off until the site turns them on", async () => {
    const asha = await signUp("Asha", "asha@example.com");
    expect((await call("GET", asha.token, `${S}/problems/list-total/solutions`)).json()).toMatchObject({ error: "off" });
    expect((await call("POST", asha.token, `${S}/problems/list-total/solutions`, { submissionId: "x" })).json()).toMatchObject({ error: "off" });
  });

  it("list a learner's own accepted code once, open to those whose editorial is open, and come down when they or staff take them down", async () => {
    await setConfig({ peerSolutions: "on" });
    const asha = await signUp("Asha", "asha@example.com");
    const ravi = await signUp("Ravi", "ravi@example.com");
    const wrong = await submit(asha.id, total.id, "wrong_answer");
    const passed = await submit(asha.id, total.id, "passed", "int main() { /* asha */ }");
    const others = await submit(ravi.id, pairs.id, "passed");

    // Not accepted, not theirs, or another problem's: 422.
    for (const id of [wrong.id, others.id, "nope"]) expect((await call("POST", asha.token, `${S}/problems/list-total/solutions`, { submissionId: id })).json()).toMatchObject({ error: "not_passed" });
    const listed = await ok("POST", asha.token, `${S}/problems/list-total/solutions`, { submissionId: passed.id });
    expect(listed).toMatchObject({ author: "Learner", language: "cpp", source: "int main() { /* asha */ }", up: null });
    expect(listed).not.toHaveProperty("learnerId");
    // The same submission again: the same solution, nothing more of the day's limit.
    expect((await ok("POST", asha.token, `${S}/problems/list-total/solutions`, { submissionId: passed.id })).id).toBe(listed.id);

    // Locked for a visitor and for a learner who has not opened the editorial.
    expect((await call("GET", null, `${S}/problems/list-total/solutions`)).json()).toMatchObject({ error: "editorial_locked" });
    expect((await call("GET", ravi.token, `${S}/problems/list-total/solutions`)).json()).toMatchObject({ error: "editorial_locked" });
    await submit(ravi.id, total.id, "passed");
    const page = await ok("GET", ravi.token, `${S}/problems/list-total/solutions`);
    expect(page).toEqual({ solutions: [{ id: listed.id, author: "Learner", language: "cpp", source: "int main() { /* asha */ }", createdAt: listed.createdAt, up: null }], next: null });
    expect((await ok("GET", ravi.token, `${S}/problems/list-total/solutions?language=java`)).solutions).toEqual([]);
    // Only its own learner takes it down.
    expect((await call("DELETE", ravi.token, `${S}/problems/list-total/solutions/${listed.id}`)).statusCode).toBe(404);

    // Staff: every listed one, then hide it (audited) and show it again.
    expect((await ok("GET", owner, `/practice-admin/solutions?problem=list-total`)).solutions).toEqual([
      { id: listed.id, problem: "list-total", learner: "Asha", language: "cpp", source: "int main() { /* asha */ }", createdAt: listed.createdAt, hiddenAt: null, hiddenBy: null },
    ]);
    // Its id is also its open share link, which names the author as the peer list does.
    expect(await ok("GET", null, `${S}/shares/${listed.id}`)).toMatchObject({ author: "Learner", source: "int main() { /* asha */ }" });
    await ok("PUT", asha.token, `${S}/profile`, { username: "asha_codes", public: true }, 200);
    expect((await ok("GET", ravi.token, `${S}/problems/list-total/solutions`)).solutions[0].author).toBe("asha_codes");
    expect((await ok("GET", null, `${S}/shares/${listed.id}`)).author).toBe("asha_codes");
    expect((await call("PUT", owner, `/practice-admin/solutions/${listed.id}`, { hidden: true, reason: "short" })).statusCode).toBe(400);
    expect(await ok("PUT", owner, `/practice-admin/solutions/${listed.id}`, { hidden: true, reason: "Copied from a public site." }, 200)).toMatchObject({ id: listed.id, hiddenBy: "Ravi Kumar" });
    expect((await ok("GET", ravi.token, `${S}/problems/list-total/solutions`)).solutions).toEqual([]);
    // Hidden by staff: its link opens nothing either.
    expect((await call("GET", null, `${S}/shares/${listed.id}`)).statusCode).toBe(404);
    expect((await ok("GET", owner, `/practice-admin/solutions?problem=${total.id}`)).solutions).toHaveLength(1);
    await db.exec("RESET ROLE");
    const audit = await db.query<{ action: string; target: string; detail: unknown }>(`SELECT action, target, detail FROM audit_log WHERE action LIKE 'prep.solution_%' ORDER BY at`);
    await db.exec("SET ROLE parikshaa_app");
    expect(audit.rows).toEqual([{ action: "prep.solution_hidden", target: listed.id, detail: { reason: "Copied from a public site." } }]);
    await ok("PUT", owner, `/practice-admin/solutions/${listed.id}`, { hidden: false }, 200);
    expect((await ok("GET", ravi.token, `${S}/problems/list-total/solutions`)).solutions).toHaveLength(1);
    expect((await call("GET", null, `${S}/shares/${listed.id}`)).statusCode).toBe(200);

    expect(await ok("DELETE", asha.token, `${S}/problems/list-total/solutions/${listed.id}`, undefined, 204)).toBeNull();
    expect((await ok("GET", ravi.token, `${S}/problems/list-total/solutions`)).solutions).toEqual([]);
  });

  it("stay hidden when their learner takes them down and lists them again, until staff show them", async () => {
    await setConfig({ peerSolutions: "on" });
    const asha = await signUp("Asha", "asha@example.com");
    const ravi = await signUp("Ravi", "ravi@example.com");
    await submit(ravi.id, total.id, "passed");
    const [first, again] = [await submit(asha.id, total.id, "passed", "int main() { /* asha */ }"), await submit(asha.id, total.id, "passed", "int main() { /* asha */ }")];
    const url = `${S}/problems/list-total/solutions`;
    const shown = async () => (await ok("GET", ravi.token, url)).solutions.length;
    const list = async (submissionId: string) => (await ok("POST", asha.token, url, { submissionId })).id as string;
    const hide = (id: string, hidden: boolean) => ok("PUT", owner, `/practice-admin/solutions/${id}`, { hidden, ...(hidden ? { reason: "Copied from a public site." } : {}) }, 200);

    const one = await list(first.id);
    await hide(one, true);
    // The same code from another submission of it.
    await list(again.id);
    expect(await shown()).toBe(0);
    // Taken down here or among their shares, it is gone for its learner, and its link with it.
    await ok("DELETE", asha.token, `${url}/${one}`, undefined, 204);
    expect((await call("GET", null, `${S}/shares/${one}`)).statusCode).toBe(404);
    const two = await list(first.id);
    expect(two).not.toBe(one);
    expect(await shown()).toBe(0);
    await hide(two, false);
    expect(await shown()).toBe(1);
    await ok("DELETE", asha.token, `${url}/${two}`, undefined, 204);
  });

  it("are refused while a contest that includes the problem runs, and past the day's share limit", async () => {
    expect(SHARES_PER_DAY).toBe(PREP_SHARES_PER_DAY);
    await setConfig({ peerSolutions: "on" });
    const asha = await signUp("Asha", "asha@example.com");
    const first = await submit(asha.id, total.id, "passed");
    for (let i = 0; i < SHARES_PER_DAY; i++) await ok("POST", asha.token, `${S}/problems/pair-sums/share`, { language: "cpp", source: `// ${i}` }, 201);
    expect((await call("POST", asha.token, `${S}/problems/list-total/solutions`, { submissionId: first.id })).statusCode).toBe(429);
    clock += 86_400_000 + 1;
    await ok("POST", owner, "/practice-admin/contests", { title: "Weekly", description: "", startsAt: new Date(clock - 60_000).toISOString(), endsAt: new Date(clock + 3_600_000).toISOString(), problemIds: [total.id] });
    expect((await call("POST", asha.token, `${S}/problems/list-total/solutions`, { submissionId: first.id })).json()).toMatchObject({ error: "contest_running" });
    expect((await call("GET", asha.token, `${S}/problems/list-total/solutions`)).json()).toMatchObject({ error: "editorial_locked" });
  });
});
