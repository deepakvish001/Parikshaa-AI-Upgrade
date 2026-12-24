import { describe, expect, it } from "vitest";
import { candidateQuestion, orgId, questionId, type CodeQuestion, type McqQuestion } from "@parikshaa/core";
import type { Lesson, PracticeProblem, ProblemTextOverlay, TextTitles, Track, VisualStore } from "@parikshaa/store";
import { etagMatches, etagOf, languagesOf, localizeLesson, localizeProblem, localizeTrack, titleIn, titleLanguages, VisualDocs } from "./content-view.js";
import { StampedCache } from "./published-content.js";

/**
 * The reading-language seam (plan P21; F1 §3.7, F1-A8), pure: what a learner reads of a row in the language asked
 * for, and what never moves (code, tests, answers, the order of options). The routes' lock matrix is in
 * content-language.test.ts.
 */

const code: CodeQuestion = {
  id: questionId("q-sum"),
  kind: "code",
  stem: "Print the sum.",
  maxScore: 1,
  rubric: [],
  language: "python",
  inputFormat: "n, then n numbers.",
  outputFormat: "The sum.",
  constraints: "1 <= n <= 100",
  tests: [
    { id: "samples-1", input: "2\n2 3\n", expected: "5\n", hidden: false, weight: 1, explanation: "Two and three make five." },
    { id: "hidden-1", input: "2\n40 2\n", expected: "42\n", hidden: true, weight: 1, explanation: "HIDDEN-ENGLISH" },
  ],
};
const mcq: McqQuestion = {
  id: questionId("q-fifo"),
  kind: "mcq",
  stem: "Which one is first in, first out?",
  maxScore: 1,
  rubric: [],
  options: ["Stack", "Queue"],
  correctIndex: 1,
  passage: { id: "p1", title: "Lines", text: "People wait in a line." },
};
const problem = (question: CodeQuestion | McqQuestion, translations?: PracticeProblem["translations"]): PracticeProblem => ({
  id: "p",
  slug: "sum",
  title: "Sum",
  question,
  difficulty: "easy",
  tags: ["maths"],
  editorial: "Add them in a loop.",
  hint: "Keep a total.",
  fromBank: null,
  position: 1,
  published: true,
  updatedAt: "2026-12-03T00:00:00.000Z",
  textLanguage: "en",
  ...(translations === undefined ? {} : { translations }),
});
const SUM_HG: ProblemTextOverlay = {
  title: "Jod",
  stem: "Jod print karo.",
  inputFormat: "n, phir n numbers.",
  outputFormat: "Jod.",
  constraints: "1 <= n <= 100 (wahi)",
  editorial: "Loop se jodo.",
  hint: "Total rakho.",
  tests: { "samples-1": "Do aur teen milkar paanch.", "hidden-1": "CHHUPA-HUA" },
};

