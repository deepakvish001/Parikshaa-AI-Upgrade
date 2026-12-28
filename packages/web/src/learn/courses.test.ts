import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COVER_TONES, LAUNCH_CATALOG } from "@parikshaa/core/browser";
import type { TrackItem, TrackView } from "../practice/client.ts";
import { lineOf, lookOf, ML_PATH, mlPart, partsOf } from "./catalog-look.ts";
import { spansTrack } from "./catalog.ts";
import {
  chapterPlaces,
  courseById,
  courseFromCard,
  courseFromDetail,
  courseKey,
  courseModules,
  courseOf,
  courseTrack,
  DEFAULT_COURSE,
  forLanguage,
  inLanguage,
  itemPath,
  itemsIn,
  lastStage,
  liveCourses,
  pickCourse,
  rememberCourse,
  rememberedCourse,
  type CourseDef,
} from "./courses.ts";
import { COURSE_SLUGS, courseCard, courseDetail, STAGES } from "./fixtures-courses.ts";
import type { FlagStore } from "./flag.ts";
import { courseFromAddress, LAUNCH_TRACK, langOfCourse } from "./launch.ts";

/**
 * Learn's courses (courses.ts; TP1 L2a: from the catalog): a course as the catalog's card and page give it, how each
 * lays the one track out (its stages, its language, the chapters written in one language), a lesson's code in one
 * language, and the course a device follows. The courses are the built-in launch catalog's eight, as the API serves
 * them to a site with no catalog of its own (fixtures-courses.ts).
 */

/** The parts of Machine Learning and AI. */
const ML = Array.from({ length: 15 }, (_, i) => `ml-m${i}`);

const FIVE = ["c", "cpp", "java", "javascript", "python"];

const lesson = (slug: string, title: string, status: TrackItem["status"] = null): TrackItem => ({ kind: "lesson", slug, title, difficulty: null, estMinutes: 40, status, locked: false, languages: [] });
const problem = (slug: string, title: string, languages: readonly string[], status: TrackItem["status"] = null): TrackItem => ({ kind: "problem", slug, title, difficulty: "easy", estMinutes: 10, status, locked: false, languages });

/**
 * The launch track as the API may hold it: S1's module first, S0 whole with a
 * hands-on task in each language, a five-language problem and a choice
 * question, a module of S4, one of S8 that is all Java, and practice that is
 * no curriculum chapter.
 */
const TRACK: TrackView = {
  slug: LAUNCH_TRACK,
  title: "DSA + competitive programming",
  description: "From your first program to ICPC, in C++ and Java.",
  items: 17,
  done: 5,
  modules: [
    { title: "Storing, reading and calculating data", done: 0, items: [lesson("variables-and-data-types", "Variables and data types"), problem("marks-total", "Total of three marks", FIVE)] },
    { title: "How to learn", done: 2, items: [lesson("how-to-learn-coding", "How to learn coding", "done"), lesson("what-is-a-program", "What is a program", "done")] },
    {
      title: "First program and first mistakes",
      done: 3,
      items: [
        lesson("hello-world-in-studio", "Hello world in the Studio", "done"),
        problem("hello-braces-cpp", "Hello with braces (C++)", ["cpp"], "done"),
        problem("hello-braces-java", "Hello with braces (Java)", ["java"]),
        problem("hello-name", "Say hello to a name", FIVE, "done"),
        problem("hello-check", "Which line prints", [], "attempted"),
        lesson("errors-are-friends", "Errors are friends"),
        problem("debug-line-left", "The line that was left", FIVE),
        lesson("exact-output-format", "Exact output format"),
      ],
    },
    { title: "Prefix sums", done: 0, items: [lesson("prefix-sums", "Prefix sums"), problem("prefix-total", "Range totals", FIVE)] },
    { title: "Language deep dives", done: 0, items: [lesson("java-interview-deep-dive", "Java for interviews"), problem("java-equals-trap", "The equals trap", ["java"])] },
    { title: "Warm-up", done: 0, items: [problem("warm-up-sum", "Warm-up sum", FIVE)] },
  ],
};

