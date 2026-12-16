import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { TrackItem, TrackView } from "../practice/client.ts";
import {
  COURSES,
  courseById,
  courseKey,
  courseModules,
  courseOf,
  courseTrack,
  DEFAULT_COURSE,
  forLanguage,
  inLanguage,
  itemPath,
  LANGUAGE_CHAPTERS,
  liveCourses,
  pickCourse,
  plannedChapters,
  rememberCourse,
  rememberedCourse,
  stagesOf,
} from "./courses.ts";
import type { FlagStore } from "./flag.ts";
import { COURSE_IDS, courseFromAddress, LAUNCH_TRACK, langOfCourse } from "./launch.ts";
import { LAUNCH_STAGES } from "./launch-course.ts";

/**
 * Learn's eight courses (courses.ts; owner, 1 Dec 2026): their definitions
 * against the owner's split and the curriculum, how each lays the one track
 * out (its stages, its language, the chapters written in one language), a
 * lesson's code in one language, and the course a device follows.
 */

const ROOT = join(__dirname, "../../../..");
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

const def = (id: string) => courseById(id)!;
const slugs = (view: ReturnType<typeof courseOf>) => [...view.stages.flatMap((s) => s.modules), ...view.other].flatMap((m) => m.chapters.flatMap((c) => [...(c.lesson === null ? [] : [c.lesson]), ...c.problems])).map((x) => x.slug);

describe("the courses", () => {
  it("are eight, each with its own address, named for its language", () => {
    expect(COURSES.map((c) => c.id)).toEqual(["track-cpp", "track-java", "cpp", "java", "dsa-cpp", "dsa-java", "cp-cpp", "cp-java"]);
    expect(new Set(COURSES.map((c) => c.id)).size).toBe(8);
    for (const c of COURSES) {
      expect(langOfCourse(c.id), c.id).toBe(c.lang);
      expect(courseFromAddress(`?course=${c.id}`), c.id).toBe(c.id);
      expect(c.track).toBe(LAUNCH_TRACK);
    }
    for (const bad of ["?course=", "?course=../x", "?course=Cpp", "?course=a%20b", "", "?track=dsa-cp"]) expect(courseFromAddress(bad), bad).toBeNull();
    expect(langOfCourse("python")).toBeNull();
    expect(langOfCourse(null)).toBeNull();
    // The shell's own list, for a problem's way back without loading the courses, is the same.
    expect(COURSE_IDS).toEqual(COURSES.map((c) => c.id));
  });

  it("are the owner's split of the stages: the languages S0–S3, DSA S4–S8, CP S9–S12, the tracks all thirteen", () => {
    const ids = LAUNCH_STAGES.map((s) => s.id);
    for (const c of COURSES) {
      expect(ids, c.id).toContain(c.from);
      expect(ids, c.id).toContain(c.to);
      expect(ids.indexOf(c.from), c.id).toBeLessThanOrEqual(ids.indexOf(c.to));
    }
    const split = Object.fromEntries(COURSES.map((c) => [c.id, `${c.from}-${c.to}`]));
    expect(split).toEqual({ "track-cpp": "S0-S12", "track-java": "S0-S12", cpp: "S0-S3", java: "S0-S3", "dsa-cpp": "S4-S8", "dsa-java": "S4-S8", "cp-cpp": "S9-S12", "cp-java": "S9-S12" });
    expect(stagesOf(def("cpp")).map((s) => s.id)).toEqual(["S0", "S1", "S2", "S3"]);
    expect(stagesOf(def("track-java"))).toHaveLength(13);
  });

  it("have every title and line in English with no Devanagari, and a cover the CSS draws", () => {
    for (const c of COURSES) {
      for (const tri of [c.title, c.sub]) {
        expect(tri, c.id).toHaveLength(1);
        expect(tri[0].trim(), c.id).not.toBe("");
        expect(tri[0], c.id).not.toMatch(/[\u0900-\u097F]/);
      }
      expect(["pen", "teal", "coin", "ai"], c.id).toContain(c.tone);
      expect(["grid", "dots"], c.id).toContain(c.motif);
      expect(c.motif, c.id).toBe(c.lang === "cpp" ? "grid" : "dots");
    }
    const css = readFileSync(join(__dirname, "learn-course.css"), "utf8");
    for (const c of COURSES) {
      if (c.tone !== "pen") expect(css, c.tone).toContain(`.lc-tone-${c.tone}`);
      expect(css, c.motif).toContain(`.lc-m-${c.motif}`);
    }
    expect(courseById(DEFAULT_COURSE)).toBeDefined();
  });

  it("keep each chapter written in one language to that language's courses: the curriculum's own", () => {
    interface Curriculum {
      readonly levels: readonly { readonly modules: readonly { readonly chapters: readonly { slug: string; cpp_notes?: string; java_notes?: string }[] }[] }[];
    }
    const curriculum = JSON.parse(readFileSync(join(ROOT, "docs/content/curriculum/dsa-cp.json"), "utf8")) as Curriculum;
    const one: Record<string, string> = {};
    for (const chapter of curriculum.levels.flatMap((l) => l.modules.flatMap((m) => m.chapters))) {
      for (const notes of [chapter.cpp_notes, chapter.java_notes]) {
        const match = /^Ye (poora )?chapter (C\+\+|Java) ka hai/.exec(notes ?? "");
        if (match !== null) one[chapter.slug] = match[2] === "C++" ? "cpp" : "java";
      }
    }
    expect(LANGUAGE_CHAPTERS).toEqual(one);
    const s8 = LAUNCH_STAGES.find((s) => s.id === "S8")!;
    expect(plannedChapters(s8, "cpp")).not.toContain("java-interview-deep-dive");
    expect(plannedChapters(s8, "cpp")).toHaveLength(s8.chapters.length - 2);
    expect(plannedChapters(s8, "java")).toHaveLength(s8.chapters.length - 1);
    expect(plannedChapters(s8, null)).toEqual(s8.chapters);
  });
});

