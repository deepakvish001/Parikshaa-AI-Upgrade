import type { TrackItem, TrackView } from "../practice/client.ts";
import type { FlagStore } from "./flag.ts";
import { LAUNCH_TRACK } from "./launch.ts";
import { LAUNCH_STAGES, type LaunchStage } from "./launch-course.ts";
import type { Tri } from "./screens.ts";

/**
 * Learn's courses (owner, 1 Dec 2026: "DSA ka course alag, CPP ka alag, JAVA
 * ka alag, CP ka course, and ek track alag se ... merge karke"): eight views
 * of the one launch track (`dsa-cp`, launch.ts), each a range of its 13
 * stages in one code language.
 *
 * - C++ and Java: S0–S3, each with its own language's code only.
 * - DSA in C++ and DSA in Java: S4–S8. CP in C++ and CP in Java: S9–S12.
 * - The two tracks: S0–S12, in C++ or in Java.
 *
 * Written by hand: the courses are the owner's product decision, not part of
 * the curriculum (courses.test.ts ties them to launch-course.ts and
 * dsa-cp.json). A course is a filter, so there is no content of its own, and
 * progress is the items' own: a chapter done in one course is done in every
 * course that has it. The Courses page shows only a course with something
 * published in its stages and its language; the rest appear by themselves
 * when their content is imported. A course's page lays it out as the launch
 * Course screen does (LearnCourse.tsx); a lesson opened in a course shows
 * only that course's code (`forLanguage`).
 */

export type CodeLang = "cpp" | "java";
export type CourseKind = "track" | "lang" | "dsa" | "cp";

export interface CourseDef {
  /** Its address, course/<id>; `cpp`, `java`, or ending in `-cpp`/`-java` (launch.ts `langOfCourse`). */
  readonly id: string;
  readonly track: string;
  /** The chip it falls under on the Courses page. */
  readonly kind: CourseKind;
  readonly lang: CodeLang;
  /** Its first stage's id, and its last's (both in the course). */
  readonly from: string;
  readonly to: string;
  readonly title: Tri;
  /** The line under the course page's title. */
  readonly sub: Tri;
  /** The cover's colour, by kind: tracks pen, language courses coin, DSA teal, CP ai. */
  readonly tone: "pen" | "teal" | "coin" | "ai";
  /** The cover's pattern, by language: C++ grid, Java dots. */
  readonly motif: "grid" | "dots";
  /** The cover's corner text (Latin; upper case by CSS). */
  readonly label: string;
}

const course = (c: Omit<CourseDef, "track">): CourseDef => ({ ...c, track: LAUNCH_TRACK });

