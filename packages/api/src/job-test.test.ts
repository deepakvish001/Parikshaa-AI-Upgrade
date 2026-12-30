import Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LibraryStore, pgliteExecutor } from "@parikshaa/store";
import { fakeModel } from "./fake-model.js";
import { builtInLibrary } from "./library-content.js";
import { FAMILIES, MINUTES, ROLES } from "./roles.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/** A test from a job: a role from the library, or a job description read by the model, built from the bank. */

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let invigilator: string;
let model: ReturnType<typeof fakeModel>;

const call = (method: "GET" | "POST", url: string, token: string, payload?: object) =>
  app.inject({ method, url, headers: bearer(token), ...(payload === undefined ? {} : { payload }) });

const mcq = (stem: string, topic: string, difficulty: "easy" | "medium" | "hard", tags: string[] = [], maxScore = 1) => ({
  question: { kind: "mcq", stem, maxScore, rubric: [], options: ["A", "B", "C", "D"], correctIndex: 0 },
  topic,
  difficulty,
  tags,
});

beforeEach(async () => {
  db = await freshDatabase();
  model = fakeModel({ latencyMs: 0 });
  const wiring = await wire(pgliteExecutor(db), { client: model.client });
  app = wiring.app;
  const org = await addOrganisation(wiring.identity, "org-a", "Acme Hiring");
  await addStaff(wiring.identity, org, "hr@acme.test", "owner");
  await addStaff(wiring.identity, org, "watch@acme.test", "invigilator");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "hr@acme.test");
  invigilator = await signIn(app, "watch@acme.test");

  const drafts = [
    ...Array.from({ length: 30 }, (_, i) => mcq(`Percentages ${i}`, "Quantitative aptitude", i % 3 === 0 ? "easy" : "medium")),
    ...Array.from({ length: 5 }, (_, i) => mcq(`Series ${i}`, "Puzzles", "medium", ["logical reasoning"])),
    ...Array.from({ length: 20 }, (_, i) => mcq(`Collections ${i}`, "Java", i < 10 ? "hard" : "easy")),
    mcq("Heavy Java question", "Java", "hard", [], 5),
    ...Array.from({ length: 8 }, (_, i) => mcq(`Kafka topics ${i}`, "Messaging", "medium", ["kafka"])),
    // "cost" must not feed the OS section: keywords match whole words.
    mcq("Cost of living", "Cost accounting", "easy"),
  ];
  for (const draft of drafts) expect((await call("POST", "/bank", owner, draft)).statusCode).toBe(201);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the role library", () => {
  it("lists every role with its sections, time and qualifying mark", async () => {
    const roles = (await call("GET", "/job-tests/roles", owner)).json().roles;
    expect(roles.map((r: { id: string }) => r.id)).toEqual(ROLES.map((r) => r.id));
    expect(roles).toHaveLength(60);
    expect(roles.find((r: { id: string }) => r.id === "fresher-aptitude")).toMatchObject({ minutes: 75, cutoffPercent: 60 });
    expect((await call("GET", "/job-tests/roles", invigilator)).statusCode).toBe(403);
  });

  it("holds sixty tech roles, each family filled, every role a sound paper", () => {
    expect(new Set(ROLES.map((r) => r.id)).size).toBe(60);
    for (const family of FAMILIES) expect(ROLES.filter((r) => r.family === family).length, family).toBeGreaterThanOrEqual(5);
    // Tech only (docs/LAUNCH-PLAN.md §1): the non-tech support test is gone.
    expect(ROLES.find((r) => r.id === "support-bpo")).toBeUndefined();
    for (const r of ROLES) {
      expect(r.id, r.id).toMatch(/^[a-z0-9-]+$/);
      expect(new Set(r.sections.map((s) => s.id)).size, r.id).toBe(r.sections.length);
      expect(r.cutoffPercent, r.id).toBeGreaterThanOrEqual(50);
      for (const s of r.sections) {
        expect(s.count, `${r.id}/${s.id}`).toBeGreaterThan(0);
        expect(s.keywords.length, `${r.id}/${s.id}`).toBeGreaterThan(0);
        for (const k of s.keywords) expect(k, `${r.id}/${s.id}`).toBe(k.trim().toLowerCase());
      }
      const minutes = r.sections.reduce((sum, s) => sum + s.count * Math.min(...s.kinds.map((k) => MINUTES[k])), 0);
      expect(minutes, r.id).toBeGreaterThanOrEqual(20);
      expect(minutes, r.id).toBeLessThanOrEqual(120);
    }
  });

  it("drafts every role without a model", async () => {
    for (const r of ROLES) {
      const res = await call("POST", "/job-tests/draft", owner, { roleId: r.id });
      expect(res.statusCode, r.id).toBe(200);
      expect(res.json()).toMatchObject({ roleId: r.id, source: "role", title: `${r.title} — online test` });
    }
  });
});