describe("a course, from the track", () => {
  it("C++ from zero: its four stages, C++'s hands-on and not Java's, the five-language problem and the choice question", () => {
    const cpp = courseOf(TRACK, def("cpp"));
    expect(cpp.course?.id).toBe("cpp");
    expect(cpp.stages.map((s) => s.stage.id)).toEqual(["S0", "S1", "S2", "S3"]);
    const [s0, s1, s2] = cpp.stages;
    expect(s0!.modules.map((m) => m.title)).toEqual(["How to learn", "First program and first mistakes"]);
    expect([s0!.state, s0!.chapters, s0!.planned, s0!.done, s0!.total]).toEqual(["full", 5, 5, 5, 9]);
    expect([s1!.state, s1!.chapters, s1!.planned]).toEqual(["partial", 1, 19]);
    expect(s2!.state).toBe("soon");
    expect(slugs(cpp)).toContain("hello-braces-cpp");
    expect(slugs(cpp)).not.toContain("hello-braces-java");
    expect(slugs(cpp)).toEqual(expect.arrayContaining(["hello-name", "hello-check", "debug-line-left", "marks-total"]));
    expect(slugs(cpp)).not.toContain("prefix-sums");
    expect(cpp.other).toEqual([]);
    expect([cpp.done, cpp.total, cpp.lessons, cpp.problems]).toEqual([5, 11, 6, 5]);
    expect(cpp.next?.item.slug).toBe("hello-check");
  });

  it("Java from zero is the mirror: Java's hands-on, not C++'s", () => {
    const java = courseOf(TRACK, def("java"));
    expect(slugs(java)).toContain("hello-braces-java");
    expect(slugs(java)).not.toContain("hello-braces-cpp");
    expect([java.stages[0]!.done, java.stages[0]!.total]).toEqual([4, 9]);
    expect(java.next?.item.slug).toBe("hello-braces-java");
  });

  it("DSA in C++ holds only S4's module: the Java-only chapter is left out, and S8 does not plan it", () => {
    const dsa = courseOf(TRACK, def("dsa-cpp"));
    expect(dsa.stages.map((s) => s.stage.id)).toEqual(["S4", "S5", "S6", "S7", "S8"]);
    expect(dsa.stages.flatMap((s) => s.modules.map((m) => m.title))).toEqual(["Prefix sums"]);
    expect(dsa.stages[4]!.state).toBe("soon");
    expect(dsa.stages[4]!.planned).toBe(plannedChapters(LAUNCH_STAGES[8]!, "cpp").length);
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
    expect(track.stages).toHaveLength(13);
    expect(track.stages[8]!.state).toBe("soon");
    expect(track.total).toBe(14);
  });

  it("with no course is the whole track in both languages, as before", () => {
    const all = courseOf(TRACK);
    expect(all).toEqual(courseOf(TRACK, null));
    expect(all.course).toBeNull();
    expect(all.stages.map((s) => s.stage.id)).toEqual(LAUNCH_STAGES.map((s) => s.id));
    expect(slugs(all)).toEqual(expect.arrayContaining(["hello-braces-cpp", "hello-braces-java", "java-interview-deep-dive"]));
    expect([all.stages[0]!.done, all.stages[0]!.total, all.stages[0]!.planned]).toEqual([5, 10, 5]);
    expect(all.total).toBe(17);
    expect(courseModules(TRACK, null).map((m) => [m.title, m.stage])).toEqual([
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

  it("is what the Courses page lists: only the courses with items, in order; none without a track", () => {
    expect(liveCourses(TRACK).map((c) => c.course.id)).toEqual(["track-cpp", "track-java", "cpp", "java", "dsa-cpp", "dsa-java"]);
    expect(liveCourses({ ...TRACK, modules: TRACK.modules.slice(0, 3) }).map((c) => c.course.id)).toEqual(["track-cpp", "track-java", "cpp", "java"]);
    expect(liveCourses(null)).toEqual([]);
    expect(liveCourses({ ...TRACK, modules: [] })).toEqual([]);
  });

  it("keeps a course's own modules for a lesson's contents, and counts an item from a server without languages in every language", () => {
    const held = courseTrack(TRACK, def("cpp"));
    expect(held.modules.map((m) => m.title)).toEqual(["How to learn", "First program and first mistakes", "Storing, reading and calculating data"]);
    expect(held.modules[1]!.items.map((x) => x.slug)).not.toContain("hello-braces-java");
    expect([held.items, held.done, held.modules[1]!.done]).toEqual([11, 5, 3]);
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
  });
});

describe("the course a device follows", () => {
  const memory = (): FlagStore & { data: Record<string, string> } => {
    const data: Record<string, string> = {};
    return { data, getItem: (key) => data[key] ?? null, setItem: (key, value) => void (data[key] = value) };
  };

  it("is kept per site, and only a course's id is read back", () => {
    const store = memory();
    expect(rememberedCourse(store, "demo")).toBeNull();
    rememberCourse(store, "demo", "java");
    expect(store.data[courseKey("demo")]).toBe("java");
    expect(courseKey("demo")).toBe("parikshaa.learn.demo.course");
    expect(rememberedCourse(store, "demo")).toBe("java");
    expect(rememberedCourse(store, "other")).toBeNull();
    store.data[courseKey("demo")] = "python";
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
    const live = liveCourses(TRACK).map((c) => c.course);
    expect(pickCourse("java", live)?.id).toBe("java");
    expect(pickCourse("cp-cpp", live)?.id).toBe(DEFAULT_COURSE);
    expect(pickCourse(null, live)?.id).toBe(DEFAULT_COURSE);
    expect(pickCourse(null, live.filter((c) => c.id !== DEFAULT_COURSE))?.id).toBe("track-java");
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