/** In the Courses page's order: the two tracks, the language courses, DSA and CP, C++ before Java in each pair. */
export const COURSES: readonly CourseDef[] = [
  course({
    id: "track-cpp",
    kind: "track",
    lang: "cpp",
    from: "S0",
    to: "S12",
    title: ["C++, DSA and CP", "C++, DSA aur CP", "C++, DSA और CP"],
    sub: [
      "All 13 stages in C++: from your first program to interviews, contests and ICPC.",
      "Saare 13 stage C++ me: pehle program se interview, contest aur ICPC tak.",
      "सारे 13 चरण C++ में: पहले प्रोग्राम से इंटरव्यू, कॉन्टेस्ट और ICPC तक।",
    ],
    tone: "pen",
    motif: "grid",
    label: "C++ · DSA · CP",
  }),
  course({
    id: "track-java",
    kind: "track",
    lang: "java",
    from: "S0",
    to: "S12",
    title: ["Java, DSA and CP", "Java, DSA aur CP", "Java, DSA और CP"],
    sub: [
      "All 13 stages in Java: from your first program to interviews, contests and ICPC.",
      "Saare 13 stage Java me: pehle program se interview, contest aur ICPC tak.",
      "सारे 13 चरण Java में: पहले प्रोग्राम से इंटरव्यू, कॉन्टेस्ट और ICPC तक।",
    ],
    tone: "pen",
    motif: "dots",
    label: "Java · DSA · CP",
  }),
  course({
    id: "cpp",
    kind: "lang",
    lang: "cpp",
    from: "S0",
    to: "S3",
    title: ["C++ from zero", "C++ shuru se", "शुरू से C++"],
    sub: [
      "From your first program to STL, complexity and a first contest, with C++ code only.",
      "Pehle program se STL, complexity aur pehle contest tak, sirf C++ code ke saath.",
      "पहले प्रोग्राम से STL, कॉम्प्लेक्सिटी और पहले कॉन्टेस्ट तक, सिर्फ़ C++ कोड के साथ।",
    ],
    tone: "coin",
    motif: "grid",
    label: "C++",
  }),
  course({
    id: "java",
    kind: "lang",
    lang: "java",
    from: "S0",
    to: "S3",
    title: ["Java from zero", "Java shuru se", "शुरू से Java"],
    sub: [
      "From your first program to Collections, complexity and a first contest, with Java code only.",
      "Pehle program se Collections, complexity aur pehle contest tak, sirf Java code ke saath.",
      "पहले प्रोग्राम से Collections, कॉम्प्लेक्सिटी और पहले कॉन्टेस्ट तक, सिर्फ़ Java कोड के साथ।",
    ],
    tone: "coin",
    motif: "dots",
    label: "Java",
  }),
  course({
    id: "dsa-cpp",
    kind: "dsa",
    lang: "cpp",
    from: "S4",
    to: "S8",
    title: ["DSA in C++", "DSA, C++ me", "C++ में DSA"],
    sub: [
      "Array techniques to trees, graphs, DP and interview rounds, in C++.",
      "Array techniques se trees, graphs, DP aur interview rounds tak, C++ me.",
      "ऐरे की तकनीकों से ट्री, ग्राफ़, DP और इंटरव्यू राउंड तक, C++ में।",
    ],
    tone: "teal",
    motif: "grid",
    label: "DSA · C++",
  }),
  course({
    id: "dsa-java",
    kind: "dsa",
    lang: "java",
    from: "S4",
    to: "S8",
    title: ["DSA in Java", "DSA, Java me", "Java में DSA"],
    sub: [
      "Array techniques to trees, graphs, DP and interview rounds, in Java.",
      "Array techniques se trees, graphs, DP aur interview rounds tak, Java me.",
      "ऐरे की तकनीकों से ट्री, ग्राफ़, DP और इंटरव्यू राउंड तक, Java में।",
    ],
    tone: "teal",
    motif: "dots",
    label: "DSA · Java",
  }),
  course({
    id: "cp-cpp",
    kind: "cp",
    lang: "cpp",
    from: "S9",
    to: "S12",
    title: ["CP in C++", "CP, C++ me", "C++ में CP"],
    sub: ["Codeforces 1300 to 2200, contest craft and ICPC, in C++.", "Codeforces 1300 se 2200, contest craft aur ICPC, C++ me.", "Codeforces 1300 से 2200, कॉन्टेस्ट का हुनर और ICPC, C++ में।"],
    tone: "ai",
    motif: "grid",
    label: "CP · C++",
  }),
  course({
    id: "cp-java",
    kind: "cp",
    lang: "java",
    from: "S9",
    to: "S12",
    title: ["CP in Java", "CP, Java me", "Java में CP"],
    sub: ["Codeforces 1300 to 2200, contest craft and ICPC, in Java.", "Codeforces 1300 se 2200, contest craft aur ICPC, Java me.", "Codeforces 1300 से 2200, कॉन्टेस्ट का हुनर और ICPC, Java में।"],
    tone: "ai",
    motif: "dots",
    label: "CP · Java",
  }),
];

/** What Aaj and the bare /course follow while this device has opened no course. */
export const DEFAULT_COURSE = "track-cpp";

