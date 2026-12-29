import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { RunResult } from "@parikshaa/runner";
import { decodeRun, projectVersions, type ProjectLanguage } from "@parikshaa/core";
import { describe, expect, it } from "vitest";
import { contentTypeOf, manifestProblems, schemaProblems } from "./content-bundle.js";
import { runGates } from "./content-gates.js";
import { project } from "./content-publish.js";
import { ruleProblems } from "./content-rules.js";
import { localizeItem, mainTexts } from "./content-text.js";
import { gateInputsHash } from "./content-uploads.js";
import type { Project2Item } from "./content/types.js";

/** Projects (`project@2`, docs/content/PROJECT.md) through the content gates: our first one, and what is wrong with a changed one. */
const HOME = fileURLToPath(new URL("../../../content/projects/seat-hold/item.json", import.meta.url));
const read = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(read);
  if (typeof value !== "object" || value === null) return value;
  const named = (value as { $file?: unknown }).$file;
  return typeof named === "string" ? readFileSync(join(dirname(HOME), named), "utf8") : Object.fromEntries(Object.entries(value).map(([k, v]) => [k, read(v)]));
};
const item = read(JSON.parse(readFileSync(HOME, "utf8"))) as Project2Item;
const errors = (over: object) => ruleProblems("project", { ...item, ...over }, { languages: ["en", "hi-Latn"] }).errors.join("\n");

/** The judge, from what each version is known to be: `lose` names, by a file's text, the checks it does not pass. */
const checks = item.groups.flatMap((g) => g.checks.map((c) => ({ id: c.id, group: g.id })));
function fakeJudge(lose: (language: ProjectLanguage, name: string) => readonly string[], ms = 10) {
  const calls: { language: ProjectLanguage; name: string }[] = [];
  const names = new Map<string, { language: ProjectLanguage; name: string }>();
  for (const language of ["node", "python"] as const) {
    const v = projectVersions(item, item.languages[language]!);
    names.set(JSON.stringify(v.starter), { language, name: "starter" });
    names.set(JSON.stringify(v.reference), { language, name: "reference" });
    for (const w of v.wrong) names.set(JSON.stringify(w.files), { language, name: w.id });
  }
  const run = async (request: { source: string; tests: readonly { id: string }[] }): Promise<RunResult> => {
    const at = names.get(JSON.stringify((JSON.parse(request.source) as { files: object }).files))!;
    // The gates send a version's checks in parts: one call each, by its first check.
    if (request.tests[0]!.id === checks[0]!.id) calls.push(at);
    expect(decodeRun(request.source)?.start).toBe(at.language === "node" ? "node server.js" : "python3 server.py");
    const lost = lose(at.language, at.name);
    return { compiled: true, stoppedEarly: false, tests: request.tests.map((t) => ({ id: t.id, status: lost.includes(t.id) ? "wrong_answer" : "passed", timeMs: ms, memoryKb: null, stdout: "", stderr: "" })) };
  };
  return { run: run as never, calls };
}
const asSaid = (_: ProjectLanguage, name: string): readonly string[] =>
  name === "reference" ? [] : checks.filter((c) => name === "starter" || item.wrong.find((w) => w.id === name)!.fails.includes(c.group)).map((c) => c.id);

