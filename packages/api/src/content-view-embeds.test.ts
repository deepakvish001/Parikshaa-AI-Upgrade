import { describe, expect, it } from "vitest";
import { candidateQuestion, questionId, type CodeQuestion, type McqQuestion } from "@parikshaa/core";
import type { ContentMediaRecord, MediaText, MediaUse } from "@parikshaa/store";
import { lessonMediaAccess, LearnMedia, NO_EMBEDS, problemMediaAccess, questionTexts, servedMarkdown, servedQuestion, type MediaView, type PageEmbeds, type VisualView } from "./content-view.js";
import { MediaSigner, mediaKey } from "./media-url.js";

/**
 * D9's last step, as pure functions (plan D8, D9; F2-A13, VF17; F3 §3.5): what a page's Markdown becomes after its
 * locks, with and without `embeds`; which texts of a question hold markers; the lock tables of pictures; and a page's
 * picture list, read only when its texts name a picture.
 */

const walk: VisualView = { key: "walk", kind: "dry-run", source: "trace", alt: { en: "Walking *the* queue", "hi-Latn": "Queue par chalna" }, size: { w: 640, h: 360 }, frames: 4, hash: "a".repeat(64), takenDown: false };
const fig: MediaView = { key: "fig", url: "/api/learn-media/x.webp", width: 10, height: 10, small: null, alt: "A figure", caption: null };
const page = (visuals: VisualView[] = [walk], list: MediaView[] = [fig], alts: { key: string; alt: MediaText }[] = [{ key: "fig", alt: { en: "A figure [1]", "hi-Latn": "Ek chitra" } }, { key: "gone", alt: { en: "A hidden one" } }]): PageEmbeds => ({
  visuals,
  media: { list, alts },
});

describe("servedMarkdown", () => {
  const md = "Intro.\n\n[[visual:walk]]\n\nSee [[img:fig]] and [[img:gone]] and [[img:nothing]].\n\n- [[visual:walk]] in a list\n\n`[[visual:walk]]` in code\n\n[[visual:Bad_Id]]";

  it("without embeds: every marker outside code its alt in the language asked for, escaped; nothing when none is known", () => {
    expect(servedMarkdown(md, page(), "en", false)).toBe(
      "Intro.\n\nWalking \\*the\\* queue\n\nSee A figure \\[1\\] and A hidden one and .\n\n- Walking \\*the\\* queue in a list\n\n`[[visual:walk]]` in code\n\n",
    );
    expect(servedMarkdown("[[visual:walk]] [[img:fig]]", page(), "hi-Latn", false)).toBe("Queue par chalna Ek chitra");
    // English when the language asked for has none.
    expect(servedMarkdown("[[img:gone]]", page(), "hi-Latn", false)).toBe("A hidden one");
  });

  it("with embeds: a marker for each visual alone in its paragraph and each picture listed; the rest their alt", () => {
    expect(servedMarkdown(md, page(), "en", true)).toBe(
      "Intro.\n\n[[visual:walk]]\n\nSee [[img:fig]] and A hidden one and .\n\n- Walking \\*the\\* queue in a list\n\n`[[visual:walk]]` in code\n\n",
    );
    // A visual not listed (its lock shut) is its alt, even alone; a taken-down one stays for the page to show its alt.
    expect(servedMarkdown("[[visual:walk]]", page([]), "en", true)).toBe("");
    expect(servedMarkdown("[[visual:walk]]", page([{ ...walk, takenDown: true }]), "en", true)).toBe("[[visual:walk]]");
    // Alone means its own paragraph: a line run on from the one before, or into the one after, is not.
    expect(servedMarkdown("Text\n[[visual:walk]]", page(), "en", true)).toBe("Text\nWalking \\*the\\* queue");
    expect(servedMarkdown("[[visual:walk]]\ntext", page(), "en", true)).toBe("Walking \\*the\\* queue\ntext");
    expect(servedMarkdown("> [[visual:walk]]", page(), "en", true)).toBe("> Walking \\*the\\* queue");
    expect(servedMarkdown("  [[visual:walk]]  \n\nnext", page(), "en", true)).toBe("  [[visual:walk]]  \n\nnext");
    expect(servedMarkdown("a\n\n[[visual:walk]]\n\n[[visual:walk]]\n", page(), "en", true)).toBe("a\n\n[[visual:walk]]\n\n[[visual:walk]]\n");
  });

  it("leaves Markdown with no marker as it is", () => {
    for (const text of ["", "No markers here.", "A [link](x) and [[not a marker", "`[[img:fig]]`"]) {
      expect(servedMarkdown(text, page(), "en", false)).toBe(text);
      expect(servedMarkdown(text, NO_EMBEDS, "en", true)).toBe(text);
    }
  });
});

