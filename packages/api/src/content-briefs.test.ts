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

type Entry = { stage: string; module: { slug: string; title: string; title_en?: string }; chapter: { slug: string; quiz_mcq?: number } };
type Lesson = { title: string; outcomes: string[]; tags?: { topics?: string[]; patterns?: string[] } };
type Seo = { title: string; description: string; keywords: string[] };
type Briefs = {
  STAGES: readonly string[];
  LESSON_WORDS: number;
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
        "> | 2 | Read 5 again \\| skipped. | [5, *3*] | x = 5, seen = yes | 5 3 / size 2 |",
      ].join("\n"),
    );
    expect(briefs.slidesTable({ alt: "a table", data: { headers: [], rows: [] } })).toBeNull();
  });

  it("says what the pilot lesson needs, from the curriculum and the content", () => {
    const md = briefs.brief(entry("dohraao-decisions"));
    expect(md).toContain("| Chapter | `dohraao-decisions` (its address: never changes) |");
    expect(md).toContain("| Words | about 2,500 of lesson text (code not counted; the page now has 865) |");
    expect(md).toContain("| Quick check | 5 questions in `quiz.md` |");
    expect(md).toContain("| 6 | `misconception` | The 10 most common mistakes | 300 |");
    expect(md).toContain("> | 6 | Print 85. | weight = 1100, extra = 600, cost = 85 | 85 |");
    expect(md).toContain("- `metro-zone-fare` (L1): Metro fare by zones");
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
