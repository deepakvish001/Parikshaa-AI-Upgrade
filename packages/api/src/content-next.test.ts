import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isNextSource, readWebSetup, type CodeQuestion } from "@parikshaa/core";
import type { RunRequest } from "@parikshaa/runner";
import { schemaProblems } from "./content-bundle.js";
import { runGates } from "./content-gates.js";
import { project, projectionProblems } from "./content-publish.js";
import { ruleProblems } from "./content-rules.js";

/** The examples of docs/content/NEXT-PROBLEM.md, as whoever writes a Next.js problem copies them: schema, rules, gates and publishing. */
const at = new URL("../../../content/launch/W9/", import.meta.url);
const EXAMPLES = ["web-next-server-and-client/problems/web-next-study-rooms", "web-next-forms-and-actions/problems/web-next-lending-shelf"];
const filled = (value: unknown, dir: URL): unknown =>
  Array.isArray(value)
    ? value.map((v) => filled(v, dir))
    : typeof value === "object" && value !== null
      ? "$file" in value
        ? readFileSync(new URL(String(value.$file), dir), "utf8")
        : Object.fromEntries(Object.entries(value).map(([k, v]) => [k, filled(v, dir)]))
      : value;
const load = (slug: string) => filled(JSON.parse(readFileSync(new URL(`${slug}/item.json`, at), "utf8")), new URL(`${slug}/`, at)) as Record<string, any>;

describe.each(EXAMPLES)("%s", (slug) => {
  it("meets the schema and the rules, which refuse what Next.js problems cannot have", () => {
    const item = load(slug);
    expect(schemaProblems("web-problem", item)).toEqual([]);
    expect(ruleProblems("web-problem", item).errors).toEqual([]);
    const errors = (setup: object) => ruleProblems("web-problem", { ...item, setup: { ...item["setup"], ...setup } }).errors.join("\n");
    expect(errors({ packages: ["express"] })).toMatch(/setup.packages/);
    expect(errors({ files: [...item["setup"].files, { path: "next.config.mjs", content: "" }] })).toMatch(/not a file a Next.js problem takes/);
    expect(errors({ runs: undefined })).toMatch(/entry/);
    expect(errors({ cache_components: true, env: { NEXT_PUBLIC_CITY: "Pune", MARGIN: "18" } })).toBe("");
    expect(errors({ env: { NODE_OPTIONS: "-r x", TURBO_X: "1", NEXT_RUNTIME: "edge" } })).toMatch(/NODE_OPTIONS[^]*TURBO_X[^]*NEXT_RUNTIME/);
    expect(errors({ runs: undefined, entry: "index.html", cache_components: true })).toMatch(/cache_components: only for next/);
  });

  it("goes to the judge as a Next.js site, each time, and is published with its kind", async () => {
    const item = load(slug);
    const sent: RunRequest[] = [];
    const starter = item["setup"].files.find((f: { path: string }) => f.path === "app/page.tsx").content as string;
    const { built, problems } = await runGates("web-problem", item, async (r) => {
      sent.push(r);
      // The reference passes; the starter and every wrong answer fail the last check, a hidden one.
      const right = sent.length === 1;
      return { compiled: true, stoppedEarly: false, tests: r.tests.map((t, i) => ({ id: t.id, status: right || i < r.tests.length - 1 ? "passed" : "wrong_answer", timeMs: 1, memoryKb: null, stdout: "", stderr: "" })) };
    });
    expect(problems).toEqual([]);
    expect(sent).toHaveLength(2 + item["wrong"].length);
    expect(sent.every((r) => r.language === "web" && isNextSource(r.source))).toBe(true);
    const p = project("web-problem", item, built);
    expect(projectionProblems(p)).toEqual([]);
    if (p.kind !== "problem") throw new Error("not a problem");
    const setup = readWebSetup((p.problem.question as CodeQuestion).starters?.["web"]);
    expect(setup).toMatchObject({ runs: "next", entry: "app/page.tsx" });
    expect(setup!.files.find((f) => f.path === "app/page.tsx")!.content).toBe(starter);
  });
});