describe("servedQuestion and questionTexts", () => {
  const mcq: McqQuestion = {
    id: questionId("q-1"),
    kind: "mcq",
    stem: "Stem [[img:fig]]",
    maxScore: 1,
    rubric: [],
    options: ["One [[img:fig]]", "Two"],
    correctIndex: 0,
    passage: { id: "p-1", text: "Passage [[img:fig]]" },
    translations: { hi: { stem: "Hindi [[img:fig]]", options: ["Ek [[img:fig]]", "Do"] } },
  };
  const code: CodeQuestion = {
    id: questionId("q-2"),
    kind: "code",
    stem: "Read n [[img:fig]]",
    maxScore: 1,
    rubric: [],
    language: "python",
    starter: "",
    inputFormat: "n [[img:fig]]",
    outputFormat: "sum",
    constraints: "1 <= n [[img:fig]]",
    tests: [
      { id: "s1", input: "1", expected: "1", hidden: false, weight: 1, explanation: "Because [[img:fig]]" },
      { id: "s2", input: "2", expected: "2", hidden: false, weight: 1 },
      { id: "h1", input: "3", expected: "3", hidden: true, weight: 1, explanation: "Hidden [[img:fig]]" },
    ],
  };

  it("puts every Markdown text of a question through, and nothing else", () => {
    const strip = (s: string) => s.replace(" [[img:fig]]", "");
    const m = servedQuestion(candidateQuestion(mcq), strip);
    expect(m).toMatchObject({ stem: "Stem", options: ["One", "Two"], passage: { text: "Passage" }, translations: { hi: { stem: "Hindi", options: ["Ek", "Do"] } } });
    const c = servedQuestion(candidateQuestion(code), strip);
    expect(c).toMatchObject({ stem: "Read n", inputFormat: "n", outputFormat: "sum", constraints: "1 <= n" });
    expect(c.kind === "code" && c.samples.map((s) => s.explanation)).toEqual(["Because", null]);
    expect(JSON.stringify([m, c])).not.toContain("[[img:");
    expect(questionTexts(candidateQuestion(mcq))).toEqual(["Stem [[img:fig]]", "Passage [[img:fig]]", "Hindi [[img:fig]]", "Ek [[img:fig]]", "Do", "One [[img:fig]]", "Two"]);
    expect(questionTexts(candidateQuestion(code))).toEqual(["Read n [[img:fig]]", "n [[img:fig]]", "sum", "1 <= n [[img:fig]]", "Because [[img:fig]]"]);
  });
});

describe("the pictures' lock tables", () => {
  const use = (lockedWith: MediaUse["lockedWith"], tier: MediaUse["tier"] = "public", hidden = false): MediaUse => ({
    id: "u",
    owner: { kind: "problem", id: "p" },
    key: "k",
    sha256: "a".repeat(64),
    lockedWith,
    tier,
    alt: { en: "alt" },
    caption: {},
    item: { slug: "s", version: 1 },
    hidden: hidden ? { at: "", by: { id: "s", name: "S" }, reason: null } : null,
    updatedAt: "",
  });

  it("opens a published problem's statement, signs a contest-only one's and an open editorial's, and nothing premium, hidden or a lesson's", () => {
    const published = problemMediaAccess({ published: true }, false);
    expect([published(use("statement")), published(use("editorial")), published(use("lesson")), published(use("statement", "premium")), published(use("statement", "public", true))]).toEqual(["open", null, null, null, null]);
    const solved = problemMediaAccess({ published: true }, true);
    expect([solved(use("editorial")), solved(use("editorial", "premium"))]).toEqual(["signed", null]);
    expect(problemMediaAccess({ published: false }, false)(use("statement"))).toBe("signed");
  });

  it("signs a lesson's and its quiz's while the lesson is open, never its quiz's explanations, and nothing while locked", () => {
    const open = lessonMediaAccess(true);
    expect([open(use("lesson")), open(use("lesson", "premium")), open(use("statement")), open(use("editorial")), open(use("lesson", "public", true))]).toEqual(["signed", "signed", "signed", null, null]);
    const locked = lessonMediaAccess(false);
    expect([locked(use("lesson")), locked(use("statement"))]).toEqual([null, null]);
  });
});

