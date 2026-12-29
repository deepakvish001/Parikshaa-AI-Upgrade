import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/**
 * scripts/content-prompt-inputs.mjs (owner's ask, 8 Dec 2026; docs/learn/launch/CONTENT-PROMPTS.md): the INPUT the
 * owner pastes under a content prompt, for the jobs whose input is content we have (P1 long editorials, P2 lesson
 * rewrites, P4 dry-run marker fixes), for an AI that cannot see the repository. A packet carries what the job needs
 * and nothing in the repository changes; the lesson now, written back in the writer kit's Markdown, converts again
 * (content-from-docs.mjs) for every S0-S5 lesson with nothing lost.
 */

type Entry = { stage: string; chapter: string; slug?: string; file: string };
type Lesson = { slug: string; sections: { kind: string; heading: string; visual?: unknown }[]; quiz: unknown[] };
type Inputs = {
  STAGES: readonly string[];
  launchIndex(): { problems: Map<string, Entry>; lessons: Map<string, Entry> };
  inlined(value: unknown, dir: string): unknown;
  editorialPacket(entry: Entry, known?: Map<string, string | { title: string; level: string; stage: string }>): string;
  markerList(todo: string): Map<string, string[]>;
  markerSummary(sources: Record<string, string>): string[];
  PACK_EXAMPLES: readonly string[];
  writerKit(item: unknown, chapter: string, stage: string): { lesson: string; quiz: string };
  main(argv: readonly string[], options?: { out?: (s: string) => void; err?: (s: string) => void; todo?: string }): number;
};
type Docs = { convert(dir: string): { item: Lesson; lost: unknown[] } };

let inputs: Inputs;
let docs: Docs;
let tmp: string;
beforeAll(async () => {
  inputs = (await import(new URL("../../../scripts/content-prompt-inputs.mjs", import.meta.url).href)) as Inputs;
  docs = (await import(new URL("../../../scripts/content-from-docs.mjs", import.meta.url).href)) as Docs;
  tmp = mkdtempSync(join(tmpdir(), "prompt-inputs-"));
});
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

const run = (argv: string[], todo?: string) => {
  let out = "";
  let err = "";
  const code = inputs.main(argv, { out: (s) => (out += s), err: (s) => (err += s), ...(todo === undefined ? {} : { todo }) });
  return { code, out, err };
};
const json = (file: string) => JSON.parse(readFileSync(file, "utf8")) as Record<string, unknown>;