describe("the bank by pages", () => {
  it("gives each question once, says how many match, and filters by kind and whose", async () => {
    const page = async (query: string) => (await call("GET", `/bank?${query}`, owner)).json();
    const first = await page("limit=40");
    expect(first).toMatchObject({ total: 65 });
    const second = await page("limit=40&offset=40");
    expect(new Set([...first.questions, ...second.questions].map((q: { id: string }) => q.id)).size).toBe(65);
    expect(await page("limit=40&kind=code")).toMatchObject({ total: 0, questions: [] });
    expect((await page("whose=yours")).total).toBe(65);
    expect((await page("whose=library")).total).toBe(0);
    expect((await call("GET", "/bank?limit=1001", owner)).statusCode).toBe(400);
  });
});

describe("a draft from a role", () => {
  it("fills each section from the bank, says where it is short, and asks no model", async () => {
    const draft = (await call("POST", "/job-tests/draft", owner, { roleId: "fresher-aptitude" })).json();
    expect(draft).toMatchObject({ roleId: "fresher-aptitude", source: "role", seniority: "fresher", cutoffPercent: 60, title: "Fresher aptitude (mass hiring) — online test" });
    const [aptitude, reasoning, verbal] = draft.sections;
    expect(aptitude).toMatchObject({ id: "aptitude", wanted: 20, pick: 20 });
    expect(aptitude.pool).toHaveLength(30);
    // Freshers get medium questions first.
    expect(aptitude.pool[0].difficulty).toBe("medium");
    expect(reasoning).toMatchObject({ wanted: 15, pick: 5 });
    expect(verbal).toMatchObject({ wanted: 15, pick: 0, pool: [] });
    expect(draft.notes.join(" ")).toMatch(/Logical reasoning: 5 of the 15/);
    expect(draft.notes.join(" ")).toMatch(/Verbal ability: the bank has no objective questions/);
  });

  it("keeps a pool to one mark value, and keeps words whole", async () => {
    const draft = (await call("POST", "/job-tests/draft", owner, { roleId: "java-developer", seniority: "senior" })).json();
    const java = draft.sections.find((s: { id: string }) => s.id === "java");
    expect(java.pool).toHaveLength(20);
    expect(java.pool.every((q: { maxScore: number }) => q.maxScore === 1)).toBe(true);
    expect(java.pool[0].difficulty).toBe("hard");
    const campus = (await call("POST", "/job-tests/draft", owner, { roleId: "campus-software" })).json();
    expect(campus.sections.find((s: { id: string }) => s.id === "cs").pool).toEqual([]);
  });

  it("refuses without a role or a description", async () => {
    expect((await call("POST", "/job-tests/draft", owner, {})).statusCode).toBe(404);
    expect((await call("POST", "/job-tests/draft", owner, { roleId: "astronaut" })).statusCode).toBe(404);
  });
});