export const KIND_NAMES: Readonly<Record<CourseKind, Tri>> = {
  track: ["Full track", "Poora track", "पूरा ट्रैक"],
  lang: ["Language basics", "Bhasha ki neev", "भाषा की नींव"],
  dsa: ["DSA", "DSA", "DSA"],
  cp: ["CP", "CP", "CP"],
};

export const LANG_NAMES: Readonly<Record<CodeLang, string>> = { cpp: "C++", java: "Java" };

/**
 * The curriculum's chapters written in one language ("Ye (poora) chapter
 * C++/Java ka hai"): each is only in that language's courses. "C++ for Java
 * learners" (S9) is in CP in C++ and the C++ track, for a learner moving
 * from DSA in Java to CP in C++; "Java for C++ learners" (S8) in the Java ones.
 */
export const LANGUAGE_CHAPTERS: Readonly<Record<string, CodeLang>> = {
  "cpp-interview-deep-dive": "cpp",
  "java-interview-deep-dive": "java",
  "java-for-cpp-learners": "java",
  "cpp-for-java-learners": "cpp",
};

export const courseById = (id: string | null): CourseDef | undefined => (id === null ? undefined : COURSES.find((c) => c.id === id));

const stageIndex = (id: string): number => LAUNCH_STAGES.findIndex((s) => s.id === id);

/** A course's stages, by index in LAUNCH_STAGES: every one for no course. */
function rangeOf(course: CourseDef | null): readonly [number, number] {
  return course === null ? [0, LAUNCH_STAGES.length - 1] : [stageIndex(course.from), stageIndex(course.to)];
}

/** A course's stages, in order. */
export const stagesOf = (course: CourseDef): readonly LaunchStage[] => {
  const [from, to] = rangeOf(course);
  return LAUNCH_STAGES.slice(from, to + 1);
};

/** A stage's chapters as a course in `lang` plans them: without the other language's own chapters. */
export const plannedChapters = (stage: LaunchStage, lang: CodeLang | null): readonly string[] =>
  stage.chapters.filter((slug) => lang === null || (LANGUAGE_CHAPTERS[slug] ?? lang) === lang);

/** Whether a course in `lang` shows an item: a lesson always, a problem when it is offered in `lang` (or names no language). */
export const inLanguage = (item: Pick<TrackItem, "kind" | "languages">, lang: CodeLang | null): boolean =>
  lang === null || item.kind === "lesson" || item.languages === undefined || item.languages.length === 0 || item.languages.includes(lang);

/* ---------------- the course, from the track ---------------- */

/** A chapter: its lesson and the problems after it (a module may start with problems, before any lesson). */
export interface Chapter {
  readonly lesson: TrackItem | null;
  readonly problems: readonly TrackItem[];
  readonly done: number;
  readonly total: number;
}

export interface CourseModule {
  readonly title: string;
  readonly chapters: readonly Chapter[];
  readonly done: number;
  readonly total: number;
}

export interface CourseStage {
  readonly stage: LaunchStage;
  readonly modules: readonly CourseModule[];
  readonly done: number;
  readonly total: number;
  /** How many of the stage's planned chapters have their lesson here. */
  readonly chapters: number;
  /** How many chapters the stage plans in the course's language (`plannedChapters`). */
  readonly planned: number;
  /** Nothing published yet, some of its chapters, or all of them. */
  readonly state: "soon" | "partial" | "full";
}

/** The next thing to do: the first lesson or problem, in the course's order, not done and not locked. */
export interface CourseNext {
  readonly item: TrackItem;
  readonly stage: CourseStage | null;
  readonly module: CourseModule;
  readonly chapter: Chapter;
}

export interface CourseView {
  /** The course this is, or null for the whole track in both languages. */
  readonly course: CourseDef | null;
  /** The course's own stages. */
  readonly stages: readonly CourseStage[];
  /** Modules none of whose lessons is a curriculum chapter, after the stages: only in a course of every stage. */
  readonly other: readonly CourseModule[];
  readonly done: number;
  readonly total: number;
  readonly lessons: number;
  readonly problems: number;
  readonly next: CourseNext | null;
}