describe("content prompt inputs", () => {
  it("give P1 what a long editorial needs: the level's length and depth, the visual, the related slugs and the references", () => {
    const entry = inputs.launchIndex().problems.get("kth-smallest-by-counting")!;
    const text = inputs.editorialPacket(entry);
    expect(text).toContain("INPUT FOR P1 (long editorial) · problem kth-smallest-by-counting");
    expect(text).toContain("length: at least 5,500 words in English AND 5,500 in Hinglish, outside code blocks (the gate fails under 4,675 in either)");
    expect(text).toContain("depth for L1: 4 worked examples, 2 wrong turns, 1 solved variant, a proof sketch");
    expect(text).toContain("put [[visual:kth-walk-dry-run]] on a line of its own");
    expect(text).toContain("related slugs (the only slugs allowed under \"Related problems\"; stage and level say which is easier): values-seen-k-times, how-many-unique, most-common-mark");
    // With the other problems known (as the command gives them), each related slug carries its stage, level and title.
    const known = new Map([["how-many-unique", { title: "How many unique", level: "L0", stage: "S2" }]]);
    expect(inputs.editorialPacket(entry, known)).toContain('values-seen-k-times, how-many-unique (S2, L0: "How many unique"), most-common-mark');
    // The starter, so the editorial can name the function the learner fills (or say there is none).
    expect(text).toMatch(/== STARTER cpp \(what the learner's editor opens with[^\n]*==\n```cpp\n#include/);
    for (const lang of ["python", "cpp", "java"]) expect(text).toContain(`== REFERENCE ${lang} `);
    expect(text).toContain("Sample 1 expected output:\n```text\n1\n4\n0\n```");
    expect(text).toContain("title (hi-Latn): Kai Queries ke liye K-th Smallest Weight");
  });

  it("pick the problems whose editorial is not long yet, unless --all or a slug says otherwise", () => {
    const { problems } = inputs.launchIndex();
    const s0 = [...problems.values()].filter((p) => p.stage === "S0");
    const notLong = s0.filter((p) => (json(p.file).editorial_length as { form: string }).form !== "long");
    const count = (out: string) => out.split("INPUT FOR P1 (long editorial) · problem ").length - 1;
    expect(count(run(["editorial", "--stage", "S0"]).out)).toBe(notLong.length);
    expect(count(run(["editorial", "--stage", "S0", "--all"]).out)).toBe(s0.length);
    expect(count(run(["editorial", "--slug", "token-number-call"]).out)).toBe(1);
  });

  it("give P4 each Kaam 3 item's message, its marked lines in all three references, visuals and numbered references", () => {
    const todo = [
      "```text",
      "prime-check-flag: visual prime-flag-dry-run: step print is marked on lines 20, 22 of the cpp reference; a frame shows one line a step: give each line a step of its own",
      "armstrong-number-check: visual armstrong-dry-run: step print is marked on lines 29, 31 of the cpp reference; a frame shows one line a step: give each line a step of its own",
      "test-case-budget: visual budget-dry-run: this stdin is a hidden test; trace a sample",
      "prime-check-flag v1",
      "```",
    ].join("\n");
    expect([...inputs.markerList(todo).keys()]).toEqual(["prime-check-flag", "armstrong-number-check", "test-case-budget"]);
    const r = run(["markers"], todo);
    expect(r.code).toBe(0);
    // P4's own worked example gets no packet: the outside AI would only copy it.
    expect(inputs.PACK_EXAMPLES).toEqual(["prime-check-flag"]);
    expect(r.out).not.toContain("problem prime-check-flag");
    expect(r.err).toContain("markers: prime-check-flag is P4's own worked example");
    expect(r.out).toContain("INPUT FOR P4 (dry-run marker fix) · problem armstrong-number-check");
    expect(r.out).toContain("- visual armstrong-dry-run: step print is marked on lines 29, 31 of the cpp reference");
    // The harness names one reference; the packet gives every one, and which kind of fix the counts call for.
    expect(r.out).toContain("- step print: python 27 · cpp 29, 31 · java 28, 30 (fix kind 1b: the references mark it on different numbers of lines)");
    expect(r.out).toMatch(/ 31\| +cout << "NO\\n";\s+\/\/ viz: print/);
    expect(r.out).toContain('== translations["hi-Latn"].visuals (as it is now) ==');
    expect(inputs.markerSummary({ python: "a # viz: s\nb # viz: s\n", cpp: "a // viz: s\nb // viz: s\nc // viz: t\n" })).toEqual([
      "- step s: python 1, 2 · cpp 1, 2 (fix kind 1: the same number of lines in each reference)",
    ]);
    // The repository's own list: every item it names is in the content.
    const real = inputs.markerList(readFileSync(new URL("../../../docs/learn/launch/CONTENT-TODO.md", import.meta.url), "utf8"));
    const { problems } = inputs.launchIndex();
    for (const slug of real.keys()) expect(problems.has(slug), slug).toBe(true);
  });

  it("write every S0-S5 lesson back in the writer kit's Markdown, which converts again with nothing lost", () => {
    const { lessons } = inputs.launchIndex();
    expect(lessons.size).toBe(120);
    for (const l of lessons.values()) {
      const item = inputs.inlined(json(l.file), dirname(l.file)) as Lesson;
      const kit = inputs.writerKit(item, l.chapter, l.stage);
      const dir = join(tmp, l.chapter);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "lesson.md"), kit.lesson);
      writeFileSync(join(dir, "quiz.md"), kit.quiz);
      const made = docs.convert(dir);
      expect(made.lost, l.chapter).toEqual([]);
      expect(made.item.sections.map((s) => [s.kind, s.heading]), l.chapter).toEqual(item.sections.map((s) => [s.kind, s.heading]));
      expect(made.item.quiz, l.chapter).toEqual(item.quiz);
    }
  });

  it("write one file per packet under --out, and refuse what it cannot do", () => {
    const out = join(tmp, "packets");
    expect(run(["lesson", "--chapter", "dohraao-decisions", "--out", out]).code).toBe(0);
    const text = readFileSync(join(out, "S1", "dohraao-decisions.txt"), "utf8");
    expect(text).toContain("INPUT FOR P2 (lesson rewrite) · chapter dohraao-decisions");
    // A rewrite keeps every quiz question: each is a practice problem learners may have solved.
    expect(text).toContain("quick check: exactly 6 questions, as many as now");
    expect(text).toContain("== THE LESSON NOW, in the writer kit's form (lesson.md) ==");
    expect(text).not.toContain("Do not send this brief to a writer");
    expect(readdirSync(join(out, "S1"))).toEqual(["dohraao-decisions.txt"]);
    expect(run([]).code).toBe(2);
    expect(run(["editorial"]).code).toBe(2);
    expect(run(["editorial", "--slug", "no-such-problem"]).code).toBe(2);
    expect(run(["lesson", "--stage", "S9"]).code).toBe(2);
    expect(run(["markers", "--all"]).code).toBe(2);
  });
});