const DETAILS = COURSE_SLUGS.map((slug) => courseDetail(slug));
/** A launch course with its stages, as catalog.ts makes it from the course's page and the catalog's other courses. */
const def = (id: string): CourseDef => {
  const detail = DETAILS.find((d) => d.slug === id)!;
  return courseFromDetail(detail, spansTrack(detail, DETAILS));
};
/** The courses as Aaj's read lists them (course-parts.tsx `useCourse`): the catalog's cards on the track, each with its stages. */
const listed = (view: TrackView): TrackView & { readonly courses: readonly CourseDef[] } => ({ ...view, courses: COURSE_SLUGS.map((slug) => ({ ...def(slug), live: courseCard(slug, view).live })) });
const slugs = (view: ReturnType<typeof courseOf>) => [...view.stages.flatMap((s) => s.modules), ...view.other].flatMap((m) => m.chapters.flatMap((c) => [...(c.lesson === null ? [] : [c.lesson]), ...c.problems])).map((x) => x.slug);

describe("a course from the catalog", () => {
  it("is the catalog's card: its slug, track, chip, one code language, range, words and cover; no stages until its page", () => {
    const card = courseCard("dsa-java", TRACK);
    const course = courseFromCard(card);
    expect(course).toMatchObject({ id: "dsa-java", track: LAUNCH_TRACK, kind: "dsa", lang: "java", from: "S4", to: "S8", title: ["DSA in Java"], tone: "teal", motif: "dots", label: "DSA · Java", default: false, live: true });
    expect(course.stats).toEqual(card.stats);
    expect(course.stages).toEqual([]);
    // A language Learn does not filter code by is every language; a course filled by hand has no range.
    expect(courseFromCard({ ...card, codeLang: "rust" as "java", from: null, to: null })).toMatchObject({ lang: null, from: null, to: null });
    expect(courseFromCard({ ...card, track: null }).track).toBe(LAUNCH_TRACK);
  });

  it("gets its stages from its page: each section's stage and title, the chapters it plans in the course's language", () => {
    const cpp = def("cpp");
    expect(cpp.stages.map((s) => s.id)).toEqual(["S0", "S1", "S2", "S3"]);
    expect(cpp.stages[0]!.title).toEqual(["Getting started: from zero to your first program"]);
    expect(cpp.stages[0]!.chapters).toEqual(STAGES[0]!.chapters);
    expect(def("track-java").stages).toHaveLength(14);
    const s8 = STAGES.find((s) => s.id === "S8")!;
    expect(def("dsa-cpp").stages[4]!.chapters).not.toContain("java-interview-deep-dive");
    expect(def("dsa-cpp").stages[4]!.chapters).toHaveLength(s8.chapters.length - 2);
    expect(def("dsa-java").stages[4]!.chapters).toHaveLength(s8.chapters.length - 1);
    expect(def("cpp").langOnly).toEqual({ "cpp-interview-deep-dive": "cpp", "java-interview-deep-dive": "java", "java-for-cpp-learners": "java", "cpp-for-java-learners": "cpp" });
    // A section of no stage (a course filled by hand) is numbered.
    const manual = courseFromDetail({ ...courseDetail("cpp"), sections: [{ id: "a", stage: null, title: "Warm-up", plannedChapters: [], modules: [] }] }, true);
    expect(manual.stages).toEqual([{ id: "1", title: ["Warm-up"], chapters: [], modules: [], toCome: [] }]);
    expect(chapterPlaces(cpp.stages).get("what-is-a-program")).toEqual({ stage: 0, at: 1 });
  });

  it("spans its track when every other course of the track starts and ends on one of its stages: only the tracks, and a course of a track of its own", () => {
    expect(COURSE_SLUGS.filter((slug) => def(slug).everyStage)).toEqual(["track-cpp", "track-java", "learn-c", "learn-cpp", "learn-java", "learn-python", "learn-javascript", "interview-patterns", "interview-classics", "sql", "maths-for-cp", "learn-numpy", "learn-pandas", "concurrency", "learn-shell", ...ML]);
    // With the track's only course, or one filled by hand, it is its own whole.
    expect(spansTrack(DETAILS[2]!, [DETAILS[2]!])).toBe(true);
    expect(spansTrack({ ...DETAILS[2]!, from: null, to: null }, DETAILS)).toBe(true);
    // The catalog not read yet: no course with a range spans.
    expect(spansTrack(DETAILS[0]!, undefined)).toBe(false);
    // Another track's courses do not count.
    expect(spansTrack(DETAILS[2]!, DETAILS.map((d) => ({ ...d, track: "sql" })))).toBe(true);
  });

  it("is named in an address by a slug of its shape, its language read from it until the catalog is read", () => {
    for (const slug of COURSE_SLUGS) expect(courseFromAddress(`?course=${slug}`), slug).toBe(slug);
    for (const bad of ["?course=", "?course=../x", "?course=Cpp", "?course=a%20b", "", "?track=dsa-cp"]) expect(courseFromAddress(bad), bad).toBeNull();
    // NumPy, pandas and the ML parts are read in Python, which their slugs do not say: the built-in list does (catalog-id.ts).
    const told = COURSE_SLUGS.filter((slug) => slug !== "learn-numpy" && slug !== "learn-pandas" && !ML.includes(slug));
    expect(told.map(langOfCourse)).toEqual(told.map((slug) => def(slug).lang));
    expect(["python", "c", "rust"].map(langOfCourse)).toEqual(["python", null, null]);
    expect(langOfCourse(null)).toBeNull();
  });

  it("has a drawing in /art and a colour for every course and sheet of the built-in catalog, and for any the staff make", () => {
    const drawn = (picture: string) => existsSync(join(__dirname, `../../public/art/${picture}.webp`));
    for (const node of LAUNCH_CATALOG.nodes.filter((n) => n.kind === "course" || n.kind === "sheet")) {
      const meta = node.meta as { readonly group: string; readonly codeLang?: "cpp" | null };
      expect(drawn(lookOf({ slug: node.slug!, group: meta.group, codeLang: meta.codeLang ?? null }).picture), node.slug!).toBe(true);
    }
    // One of the staff's own: by its subject or its language, else a book in the colour they gave it.
    expect(lookOf({ slug: "dbms-in-a-week", group: "Databases", codeLang: null })).toEqual({ picture: "dbms", tone: "blue" });
    expect(lookOf({ slug: "rust-by-hand", group: "Rust", codeLang: "java" }).picture).toBe("java");
    const tones = COVER_TONES.map((tone) => lookOf({ slug: "rust", group: "Rust", codeLang: null, tone }));
    expect(new Set(tones.map((l) => l.picture))).toEqual(new Set(["book"]));
    expect(new Set(tones.map((l) => l.tone)).size).toBe(COVER_TONES.length);
  });

  it("lists the ML tracks as one path: its parts numbered in order, each with a look of its own, under one heading", () => {
    expect(ML.map(mlPart)).toEqual(Array.from({ length: ML_PATH.parts }, (_, i) => i + 1));
    expect(["ml-m15", "ml-m", "learn-numpy", "track-cpp"].map(mlPart)).toEqual([null, null, null, null]);
    expect(new Set(ML.map((slug) => lookOf({ slug, group: "ml", codeLang: "python" }).picture)).size).toBe(ML.length);
    const path = partsOf(COURSE_SLUGS.map((slug) => courseCard(slug))).find((p) => p.part.id === "ml")!;
    expect(path.part.title).toBe("Machine Learning and AI");
    expect(path.cards.map((c) => c.slug)).toEqual(ML);
  });

  it("says a card's line without the count it opens with", () => {
    expect(lineOf("460 problems: the basics, classes and the STL.")).toBe("The basics, classes and the STL.");
    expect(lineOf("40 problems on moving two ends well.")).toBe("40 problems on moving two ends well.");
  });

  it("falls back, for Aaj on a site with no course at all, to a course with nothing in it", () => {
    const none = courseById(DEFAULT_COURSE)!;
    expect(none).toMatchObject({ stages: [], live: false });
    expect(courseOf(TRACK, none).total).toBe(0);
    expect(courseById("cpp")).toBeUndefined();
  });
});

