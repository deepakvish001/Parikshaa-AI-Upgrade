import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/**
 * scripts/content-chapter-cards.mjs (owner's ask, 8 Dec 2026; docs/learn/launch/CONTENT-PROMPTS.md): one plain-text
 * card per S6-S12 chapter, made from the curriculum, that the owner pastes as the INPUT of prompts P6 and P6b for an
 * AI that cannot see the repository. The committed file matches the data; every chapter has its placement, its
 * problems by level and positions, and a lesson whose sections carry every kind the lesson gate asks for.
 */

type Chapter = {
  slug: string;
  title: string;
  prereqs: string[];
  problems: Record<string, number>;
  quiz_mcq: number;
  reading: { sections: string[]; target_words: number };
};
type Module = { slug: string; title: string; title_en?: string; chapters: Chapter[] };
type Curriculum = { levels: { id: string; title: string; target: string; modules: Module[] }[] };
type Cards = {
  CARDS: string;
  STAGES: readonly string[];
  MODULE_EN: Readonly<Record<string, string>>;
  sectionKind(index: number, heading: string): string;
  moduleTitle(module: Module): string | null;
  cardsFile(curriculum: Curriculum): string;
  main(argv: readonly string[], options?: { out?: (s: string) => void; err?: (s: string) => void; file?: string }): number;
};

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
let cards: Cards;
let curriculum: Curriculum;
let tmp: string;
beforeAll(async () => {
  cards = (await import(new URL("../../../scripts/content-chapter-cards.mjs", import.meta.url).href)) as Cards;
  curriculum = JSON.parse(readFileSync(join(ROOT, "docs", "content", "curriculum", "dsa-cp.json"), "utf8")) as Curriculum;
  tmp = mkdtempSync(join(tmpdir(), "chapter-cards-"));
});
afterAll(() => rmSync(tmp, { recursive: true, force: true }));

const run = (argv: string[], file?: string) => {
  let out = "";
  let err = "";
  const code = cards.main(argv, { out: (s) => (out += s), err: (s) => (err += s), ...(file === undefined ? {} : { file }) });
  return { code, out, err };
};
const stages = () => curriculum.levels.filter((s) => cards.STAGES.includes(s.id));

describe("chapter cards", () => {
  it("are in the repository as the curriculum makes them", () => {
    const r = run(["--check"]);
    expect(r.out).toBe("the chapter cards match the curriculum\n");
    expect(r.code).toBe(0);
  });

  it("say when the file is out of date, and refuse an unknown argument", () => {
    const stale = join(tmp, "cards.md");
    writeFileSync(stale, "# old\n");
    expect(run(["--check"], stale).code).toBe(1);
    expect(run(["--write-everything"]).code).toBe(2);
  });

  it("cover the 185 chapters of S6-S13 and their 2,245 problems, once each", () => {
    const md = cards.cardsFile(curriculum);
    const all = stages().flatMap((s) => s.modules.flatMap((m) => m.chapters));
    expect(all).toHaveLength(185);
    expect(all.reduce((n, c) => n + Object.values(c.problems).reduce((a, b) => a + b, 0), 0)).toBe(2245);
    for (const c of all) expect(md.split(`CHAPTER CARD · Parikshaa dsa-cp curriculum · `).filter((x) => x.split("\n")[0]!.endsWith(` · ${c.slug}`))).toHaveLength(1);
    expect(md).toContain("| **All** | **185** | **2,245** | **4** | **173** | **712** | **1,146** | **210** | **1096** | **408,300** |");
  });

  it("give every module an English title, each once in the whole track", () => {
    const titles = curriculum.levels.flatMap((s) => s.modules.map((m) => cards.moduleTitle(m)));
    expect(titles.every((t) => typeof t === "string" && t.length > 0 && t.length <= 160)).toBe(true);
    expect(new Set(titles.map((t) => t!.toLowerCase())).size).toBe(titles.length);
    expect(Object.keys(cards.MODULE_EN).sort()).toEqual(stages().flatMap((s) => s.modules.map((m) => m.slug)).sort());
  });

  it("map every chapter's reading sections onto the kinds the lesson gate asks for, why first", () => {
    for (const s of stages()) {
      for (const m of s.modules) {
        for (const c of m.chapters) {
          const kinds = c.reading.sections.map((h, i) => cards.sectionKind(i, h));
          expect(kinds[0], c.slug).toBe("why");
          for (const k of ["concept", "misconception", "interview", "summary"]) expect(kinds, `${c.slug}: ${k}`).toContain(k);
          expect(c.quiz_mcq, c.slug).toBeLessThanOrEqual(10);
        }
      }
    }
    expect(cards.sectionKind(5, "Hal kiye udaharan (C++ aur Java)")).toBe("example");
    expect(cards.sectionKind(6, "Dry run: kadam-kadam (visual)")).toBe("concept");
    expect(cards.sectionKind(7, "C++ aur Java: kya alag hai")).toBe("note");
    expect(cards.sectionKind(8, "10 sabse aam galtiyan (is stage ki)")).toBe("misconception");
    expect(cards.sectionKind(9, "Contest me kaise pehchaanein")).toBe("interview");
  });

  it("place a chapter's lesson at its index × 100 and its problems after it, easiest level first", () => {
    const md = cards.cardsFile(curriculum);
    const card = (slug: string) => md.split("```text\n").find((b) => b.startsWith(`CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · ${slug}\n`))!.split("\n```")[0]!;
    const first = card("tree-basics-traversals");
    expect(first).toContain("placement.module (English, use exactly): Binary trees");
    expect(first).toContain("position base: 0 (the lesson at position 0; its problems at 1-13, easiest first)");
    expect(first).toContain("problems: 13 = L0 2 (easy) · L1 8 (easy) · L2 3 (medium)");
    expect(first).toContain("problem positions by level: L0 at 1-2 · L1 at 3-10 · L2 at 11-13");
    expect(first).toContain("10 quiz questions (5 of them revise the previous stage)");
    // Related candidates are problems that exist (the prerequisites' own, in S5), each with what the AI may say of it.
    const related = first.split("\n").filter((l) => /^- [a-z0-9-]+ \(S[0-5], L[0-4]\): "/.test(l));
    expect(related.length).toBeGreaterThanOrEqual(2);
    expect(first).toContain('- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion');
    // The first chapter of a stage says what its quiz's revision questions may ask about.
    expect(first).toMatch(/\nprevious stage, for the 5 revision questions: S5, [^\n]*its chapters: recursion-tree-and-leap-of-faith, /);
    expect(first).toContain("a stub of one function named for the task");
    expect(first.endsWith("\nauthor: Parikshaa content team")).toBe(true);
    const second = card("heap-internals");
    expect(second).toContain("position base: 100 (the lesson at position 100; its problems at 101-109, easiest first)");
    expect(second).not.toContain("revise the previous stage");
    expect(second).not.toContain("previous stage, for the 5 revision questions");
    expect(second).toContain("\nauthor: Parikshaa content team");
  });
});
