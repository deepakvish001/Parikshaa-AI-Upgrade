import { execFile } from "node:child_process";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";
import { validateQuestion } from "@parikshaa/core";
import { APTITUDE_STARTER } from "./content/aptitude-starter.js";
import { fits } from "./job-test.js";
import { builtInLibrary } from "./library-content.js";
import { packDrafts, READ_PACKS, WAITING_PACKS } from "./library-packs.js";
import { tooAlike, wordingOf } from "./question-drafts-alike.js";
import { ROLES } from "./roles.js";

/** The packs written for companies' tests: sound, their answers worked out again by a program, and none in the Library before the owner has read it. */

const run = promisify(execFile);
const packs = [...READ_PACKS, ...WAITING_PACKS];
/** An option as text a program would print: without the marks that show it as code. */
const plain = (text: string) => text.replace(/^`+|`+$/g, "").trim();

/** The section of the roles each pack is for, by its title. */
const FOR: Record<string, string> = { "hire-aptitude": "Quantitative aptitude", "hire-python": "Python", "hire-linux": "Linux and scripting", "hire-web": "HTML, CSS and JavaScript", "hire-reasoning": "Logical reasoning", "hire-testing": "Software testing", "hire-verbal": "Verbal ability" };

describe("the packs that wait for the owner", () => {
  it("are in nothing the server files", () => {
    const filed = new Set(builtInLibrary().map((q) => q.id));
    for (const pack of WAITING_PACKS) for (const q of pack.questions) expect(filed.has(q.id), q.id).toBe(false);
    for (const pack of READ_PACKS) for (const q of pack.questions) expect(filed.has(q.id), q.id).toBe(true);
  });

  it("say nothing that another question of ours says", () => {
    const known = [...builtInLibrary().map((q) => q.question.stem), ...APTITUDE_STARTER.questions.map((q) => q.question.stem)].map(wordingOf);
    for (const q of WAITING_PACKS.flatMap(packDrafts)) {
      const wording = wordingOf(q.question.stem);
      expect(tooAlike(wording, known), q.id).toBe(false);
      known.push(wording);
    }
  });
});

describe.each(packs.map((p) => [p.title, p] as const))("%s", (_, pack) => {
  const drafts = packDrafts(pack);

  it("has sound questions, each option with its reason, and the right one in every place about as often", () => {
    const places = [0, 0, 0, 0];
    for (const q of pack.questions) {
      expect(q.id).toMatch(/^[a-z0-9][a-z0-9-]{1,79}$/);
      if (!("options" in q)) {
        expect(q.why.length, q.id).toBeGreaterThan(40);
        continue;
      }
      expect(q.options, q.id).toHaveLength(4);
      expect(new Set(q.options.map(([o]) => o)).size, q.id).toBe(4);
      for (const [option, why] of q.options) expect(why.length, `${q.id}: ${option}`).toBeGreaterThan(15);
      places[q.right]!++;
    }
    for (const d of drafts) expect(validateQuestion(d.question, d.id), d.id).toEqual([]);
    expect(new Set(drafts.map((d) => d.id)).size).toBe(drafts.length);
    const all = places.reduce((a, b) => a + b, 0);
    for (const n of places) expect(Math.abs(n - all / 4), String(places)).toBeLessThanOrEqual(1);
  });

  it("answers as a program works it out", async () => {
    const at = await mkdtemp(join(tmpdir(), "parikshaa-proof-"));
    await Promise.all(
      pack.questions.map(async (q) => {
        if (q.proof === undefined) return;
        const [command, ...args] = { node: ["node", "-e"], python: ["python3", "-c"], bash: ["bash", "-c"] }[q.proof.with];
        const { stdout } = await run(command!, [...args, q.proof.program], { cwd: await mkdtemp(join(at, "q-")), timeout: 20_000 });
        const answer = "options" in q ? plain(q.options[q.right]![0]) : String(q.answer);
        expect(stdout.trim(), q.id).toBe(q.proof.prints ?? answer);
      }),
    );
  });

  it("fills one paper of every role that asks for the subject, at any level", () => {
    const sections = ROLES.flatMap((r) => r.sections).filter((s) => s.title === FOR[pack.name]);
    expect(sections.length).toBeGreaterThan(0);
    for (const s of sections) expect(drafts.filter((d) => fits(d, s)).length).toBeGreaterThanOrEqual(s.count);
    for (const level of ["easy", "medium", "hard"] as const) expect(drafts.filter((d) => d.difficulty === level).length, level).toBeGreaterThanOrEqual(4);
  });

  it("is not drawn for a subject it has nothing to do with", () => {
    // "Regression testing" once put two of these into a machine learning test, whose keywords have "regression".
    const known: Record<string, readonly string[]> = { "hire-aptitude": ["Statistics and data"], "hire-reasoning": ["Statistics and data"], "hire-web": ["Accessible, responsive UI"], "hire-testing": ["Performance testing"] };
    const others = new Set(ROLES.flatMap((r) => r.sections).filter((s) => s.title !== FOR[pack.name] && drafts.some((d) => fits(d, s))).map((s) => s.title));
    expect([...others].sort()).toEqual([...(known[pack.name] ?? [])].sort());
  });

  it("is on the page a person reads as it is here", async () => {
    const page = await readFile(new URL(`../../../docs/hire/questions/${pack.name}.md`, import.meta.url), "utf8");
    for (const q of pack.questions) expect(page, q.id).toContain(q.ask);
    expect(page.match(/^### /gm)).toHaveLength(pack.questions.length);
  });
});