/** A track module in a course: its stage (by index; null when none of its lessons is a curriculum chapter) and the items the course shows. */
export interface PlacedModule {
  readonly title: string;
  readonly stage: number | null;
  readonly items: readonly TrackItem[];
}

/** Every curriculum chapter's place: its stage and its position in the whole course. */
export const CHAPTER_AT: ReadonlyMap<string, { readonly stage: number; readonly at: number }> = new Map(
  LAUNCH_STAGES.flatMap((s, stage) => s.chapters.map((slug) => [slug, { stage }] as const)).map(([slug, place], at) => [slug, { ...place, at }]),
);

const isDone = (item: TrackItem) => item.status === "done";
const count = (items: readonly TrackItem[]) => ({ done: items.filter(isDone).length, total: items.length });

/** A module's items as chapters: each lesson starts one, and the problems after it are its own. */
export function chaptersOf(items: readonly TrackItem[]): readonly Chapter[] {
  const groups: { lesson: TrackItem | null; problems: TrackItem[] }[] = [];
  for (const item of items) {
    if (item.kind === "lesson") groups.push({ lesson: item, problems: [] });
    else if (groups.length === 0) groups.push({ lesson: null, problems: [item] });
    else groups.at(-1)!.problems.push(item);
  }
  return groups.map((g) => ({ ...g, ...count(g.lesson === null ? g.problems : [g.lesson, ...g.problems]) }));
}

export const chapterItems = (chapter: Chapter): readonly TrackItem[] => (chapter.lesson === null ? chapter.problems : [chapter.lesson, ...chapter.problems]);

/** The items a course in `lang` shows: its language's problems, and no chapter written in the other language (its lesson and the problems after it). */
function itemsIn(items: readonly TrackItem[], lang: CodeLang | null): readonly TrackItem[] {
  if (lang === null) return items;
  const out: TrackItem[] = [];
  let skipping = false;
  for (const item of items) {
    if (item.kind === "lesson") skipping = (LANGUAGE_CHAPTERS[item.slug] ?? lang) !== lang;
    if (!skipping && inLanguage(item, lang)) out.push(item);
  }
  return out;
}

/**
 * The track's modules a course holds, in the curriculum's order. A module is
 * placed by its first lesson that is a curriculum chapter (its stage decided
 * before anything is left out); one outside the course's stages is left out,
 * and one that cannot be placed only shows in a course of every stage. Its
 * items are those of the course's language; a module left with none is left out.
 */
export function courseModules(view: TrackView | null, course: CourseDef | null): readonly PlacedModule[] {
  const [from, to] = rangeOf(course);
  const everyStage = from === 0 && to === LAUNCH_STAGES.length - 1;
  const lang = course?.lang ?? null;
  const placed: { module: PlacedModule; at: number; index: number }[] = [];
  const other: PlacedModule[] = [];
  (view?.modules ?? []).forEach((m, index) => {
    const place = m.items.flatMap((item) => (item.kind === "lesson" ? (CHAPTER_AT.get(item.slug) ?? []) : []))[0];
    if (place === undefined ? !everyStage : place.stage < from || place.stage > to) return;
    const items = itemsIn(m.items, lang);
    if (items.length === 0) return;
    const module: PlacedModule = { title: m.title, stage: place?.stage ?? null, items };
    if (place === undefined) other.push(module);
    else placed.push({ module, at: place.at, index });
  });
  placed.sort((a, b) => a.at - b.at || a.index - b.index);
  return [...placed.map((p) => p.module), ...other];
}

/**
 * A course laid out in its stages; with no track (not published yet), every
 * stage is coming soon. With no course, the whole track in both languages.
 */
