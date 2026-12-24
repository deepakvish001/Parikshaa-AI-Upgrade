import { createHash } from "node:crypto";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, orgId, questionId, type McqQuestion } from "@parikshaa/core";
import { ContentMediaStore, pgliteExecutor, PracticeStore, PrepStore, VisualStore, type IdentityStore, type MediaUseInput, type ProblemTextOverlay, type SqlExecutor, type VisualInput } from "@parikshaa/store";
import { LearnMedia } from "./content-view.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Markers and pictures on the learner routes (plan D9's last step and P23; F3 §3.5–3.6 with F3-A1, A2, A5, A6, A13;
 * lane 3B of STAGING-FINISH), through the HTTP API as `parikshaa_app`, so row-level security and 0082's two functions
 * are live:
 *
 * - without `embeds=1` no answer holds a `[[visual:…]]` or `[[img:…]]`, in either language and behind every lock;
 * - with it, a marker stays for each visual and picture listed, and every other one is its alt;
 * - a page lists a picture only behind the lock of its text: a statement's with the problem (open while the problem is
 *   published, signed through a contest), an editorial's with the editorial, a lesson's (and its quiz's) signed with
 *   the lesson; never a hidden or premium one;
 * - an MCQ's figures under its stem (`images[]`, uses `stem-<n>`, no marker) are listed with the same locks;
 * - the open route serves only what `content_media_open` lets, with the CDN headers (here with a CDN purge set up); the
 *   signed one only what its page signed; every refusal is the same 404, kept by nobody;
 * - unpublishing a problem empties the CDN's copies of its pictures.
 *
 * The rows are written as publishing writes them (visual-store.ts `replaceFor`, media-store.ts `replaceUses`): the
 * projection lane 3A builds.
 */

const ORG = orgId("org-a");
const L = "/practice/learn";
const PASSWORD = "a long enough password";
const MARKER = /\[\[(visual|img):/;

const fifo: McqQuestion = {
  id: questionId("q-fifo"),
  kind: "mcq",
  stem: "Which one is first in, first out?\n\n[[img:queue-fig]]\n\n[[img:paid-fig]]",
  maxScore: 1,
  rubric: [],
  options: ["Stack [[img:stack-fig]]", "Queue"],
  correctIndex: 1,
};
const EDITORIAL = "A queue keeps its order.\n\n[[visual:walk]]\n\n[[img:walk-fig]]\n\nA dry run inside text, [[visual:walk]], is its alt.";
const FIFO_HG: ProblemTextOverlay = {
  title: "FIFO kaun",
  stem: "Pehle aaya, pehle gaya: kaun?\n\n[[img:queue-fig]]\n\n[[img:paid-fig]]",
  options: ["Stack [[img:stack-fig]]", "Queue (line)"],
  editorial: "Queue order rakhta hai.\n\n[[visual:walk]]\n\n[[img:walk-fig]]",
  hint: "",
};
const quizQ: McqQuestion = { id: questionId("q-quiz"), kind: "mcq", stem: "Pick the queue.\n\n[[img:quiz-fig]]", maxScore: 1, rubric: [], options: ["Stack", "Queue"], correctIndex: 1 };

const visual = (key: string, lockedWith: "editorial" | "lesson"): VisualInput => {
  const doc = { schema: "parikshaa.visual/frames@1", label: key, frames: [{ step: "start", caption: { en: `${key} starts` } }] };
  return {
    key,
    kind: "dry-run",
    source: lockedWith === "lesson" ? "authored" : "trace",
    lockedWith,
    alt: { en: `The dry run of ${key}.`, "hi-Latn": `${key} ka dry run.` },
    size: { w: 640, h: 360 },
    doc,
    hash: createHash("sha256").update(key).digest("hex"),
    bytes: JSON.stringify(doc).length,
    frames: 1,
  };
};

/** A picture as the encoder would keep it: these bytes, and an 800 px copy when `small`. */
const picture = (name: string, small = false) => ({
  large: { width: small ? 1600 : 400, height: small ? 900 : 300, bytes: Buffer.from(`${name} at its full size`) },
  small: small ? { width: 800, height: 450, bytes: Buffer.from(`${name} at 800 px`) } : null,
});
const sha = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const PICTURES = { statement: picture("statement", true), option: picture("option"), editorial: picture("editorial"), paid: picture("paid"), lesson: picture("lesson"), quiz: picture("quiz"), figure: picture("figure") };
const SHA = Object.fromEntries(Object.entries(PICTURES).map(([k, p]) => [k, sha(p.large.bytes)])) as Record<keyof typeof PICTURES, string>;
const SMALL_SHA = sha(PICTURES.statement.small!.bytes);
/** An MCQ with a figure under its stem (`images[]`, as publishing fills `question.images`), named by no marker. */
const FIGURE_ALT = "People waiting in a line at a counter";
const figureQ: McqQuestion = {
  id: questionId("q-figure"),
  kind: "mcq",
  stem: "Which one does the picture show?",
  maxScore: 1,
  rubric: [],
  options: ["A stack", "A queue"],
  correctIndex: 1,
  images: [{ media: SHA.figure, alt: FIGURE_ALT }],
};
const BY = { id: "staff-1", name: "Asha Rao" };

const use = (key: string, of: keyof typeof PICTURES, lockedWith: MediaUseInput["lockedWith"], extra: Partial<MediaUseInput> = {}): MediaUseInput => ({
  key,
  sha256: SHA[of],
  lockedWith,
  tier: "public",
  alt: { en: `The ${key} picture`, "hi-Latn": `${key} ki tasveer` },
  ...extra,
});

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let owner: string;
let media: ContentMediaStore;
const ids: Record<string, string> = {};
/** What the CDN purge was asked to empty, call by call. */
let purged: string[][];

const get = (url: string, token: string | null = null, headers: Record<string, string> = {}) =>
  app.inject({ method: "GET", url, headers: { ...(token === null ? {} : bearer(token)), ...headers } });
async function json(url: string, token: string | null = null) {
  const res = await get(url, token);
  expect(res.statusCode, `${url}: ${res.payload}`).toBe(200);
  return res.json();
}
async function signUp(email: string) {
  const res = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: email.split("@")[0], email, password: PASSWORD } });
  expect(res.statusCode, res.payload).toBe(201);
  return res.json() as { token: string; learner: { id: string } };
}
async function answer(token: string, slug: string, option: string, contest?: string) {
  const res = await app.inject({ method: "POST", url: `${L}/problems/${slug}/submit`, headers: bearer(token), payload: { answer: option, ...(contest === undefined ? {} : { contest }) } });
  expect(res.statusCode, res.payload).toBe(200);
}
async function contest(title: string, startsInMinutes: number, minutes: number, problemIds: string[]) {
  const res = await app.inject({
    method: "POST",
    url: "/practice-admin/contests",
    headers: bearer(owner),
    payload: {
      title,
      description: "One problem.",
      startsAt: new Date(Date.now() + startsInMinutes * 60_000).toISOString(),
      endsAt: new Date(Date.now() + (startsInMinutes + minutes) * 60_000).toISOString(),
      problemIds,
    },
  });
  expect(res.statusCode, res.payload).toBe(201);
  return res.json().slug as string;
}
async function plus(body: object) {
  const res = await app.inject({ method: "PUT", url: "/practice-admin/plus", headers: bearer(owner), payload: body });
  expect(res.statusCode, res.payload).toBe(200);
}
/** A row's texts in other languages, put in place as publishing puts them. */
async function translate(table: "practice_problems" | "prep_lessons", slug: string, translations: object) {
  await db.exec(`RESET ROLE`);
  await pgliteExecutor(db).query(`UPDATE ${table} SET translations = $2::jsonb, updated_at = now() WHERE slug = $1`, [slug, JSON.stringify(translations)]);
  await db.exec(`SET ROLE parikshaa_app`);
}
async function sqlAsOwner(text: string, params: unknown[]) {
  await db.exec(`RESET ROLE`);
  try {
    return await pgliteExecutor(db).query<Record<string, unknown>>(text, params);
  } finally {
    await db.exec(`SET ROLE parikshaa_app`);
  }
}
const keysOf = (list: { key: string }[]) => list.map((m) => m.key);