describe("a course, from the track", () => {
  it("C++ from zero: its four stages, C++'s hands-on and not Java's, the five-language problem and the choice question", () => {
    const cpp = courseOf(TRACK, def("cpp"));
    expect(cpp.course?.id).toBe("cpp");
    expect(cpp.stages.map((s) => s.stage.id)).toEqual(["S0", "S1", "S2", "S3"]);
    const [s0, s1, s2] = cpp.stages;
    expect(s0!.modules.map((m) => m.title)).toEqual(["How to learn", "First program and first mistakes"]);
    expect([s0!.state, s0!.chapters, s0!.planned, s0!.done, s0!.total]).toEqual(["full", 5, 5, 5, 8]);
    expect([s1!.state, s1!.chapters, s1!.planned]).toEqual(["partial", 1, 19]);
    expect(s2!.state).toBe("soon");
    expect(slugs(cpp)).toContain("hello-braces-cpp");
    expect(slugs(cpp)).not.toContain("hello-braces-java");
    expect(slugs(cpp)).toEqual(expect.arrayContaining(["hello-name", "hello-check", "debug-line-left", "marks-total"]));
    expect(slugs(cpp)).not.toContain("prefix-sums");
    expect(cpp.other).toEqual([]);
    // The choice question shows (a quiz) but counts neither as a problem nor in done-of-total (owner, 17 Dec 2026).
    expect([cpp.done, cpp.total, cpp.lessons, cpp.problems]).toEqual([5, 10, 6, 4]);
    expect(cpp.next?.item.slug).toBe("hello-check");
  });

  it("Java from zero is the mirror: Java's hands-on, not C++'s", () => {
    const java = courseOf(TRACK, def("java"));
    expect(slugs(java)).toContain("hello-braces-java");
    expect(slugs(java)).not.toContain("hello-braces-cpp");
    expect([java.stages[0]!.done, java.stages[0]!.total]).toEqual([4, 8]);
    expect(java.next?.item.slug).toBe("hello-braces-java");
  });

  it("DSA in C++ holds only S4's module: the Java-only chapter is left out, and S8 does not plan it", () => {
    const dsa = courseOf(TRACK, def("dsa-cpp"));
    expect(dsa.stages.map((s) => s.stage.id)).toEqual(["S4", "S5", "S6", "S7", "S8"]);
    expect(dsa.stages.flatMap((s) => s.modules.map((m) => m.title))).toEqual(["Prefix sums"]);
    expect(dsa.stages[4]!.state).toBe("soon");
    expect(dsa.stages[4]!.planned).toBe(def("dsa-cpp").stages[4]!.chapters.length);
    const java = courseOf(TRACK, def("dsa-java"));
    expect(java.stages.flatMap((s) => s.modules.map((m) => m.title))).toEqual(["Prefix sums", "Language deep dives"]);
    expect([java.stages[4]!.state, java.stages[4]!.chapters, java.stages[4]!.planned]).toEqual(["partial", 1, 22]);
    expect(courseOf(TRACK, def("cp-cpp")).total).toBe(0);
  });

  it("shows what is no curriculum chapter only in the tracks, after the stages", () => {
    expect(courseOf(TRACK, def("track-cpp")).other.map((m) => m.title)).toEqual(["Warm-up"]);
    expect(courseOf(TRACK, def("track-java")).other.map((m) => m.title)).toEqual(["Warm-up"]);
    for (const id of ["cpp", "java", "dsa-cpp", "dsa-java", "cp-cpp", "cp-java"]) expect(courseOf(TRACK, def(id)).other, id).toEqual([]);
    const track = courseOf(TRACK, def("track-cpp"));
    expect(track.stages).toHaveLength(14);
    expect(track.stages[8]!.state).toBe("soon");
    expect(track.total).toBe(13);
  });

  it("lists the chapters still to come in their modules, in order, and counts only what is published", () => {
    // S6 as published before its lessons are written, its first two chapters' problems out; then one lesson of it.
    const s6 = STAGES[6]!;
    const [first, second, third] = s6.chapters as [string, string, string];
    const toCome = [
      { slug: "s6-binary-trees", title: "Binary trees", chapters: [first, second, third].map((slug) => ({ slug, title: `About ${slug}` })) },
      { slug: "s6-graph-basics", title: "Graph basics", chapters: [{ slug: "graph-representation", title: "Graphs" }] },
    ];
    const at = (slug: string, chapter: string | undefined, status: TrackItem["status"] = null): TrackItem => ({ ...problem(slug, slug, FIVE, status), ...(chapter === undefined ? {} : { chapter }) });
    const course = (come = toCome): CourseDef => ({ ...def("dsa-cpp"), stages: def("dsa-cpp").stages.map((s) => (s.id === "S6" ? { ...s, toCome: come } : s)) });
    const trees = { title: "Trees, as staff call it", slug: "s6-binary-trees", done: 1, items: [at("mirror", first, "done"), at("leaves", first), at("heap", second)] };
    const view: TrackView = { ...TRACK, modules: [trees] };
    const laid = courseOf(view, course());
    const stage = laid.stages[2]!;
    expect(stage.modules.map((m) => [m.title, m.done, m.total])).toEqual([["Trees, as staff call it", 1, 3], ["Graph basics", 0, 0]]);
    expect(stage.modules[0]!.chapters.map((c) => [c.toCome?.slug, c.lesson, c.problems.map((p) => p.slug), c.done, c.total])).toEqual([[first, null, ["mirror", "leaves"], 1, 2], [second, null, ["heap"], 0, 1], [third, null, [], 0, 0]]);
    expect([stage.state, stage.chapters, stage.done, stage.total]).toEqual(["partial", 0, 1, 3]);
    expect([laid.lessons, laid.problems, laid.done, laid.total, laid.next?.item.slug]).toEqual([0, 3, 1, 3, "leaves"]);
    // A stage with neither lessons, problems nor outlines is still coming soon.
    expect(laid.stages[0]!.state).toBe("soon");
    expect(lastStage(laid)).toBe(stage);
    // The second chapter's lesson comes: its problems follow it, the others stay around it.
    const after = courseOf({ ...view, modules: [{ ...trees, items: [at("mirror", first), lesson(second, "The heap"), at("heap", undefined)] }] }, course([{ ...toCome[0]!, chapters: [toCome[0]!.chapters[0]!, toCome[0]!.chapters[2]!] }]));
    expect(after.stages[2]!.modules[0]!.chapters.map((c) => [c.lesson?.slug ?? c.toCome?.slug, c.problems.map((p) => p.slug)])).toEqual([[first, ["mirror"]], [second, ["heap"]], [third, []]]);
    // With nothing published at all, the outlines alone; a course that has no S6 shows none of it.
    expect(courseOf(null, course()).stages[2]!.modules.map((m) => m.chapters.length)).toEqual([3, 1]);
    expect(lastStage(courseOf(null, course()))!.stage.id).toBe("S6");
    expect(courseOf(view, def("cpp")).total).toBe(0);
    // A chapter written for another language: neither it nor its problems.
    expect(itemsIn([at("a", "java-interview-deep-dive"), at("b", first)], "cpp", def("cpp").langOnly).map((i) => i.slug)).toEqual(["b"]);
  });

  it("with no course is the whole track in every language, every module after no stage", () => {
    const all = courseOf(TRACK);
    expect(all).toEqual(courseOf(TRACK, null));
    expect(all.course).toBeNull();
    expect(all.stages).toEqual([]);
    expect(slugs(all)).toEqual(expect.arrayContaining(["hello-braces-cpp", "hello-braces-java", "java-interview-deep-dive"]));
    expect(all.total).toBe(16);
    expect(courseModules(TRACK, def("track-java")).map((m) => [m.title, m.stage])).toEqual([
      ["How to learn", 0],
      ["First program and first mistakes", 0],
      ["Storing, reading and calculating data", 1],
      ["Prefix sums", 4],
      ["Language deep dives", 8],
      ["Warm-up", null],
    ]);
    expect(courseOf(null, def("cpp")).stages.every((s) => s.state === "soon")).toBe(true);
  });

  it("counts an item done in one course as done in every course that holds it", () => {
    const done = (id: string, slug: string) => courseOf(TRACK, def(id)).stages.flatMap((s) => s.modules.flatMap((m) => m.chapters.flatMap((c) => [...(c.lesson === null ? [] : [c.lesson]), ...c.problems]))).find((x) => x.slug === slug)?.status;
    for (const id of ["cpp", "java", "track-cpp", "track-java"]) {
      expect(done(id, "hello-name"), id).toBe("done");
      expect(done(id, "hello-world-in-studio"), id).toBe("done");
    }
  });

  it("is what Aaj picks from: only the courses the catalog says are live, in its order, each laid out; none without a track", () => {
    expect(liveCourses(listed(TRACK)).map((c) => c.course.id)).toEqual(["track-cpp", "track-java", "cpp", "java", "dsa-cpp", "dsa-java"]);
    const early = { ...TRACK, modules: TRACK.modules.slice(0, 3) };
    expect(liveCourses(listed(early)).map((c) => c.course.id)).toEqual(["track-cpp", "track-java", "cpp", "java"]);
    expect(liveCourses(listed(TRACK)).find((c) => c.course.id === "cpp")?.view.total).toBe(10);
    expect(liveCourses(null)).toEqual([]);
    expect(liveCourses(listed({ ...TRACK, modules: [] }))).toEqual([]);
    expect(liveCourses(TRACK)).toEqual([]);
  });

  it("keeps a course's own modules for a lesson's contents, and counts an item from a server without languages in every language", () => {
    const held = courseTrack(TRACK, def("cpp"));
    expect(held.modules.map((m) => m.title)).toEqual(["How to learn", "First program and first mistakes", "Storing, reading and calculating data"]);
    expect(held.modules[1]!.items.map((x) => x.slug)).not.toContain("hello-braces-java");
    // The course's ring and a lesson's contents count alike: 10 (the choice question not counted), as courseOf says.
    expect([held.items, held.done, held.modules[1]!.done]).toEqual([10, 5, 3]);
    expect(held.items).toBe(courseOf(TRACK, def("cpp")).total);
    const old = { kind: "problem" as const, slug: "x", title: "X", difficulty: null, estMinutes: 1, status: null, locked: false };
    expect(inLanguage(old, "java")).toBe(true);
    expect(inLanguage({ ...old, languages: ["cpp"] }, "java")).toBe(false);
    expect(inLanguage({ ...old, languages: ["cpp"] }, null)).toBe(true);
  });

  it("opens an item with its course", () => {
    expect(itemPath({ kind: "lesson", slug: "what-is-a-program" }, "cpp")).toBe("lessons/what-is-a-program?track=dsa-cp&course=cpp");
    expect(itemPath({ kind: "problem", slug: "hello-name" }, "dsa-java")).toBe("problems/hello-name?course=dsa-java");
    expect(itemPath({ kind: "lesson", slug: "what-is-a-program" }, null)).toBe("lessons/what-is-a-program?track=dsa-cp");
    expect(itemPath({ kind: "problem", slug: "hello-name" }, null)).toBe("problems/hello-name");
    expect(itemPath({ kind: "lesson", slug: "select-basics" }, "sql-zero", "sql")).toBe("lessons/select-basics?track=sql&course=sql-zero");
  });
});