describe("a problem in a reading language", () => {
  it("gives the Hinglish text in place of the English, and never touches the code, the tests or the answers", () => {
    const { value, served, available } = localizeProblem(problem(code, { "hi-Latn": SUM_HG }), "hi-Latn");
    expect(served).toBe("hi-Latn");
    expect(available).toEqual(["en", "hi-Latn"]);
    expect(value).toMatchObject({ title: "Jod", editorial: "Loop se jodo.", hint: "Total rakho.", slug: "sum", difficulty: "easy", tags: ["maths"] });
    const q = value.question as CodeQuestion;
    expect(q).toMatchObject({ stem: "Jod print karo.", inputFormat: "n, phir n numbers.", outputFormat: "Jod.", constraints: "1 <= n <= 100 (wahi)", language: "python", maxScore: 1 });
    // The visible test's explanation is Hinglish; the hidden one's is never the overlay's.
    expect(q.tests).toEqual([
      { ...code.tests![0]!, explanation: "Do aur teen milkar paanch." },
      code.tests![1]!,
    ]);
    expect(JSON.stringify(candidateQuestion(q))).not.toContain("CHHUPA-HUA");
  });

  it("explains a stored set's samples, never what is not one of them", () => {
    const { tests: _inline, ...rest } = code;
    const stored: CodeQuestion = { ...rest, storedTests: { sha256: "a".repeat(64), count: 2, hidden: 1, bytes: 10, samples: [code.tests![0]!] } };
    const q = localizeProblem(problem(stored, { "hi-Latn": SUM_HG }), "hi-Latn").value.question as CodeQuestion;
    expect(q.storedTests).toEqual({ ...stored.storedTests, samples: [{ ...code.tests![0]!, explanation: "Do aur teen milkar paanch." }] });
    expect(q.tests).toBeUndefined();
  });

  it("keeps a section the overlay leaves out, and a code question's own when it has none of the overlay's", () => {
    const { inputFormat: _i, constraints: _c, ...partial } = SUM_HG;
    const q = localizeProblem(problem(code, { "hi-Latn": partial }), "hi-Latn").value.question as CodeQuestion;
    expect(q).toMatchObject({ stem: "Jod print karo.", inputFormat: "n, then n numbers.", outputFormat: "Jod.", constraints: "1 <= n <= 100" });
  });

  it("puts an MCQ's options in by position, only one for each of its own, and its passage's words", () => {
    const text = { title: "FIFO", stem: "Pehle aaya pehle gaya kaun?", options: ["Stack", "Queue (line)"], passage: { text: "Log line me rukte hain." }, editorial: "Queue.", hint: "" };
    const q = localizeProblem(problem(mcq, { "hi-Latn": text }), "hi-Latn").value.question as McqQuestion;
    expect(q).toMatchObject({ stem: "Pehle aaya pehle gaya kaun?", options: ["Stack", "Queue (line)"], correctIndex: 1, passage: { id: "p1", title: "Lines", text: "Log line me rukte hain." } });
    // An overlay with a different count of options cannot move the key: the question's own are kept.
    const short = localizeProblem(problem(mcq, { "hi-Latn": { ...text, options: ["Queue"] } }), "hi-Latn").value.question as McqQuestion;
    expect(short.options).toEqual(["Stack", "Queue"]);
    expect(short.correctIndex).toBe(1);
  });

  it("falls back to its own language when it has not got the one asked for, and serves its own when asked for it", () => {
    const english = problem(code);
    expect(localizeProblem(english, "hi-Latn")).toEqual({ value: english, served: "en", available: ["en"] });
    const both = problem(code, { "hi-Latn": SUM_HG });
    expect(localizeProblem(both, "en")).toEqual({ value: both, served: "en", available: ["en", "hi-Latn"] });
    // A Hinglish problem with an English text.
    const hinglish = { ...problem(code, { en: { ...SUM_HG, title: "Sum" } }), textLanguage: "hi-Latn" as const };
    expect(localizeProblem(hinglish, "en")).toMatchObject({ served: "en", available: ["en", "hi-Latn"], value: { title: "Sum" } });
    expect(localizeProblem(hinglish, "hi-Latn").value).toBe(hinglish);
  });

  it("reads a problem read without its translations as its own language", () => {
    const { textLanguage: _t, ...bare } = problem(code);
    expect(localizeProblem(bare, "hi-Latn")).toEqual({ value: bare, served: "en", available: ["en"] });
    expect(languagesOf("en", undefined)).toEqual(["en"]);
  });
});

describe("a lesson and a track in a reading language", () => {
  const lesson: Lesson = { id: "l", slug: "queues", title: "Queues", body: "First in, first out.", videoUrl: "", estMinutes: 10, published: true, updatedAt: "x", textLanguage: "en" };

  it("gives a lesson's title and body, or its own", () => {
    const hg = { ...lesson, translations: { "hi-Latn": { title: "Queues (HG)", body: "Pehle aaya, pehle gaya." } } };
    expect(localizeLesson(hg, "hi-Latn")).toEqual({ value: { ...hg, title: "Queues (HG)", body: "Pehle aaya, pehle gaya." }, served: "hi-Latn", available: ["en", "hi-Latn"] });
    expect(localizeLesson(lesson, "hi-Latn")).toEqual({ value: lesson, served: "en", available: ["en"] });
  });

  it("gives a track's title and description, and each module's title where it has one", () => {
    const track: Track = {
      id: "t",
      slug: "dsa",
      title: "DSA",
      description: "Everything.",
      position: 0,
      published: true,
      updatedAt: "x",
      textLanguage: "en",
      translations: { "hi-Latn": { title: "DSA (HG)", description: "Sab kuch." } },
      modules: [
        { id: "m1", title: "Basics", position: 0, items: [], translations: { "hi-Latn": { title: "Shuruaat" } } },
        { id: "m2", title: "Heaps", position: 1, items: [], translations: {} },
      ],
    };
    const { value, served, available } = localizeTrack(track, "hi-Latn");
    expect({ served, available }).toEqual({ served: "hi-Latn", available: ["en", "hi-Latn"] });
    expect(value).toMatchObject({ title: "DSA (HG)", description: "Sab kuch.", modules: [{ title: "Shuruaat" }, { title: "Heaps" }] });
    // A track without a Hinglish text is served in English, its modules' Hinglish titles still shown.
    const { translations: _t, ...plain } = track;
    expect(localizeTrack(plain, "hi-Latn")).toMatchObject({ served: "en", available: ["en"], value: { title: "DSA", modules: [{ title: "Shuruaat" }, { title: "Heaps" }] } });
    expect(localizeTrack(track, "en").value).toEqual(track);
  });

  it("gives a list's title where it has one, and its languages", () => {
    const row: TextTitles = { textLanguage: "en", titles: { "hi-Latn": "Jod" } };
    expect(titleIn(row, "Sum", "hi-Latn")).toBe("Jod");
    expect(titleIn(row, "Sum", "en")).toBe("Sum");
    expect(titleIn(undefined, "Sum", "hi-Latn")).toBe("Sum");
    expect(titleLanguages(row)).toEqual(["en", "hi-Latn"]);
    expect(titleLanguages({ textLanguage: "hi-Latn", titles: {} })).toEqual(["hi-Latn"]);
    expect(titleLanguages(undefined)).toEqual(["en"]);
  });
});