beforeEach(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  let identity: IdentityStore;
  purged = [];
  // A CDN purge set up (plan O34), so the open route's answers are the CDN's to keep, and takedowns reach it.
  const learnMedia = LearnMedia.on(sql, { serverSecret: "s".repeat(40), purge: { purge: async (shas) => void purged.push([...shas]) } });
  ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, learnMedia }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
  expect(site.statusCode, site.payload).toBe(200);

  const practice = new PracticeStore(sql);
  const prep = new PrepStore(sql);
  const visuals = new VisualStore(sql);
  media = new ContentMediaStore(sql);
  const problem = async (slug: string, position: number, question: McqQuestion, editorial: string, published = true) =>
    (await practice.addProblem(ORG, { slug, title: slug, question, difficulty: "easy", tags: ["queues"], editorial, hint: "", fromBank: null, position, published })).id;
  ids.fifo = await problem("which-is-fifo", 1, fifo, EDITORIAL);
  ids.hidden = await problem("contest-only-fifo", 2, fifo, EDITORIAL, false);
  ids.quiz = await problem("quiz-fifo", 3, quizQ, "Because a queue keeps order: [[img:quiz-why]]");
  ids.figure = await problem("which-line", 4, figureQ, "");
  const queues = await prep.saveLesson(ORG, null, { slug: "queues", title: "Queues", body: "A queue.\n\n[[visual:line]]\n\n[[img:lesson-fig]]", videoUrl: "", estMinutes: 10, published: true });
  const heaps = await prep.saveLesson(ORG, null, { slug: "heaps", title: "Heaps", body: "A heap.\n\n[[visual:sift]]\n\n[[img:lesson-fig]]", videoUrl: "", estMinutes: 20, published: true });
  const figures = await prep.saveLesson(ORG, null, { slug: "figures", title: "Figures", body: "A quiz with a figure.", videoUrl: "", estMinutes: 5, published: true });
  ids.queues = queues!.id;
  ids.heaps = heaps!.id;
  ids.figures = figures!.id;
  await prep.setLessonQuiz(ORG, ids.queues, [ids.quiz]);
  await prep.setLessonQuiz(ORG, ids.figures, [ids.figure]);
  await prep.setLessonQuiz(ORG, ids.heaps, [ids.quiz]);
  await prep.saveTrack(ORG, null, {
    slug: "dsa",
    title: "DSA",
    description: "",
    position: 0,
    published: true,
    modules: [
      { title: "Basics", items: [{ lessonId: ids.queues }, { problemId: ids.fifo }, { lessonId: ids.figures }] },
      { title: "Heaps", items: [{ lessonId: ids.heaps }] },
    ],
  });
  await translate("practice_problems", "which-is-fifo", { "hi-Latn": FIFO_HG });
  await translate("prep_lessons", "queues", { "hi-Latn": { title: "Queues (Hinglish)", body: "Queue ek line hai.\n\n[[visual:line]]\n\n[[img:lesson-fig]]" } });
  await translate("prep_lessons", "heaps", { "hi-Latn": { title: "Heaps (Hinglish)", body: "Heap.\n\n[[visual:sift]]\n\n[[img:lesson-fig]]" } });

  for (const [key, p] of Object.entries(PICTURES)) {
    await media.add(ORG, { sourceSha256: sha(Buffer.from(`source of ${key}`)), pipeline: 1, ...p, name: `${key}.png`, by: BY }, null);
  }
  const statementUses = [
    use("queue-fig", "statement", "statement", { caption: { en: "First come, first served.", "hi-Latn": "Pehle aao, pehle pao." } }),
    use("paid-fig", "paid", "statement", { tier: "premium" }),
    use("stack-fig", "option", "statement"),
    use("walk-fig", "editorial", "editorial"),
  ];
  await media.replaceUses(sql, ORG, { kind: "problem", id: ids.fifo }, { slug: "which-is-fifo", version: 1 }, statementUses);
  await media.replaceUses(sql, ORG, { kind: "problem", id: ids.hidden }, { slug: "contest-only-fifo", version: 1 }, statementUses);
  // A lesson's quiz question takes the lesson's lock (F3-A2); its explanation's picture, the editorial's.
  await media.replaceUses(sql, ORG, { kind: "problem", id: ids.quiz }, { slug: "quiz-fifo", version: 1 }, [use("quiz-fig", "quiz", "lesson"), use("quiz-why", "editorial", "editorial")]);
  await media.replaceUses(sql, ORG, { kind: "lesson", id: ids.queues }, { slug: "queues", version: 1 }, [use("lesson-fig", "lesson", "lesson")]);
  // An MCQ's image is its stem's: key stem-1, no marker (3A's projection, F3 §3.4–3.5).
  await media.replaceUses(sql, ORG, { kind: "problem", id: ids.figure }, { slug: "which-line", version: 1 }, [use("stem-1", "figure", "statement")]);
  await media.replaceUses(sql, ORG, { kind: "lesson", id: ids.heaps }, { slug: "heaps", version: 1 }, [use("lesson-fig", "lesson", "lesson", { tier: "premium" })]);
  await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.fifo }, { slug: "which-is-fifo", version: 1 }, [visual("walk", "editorial")]);
  await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.hidden }, { slug: "contest-only-fifo", version: 1 }, [visual("walk", "editorial")]);
  await visuals.replaceFor(sql, ORG, { kind: "lesson", id: ids.queues }, { slug: "queues", version: 1 }, [visual("line", "lesson")]);
  await visuals.replaceFor(sql, ORG, { kind: "lesson", id: ids.heaps }, { slug: "heaps", version: 1 }, [visual("sift", "lesson")]);
  // Plus on, one free module: the Heaps lesson needs Plus.
  await plus({ plusEnabled: true, freeModules: 1 });
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("markers: alt text unless the reader draws them (embeds=1)", () => {
  it("never answers a raw marker without embeds, in either language, behind every lock", async () => {
    const asha = await signUp("asha@example.com");
    const ravi = await signUp("ravi@example.com");
    await answer(asha.token, "which-is-fifo", "1");
    const running = await contest("Weekly running", -10, 60, [ids.fifo!]);
    const over = await contest("Weekly over", -120, 60, [ids.hidden!]);
    await answer(asha.token, "contest-only-fifo", "1", over);
    const pages = [
      "/problems/which-is-fifo",
      `/problems/which-is-fifo?contest=${running}`,
      `/problems/contest-only-fifo?contest=${over}`,
      "/problems/quiz-fifo",
      "/lessons/queues",
      "/lessons/heaps",
    ];
    const seen = { editorials: 0, bodies: 0 };
    const check = async () => {
      for (const token of [null, ravi.token, asha.token]) {
        for (const page of pages) {
          for (const lang of ["", "textLang=en", "textLang=hi-Latn"]) {
            for (const embeds of ["", "embeds=0"]) {
              const query = [lang, embeds].filter((q) => q !== "").join("&");
              const url = `${L}${page}${query === "" ? "" : `${page.includes("?") ? "&" : "?"}${query}`}`;
              const res = await get(url, token);
              expect(res.statusCode, `${url}: ${res.payload}`).toBe(200);
              expect(res.payload, url).not.toMatch(MARKER);
              const body = res.json();
              if (typeof body.editorial === "string") seen.editorials++;
              if (typeof body.body === "string" && body.body !== "") seen.bodies++;
            }
          }
        }
      }
    };
    await check();
    // Plus off: every lesson is open, its markers too.
    await plus({ plusEnabled: false });
    await check();
    // The open editorials and lessons were there to check, not all shut.
    expect(seen.editorials).toBeGreaterThan(0);
    expect(seen.bodies).toBeGreaterThan(0);
    // A lesson quiz's answers: the right option and the explanation, each marker its alt.
    const quiz = await app.inject({ method: "POST", url: `${L}/lessons/queues/quiz`, headers: bearer(ravi.token), payload: { answers: { "quiz-fifo": "0" } } });
    expect(quiz.statusCode, quiz.payload).toBe(200);
    expect(quiz.payload).not.toMatch(MARKER);
    expect(quiz.json().results[0].explanation).toBe("Because a queue keeps order: The quiz-why picture");
  });

  it("puts each marker's alt in its place, in the language served, escaped", async () => {
    const asha = await signUp("asha@example.com");
    await answer(asha.token, "which-is-fifo", "1");
    const en = await json(`${L}/problems/which-is-fifo`, asha.token);
    expect(en.question.stem).toBe("Which one is first in, first out?\n\nThe queue-fig picture\n\nThe paid-fig picture");
    expect(en.question.options).toEqual(["Stack The stack-fig picture", "Queue"]);
    expect(en.editorial).toBe("A queue keeps its order.\n\nThe dry run of walk.\n\nThe walk-fig picture\n\nA dry run inside text, The dry run of walk., is its alt.");
    const hg = await json(`${L}/problems/which-is-fifo?textLang=hi-Latn`, asha.token);
    expect(hg.textLanguage).toBe("hi-Latn");
    expect(hg.question.stem).toBe("Pehle aaya, pehle gaya: kaun?\n\nqueue-fig ki tasveer\n\npaid-fig ki tasveer");
    expect(hg.editorial).toBe("Queue order rakhta hai.\n\nwalk ka dry run.\n\nwalk-fig ki tasveer");
    expect((await json(`${L}/lessons/queues?textLang=hi-Latn`)).body).toBe("Queue ek line hai.\n\nline ka dry run.\n\nlesson-fig ki tasveer");
  });

  it("keeps, with embeds=1, a marker for each visual and picture listed, and gives the rest their alt", async () => {
    const asha = await signUp("asha@example.com");
    // Shut editorial: the statement's own pictures stay; the premium one is its alt.
    const shut = await json(`${L}/problems/which-is-fifo?embeds=1`, asha.token);
    expect(shut.question.stem).toBe("Which one is first in, first out?\n\n[[img:queue-fig]]\n\nThe paid-fig picture");
    expect(shut.question.options).toEqual(["Stack [[img:stack-fig]]", "Queue"]);
    expect(shut.editorial).toBeNull();
    await answer(asha.token, "which-is-fifo", "1");
    const open = await json(`${L}/problems/which-is-fifo?embeds=1`, asha.token);
    // A dry run is drawn only alone in its paragraph: inside text it is its alt.
    expect(open.editorial).toBe("A queue keeps its order.\n\n[[visual:walk]]\n\n[[img:walk-fig]]\n\nA dry run inside text, The dry run of walk., is its alt.");
    const hg = await json(`${L}/problems/which-is-fifo?embeds=1&textLang=hi-Latn`, asha.token);
    expect(hg.question.stem).toBe("Pehle aaya, pehle gaya: kaun?\n\n[[img:queue-fig]]\n\npaid-fig ki tasveer");
    expect(hg.editorial).toBe(FIFO_HG.editorial);
    const lesson = await json(`${L}/lessons/queues?embeds=1`);
    expect(lesson.body).toBe("A queue.\n\n[[visual:line]]\n\n[[img:lesson-fig]]");
    expect(lesson.quiz[0].question.stem).toBe("Pick the queue.\n\n[[img:quiz-fig]]");
    // Staff hid a picture: gone from the list, its marker its alt, with embeds or without.
    const [queueFig] = (await media.usesFor(ORG, { kind: "problem", id: ids.fifo! })).filter((u) => u.key === "queue-fig");
    await media.setHidden(ORG, queueFig!.id, true, BY, "A wrong drawing");
    const hidden = await json(`${L}/problems/which-is-fifo?embeds=1`, asha.token);
    expect(hidden.question.stem).toBe("Which one is first in, first out?\n\nThe queue-fig picture\n\nThe paid-fig picture");
    expect(keysOf(hidden.media)).toEqual(["stack-fig", "walk-fig"]);
  });
});