describe("a draft from a job description", () => {
  it("says that AI is not set up, or did not answer this time, and never the provider's own words", async () => {
    const parse = vi.spyOn(model.client.messages, "parse");
    const failing = async (error: Error) => {
      parse.mockRejectedValueOnce(error);
      const res = await call("POST", "/job-tests/draft", owner, { description: "Java developers with Kafka." });
      return [res.statusCode, res.json()] as const;
    };
    const refusal = (status: number, message: string) => Anthropic.APIError.generate(status, { type: "error", error: { type: "error", message } }, message, new Headers());
    const notSetUp = [503, { error: "ai_not_configured", message: "AI is not set up on this server yet, so nothing was read or written by it. You can do this part yourself" }];
    expect(await failing(refusal(401, "invalid x-api-key"))).toEqual(notSetUp);
    expect(await failing(refusal(400, "Your credit balance is too low to access the Anthropic API"))).toEqual(notSetUp);
    expect(await failing(new Anthropic.AnthropicError("Could not resolve authentication method. Expected either apiKey or authToken to be set."))).toEqual(notSetUp);
    const noAnswer = [503, { error: "ai_unavailable", message: "The AI did not answer just now. Try again in a minute, or do this part yourself" }];
    for (const error of [refusal(529, "Overloaded"), refusal(429, "Rate limited"), new Anthropic.APIConnectionError({ message: "Connection error." })]) expect(await failing(error)).toEqual(noAnswer);
    // A request the model could not read is a fault of ours, and is not blamed on the AI.
    expect(await failing(refusal(400, "max_tokens: too large"))).toEqual([500, { error: "internal_error" }]);
  });

  it("reads the role, seniority and extra skills, and adds a section for them", async () => {
    const draft = (await call("POST", "/job-tests/draft", owner, { description: "We are hiring Java developers with 2 years of Kafka and event streaming." })).json();
    expect(draft).toMatchObject({ source: "model", roleId: "java-developer", seniority: "junior", title: "Java Developer — online test", skills: ["Apache Kafka", "Core Java"] });
    const extra = draft.sections.find((s: { id: string }) => s.id === "job");
    expect(extra).toMatchObject({ title: "Skills from the job", wanted: 6, pick: 6 });
    expect(extra.keywords).toEqual(["kafka", "event streaming"]);
    expect(extra.pool).toHaveLength(8);
    // Core Java is already the role's own section, so no second one.
    expect(draft.sections.filter((s: { id: string }) => s.id === "job")).toHaveLength(1);
    const usage = (await call("GET", "/usage", owner)).json();
    expect(JSON.stringify(usage)).toContain("author");
  });

  it("lets the recruiter override the role and seniority the model chose", async () => {
    const draft = (await call("POST", "/job-tests/draft", owner, { description: "Freshers for our service desk.", roleId: "fresher-aptitude", seniority: "fresher" })).json();
    expect(draft).toMatchObject({ roleId: "fresher-aptitude", seniority: "fresher", source: "model" });
  });
});

describe("saving a draft", () => {
  it("makes an ordinary exam, each section a pool", async () => {
    const draft = (await call("POST", "/job-tests/draft", owner, { roleId: "fresher-aptitude" })).json();
    const saved = await call("POST", "/job-tests", owner, {
      title: draft.title,
      durationMinutes: draft.durationMinutes,
      cutoffPercent: draft.cutoffPercent,
      sections: draft.sections.map((s: { title: string; pool: { id: string }[]; pick: number }) => ({ title: s.title, questionIds: s.pool.map((q) => q.id), pick: Math.max(1, s.pick) })),
    });
    expect(saved.statusCode).toBe(201);
    const { examId, questions } = saved.json();
    expect(examId).toMatch(/^fresher-aptitude-mass-hiring-online-test-/);
    expect(questions).toBe(25);
    const exam = (await call("GET", `/exams/${examId}`, owner)).json();
    expect(exam.sections.map((s: { title: string; pick: number; pool: unknown[] }) => [s.title, s.pick, s.pool.length])).toEqual([
      ["Quantitative aptitude", 20, 30],
      ["Logical reasoning", 5, 5],
    ]);
    expect(exam.policy).toMatchObject({ durationMs: draft.durationMinutes * 60_000, cutoff: { percent: 60 } });
  });

  it("refuses questions that are not in the bank, and a question twice", async () => {
    const draft = (await call("POST", "/job-tests/draft", owner, { roleId: "fresher-aptitude" })).json();
    const id = draft.sections[0].pool[0].id;
    expect((await call("POST", "/job-tests", owner, { title: "T", durationMinutes: 30, sections: [{ title: "A", questionIds: ["nope"], pick: 1 }] })).statusCode).toBe(404);
    expect((await call("POST", "/job-tests", owner, { title: "T", durationMinutes: 30, sections: [{ title: "A", questionIds: [id], pick: 1 }, { title: "B", questionIds: [id], pick: 1 }] })).statusCode).toBe(409);
    expect((await call("POST", "/job-tests", owner, { title: "T", durationMinutes: 30, sections: [{ title: "A", questionIds: [], pick: 1 }] })).statusCode).toBe(409);
  });
});