describe("the course a device follows", () => {
  const memory = (): FlagStore & { data: Record<string, string> } => {
    const data: Record<string, string> = {};
    return { data, getItem: (key) => data[key] ?? null, setItem: (key, value) => void (data[key] = value) };
  };

  it("is kept per site, and only what could be a course's slug is read back", () => {
    const store = memory();
    expect(rememberedCourse(store, "demo")).toBeNull();
    rememberCourse(store, "demo", "java");
    expect(store.data[courseKey("demo")]).toBe("java");
    expect(courseKey("demo")).toBe("parikshaa.learn.demo.course");
    expect(rememberedCourse(store, "demo")).toBe("java");
    expect(rememberedCourse(store, "other")).toBeNull();
    // A slug of a course's shape is read back (the catalog says whether it still is one); anything else is not.
    store.data[courseKey("demo")] = "python";
    expect(rememberedCourse(store, "demo")).toBe("python");
    store.data[courseKey("demo")] = "../Java";
    expect(rememberedCourse(store, "demo")).toBeNull();
  });

  it("survives storage that is missing or refuses", () => {
    const refusing: FlagStore = {
      getItem: () => {
        throw new Error("private mode");
      },
      setItem: () => {
        throw new Error("private mode");
      },
    };
    expect(() => rememberCourse(refusing, "demo", "cpp")).not.toThrow();
    expect(rememberedCourse(refusing, "demo")).toBeNull();
    expect(() => rememberCourse(null, "demo", "cpp")).not.toThrow();
    expect(rememberedCourse(null, "demo")).toBeNull();
  });

  it("is the one last opened if it is live, else the default, else the first live one, else none", () => {
    const live = liveCourses(listed(TRACK)).map((c) => c.course);
    expect(pickCourse("java", live)?.id).toBe("java");
    expect(pickCourse("cp-cpp", live)?.id).toBe("track-cpp");
    expect(pickCourse(null, live)?.id).toBe("track-cpp");
    expect(pickCourse(null, live.filter((c) => !c.default))?.id).toBe("track-java");
    expect(pickCourse("java", [])).toBeNull();
  });
});