describe("pictures behind their locks", () => {
  it("lists a statement's pictures with the problem (open), its editorial's with the editorial (signed), never a premium one", async () => {
    const asha = await signUp("asha@example.com");
    for (const token of [null, asha.token]) {
      const view = await json(`${L}/problems/which-is-fifo`, token);
      expect(view.media).toEqual([
        {
          key: "queue-fig",
          url: `/api/learn-media/${SHA.statement}.webp`,
          width: 1600,
          height: 900,
          small: { url: `/api/learn-media/${SHA.statement}-800.webp`, width: 800, height: 450 },
          alt: "The queue-fig picture",
          caption: "First come, first served.",
        },
        { key: "stack-fig", url: `/api/learn-media/${SHA.option}.webp`, width: 400, height: 300, small: null, alt: "The stack-fig picture", caption: null },
      ]);
    }
    await answer(asha.token, "which-is-fifo", "1");
    const solved = await json(`${L}/problems/which-is-fifo?textLang=hi-Latn`, asha.token);
    expect(keysOf(solved.media)).toEqual(["queue-fig", "stack-fig", "walk-fig"]);
    const walk = solved.media.find((m: { key: string }) => m.key === "walk-fig");
    expect(walk).toMatchObject({ alt: "walk-fig ki tasveer", caption: null, small: null });
    const signed = new URL(walk.url, "https://learn.test");
    expect(signed.pathname).toBe(`/api/learn-media/s/${SHA.editorial}.webp`);
    expect(signed.searchParams.get("u")).toBe(asha.learner.id);
    expect(solved.media[0]).toMatchObject({ alt: "queue-fig ki tasveer", caption: "Pehle aao, pehle pao." });
    // Opened from a running contest, the editorial is shut for everyone, its picture with it.
    const running = await contest("Weekly running", -10, 60, [ids.fifo!]);
    expect(keysOf((await json(`${L}/problems/which-is-fifo?contest=${running}`, asha.token)).media)).toEqual(["queue-fig", "stack-fig"]);
  });

  it("signs a contest-only problem's statement pictures (the open function serves only a published problem's)", async () => {
    const asha = await signUp("asha@example.com");
    const over = await contest("Weekly over", -120, 60, [ids.hidden!]);
    const view = await json(`${L}/problems/contest-only-fifo?contest=${over}`, asha.token);
    expect(keysOf(view.media)).toEqual(["queue-fig", "stack-fig"]);
    for (const m of view.media) expect(m.url).toMatch(/^\/api\/learn-media\/s\//);
    for (const m of view.media) expect((await get(m.url)).statusCode).toBe(200);
    // Not through a contest that has not started: no page, no address.
    const later = await contest("Weekly later", 30, 60, [ids.hidden!]);
    expect((await get(`${L}/problems/contest-only-fifo?contest=${later}`, asha.token)).statusCode).toBe(403);
  });

  it("signs a lesson's pictures and its quiz's, for whoever may read it, and lists none while it needs Plus", async () => {
    const asha = await signUp("asha@example.com");
    const visitor = await json(`${L}/lessons/queues`);
    expect(keysOf(visitor.media)).toEqual(["lesson-fig"]);
    expect(new URL(visitor.media[0].url, "https://learn.test").searchParams.get("u")).toBe("guest");
    expect(keysOf(visitor.quiz[0].media)).toEqual(["quiz-fig"]);
    expect((await get(visitor.media[0].url)).statusCode).toBe(200);
    expect(new URL((await json(`${L}/lessons/queues`, asha.token)).media[0].url, "https://learn.test").searchParams.get("u")).toBe(asha.learner.id);
    for (const token of [null, asha.token]) {
      expect(await json(`${L}/lessons/heaps`, token)).toMatchObject({ locked: true, body: "", media: [], quiz: [] });
    }
    // A lesson's picture is never open, whatever its tier.
    expect((await get(`/api/learn-media/${SHA.lesson}.webp`)).statusCode).toBe(404);
    expect((await get(`/api/learn-media/${SHA.quiz}.webp`)).statusCode).toBe(404);
    await plus({ plusEnabled: false });
    expect(keysOf((await json(`${L}/lessons/heaps`, asha.token)).media)).toEqual(["lesson-fig"]);
    // Plus on again with no free module: the free lesson locks, and gets no address for its picture.
    await plus({ plusEnabled: true, freeModules: 0 });
    expect(await json(`${L}/lessons/queues`, asha.token)).toMatchObject({ locked: true, media: [], quiz: [] });
    expect((await get(`/api/learn-media/${SHA.lesson}.webp`)).statusCode).toBe(404);
  });
});

describe("an MCQ's figures under its stem", () => {
  it("lists them though no marker names them: open with their problem, signed with their lesson, never once hidden", async () => {
    const asha = await signUp("asha@example.com");
    for (const token of [null, asha.token]) {
      const view = await json(`${L}/problems/which-line`, token);
      // The screen finds question.images[0] in media as stem-1, the same hash in its address.
      expect(view.question.images).toEqual([{ media: SHA.figure, alt: FIGURE_ALT }]);
      expect(view.media).toEqual([{ key: "stem-1", url: `/api/learn-media/${SHA.figure}.webp`, width: 400, height: 300, small: null, alt: "The stem-1 picture", caption: null }]);
      expect((await get(view.media[0].url)).statusCode).toBe(200);
      const lesson = await json(`${L}/lessons/figures`, token);
      expect(lesson.locked).toBe(false);
      expect(lesson.quiz[0].question.images).toEqual([{ media: SHA.figure, alt: FIGURE_ALT }]);
      expect(keysOf(lesson.quiz[0].media)).toEqual(["stem-1"]);
      const signed = new URL(lesson.quiz[0].media[0].url, "https://learn.test");
      expect(signed.pathname).toBe(`/api/learn-media/s/${SHA.figure}.webp`);
      expect(signed.searchParams.get("u")).toBe(token === null ? "guest" : asha.learner.id);
      expect((await get(lesson.quiz[0].media[0].url)).statusCode).toBe(200);
    }
    expect(keysOf((await json(`${L}/problems/which-line?textLang=hi-Latn`)).media)).toEqual(["stem-1"]);
    // Its lesson needs Plus: the quiz, and its figure's address, are not given.
    await plus({ plusEnabled: true, freeModules: 0 });
    expect(await json(`${L}/lessons/figures`, asha.token)).toMatchObject({ locked: true, media: [], quiz: [] });
    // Staff hid it: listed nowhere, and its open address is a 404; the screen shows the image's alt.
    await plus({ plusEnabled: false });
    const [stem] = await media.usesFor(ORG, { kind: "problem", id: ids.figure! });
    await media.setHidden(ORG, stem!.id, true, BY, "A wrong drawing");
    expect((await json(`${L}/problems/which-line`)).media).toEqual([]);
    expect((await json(`${L}/lessons/figures`)).quiz[0].media).toEqual([]);
    expect((await get(`/api/learn-media/${SHA.figure}.webp`)).statusCode).toBe(404);
  });
});

describe("the open picture route", () => {
  const notKept = { "cache-control": "no-store", "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store" };

  it("serves an open picture with the CDN's headers, its ETag the bytes' hash, and a 304 for the same copy", async () => {
    const res = await get(`/api/learn-media/${SHA.statement}.webp`);
    expect(res.statusCode, res.payload).toBe(200);
    expect(res.rawPayload.equals(PICTURES.statement.large.bytes)).toBe(true);
    expect(res.headers).toMatchObject({
      "content-type": "image/webp",
      etag: `"${SHA.statement}"`,
      "cache-control": "public, max-age=3600",
      "vercel-cdn-cache-control": "max-age=86400, stale-while-revalidate=600",
      "vercel-cache-tag": `lm-${SHA.statement}`,
      "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; sandbox",
      "cross-origin-resource-policy": "same-origin",
      "content-disposition": `inline; filename="${SHA.statement}.webp"`,
    });
    expect(res.headers["cdn-cache-control"]).toBeUndefined();
    const small = await get(`/api/learn-media/${SHA.statement}-800.webp`);
    expect(small.statusCode).toBe(200);
    expect(small.rawPayload.equals(PICTURES.statement.small!.bytes)).toBe(true);
    expect(small.headers).toMatchObject({ etag: `"${SMALL_SHA}"`, "vercel-cache-tag": `lm-${SHA.statement}` });
    // A picture with no 800 px copy answers with its only one.
    expect((await get(`/api/learn-media/${SHA.option}-800.webp`)).rawPayload.equals(PICTURES.option.large.bytes)).toBe(true);
    for (const tag of [`"${SHA.statement}"`, `W/"${SHA.statement}"`, "*"]) {
      const same = await get(`/api/learn-media/${SHA.statement}.webp`, null, { "if-none-match": tag });
      expect(same.statusCode, tag).toBe(304);
      expect(same.payload).toBe("");
      expect(same.headers).toMatchObject({ etag: `"${SHA.statement}"`, "cache-control": "public, max-age=3600" });
    }
  });

  it("answers one 404, kept by nobody, for a query string, a bad name, and every picture that is not open", async () => {
    const refused = [
      `/api/learn-media/${SHA.statement}.webp?v=2`,
      `/api/learn-media/${SHA.statement.toUpperCase()}.webp`,
      `/api/learn-media/${SHA.statement}.png`,
      `/api/learn-media/${"f".repeat(64)}.webp`,
      `/api/learn-media/${SHA.editorial}.webp`,
      `/api/learn-media/${SHA.paid}.webp`,
      `/api/learn-media/${SHA.lesson}.webp`,
      "/api/learn-media/not-a-picture",
    ];
    for (const url of refused) {
      const res = await get(url);
      expect(res.statusCode, url).toBe(404);
      expect(res.headers, url).toMatchObject(notKept);
      expect(res.json(), url).toEqual({ error: "not_found" });
    }
  });

  it("asks the lock on every request: a hidden use or a blocked picture is gone at once, its bytes kept or not", async () => {
    const url = `/api/learn-media/${SHA.statement}.webp`;
    expect((await get(url)).statusCode).toBe(200);
    for (const problem of [ids.fifo!, ids.hidden!]) {
      const [queueFig] = (await media.usesFor(ORG, { kind: "problem", id: problem })).filter((u) => u.key === "queue-fig");
      await media.setHidden(ORG, queueFig!.id, true, BY, "A wrong drawing");
    }
    const hidden = await get(url);
    expect(hidden.statusCode).toBe(404);
    expect(hidden.headers).toMatchObject(notKept);
    // Not even to a CDN asking whether its copy is still good.
    expect((await get(url, null, { "if-none-match": `"${SHA.statement}"` })).statusCode).toBe(404);
    // The option picture, open, then blocked: gone from the open route and from a signed address alike.
    const asha = await signUp("asha@example.com");
    const over = await contest("Weekly over", -120, 60, [ids.hidden!]);
    const signedUrl = (await json(`${L}/problems/contest-only-fifo?contest=${over}`, asha.token)).media.find((m: { key: string }) => m.key === "stack-fig").url;
    expect((await get(`/api/learn-media/${SHA.option}.webp`)).statusCode).toBe(200);
    expect((await get(signedUrl)).statusCode).toBe(200);
    await media.block(ORG, SHA.option, BY, { reason: "Taken down" });
    expect((await get(`/api/learn-media/${SHA.option}.webp`)).statusCode).toBe(404);
    expect((await get(signedUrl)).statusCode).toBe(404);
    expect(keysOf((await json(`${L}/problems/which-is-fifo`)).media)).toEqual([]);
  });

  it("empties the CDN's copies of a problem's pictures when staff unpublish it, and only then", async () => {
    const patch = (published: boolean, title?: string) =>
      app.inject({ method: "PATCH", url: `/practice-admin/problems/${ids.fifo}`, headers: bearer(owner), payload: { published, ...(title === undefined ? {} : { title }) } });
    // Saved as it was (still published), or retitled: nothing to empty.
    for (const res of [await patch(true), await patch(true, "Which is FIFO?")]) expect(res.statusCode, res.payload).toBe(200);
    expect(purged).toEqual([]);
    const res = await patch(false);
    expect(res.statusCode, res.payload).toBe(200);
    expect(purged).toHaveLength(1);
    expect([...purged[0]!].sort()).toEqual([SHA.statement, SHA.paid, SHA.option, SHA.editorial].sort());
    // Gone from the API at once; the CDN's copies went with the purge above.
    expect((await get(`/api/learn-media/${SHA.option}.webp`)).statusCode).toBe(404);
    // Unpublished already: saving it again empties nothing more; published again, nothing to empty.
    for (const again of [false, true]) expect((await patch(again)).statusCode).toBe(200);
    expect(purged).toHaveLength(1);
    expect((await get(`/api/learn-media/${SHA.option}.webp`)).statusCode).toBe(200);
  });
});

describe("a contest's released editorial (learn-contests.ts)", () => {
  it("draws its dry runs and pictures for everyone, though the problem's own page keeps it shut; shut again in a run", async () => {
    const ravi = await signUp("ravi@example.com");
    const slug = await contest("Weekly over", -120, 60, [ids.fifo!]);
    const { version } = await json("/practice-admin/learn-config", owner);
    const on = await app.inject({ method: "PUT", url: "/practice-admin/learn-config", headers: bearer(owner), payload: { config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, contestVirtual: true } }, version } });
    expect(on.statusCode, on.payload).toBe(200);
    const AT = `${L}/contest-after/practice/${slug}/editorials/A`;
    // Not released yet: neither its text nor its dry run.
    expect((await get(`${AT}?embeds=1`)).statusCode).toBe(404);
    expect((await get(`${AT}/visuals/walk`)).statusCode).toBe(404);
    const [{ id }] = (await sqlAsOwner(`SELECT id FROM contests WHERE slug = $1`, [slug])) as [{ id: string }];
    expect((await app.inject({ method: "POST", url: `/practice-admin/contest-learn/practice/${id}/release`, headers: bearer(owner) })).statusCode).toBe(200);

    // As the problem's own page serves it, where this reader finds it locked.
    expect((await json(`${L}/problems/which-is-fifo?embeds=1`, ravi.token)).editorial).toBeNull();
    for (const token of [null, ravi.token]) {
      const got = await json(`${AT}?embeds=1`, token);
      expect(got.editorial).toBe("A queue keeps its order.\n\n[[visual:walk]]\n\n[[img:walk-fig]]\n\nA dry run inside text, The dry run of walk., is its alt.");
      expect(got.visuals).toMatchObject([{ key: "walk", takenDown: false }]);
      expect(keysOf(got.media)).toEqual(["queue-fig", "stack-fig", "walk-fig"]);
      const picture = await get(got.media[2].url);
      expect(picture.rawPayload.equals(PICTURES.editorial.large.bytes)).toBe(true);
      const doc = await get(`${AT}/visuals/walk`, token);
      expect(doc.json()).toMatchObject({ key: "walk", doc: { label: "walk" } });
      expect((await get(`${AT}/visuals/walk`, token, { "if-none-match": String(doc.headers["etag"]) })).statusCode).toBe(304);
    }
    expect(await json(`${AT}?embeds=1&textLang=hi-Latn`)).toMatchObject({ textLanguage: "hi-Latn", editorial: "Queue order rakhta hai.\n\n[[visual:walk]]\n\n[[img:walk-fig]]" });
    expect((await get(`${AT}/visuals/nothing`)).statusCode).toBe(404);
    // A reader that draws none is given words, as before.
    const words = await json(AT);
    expect(words.editorial).not.toMatch(MARKER);
    expect([words.visuals, words.media]).toEqual([[], []]);

    // During this learner's own run the dry run is shut with the text; to others both stay open.
    const run = await app.inject({ method: "POST", url: `${L}/contest-after/practice/${slug}/runs`, headers: bearer(ravi.token) });
    expect(run.statusCode, run.payload).toBe(201);
    for (const url of [`${AT}?embeds=1`, `${AT}/visuals/walk`]) {
      expect((await get(url, ravi.token)).json()).toMatchObject({ error: "run_open" });
      expect((await get(url)).statusCode).toBe(200);
    }
  });
});