describe("what the bank has used, and what it lacks (H6)", () => {
  const saveFrom = async (section: { title: string; pool: { id: string }[] }, ids: string[], pick: number) =>
    (await call("POST", "/job-tests", owner, { title: "Earlier test", durationMinutes: 30, sections: [{ title: section.title, questionIds: ids, pick }] })).json().examId as string;

  it("draws the least used first, within the difficulty that suits the job", async () => {
    const before = (await call("POST", "/job-tests/draft", owner, { roleId: "fresher-aptitude" })).json().sections[0];
    const used = before.pool.slice(0, 5).map((q: { id: string }) => q.id);
    const examId = await saveFrom(before, used.slice(0, 3), 3);
    await saveFrom(before, used, 5);
    expect((await call("POST", `/exams/${examId}/attempts`, owner, { candidateId: "cand-1" })).statusCode).toBe(201);

    const after = (await call("POST", "/job-tests/draft", owner, { roleId: "fresher-aptitude" })).json().sections[0];
    const medium = after.pool.filter((q: { difficulty: string }) => q.difficulty === "medium").map((q: { id: string }) => q.id);
    // Still medium before easy; the two in one test after the unused, the three someone was given last of all.
    expect(after.pool.slice(0, medium.length).map((q: { id: string }) => q.id)).toEqual(medium);
    expect(new Set(medium.slice(-3))).toEqual(new Set(used.slice(0, 3)));
    expect(new Set(medium.slice(-5, -3))).toEqual(new Set(used.slice(3)));
    const bank = (await call("GET", "/bank", owner)).json().questions;
    expect(bank.find((q: { id: string }) => q.id === used[0])).toMatchObject({ uses: 2, seen: 1, lastUsedAt: expect.any(String) });
    expect(bank.find((q: { id: string }) => q.id === used[4])).toMatchObject({ uses: 1, seen: 0 });
  });

  it("offers what fits from the Parikshaa Library, and drafts again without asking the model twice", async () => {
    await db.exec("RESET ROLE");
    await new LibraryStore(pgliteExecutor(db)).upsert(builtInLibrary());
    await db.exec("SET ROLE parikshaa_app");
    let asked = 0;
    const parse = model.client.messages.parse.bind(model.client.messages);
    model.client.messages.parse = ((...args: Parameters<typeof parse>) => (asked++, parse(...args))) as typeof parse;
    const first = (await call("POST", "/job-tests/draft", owner, { description: "Java developers with Kafka.", roleId: "campus-software" })).json();
    const cs = first.sections.find((s: { id: string }) => s.id === "cs");
    expect(cs.pool).toEqual([]);
    expect(cs.short).toMatchObject({ missing: cs.wanted, marks: 1 });
    expect(cs.short.library.length).toBeGreaterThan(0);
    expect(first.notes.join(" ")).toMatch(/the Parikshaa Library has \d+ that fits?\. Take/);
    // A section the bank fills is offered nothing.
    expect(first.sections.filter((s: { pool: unknown[]; wanted: number }) => s.pool.length >= s.wanted).every((s: { short: unknown }) => s.short === null)).toBe(true);

    expect((await call("POST", "/library/take", owner, { ids: cs.short.library })).json()).toMatchObject({ added: cs.short.library.length });
    const job = first.sections.find((s: { id: string }) => s.id === "job");
    const again = (await call("POST", "/job-tests/draft", owner, { roleId: first.roleId, seniority: first.seniority, read: { title: first.title, skills: first.skills, keywords: job.keywords } })).json();
    expect(asked).toBe(1);
    expect(again).toMatchObject({ source: "model", title: first.title, skills: first.skills });
    expect(again.sections.find((s: { id: string }) => s.id === "job").pool).toEqual(job.pool);
    const filled = again.sections.find((s: { id: string }) => s.id === "cs");
    expect(filled.pool.map((q: { id: string }) => q.id).length).toBe(cs.short.library.length);
    // Taken once: not offered again.
    for (const id of filled.short?.library ?? []) expect(cs.short.library).not.toContain(id);
  });

  it("finds a question filed with a hyphen under a role's words without one", async () => {
    const id = (await call("POST", "/bank", owner, mcq("What does an interface promise?", "Object-Oriented Programming", "medium"))).json().id;
    const java = (await call("POST", "/job-tests/draft", owner, { roleId: "java-developer" })).json().sections[0];
    expect(java.keywords).toContain("object oriented");
    expect(java.pool.map((q: { id: string }) => q.id)).toContain(id);
  });

  it("rests a question once enough people have seen it: in the next draft, and in the test being sat", async () => {
    const draftWith = async (restAfter: number | null) => (await call("POST", "/job-tests/draft", owner, { roleId: "fresher-aptitude", restAfter })).json();
    const reasoning = (d: { sections: { id: string; pool: { id: string }[]; pick: number; short: unknown }[] }) => d.sections[1]!;
    const first = await draftWith(2);
    expect(first).toMatchObject({ restAfter: 2 });
    const ids = reasoning(first).pool.map((q) => q.id);
    expect(ids).toHaveLength(5);
    const made = await call("POST", "/job-tests", owner, { title: "Resting", durationMinutes: 30, restAfter: 2, sections: [{ title: "Reasoning", questionIds: ids, pick: 2 }] });
    const examId = made.json().examId as string;
    expect((await call("GET", `/exams/${examId}`, owner)).json().policy.restAfter).toBe(2);
    const seen = async () => new Map<string, number>((await call("GET", "/bank", owner)).json().questions.map((q: { id: string; seen: number }) => [q.id, q.seen]));
    // Five questions, two a person. A last one awake is always drawn, with one at rest beside it: after six people all rest.
    for (let i = 0; i < 6; i++) expect((await call("POST", `/exams/${examId}/attempts`, owner, { candidateId: `c-${i}` })).statusCode).toBe(201);
    const counts = await seen();
    expect(ids.every((id) => counts.get(id)! >= 2)).toBe(true);
    expect(ids.reduce((n, id) => n + counts.get(id)!, 0)).toBe(12);
    expect((await call("GET", `/exams/${examId}/resting`, owner)).json()).toEqual({ after: 2, sections: [{ id: "s1", pick: 2, pool: 5, resting: 5 }] });
    expect((await call("POST", `/exams/${examId}/attempts`, owner, { candidateId: "c-7" })).statusCode).toBe(201);
    const after = await seen();
    expect(ids.reduce((n, id) => n + after.get(id)!, 0)).toBe(14);

    const next = await draftWith(2);
    expect(reasoning(next)).toMatchObject({ pool: [], pick: 0, short: { missing: 15 } });
    expect(next.notes.join(" ")).toContain("5 questions are left out to rest: 2 people or more have seen them.");
    expect(reasoning(await draftWith(null)).pool).toHaveLength(5);
  });
});
