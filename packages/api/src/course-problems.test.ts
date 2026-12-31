import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Practice from 1 to the last: the course's numbers, worked out in the database as `parikshaa_app`, over the list's own route. */

const S = "/practice/nit-practice";
let db: PGlite;
let app: FastifyInstance;
let owner: string;
let clock = Date.parse("2027-01-04T04:00:00Z");
const problems: Record<string, { id: string; slug: string }> = {};
const lessons: Record<string, { id: string }> = {};

type Method = "GET" | "POST" | "PUT";
async function ok<T = any>(method: Method, token: string | null, url: string, payload?: object): Promise<T> {
  const res = await app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.json() as T;
}
interface Listed {
  readonly problems: readonly { readonly title: string; readonly slug: string; readonly no?: number; readonly module?: number }[];
  readonly course?: { readonly track: string; readonly total: number; readonly modules: readonly { readonly title: string; readonly stage: string | null; readonly lang: string }[] };
  readonly start?: object;
}
const list = (query = "") => ok<Listed>("GET", null, `${S}/problems${query}`);
const numbers = (l: Listed) => Object.fromEntries(l.problems.filter((p) => p.no !== undefined).map((p) => [Object.keys(problems).find((k) => problems[k]!.slug === p.slug), p.no]));

const item = (key: string) => (key in lessons ? { lessonId: lessons[key]!.id } : { problemId: problems[key]!.id });
const module = (title: string, ...items: string[]) => ({ title, items: items.map(item) });

beforeEach(async () => {
  clock = Date.parse("2027-01-04T04:00:00Z");
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
  app = wired.app;
  const org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  for (const key of ["a", "b", "c", "d", "elsewhere", "quiz"]) {
    const question =
      key === "quiz"
        ? { kind: "mcq", stem: "Quiz", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 }
        : { kind: "code", stem: `Problem ${key}`, maxScore: 10, rubric: [], language: "cpp", languages: ["cpp"], tests: [{ id: "t", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "h", input: "2", expected: "2", hidden: true, weight: 1 }] };
    const q = await ok("POST", owner, "/bank", { question, difficulty: "easy" });
    problems[key] = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id });
  }
  // Two chapters of the curriculum (S0 and S1), and a lesson that is none.
  for (const slug of ["hello-world-in-studio", "for-loop", "extra-reading"]) lessons[slug] = await ok("POST", owner, "/practice-admin/lessons", { slug, title: slug, body: "Text.", estMinutes: 5, published: true });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

const track = (modules: object[]) => ({ slug: "dsa-cp", title: "DSA", description: "", published: true, modules });

describe("the course's order", () => {
  it("numbers its code problems by stage, module and place, each once, and leaves the rest without a number", async () => {
    // The later stage is first in the track, and a module of no stage before both: the curriculum's order wins.
    await ok("POST", owner, "/practice-admin/tracks", track([module("Extra", "extra-reading", "d", "a"), module("Loops", "for-loop", "c", "quiz", "b"), module("First program", "hello-world-in-studio", "a")]));
    const all = await list();
    expect(numbers(all)).toEqual({ a: 1, c: 2, b: 3, d: 4 });
    expect(all.problems).toHaveLength(6);
    expect(all.course).toEqual({
      track: "dsa-cp",
      total: 4,
      modules: [
        { title: "First program", stage: "Getting started: from zero to your first program", lang: "en" },
        { title: "Loops", stage: "Foundations 1: variables, input, decisions and loops", lang: "en" },
        { title: "Extra", stage: null, lang: "en" },
      ],
    });
    expect(all.problems.find((p) => p.no === 2)!.module).toBe(1);
    // The stage in the reading language; the module has no title in it, so its own, and says so.
    expect((await list("?textLang=hi-Latn")).course!.modules[0]).toEqual({ title: "First program", stage: "Shuruaat: zero se pehla program", lang: "en" });
  });

  it("puts a module whose lessons are not written yet where the curriculum has its title", async () => {
    await ok("POST", owner, "/practice-admin/tracks", track([module("Contest craft", "d"), module("Binary trees", "c"), module("Extra", "extra-reading", "elsewhere"), module("Loops", "for-loop", "b")]));
    const all = await list();
    expect(numbers(all)).toEqual({ b: 1, c: 2, d: 3, elsewhere: 4 });
    // "Contest craft" is S9's module; S12's is called so in Hinglish only.
    expect(all.course!.modules.map((m) => [m.title, m.stage])).toEqual([
      ["Loops", "Foundations 1: variables, input, decisions and loops"],
      ["Binary trees", "DSA 3: trees, BST, trie and graphs"],
      ["Contest craft", "CP 1: Pupil to Specialist (CF 1300-1600)"],
      ["Extra", null],
    ]);
  });

  it("takes a new module in at its place at once, and gives no number to a hidden problem", async () => {
    const made = await ok("POST", owner, "/practice-admin/tracks", track([module("Loops", "for-loop", "c", "b")]));
    expect(numbers(await list())).toEqual({ c: 1, b: 2 });
    await ok("PUT", owner, `/practice-admin/tracks/${made.id}`, track([module("Loops", "for-loop", "c", "b"), module("First program", "hello-world-in-studio", "a")]));
    expect(numbers(await list())).toEqual({ a: 1, c: 2, b: 3 });
    await ok("PUT", owner, `/practice-admin/tracks/${made.id}`, { ...track([module("Loops", "for-loop", "c", "b")]), published: false });
    expect((await list()).course).toBeUndefined();
  });

  it("is absent on a site without the course, and while staff keep it off", async () => {
    expect(await list()).toMatchObject({ problems: { length: 6 } });
    expect((await list()).course).toBeUndefined();
    await ok("POST", owner, "/practice-admin/tracks", track([module("Loops", "for-loop", "c")]));
    expect((await list()).course!.total).toBe(1);
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, courseOrder: false } }, version: 0 });
    clock += 31_000;
    const off = await list();
    expect(off.course).toBeUndefined();
    expect(off.problems.every((p) => p.no === undefined)).toBe(true);
  });

  it("comes in pieces: its start with the totals, then the code, the SQL ones and the questions, each alone", async () => {
    const slugs = async (query: string) => (await list(query)).problems.map((p) => p.slug);
    await ok("POST", owner, "/practice-admin/tracks", track([module("Loops", "for-loop", "c", "b")]));
    const whole = await list("?family=dsa");
    const quiz = problems["quiz"]!.slug;
    const start = await list("?family=dsa&part=start");
    // As the page lists them: the course's first, then the rest in the site's order.
    const rest = whole.problems.filter((p) => p.no === undefined && p.slug !== quiz);
    expect(start.problems).toEqual([...["c", "b"].map((key) => whole.problems.find((p) => p.slug === problems[key]!.slug)), ...rest]);
    expect(start.course).toEqual(whole.course);
    expect(start.start).toEqual({ total: 5, numbered: 2, topics: [], allTopics: 0, languages: ["cpp"] });
    expect(whole.start).toBeUndefined();
    expect(await list("?family=dsa&part=code")).toEqual({ ...whole, problems: whole.problems.filter((p) => p.slug !== quiz) });
    expect(await slugs("?family=dsa&part=sql")).toEqual([]);
    expect(await slugs("?family=dsa&part=questions")).toEqual([quiz]);
    expect((await list("?family=ml&part=start")).start).toMatchObject({ total: 0, numbered: 0 });
    expect((await app.inject({ method: "GET", url: `${S}/problems?part=half` })).statusCode).toBe(400);
  });
});
