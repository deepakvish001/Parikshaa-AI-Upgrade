import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { schemaProblems } from "./content-bundle.js";
import { ruleProblems } from "./content-rules.js";
import { lessonItem } from "./testing/content-fixtures.js";

/**
 * scripts/content-briefs.mjs (tracker 142w; owner decision 11; STAGING-FINISH §6.3): a lesson brief for the owner's
 * writers per chapter, made from the curriculum and the launch content, with the angle and the SEO block a person
 * writes kept across a refresh. The 2 pilot briefs (S1 dohraao-decisions, S2 dohraao-arrays) are in the repository and
 * match the data; every S0-S5 chapter (120) gets one without an error.
 */

type Entry = { stage: string; module: { slug: string; title: string; title_en?: string }; chapter: { slug: string; quiz_mcq?: number; worked_examples?: number } };
type Lesson = { title: string; outcomes: string[]; tags?: { topics?: string[]; patterns?: string[] }; sections: { kind: string; visual?: { data?: { schema?: string; layers: { id: string; layer: string }[]; frames: { caption?: string; state?: Record<string, Record<string, unknown>> }[] } } }[] };
type Seo = { title: string; description: string; keywords: string[] };
type Frames = { alt: string; layers: { id: string; layer: string; label?: string }[]; frames: { step: string; caption: string; state: Record<string, Record<string, unknown>> }[] };
type Briefs = {
  STAGES: readonly string[];
  LESSON_WORDS: number;
  PROGRAMS_PER_SECTION: number;
  parseSlidesTable(md: string): Frames;
  cutTitle(name: string, max?: number): string;
  withoutDangling(title: string): string;
  pipesEscaped(markdown: string): string;
  readIfThere(path: string): string | null;
  outcomeVerb(outcome: string): string;
  chapters(): Entry[];
  launchContent(stage: string, slug: string): { lesson: Lesson | null; problems: { slug: string; level: string }[] };
  sectionWords(kinds: readonly string[], total: number): number[];
  slidesTable(visual: unknown): string | null;
  seoDraft(lesson: Lesson, moduleTitle?: string): Seo;
  brief(entry: Entry, options?: { angle?: string | null; seo?: string | null }): string;
  angleOf(md: string): string | null;
  seoOf(md: string): string | null;
  main(argv: readonly string[], options?: { out?: (s: string) => void; err?: (s: string) => void; dir?: string }): number;
};

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
let briefs: Briefs;
let launch: Entry[];
beforeAll(async () => {
  briefs = (await import(new URL("../../../scripts/content-briefs.mjs", import.meta.url).href)) as Briefs;
  launch = briefs.chapters().filter((e) => briefs.STAGES.includes(e.stage));
});

const run = (argv: string[], dir?: string) => {
  let out = "";
  let err = "";
  const code = briefs.main(argv, { out: (s) => (out += s), err: (s) => (err += s), ...(dir === undefined ? {} : { dir }) });
  return { code, out, err };
};
const entry = (slug: string) => launch.find((e) => e.chapter.slug === slug)!;