describe("a lesson in one language", () => {
  const block = (lang: string, src: string, caption?: string, output?: string) =>
    [`\`\`\`${lang}`, src, "```", ...(caption === undefined ? [] : ["", `*${caption}*`]), ...(output === undefined ? [] : ["", "Output:", "", "```text", output, "```"])].join("\n");
  const body = (...sections: readonly (readonly [string, ...string[]])[]) => `${sections.map(([heading, ...parts]) => [`## ${heading}`, ...parts].join("\n\n")).join("\n\n")}\n`;

  it("is unchanged with no course", () => {
    const md = body(["Worked examples (C++ and Java)", "Two ways.", block("cpp", "cout << 1;"), block("java", "System.out.println(1);")]);
    expect(forLanguage(md, null)).toBe(md);
  });

  it("drops the other language's block with its caption and output, and keeps this language's with theirs", () => {
    const md = body([
      "Worked examples (C++ and Java)",
      "Print one line.",
      block("cpp", 'cout << "Hi\\n";', "Example 1 in C++.", "Hi"),
      block("java", 'System.out.println("Hi");', "Example 1 in Java.", "Hi"),
      "Then two lines.",
      block("cpp", "cout << 1 << 2;", "Example 2 in C++."),
      block("java", "System.out.print(12);", "Example 2 in Java."),
    ]);
    const cpp = forLanguage(md, "cpp");
    expect(cpp).toBe(
      body(["Worked examples (C++ and Java)", "Print one line.", block("cpp", 'cout << "Hi\\n";', "Example 1 in C++.", "Hi"), "Then two lines.", block("cpp", "cout << 1 << 2;", "Example 2 in C++.")]),
    );
    const java = forLanguage(md, "java");
    expect(java).not.toContain("```cpp");
    expect(java).not.toContain("in C++.");
    expect(java).toContain("*Example 1 in Java.*");
    expect(java).toContain("*Example 2 in Java.*");
    expect(java.match(/Output:/g)).toHaveLength(1);
    expect(java).toContain("Then two lines.");
  });

  it("drops a section about the other language only, and keeps one naming both or neither", () => {
    const md = body(
      ["The shape of a C++ program", block("cpp", "int main() {}", "C++.")],
      ["The shape of a Java program", block("java", "class Main {}", "Java.")],
      ["Java: reading an exception and its stack trace", "Read the first line."],
      ["Fast I/O in C++", "Use `cin.tie(0)`."],
      ["C++ and Java: what is different", "Braces in both."],
      ["Common mistakes", "Off by one."],
      ["JavaScript is another language", "Not this course."],
    );
    const cpp = forLanguage(md, "cpp");
    expect(cpp).toContain("## The shape of a C++ program");
    expect(cpp).toContain("## Fast I/O in C++");
    expect(cpp).not.toContain("The shape of a Java program");
    expect(cpp).not.toContain("stack trace");
    expect(cpp).toContain("## C++ and Java: what is different");
    expect(cpp).toContain("## Common mistakes");
    expect(cpp).toContain("## JavaScript is another language");
    const java = forLanguage(md, "java");
    expect(java).not.toContain("The shape of a C++ program");
    expect(java).not.toContain("Fast I/O in C++");
    expect(java).toContain("## The shape of a Java program");
    expect(java).toContain("## Java: reading an exception and its stack trace");
    expect(java).toContain("## C++ and Java: what is different");
  });

  it("keeps a section whose only code is in the other language: it is the only example of its idea", () => {
    const md = body(["A variable is a named box", "A box with a name.", block("cpp", "int marks = 90;", "A box in C++.")]);
    expect(forLanguage(md, "java")).toBe(md);
  });

  it("reads fences as the renderer does: ~~~, c++, indented, a heading inside code; and never touches other languages' code", () => {
    const md = [
      "## Both",
      "",
      "  ~~~c++",
      "## not a heading",
      "  ~~~",
      "",
      "*Tilde C++.*",
      "",
      "```java",
      "int x = 1;",
      "```",
      "",
      "```bash",
      "g++ main.cpp",
      "```",
      "",
      "```python",
      "print(1)",
      "```",
      "",
      "```text",
      "1",
      "```",
      "",
    ].join("\n");
    const java = forLanguage(md, "java");
    expect(java).not.toContain("~~~c++");
    expect(java).not.toContain("not a heading");
    expect(java).not.toContain("Tilde C++.");
    expect(java).toContain("```java");
    expect(java).toContain("```bash");
    expect(java).toContain("```python");
    expect(java).toContain("```text");
    const cpp = forLanguage(md, "cpp");
    expect(cpp).toContain("## not a heading");
    expect(cpp).not.toContain("int x = 1;");
    expect(cpp).toContain("g++ main.cpp");
  });

  it("on a lesson shaped like S0's Hello: the C++ course keeps the shape of a C++ program and leaves out Java's", () => {
    const hello = body(
      ["Why this matters", "Every program starts here."],
      ["The shape of a C++ program", "Here is the shape.", block("cpp", "#include <iostream>\nint main() {}")],
      ["The shape of a Java program", "Here is the shape.", block("java", "public class Main {}")],
      ["The starter: input already read, you fill in 'yahan likho'", block("cpp", "// yahan likho")],
      [
        "Worked examples (C++ and Java)",
        block("cpp", 'cout << "Namaste";', "Example 1 in C++: one fixed line.", "Namaste"),
        block("java", 'System.out.print("Namaste");', "Example 1 in Java.", "Namaste"),
      ],
      ["C++ and Java: what is different", "Semicolons in both."],
    );
    const cpp = forLanguage(hello, "cpp");
    expect(cpp).toContain("## The shape of a C++ program");
    expect(cpp).not.toContain("## The shape of a Java program");
    expect(cpp).not.toContain("```java");
    expect(cpp).toContain("*Example 1 in C++: one fixed line.*");
    const java = forLanguage(hello, "java");
    expect(java).toContain("## The shape of a Java program");
    expect(java).not.toContain("## The shape of a C++ program");
    expect(java).not.toContain("Example 1 in C++");
    // The starter's only example is in C++: it stays for Java learners too.
    expect(java).toContain("// yahan likho");
  });
});