describe("LearnMedia.page", () => {
  const SHA = "b".repeat(64);
  const record = (blocked = false, small = true): ContentMediaRecord =>
    ({ sha256: SHA, width: 1600, height: 1200, small: small ? { sha256: "c".repeat(64), width: 800, height: 600, bytes: 1 } : null, blocked: blocked ? { at: "", approvalId: null } : null }) as ContentMediaRecord;
  const uses: MediaUse[] = [
    { id: "1", owner: { kind: "lesson", id: "l" }, key: "fig", sha256: SHA, lockedWith: "lesson", tier: "public", alt: { en: "Fig", "hi-Latn": "Chitra" }, caption: { en: "A caption" }, item: { slug: "l", version: 1 }, hidden: null, updatedAt: "" },
  ];

  it("reads nothing for a page that names no picture outside code", async () => {
    let reads = 0;
    const media = new LearnMedia({
      store: { usesFor: async () => (reads++, uses), get: async () => record(), open: async () => null, signed: async () => null },
      signer: new MediaSigner(mediaKey("a server secret long enough for tests")),
    });
    expect(await media.page("org" as never, { kind: "lesson", id: "l" }, ["No picture.", "`[[img:fig]]`", null], lessonMediaAccess(true), null, "en")).toEqual({ list: [], alts: [] });
    expect(reads).toBe(0);
    const read = await media.page("org" as never, { kind: "lesson", id: "l" }, ["[[img:fig]]"], lessonMediaAccess(true), "learner-1", "hi-Latn");
    expect(reads).toBe(1);
    expect(read.alts).toEqual([{ key: "fig", alt: { en: "Fig", "hi-Latn": "Chitra" } }]);
    expect(read.list).toMatchObject([{ key: "fig", width: 1600, height: 1200, alt: "Chitra", caption: "A caption", small: { width: 800, height: 600 } }]);
    expect(read.list[0]!.url).toMatch(new RegExp(`^/api/learn-media/s/${SHA}\\.webp\\?e=\\d+&u=learner-1&s=`));
    expect(read.list[0]!.small!.url).toMatch(new RegExp(`^/api/learn-media/s/${SHA}-800\\.webp\\?`));
  });

  it("lists no picture that is blocked, or that needs a signature when nothing signs, and keeps their alts", async () => {
    const blocked = new LearnMedia({ store: { usesFor: async () => uses, get: async () => record(true), open: async () => null, signed: async () => null }, signer: new MediaSigner(mediaKey("a server secret long enough for tests")) });
    expect(await blocked.page("org" as never, { kind: "lesson", id: "l" }, ["[[img:fig]]"], lessonMediaAccess(true), null, "en")).toMatchObject({ list: [], alts: [{ key: "fig" }] });
    const unsigned = new LearnMedia({ store: { usesFor: async () => uses, get: async () => record(), open: async () => null, signed: async () => null }, signer: null });
    expect((await unsigned.page("org" as never, { kind: "lesson", id: "l" }, ["[[img:fig]]"], lessonMediaAccess(true), null, "en")).list).toEqual([]);
    const opened = await unsigned.page("org" as never, { kind: "lesson", id: "l" }, ["[[img:fig]]"], () => "open", null, "en");
    expect(opened.list).toMatchObject([{ url: `/api/learn-media/${SHA}.webp`, small: { url: `/api/learn-media/${SHA}-800.webp` } }]);
  });
});