describe("a project's form", () => {
  it("is a type of its own schema, beside the old one", () => {
    expect(contentTypeOf(item)).toBe("project");
    expect(contentTypeOf({ schema: "parikshaa.content/project@1" })).toBe("project");
    expect(contentTypeOf({ schema: "parikshaa.content/project@3" })).toBeNull();
    expect(contentTypeOf({ schema: "parikshaa.content/mcq@2" })).toBeNull();
    expect(schemaProblems("project", item)).toEqual([]);
    expect(schemaProblems("project", { ...item, minutes: 50, kind: "play" })).toEqual(expect.arrayContaining([expect.stringContaining("minutes"), expect.stringContaining("kind")]));
    expect(schemaProblems("project", { ...item, schema: "parikshaa.content/project@1" })).not.toEqual([]);
    const manifest = JSON.parse(readFileSync(join(dirname(HOME), "../manifest.json"), "utf8")) as object;
    expect(manifestProblems({ ...manifest, items: [item] })).toEqual([]);
  });

  it("passes the rules in both languages it is told in", () => {
    const { errors: wrong, warnings } = ruleProblems("project", item, { languages: ["en", "hi-Latn"] });
    expect(wrong).toEqual([]);
    expect(warnings.join()).toContain("hi-Latn");
    expect(mainTexts("project", item).map((t) => t.lang)).toEqual(["en", "hi-Latn"]);
    const hinglish = localizeItem("project", item, "hi-Latn")!;
    expect(hinglish.readme).toContain("Niyam");
    expect(hinglish.hints[0]!.steps).toHaveLength(2);
    expect(hinglish.groups).toBe(item.groups);
  });

  it.each<[string, object, string]>([
    ["a slug of another family", { slug: "web-seat-hold" }, "a project's starts with prj-"],
    ["a name no language has", { readme: `${item.readme}\n\n{{clock}}` }, "readme: {{clock}} is not in languages.node.words"],
    ["a name nobody uses", { languages: { ...item.languages, node: { ...item.languages.node!, words: { ...item.languages.node!.words, more: "x" } } } }, "languages.node.words: no text says {{more}}"],
    ["a hidden check told of", { readme: `${item.readme}\n\n${item.groups[1]!.checks[1]!.title.en}` }, "checks same-moment: it is hidden"],
    ["a readme that does not name the file", { readme: "## A\n\nx {{main}}\n\n## B\n\n{{now}} {{log}} {{read}} {{write}}", languages: { ...item.languages, node: { ...item.languages.node!, words: { ...item.languages.node!.words, main: "the file" } } } }, "readme: it does not name seats.js"],
    ["what core finds wrong", { groups: item.groups.slice(1) }, "the weights make 70"],
    ["no Hinglish", { translations: undefined }, "translations.hi-Latn missing"],
    ["a translation with a hint missing", { translations: { "hi-Latn": { ...item.translations!["hi-Latn"], hints: (item.translations!["hi-Latn"] as { hints: unknown[] }).hints.slice(1) } } }, "translations.hi-Latn"],
  ])("is refused with %s", (_what, over, said) => expect(errors(over)).toContain(said));
});

describe("a project on the web judge", () => {
  it("runs every version in each language, the reference three times", async () => {
    const { run, calls } = fakeJudge(asSaid);
    expect(await runGates("project", item, run)).toMatchObject({ problems: [], warnings: [] });
    for (const language of ["node", "python"]) {
      const names = calls.filter((c) => c.language === language).map((c) => c.name);
      expect(names).toEqual(["reference", "reference", "reference", "starter", ...item.wrong.map((w) => w.id)]);
    }
  });

  it("says which language, version and group is not as it should be", async () => {
    const off = fakeJudge((language, name) => (language === "python" && name === "reference" ? ["pay-twice"] : language === "node" && name === "starter" ? checks.filter((c) => c.group === "ends").map((c) => c.id) : language === "node" && name === "memory-only" ? [] : asSaid(language, name)));
    const said = (await runGates("project", item, off.run)).problems.map((p) => `${p.gate}: ${p.message}`);
    expect(said).toEqual([
      expect.stringContaining("starter: node: the starter already gets 75 points"),
      expect.stringMatching(/^wrong: node: the wrong answer memory-only .* keeps sold/),
      expect.stringMatching(/^reference: python: the reference gets 85 points, not 100: it loses sold \(pay-twice/),
    ]);
    // Not tried again once it failed.
    expect(off.calls.filter((c) => c.language === "python" && c.name === "reference")).toHaveLength(1);
  });

  it("warns of a Submit that is too slow, fails without a judge, and runs nothing when only producing", async () => {
    const slow = await runGates("project", item, fakeJudge(asSaid, 2_000).run);
    expect(slow.problems).toEqual([]);
    expect(slow.warnings).toEqual([expect.stringContaining("node: a Submit takes 26.0 s"), expect.stringContaining("python: a Submit takes 26.0 s")]);
    expect((await runGates("project", item, null)).problems[0]!.message).toContain("No web judge is set up");
    const { run, calls } = fakeJudge(asSaid);
    expect((await runGates("project", item, run, { mode: "produce" })).problems).toEqual([]);
    expect(calls).toEqual([]);
  });

  it("is checked again for a changed file, check or loss, and not for changed words", () => {
    const hash = (over: object) => gateInputsHash("project", { ...item, ...over });
    const own = hash({});
    for (const words of [{ readme: "x" }, { brief: "x" }, { hints: [] }, { explain: [] }, { summary: "x" }, { minutes: 60 }, { version: 2 }, { translations: {} }]) expect(hash(words)).toBe(own);
    for (const real of [{ groups: item.groups.slice(1) }, { wrong: [] }, { languages: { node: item.languages.node } }, { env: { A: "b" } }, { runs: "program" }]) expect(hash(real)).not.toBe(own);
  });

  it("is published whole, to tables of its own", () => {
    expect(project("project", item, {})).toEqual({ kind: "project", project: item, visuals: [], media: { uses: [], children: {} } });
  });
});