describe("the titles kept for the lists", () => {
  const A = orgId("org-a");
  const B = orgId("org-b");

  function reader() {
    const calls = { stamps: 0, reads: 0 };
    let stamp = "1:1";
    let fail = false;
    const cache = new StampedCache({
      stamp: async () => {
        calls.stamps++;
        return stamp;
      },
      read: async (org) => {
        calls.reads++;
        if (fail) throw new Error("down");
        return new Map([[`${org}:${stamp}`, { textLanguage: "en" as const, titles: {} }]]);
      },
    });
    return { cache, calls, move: (next: string) => (stamp = next), failing: (on: boolean) => (fail = on) };
  }

  it("reads the titles once while the rows stand as they were, and again when they move", async () => {
    const { cache, calls, move } = reader();
    expect([...(await cache.of(A)).keys()]).toEqual(["org-a:1:1"]);
    await cache.of(A);
    await cache.of(A);
    expect(calls).toEqual({ stamps: 3, reads: 1 });
    move("2:5");
    expect([...(await cache.of(A)).keys()]).toEqual(["org-a:2:5"]);
    expect(calls.reads).toBe(2);
    // Each organisation's own.
    expect([...(await cache.of(B)).keys()]).toEqual(["org-b:2:5"]);
    expect(calls.reads).toBe(3);
  });

  it("does not keep a read that failed", async () => {
    const { cache, calls, failing } = reader();
    failing(true);
    await expect(cache.of(A)).rejects.toThrow("down");
    failing(false);
    expect((await cache.of(A)).size).toBe(1);
    expect(calls.reads).toBe(2);
  });
});

/**
 * The visuals' seam (plan P22; F2-A5), pure: which If-None-Match names a doc, and the docs kept by (organisation,
 * owner, key, hash): read once per version, never a hidden one, the least recently used let go past the bytes kept.
 */