export function courseOf(view: TrackView | null, course: CourseDef | null = null): CourseView {
  const [from, to] = rangeOf(course);
  const lang = course?.lang ?? null;
  const placed = courseModules(view, course).map((m) => ({ placed: m, module: { title: m.title, chapters: chaptersOf(m.items), ...count(m.items) } as CourseModule }));
  const stages = LAUNCH_STAGES.slice(from, to + 1).map((stage, k): CourseStage => {
    const i = from + k;
    const here = placed.filter((p) => p.placed.stage === i);
    const modules = here.map((p) => p.module);
    const chapters = new Set(here.flatMap((p) => p.placed.items.filter((item) => item.kind === "lesson" && CHAPTER_AT.get(item.slug)?.stage === i).map((item) => item.slug))).size;
    const planned = plannedChapters(stage, lang).length;
    const done = modules.reduce((n, m) => n + m.done, 0);
    const total = modules.reduce((n, m) => n + m.total, 0);
    return { stage, modules, done, total, chapters, planned, state: modules.length === 0 ? "soon" : chapters < planned ? "partial" : "full" };
  });
  const other = placed.filter((p) => p.placed.stage === null).map((p) => p.module);
  const firstIn = (stage: CourseStage | null, modules: readonly CourseModule[]): CourseNext | null => {
    for (const module of modules) {
      for (const chapter of module.chapters) {
        const item = chapterItems(chapter).find((x) => !isDone(x) && !x.locked);
        if (item !== undefined) return { item, stage, module, chapter };
      }
    }
    return null;
  };
  let next: CourseNext | null = null;
  for (const stage of stages) {
    next = firstIn(stage, stage.modules);
    if (next !== null) break;
  }
  next ??= firstIn(null, other);
  const all = [...stages.flatMap((s) => s.modules), ...other].flatMap((m) => m.chapters.flatMap(chapterItems));
  return {
    course,
    stages,
    other,
    ...count(all),
    lessons: all.filter((x) => x.kind === "lesson").length,
    problems: all.filter((x) => x.kind === "problem").length,
    next,
  };
}

/** The track as a course holds it (its modules, in its order, with its items), for a lesson's contents and neighbours. */
export function courseTrack(view: TrackView, course: CourseDef): TrackView {
  const modules = courseModules(view, course).map((m) => ({ title: m.title, items: m.items, done: m.items.filter(isDone).length }));
  const items = modules.flatMap((m) => m.items);
  return { ...view, modules, items: items.length, done: items.filter(isDone).length };
}

export interface LiveCourse {
  readonly course: CourseDef;
  readonly view: CourseView;
}

/** The courses with something published in their stages and their language, in order: what the Courses page shows. */
export function liveCourses(view: TrackView | null): readonly LiveCourse[] {
  if (view === null) return [];
  return COURSES.map((course) => ({ course, view: courseOf(view, course) })).filter((c) => c.view.total > 0);
}

/** Where an item opens in a course: a lesson in Learn's reader with the track and the course, a problem in its workspace with the course. */
export function itemPath(item: Pick<TrackItem, "kind" | "slug">, courseId: string | null): string {
  const slug = encodeURIComponent(item.slug);
  const inCourse = courseId === null ? "" : `course=${encodeURIComponent(courseId)}`;
  return item.kind === "lesson" ? `lessons/${slug}?track=${LAUNCH_TRACK}${inCourse === "" ? "" : `&${inCourse}`}` : `problems/${slug}${inCourse === "" ? "" : `?${inCourse}`}`;
}

/* ---------------- a lesson in one language ---------------- */

/** The brand renderer's fence (packages/brand/src/markdown.tsx); it closes at the first line that starts with the same marker. */
const FENCE = /^\s*(```|~~~)\s*([\w+-]*)\s*$/;
const CPP_FENCES: ReadonlySet<string> = new Set(["cpp", "c++", "cc", "cxx"]);
const fenceLang = (tag: string): CodeLang | null => {
  const t = tag.toLowerCase();
  return CPP_FENCES.has(t) ? "cpp" : t === "java" ? "java" : null;
};
/** A heading names a language: C++ by its name, Java as a word (so "JavaScript" does not). */
const NAMES: Readonly<Record<CodeLang, RegExp>> = { cpp: /C\+\+/, java: /\bJava\b/ };

interface Fence {
  readonly start: number;
  readonly end: number;
  readonly lang: string;
}

/**
 * A lesson's Markdown for a course in one language (null: unchanged). The
 * lessons hold C++ and Java side by side (content-publish.ts `lessonBody`
 * writes a `## ` section each, its code blocks each followed by its
 * `*caption*` and, when it has one, `Output:` with a `text` block):
 *
 * 1. a section whose heading names the other language and not this one
 *    ("The shape of a Java program" in a C++ course) is left out whole; one
 *    naming both, or neither, is for everyone;
 * 2. in any other section with code in this language, each block in the other
 *    language goes, with its caption and its output after it;
 * 3. a section whose only code is in the other language stays as it is: it
 *    is the only example of its idea.
 *
 * Other code (`text`, `bash`, `python` …) is never touched.
 */