describe("the signed picture route", () => {
  it("serves what a page signed, kept privately until it expires and never by the CDN; anything changed is a 404", async () => {
    const asha = await signUp("asha@example.com");
    await answer(asha.token, "which-is-fifo", "1");
    const walk = (await json(`${L}/problems/which-is-fifo`, asha.token)).media.find((m: { key: string }) => m.key === "walk-fig");
    // No session needed: an <img> sends none. The address is the key.
    const res = await get(walk.url);
    expect(res.statusCode, res.payload).toBe(200);
    expect(res.rawPayload.equals(PICTURES.editorial.large.bytes)).toBe(true);
    const e = Number(new URL(walk.url, "https://learn.test").searchParams.get("e"));
    const maxAge = Number(/^private, max-age=(\d+)$/.exec(String(res.headers["cache-control"]))?.[1]);
    expect(maxAge).toBeGreaterThan(6 * 3600 - 60);
    expect(maxAge).toBeLessThanOrEqual(e - Math.floor(Date.now() / 1000) + 1);
    expect(res.headers).toMatchObject({ "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store", etag: `"${SHA.editorial}"`, "content-security-policy": "default-src 'none'; sandbox" });
    expect(res.headers["vercel-cache-tag"]).toBeUndefined();
    expect((await get(walk.url, null, { "if-none-match": `"${SHA.editorial}"` })).statusCode).toBe(304);
    const u = new URL(walk.url, "https://learn.test");
    const changed = (name: string, value: string) => {
      const c = new URL(u);
      c.searchParams.set(name, value);
      return `${c.pathname}${c.search}`;
    };
    const s = u.searchParams.get("s")!;
    for (const url of [
      changed("u", "someone-else"),
      changed("e", String(e + 6 * 3600)),
      changed("s", (s[0] === "A" ? "B" : "A") + s.slice(1)),
      `${u.pathname}?e=${e}&u=${u.searchParams.get("u")}`,
      `/api/learn-media/s/${SHA.lesson}.webp${u.search}`,
      `/api/learn-media/s/${SHA.editorial}.webp`,
    ]) {
      const refused = await get(url);
      expect(refused.statusCode, url).toBe(404);
      expect(refused.headers, url).toMatchObject({ "cache-control": "no-store", "cdn-cache-control": "no-store" });
    }
  });
});