describe("the visual docs kept for the learner routes", () => {
  const A = orgId("org-a");
  const B = orgId("org-b");
  const H1 = "1".repeat(64);
  const H2 = "2".repeat(64);
  const OWNER = { kind: "problem" as const, id: "p-1" };

  it("matches an If-None-Match that names the hash, strong, weak, in a list, or any", () => {
    expect(etagOf(H1)).toBe(`"${H1}"`);
    for (const header of [`"${H1}"`, `W/"${H1}"`, `"${H2}", "${H1}"`, ` "${H2}",W/"${H1}" `, "*"]) expect(etagMatches(header, H1), header).toBe(true);
    for (const header of [undefined, "", `"${H2}"`, H1, `"${H1}`, `W/${H1}`]) expect(etagMatches(header, H1), String(header)).toBe(false);
  });

  function store(rows: { key: string; hash: string; bytes: number; hidden?: boolean; owner?: string }[]) {
    const calls = { list: 0, one: 0 };
    const summary = (r: (typeof rows)[number]) => ({
      id: `v-${r.key}`,
      owner: { kind: "problem" as const, id: r.owner ?? "p-1" },
      key: r.key,
      kind: "dry-run" as const,
      source: "trace" as const,
      lockedWith: "editorial" as const,
      alt: { en: `${r.key} alt` },
      size: { w: 10, h: 5 },
      hash: r.hash,
      bytes: r.bytes,
      frames: 3,
      item: { slug: "item", version: 1 },
      hidden: r.hidden === true ? { at: "2026-12-04T00:00:00.000Z", by: { id: "s", name: "Staff" }, reason: null } : null,
      updatedAt: "2026-12-04T00:00:00.000Z",
    });
    const fake = {
      listFor: async (_org: string, owner: { id: string }) => {
        calls.list++;
        return rows.filter((r) => (r.owner ?? "p-1") === owner.id).map(summary);
      },
      one: async (_org: string, owner: { id: string }, key: string) => {
        calls.one++;
        const r = rows.find((x) => x.key === key && (x.owner ?? "p-1") === owner.id && x.hidden !== true);
        return r === undefined ? null : { ...summary(r), doc: { drawn: `${r.key}@${r.hash.slice(0, 1)}` } };
      },
    };
    return { visuals: fake as unknown as VisualStore, calls, rows };
  }

  it("lists each visual without its doc, a hidden one marked", async () => {
    const { visuals } = store([{ key: "walk", hash: H1, bytes: 100 }, { key: "gone", hash: H2, bytes: 100, hidden: true }]);
    expect(await new VisualDocs(visuals).list(A, OWNER)).toEqual([
      { key: "walk", kind: "dry-run", source: "trace", alt: { en: "walk alt" }, size: { w: 10, h: 5 }, frames: 3, hash: H1, takenDown: false },
      { key: "gone", kind: "dry-run", source: "trace", alt: { en: "gone alt" }, size: { w: 10, h: 5 }, frames: 3, hash: H2, takenDown: true },
    ]);
  });

  it("reads a doc once per version, answers unchanged without reading it, and never serves a hidden one", async () => {
    const { visuals, calls, rows } = store([{ key: "walk", hash: H1, bytes: 100 }, { key: "gone", hash: H2, bytes: 100, hidden: true }]);
    const docs = new VisualDocs(visuals);
    const first = await docs.answer(A, OWNER, "walk");
    expect(first).toEqual({ kind: "doc", visual: { key: "walk", kind: "dry-run", source: "trace", hash: H1, doc: { drawn: "walk@1" } } });
    expect(await docs.answer(A, OWNER, "walk")).toEqual(first);
    expect(calls.one).toBe(1);
    expect(await docs.answer(A, OWNER, "walk", `"${H1}"`)).toEqual({ kind: "unchanged", hash: H1 });
    expect(calls.one).toBe(1);
    expect(await docs.answer(A, OWNER, "gone")).toBeNull();
    expect(await docs.answer(A, OWNER, "gone", `"${H2}"`)).toBeNull();
    expect(await docs.answer(A, OWNER, "nothing")).toBeNull();
    // Another owner's visual of the same key and hash is its own.
    expect(await docs.answer(A, { kind: "lesson", id: "p-1" }, "walk")).toMatchObject({ kind: "doc" });
    expect(await docs.answer(B, OWNER, "walk")).toMatchObject({ kind: "doc" });
    expect(calls.one).toBe(3);
    // A new version: a new hash, read afresh.
    rows[0] = { key: "walk", hash: H2, bytes: 100 };
    expect(await docs.answer(A, OWNER, "walk", `"${H1}"`)).toEqual({ kind: "doc", visual: expect.objectContaining({ hash: H2, doc: { drawn: "walk@2" } }) });
    expect(calls.one).toBe(4);
  });

  it("lets the least recently used go past the bytes it keeps, and keeps none larger than that", async () => {
    const { visuals, calls } = store([
      { key: "a", hash: H1, bytes: 40 },
      { key: "b", hash: H1, bytes: 40 },
      { key: "c", hash: H1, bytes: 40 },
      { key: "huge", hash: H1, bytes: 200 },
    ]);
    const docs = new VisualDocs(visuals, { maxBytes: 100 });
    await docs.answer(A, OWNER, "a");
    await docs.answer(A, OWNER, "b");
    await docs.answer(A, OWNER, "a"); // a is now the most recent
    expect(docs.kept).toEqual({ docs: 2, bytes: 80 });
    await docs.answer(A, OWNER, "c"); // b goes
    expect(docs.kept).toEqual({ docs: 2, bytes: 80 });
    expect(calls.one).toBe(3);
    await docs.answer(A, OWNER, "a");
    expect(calls.one).toBe(3);
    await docs.answer(A, OWNER, "b");
    expect(calls.one).toBe(4);
    await docs.answer(A, OWNER, "huge");
    await docs.answer(A, OWNER, "huge");
    expect(calls.one).toBe(6);
    expect(docs.kept.bytes).toBeLessThanOrEqual(100);
  });
});