export function forLanguage(markdown: string, lang: CodeLang | null): string {
  if (lang === null) return markdown;
  const other: CodeLang = lang === "cpp" ? "java" : "cpp";
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const fences: Fence[] = [];
  const starts: number[] = [0];
  for (let i = 0; i < lines.length; i++) {
    const open = FENCE.exec(lines[i]!);
    if (open !== null) {
      let j = i + 1;
      while (j < lines.length && !lines[j]!.trim().startsWith(open[1]!)) j++;
      fences.push({ start: i, end: Math.min(j, lines.length - 1), lang: open[2] ?? "" });
      i = j;
    } else if (i > 0 && lines[i]!.startsWith("## ")) {
      starts.push(i);
    }
  }
  const drop = new Array<boolean>(lines.length).fill(false);
  const blank = (i: number) => lines[i]!.trim() === "";
  starts.forEach((start, n) => {
    const end = starts[n + 1] ?? lines.length;
    const heading = lines[start]!.startsWith("## ") ? lines[start]!.slice(3) : "";
    if (NAMES[other].test(heading) && !NAMES[lang].test(heading)) {
      drop.fill(true, start, end);
      return;
    }
    const here = fences.filter((f) => f.start >= start && f.start < end);
    if (!here.some((f) => fenceLang(f.lang) === lang)) return;
    const skipBlank = (i: number) => {
      while (i < end && blank(i)) i++;
      return i;
    };
    for (const f of here) {
      if (fenceLang(f.lang) !== other) continue;
      let k = skipBlank(f.end + 1);
      // Its caption: a one-line *paragraph*.
      if (k < end && /^\s*\*[^*].*\*\s*$/.test(lines[k]!) && (k + 1 >= end || blank(k + 1))) k = skipBlank(k + 1);
      // Its output: "Output:" and the text block after it.
      if (k < end && lines[k]!.trim() === "Output:") {
        const out = fences.find((g) => g.start === skipBlank(k + 1));
        if (out !== undefined && (out.lang === "" || out.lang.toLowerCase() === "text")) k = skipBlank(out.end + 1);
      }
      drop.fill(true, f.start, k);
    }
  });
  return lines.filter((_, i) => !drop[i]).join("\n");
}

/* ---------------- the course this device follows ---------------- */

/** Where this device keeps the course it last opened on a site. */
export const courseKey = (site: string): string => `parikshaa.learn.${site}.course`;

export function rememberCourse(store: FlagStore | null, site: string, id: string): void {
  try {
    store?.setItem(courseKey(site), id);
  } catch {
    // Kept for this page only.
  }
}

/** The course this device last opened on the site, if it is one. */
export function rememberedCourse(store: FlagStore | null, site: string): string | null {
  try {
    const id = store?.getItem(courseKey(site)) ?? null;
    return courseById(id) === undefined ? null : id;
  } catch {
    return null;
  }
}

/** The course Aaj follows: the one last opened here if it is live, else the default if live, else the first live one. */
export function pickCourse(remembered: string | null, live: readonly CourseDef[]): CourseDef | null {
  return live.find((c) => c.id === remembered) ?? live.find((c) => c.id === DEFAULT_COURSE) ?? live[0] ?? null;
}