describe("lesson briefs", () => {
  it("cover every S0-S5 chapter, each with its lesson, and keep the search draft inside the limits", () => {
    expect(launch).toHaveLength(120);
    for (const e of launch) {
      const md = briefs.brief(e);
      expect(md, e.chapter.slug).toContain(`# Lesson brief: `);
      expect(md, e.chapter.slug).toContain("> [!WARNING]\n> Draft: the angle is not written yet.");
      const { lesson } = briefs.launchContent(e.stage, e.chapter.slug);
      const seo = briefs.seoDraft(lesson!, e.module.title_en);
      // The draft passes the schema and the rules as an item's seo would (CONTENT-FORMAT §2j).
      expect(schemaProblems("lesson", lessonItem({ seo })), e.chapter.slug).toEqual([]);
      expect(ruleProblems("lesson", lessonItem({ seo })).errors.filter((x) => x.startsWith("seo")), e.chapter.slug).toEqual([]);
    }
  });

  it("gives each section its words, by kind, adding up to the lesson's target", () => {
    const kinds = ["why", "concept", "concept", "example", "note", "misconception", "interview", "concept", "summary"];
    const words = briefs.sectionWords(kinds, briefs.LESSON_WORDS);
    expect(words).toEqual([150, 300, 300, 550, 200, 300, 300, 300, 150]);
    expect(Math.abs(words.reduce((a, b) => a + b, 0) - 2500)).toBeLessThanOrEqual(100);
    expect(words.every((w) => w % 50 === 0 && w >= 100)).toBe(true);
  });

  it("drafts search fields that read well: whole words, identifiers kept, a verb after 'Learn to'", () => {
    const drafts = launch.map((e) => ({ e, seo: briefs.seoDraft(briefs.launchContent(e.stage, e.chapter.slug).lesson!, e.module.title_en) }));
    for (const { e, seo } of drafts) {
      const title = briefs.launchContent(e.stage, e.chapter.slug).lesson!.title.replace(/[`*]/g, "");
      // A cut title is the lesson's own title up to a whole word, with no bracket left open.
      const words = seo.title.replace(/ in C\+\+ and Java$/, "");
      expect(title.startsWith(words), e.chapter.slug).toBe(true);
      expect(title.length === words.length || /[\s,:(]/.test(title[words.length]!), `${e.chapter.slug}: "${seo.title}"`).toBe(true);
      expect(/[,:;(]$|\b(?:and|or|the|to|of|with)$/.test(words), seo.title).toBe(false);
      expect((words.match(/\(/g) ?? []).length, seo.title).toBe((words.match(/\)/g) ?? []).length);
      expect(seo.description, e.chapter.slug).not.toMatch(/Learn to (?:knows|resets|prints|runs|understands|keeps)\b|worked examples.*worked examples/);
    }
    const stl = drafts.find((d) => d.e.chapter.slug === "library-algorithms-and-utilities")!.seo;
    expect(stl.title).toBe("STL algorithms and Java utilities");
    expect(stl.description).toContain("lower_bound, upper_bound and binary_search");
    expect(drafts.find((d) => d.e.chapter.slug === "hash-sets-and-maps")!.seo.title).toBe("Hash sets and maps: unordered_map");
    expect(drafts.find((d) => d.e.chapter.slug === "errors-are-friends")!.seo.title).toBe("Errors are friends: compile error, runtime error");
    expect(briefs.cutTitle("How to solve a problem: Pólya's 4 steps (interviews and contests)")).toBe("How to solve a problem: Pólya's 4 steps");
    expect(briefs.cutTitle("A very long title without any separators at all that keeps on going past sixty")).toBe("A very long title without any separators at all that keeps");
    expect(["can make a table", "knows when to stop", "resets every count", "identifies the case", "passes the samples", "does it in place"].map(briefs.outcomeVerb)).toEqual(["make a table", "know when to stop", "reset every count", "identify the case", "pass the samples", "do it in place"]);
  });

  // CodeQL js/redos (PR #137): the pattern a cut title lost its dangling end to nested a run of spaces in a repeat, and
  // backtracked exponentially on tabs (1.5 s on 26 of them). Now the end is read back by hand, as the pattern read it.
  it("cuts a dangling end in time linear in the title, as the old pattern cut it", () => {
    // The old pattern was (?:[\s:,;\-–—]+|\s+(?:and|…))+$. The same language without a quantifier inside the
    // repeat: a run of spaces before a word is spaces (first branch) and then one space and the word.
    const OLD = /(?:[\s:,;\-–—]|\s(?:and|or|the|a|an|to|from|of|with|in|for|by|on|at|vs|versus))+$/i;
    const parts = [" ", "\t", "\u00a0", ":", ",", ";", "-", "–", "—", ".", "(", "and", "AND", "or", "the", "a", "an", "at", "vs", "versus", "x", "band", "Sort", "2"];
    let seed = 20261204;
    const next = () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31;
    for (let n = 0; n < 20_000; n++) {
      let title = "";
      for (let k = Math.floor(next() * 9); k > 0; k--) title += parts[Math.floor(next() * parts.length)];
      expect(briefs.withoutDangling(title), JSON.stringify(title)).toBe(title.replace(OLD, ""));
    }
    expect(briefs.withoutDangling("Sorting: the basics and")).toBe("Sorting: the basics");
    expect(briefs.withoutDangling("Graphs, trees, and the")).toBe("Graphs, trees");
    const start = performance.now();
    const tabs = "\t".repeat(50_000);
    expect(briefs.withoutDangling(`x${tabs}y`)).toBe(`x${tabs}y`);
    expect(briefs.withoutDangling(`x${" and".repeat(25_000)}`)).toBe("x");
    expect(briefs.cutTitle(`A title with a long run${tabs}of tabs, and then more words to go past sixty`)).toBe("A title with a long");
    expect(performance.now() - start).toBeLessThan(250);
  });

  it("writes a table cell's pipes as \\| and leaves its backslashes, as GFM reads a cell", () => {
    expect(briefs.pipesEscaped("a | b")).toBe("a \\| b");
    expect(briefs.pipesEscaped("`\\n` or `a\\|b`")).toBe("`\\n` or `a\\\\|b`");
    expect(briefs.pipesEscaped("C:\\path")).toBe("C:\\path");
  });

  it("reads a file that is there and says null for one that is not, without a check before the read", () => {
    const dir = mkdtempSync(join(tmpdir(), "briefs-read-"));
    try {
      writeFileSync(join(dir, "a.md"), "hello");
      expect(briefs.readIfThere(join(dir, "a.md"))).toBe("hello");
      expect(briefs.readIfThere(join(dir, "missing.md"))).toBeNull();
      // A stray file where a problem's folder would be (problems/README.md/item.json) is no problem, as before.
      expect(briefs.readIfThere(join(dir, "a.md", "item.json"))).toBeNull();
      expect(() => briefs.readIfThere(dir)).toThrow(/EISDIR/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("asks for an example section per 3 programs, as the schema holds 6 code blocks in a section", () => {
    expect(briefs.PROGRAMS_PER_SECTION).toBe(3);
    for (const e of launch) {
      const md = briefs.brief(e);
      const examples = md.split("\n").filter((l) => /^\| \d+ \| `example` \|/.test(l)).length;
      expect(examples * briefs.PROGRAMS_PER_SECTION, e.chapter.slug).toBeGreaterThanOrEqual(e.chapter.worked_examples ?? 0);
    }
    // hello-world-in-studio: 4 worked examples, 1 example section in the lesson now: the brief adds one after it.
    const hello = briefs.brief(entry("hello-world-in-studio"));
    expect(hello).toContain("worked examples: 4 or more, at most 3 programs (6 code blocks) in a section, so over 2 `example` sections |");
    expect(hello).toMatch(/\| \d+ \| `example` \| More worked examples \| \d+ \| .*New: 4 worked examples need 2 example sections/);
    expect(briefs.brief(entry("dohraao-decisions"))).toContain("worked examples: 3 or more, at most 3 programs (6 code blocks) in a section |");
  });

  it("writes a lesson's dry run as the writer kit's slides table", () => {
    const table = briefs.slidesTable({
      alt: "Removing repeats from 5 3 5: the second 5 is skipped.",
      data: {
        schema: "parikshaa.visual/frames@1",
        layers: [
          { id: "a", layer: "array" },
          { id: "v", layer: "vars" },
          { id: "o", layer: "output" },
        ],
        frames: [
          { caption: "Read 5: new.", state: { a: { cells: [5], active: 0 }, v: { vars: [{ name: "x", v: 5 }] }, o: { lines: [] } } },
          { caption: "Read 5 again | skipped.", state: { a: { cells: [5, 3], active: 1 }, v: { vars: [{ name: "x", v: 5 }, { name: "seen", v: "yes" }] }, o: { lines: ["5 3", "size 2"] } } },
        ],
      },
    });
    expect(table).toBe(
      [
        "> [!STEPS]",
        "> Removing repeats from 5 3 5: the second 5 is skipped.",
        ">",
        "> | Step | What happens | Array | Variables | Output |",
        "> |---|---|---|---|---|",
        "> | 1 | Read 5: new. | [*5*] | x = 5 |  |",
        "> | 2 | Read 5 again \\| skipped. | [5, *3*] | x = 5; seen = yes | 5 3<br>size 2 |",
      ].join("\n"),
    );
    expect(briefs.slidesTable({ alt: "a table", data: { headers: [], rows: [] } })).toBeNull();
  });

  it("reads a slides table back without a loss: commas, brackets, spaces, two arrays, a queue and a grid", () => {
    const visual = {
      alt: "A walk with every hard case.",
      data: {
        schema: "parikshaa.visual/frames@1",
        layers: [
          { id: "st", layer: "stack", label: "calls" },
          { id: "a", layer: "array", label: "left" },
          { id: "b", layer: "array", label: "chars" },
          { id: "q", layer: "queue", label: "buffer" },
          { id: "g", layer: "grid", label: "g" },
          { id: "v", layer: "vars", label: "variables" },
          { id: "o", layer: "output", label: "output" },
        ],
        frames: [
          {
            caption: "Call sumSq(3, 4).",
            state: {
              st: { items: ["main", "sumSq(3, 4)"], active: 1 },
              a: { cells: [1, 2, 3], active: [0, 2] },
              b: { cells: ["[", ",", " ", "*"], active: 1 },
              q: { items: [] },
              g: { rows: [[1, 4], [3, 0]], active: [1, 1], path: [[0, 0], [1, 1]] },
              v: { vars: [{ name: "a", v: "(1, 2), c = (1, 2)" }, { name: "start [lo, hi]", v: "[0, 4]" }, { name: "move", v: "hi = 4" }, { name: "t", v: " a; b " }] },
              o: { lines: ["  *", " ***", "24: spf 2, 24 / 2 = 12", "a | b"] },
            },
          },
          { caption: "Nothing shown.", state: {} },
        ],
      },
    };
    const table = briefs.slidesTable(visual)!;
    expect(table).toContain("| Step | What happens | Stack | Array: left | Array: chars | Queue | Grid | Variables | Output |");
    expect(table).toContain("[main, *sumSq(3, 4)*] | [*1*, 2, *3*] | [`[`, *`,`*, ` `, *] | [] | [_1_, 4]<br>[3, *_0_*] |");
    const back = briefs.parseSlidesTable(table);
    expect(back.alt).toBe(visual.alt);
    expect(back.layers).toEqual([
      { id: "stack", layer: "stack" },
      { id: "array", layer: "array", label: "left" },
      { id: "array-2", layer: "array", label: "chars" },
      { id: "queue", layer: "queue" },
      { id: "grid", layer: "grid" },
      { id: "vars", layer: "vars" },
      { id: "output", layer: "output" },
    ]);
    expect(back.frames[0]).toEqual({
      step: "1",
      caption: "Call sumSq(3, 4).",
      state: {
        stack: { items: ["main", "sumSq(3, 4)"], active: 1 },
        array: { cells: ["1", "2", "3"], active: [0, 2] },
        "array-2": { cells: ["[", ",", " ", "*"], active: 1 },
        queue: { items: [] },
        grid: { rows: [["1", "4"], ["3", "0"]], active: [1, 1], path: [[0, 0], [1, 1]] },
        vars: { vars: [{ name: "a", v: "(1, 2), c = (1, 2)" }, { name: "start [lo, hi]", v: "[0, 4]" }, { name: "move", v: "hi = 4" }, { name: "t", v: " a; b " }] },
        output: { lines: ["  *", " ***", "24: spf 2, 24 / 2 = 12", "a | b"] },
      },
    });
    expect(back.frames[1]).toEqual({ step: "2", caption: "Nothing shown.", state: {} });
    expect(() => briefs.parseSlidesTable("> [!STEPS]\n> A walk.\n>\n> | Step | What happens | Pointers |\n> |---|---|---|\n> | 1 | x | i |")).toThrow('column "Pointers"');
    expect(() => briefs.parseSlidesTable("> [!STEPS]\n> A walk.\n>\n> | Step | What happens | Variables |\n> |---|---|---|\n> | 1 | x | i is 3 |")).toThrow('row 1: "i is 3" is not name = value');
  });

  it("round-trips every dry run of the S0-S5 lessons through the slides table (112 docs)", () => {
    const text = (x: unknown) => (typeof x === "string" ? x : JSON.stringify(x));
    const norm = (st: Record<string, unknown> | undefined, layer: string): unknown => {
      if (st === undefined) return null;
      if (layer === "vars") return ((st.vars as { name: string; v: unknown }[] | undefined) ?? []).map((v) => [v.name, text(v.v)]);
      if (layer === "output") return (st.lines as string[] | undefined) ?? [];
      // A grid's path comes back as its cells, in reading order.
      if (layer === "grid") return { rows: ((st.rows as unknown[][] | undefined) ?? []).map((r) => r.map(text)), active: String(st.active ?? ""), path: ((st.path as unknown[] | undefined) ?? []).map(String).sort() };
      const cells = ((st.cells ?? st.items ?? []) as unknown[]).map(text);
      const a = st.active as number | number[] | undefined;
      // An active index past the end (an empty list's "0") has no cell to mark.
      return { cells, active: [...new Set(Array.isArray(a) ? a : a === undefined ? [] : [a])].filter((i) => i < cells.length).sort() };
    };
    const empty = (x: unknown) => x === null || (Array.isArray(x) && x.length === 0);
    let docs = 0;
    for (const e of launch) {
      for (const section of briefs.launchContent(e.stage, e.chapter.slug).lesson!.sections) {
        const data = section.visual?.data;
        if (data?.schema !== "parikshaa.visual/frames@1") continue;
        docs++;
        const back = briefs.parseSlidesTable(briefs.slidesTable(section.visual)!);
        expect(back.layers.map((l) => l.layer), e.chapter.slug).toEqual(data.layers.map((l) => l.layer));
        expect(back.frames.map((f) => f.caption), e.chapter.slug).toEqual(data.frames.map((f) => (f.caption ?? "").replace(/\s*\n\s*/g, " ").trim()));
        data.frames.forEach((f, i) =>
          data.layers.forEach((l, k) => {
            const want = norm(f.state?.[l.id], l.layer);
            const got = norm(back.frames[i]!.state[back.layers[k]!.id], l.layer);
            if (empty(want) && empty(got)) return;
            expect(got, `${e.chapter.slug} frame ${i + 1} ${l.id}`).toEqual(want);
          }),
        );
      }
    }
    expect(docs).toBe(112);
  });

  it("says what the pilot lesson needs, from the curriculum and the content", () => {
    const md = briefs.brief(entry("dohraao-decisions"));
    expect(md).toContain("| Chapter | `dohraao-decisions` (its address: never changes) |");
    expect(md).toContain("| Words | about 2,500 of lesson text (code not counted; the page now has 865) |");
    expect(md).toContain("| Quick check | 5 questions in `quiz.md` |");
    expect(md).toContain("| 6 | `misconception` | The 10 most common mistakes | 300 |");
    expect(md).toContain("> | 6 | Print 85. | weight = 1100; extra = 600; cost = 85 | 85 |");
    expect(md).toContain("- `metro-zone-fare` (L1): Metro Fare from Zones Crossed");
    expect(md).not.toContain("delve");
  });
});

describe("the briefs in the repository and the command", () => {
  let dir: string;
  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), "briefs-"));
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("has the 2 pilot briefs, angle and SEO written, matching the data", () => {
    const check = run(["--check"]);
    expect(check).toMatchObject({ code: 0, out: "every brief matches the curriculum and the content\n" });
    for (const [stage, slug] of [
      ["S1", "dohraao-decisions"],
      ["S2", "dohraao-arrays"],
    ]) {
      const md = readFileSync(join(ROOT, "docs", "content", "briefs", stage!, `${slug}.md`), "utf8");
      expect(briefs.angleOf(md), slug).not.toBeNull();
      expect(md, slug).not.toContain("Draft: the angle is not written yet");
      expect(briefs.seoOf(md), slug).toMatch(/^```yaml\nseo_title: /);
    }
  });

  it("keeps a written angle and SEO block on a refresh, and --check finds a brief the data has moved past", () => {
    expect(run(["--chapter", "hello-world-in-studio"], dir).code).toBe(0);
    const path = join(dir, "S0", "hello-world-in-studio.md");
    const first = readFileSync(path, "utf8");
    expect(readFileSync(join(dir, "README.md"), "utf8")).toContain("| S0 | [`hello-world-in-studio`](S0/hello-world-in-studio.md) | draft (no angle) |");
    const seo = '```yaml\nseo_title: "Your first C++ and Java program"\n```';
    writeFileSync(path, first.replace(/(<!-- angle:start -->\n)[\s\S]*?(\n<!-- angle:end -->)/, "$1Show the first program running.$2").replace(/(<!-- seo:start -->\n)[\s\S]*?(\n<!-- seo:end -->)/, `$1${seo}$2`));
    expect(run(["--chapter", "hello-world-in-studio"], dir).code).toBe(0);
    const again = readFileSync(path, "utf8");
    expect(briefs.angleOf(again)).toBe("Show the first program running.");
    expect(briefs.seoOf(again)).toBe(seo);
    expect(again).not.toContain("Draft: the angle is not written yet");
    expect(readFileSync(join(dir, "README.md"), "utf8")).toContain("| S0 | [`hello-world-in-studio`](S0/hello-world-in-studio.md) | ready |");
    expect(run(["--check"], dir).code).toBe(0);
    writeFileSync(path, again.replace("| Sections |", "| Section count |"));
    expect(run(["--check"], dir)).toMatchObject({ code: 1, out: expect.stringContaining("hello-world-in-studio.md") });
  });

  it("refuses a chapter or stage it does not brief", () => {
    expect(run(["--chapter", "segment-tree"], dir)).toMatchObject({ code: 2, err: expect.stringContaining('no chapter "segment-tree" in S0-S5') });
    expect(run(["--stage", "S9"], dir).code).toBe(2);
    expect(run([], dir).code).toBe(2);
    mkdirSync(join(dir, "empty"), { recursive: true });
    expect(run(["--check"], join(dir, "empty")).code).toBe(0);
  });
});
