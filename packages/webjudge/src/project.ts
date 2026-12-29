import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { encodeProject, projectKitProblems, projectScore, projectSetup, projectTests, projectVerdicts, projectVersions, serverRunOf, type ProjectKit, type ProjectLanguage, type ServerSeen, type WebFiles, type WebWords } from "@parikshaa/core";
import type { RunRequest, RunResult, TestResult } from "@parikshaa/runner";

/**
 * A project of our own (docs/content/PROJECT.md) on a judge, whole: the reference must get all the points, the starter
 * few, and each wrong answer lose the groups it is said to lose and no other, in each language. For whoever writes one
 * (check-cli.ts) and for the tests that hold every project in content/projects.
 */
export type ProjectJudge = (request: RunRequest) => Promise<RunResult>;

export interface Tried {
  readonly name: string;
  readonly points: number;
  readonly ms: number;
  readonly problems: readonly string[];
  readonly tests: readonly TestResult[];
}

/** What a project's item file holds, with every `{"$file": …}` read. */
export async function readProject(path: string): Promise<ProjectKit & { readonly slug: string }> {
  const file = resolve(path.endsWith(".json") ? path : join(path, "item.json"));
  const read = async (value: unknown): Promise<unknown> => {
    if (Array.isArray(value)) return Promise.all(value.map(read));
    if (typeof value !== "object" || value === null) return value;
    const named = (value as { $file?: unknown }).$file;
    if (typeof named === "string") return readFile(join(dirname(file), named), "utf8");
    return Object.fromEntries(await Promise.all(Object.entries(value).map(async ([k, v]) => [k, await read(v)] as const)));
  };
  return (await read(JSON.parse(await readFile(file, "utf8")))) as ProjectKit & { slug: string };
}

/** What the judge said of a check, in English. */
export function saidOf(t: TestResult): string {
  try {
    return (JSON.parse(t.stdout) as { message?: WebWords }).message?.en ?? "";
  } catch {
    return t.stderr;
  }
}
export const seenOf = (t: TestResult): { readonly seen: readonly ServerSeen[]; readonly log: string } => (t.stdout === "" ? { seen: [], log: "" } : (JSON.parse(t.stdout) as { seen: ServerSeen[]; log: string }));

/** `times`: how often the reference is run; a check that passes only sometimes shows then. */
export async function* tryProject(kit: ProjectKit, language: ProjectLanguage, judge: ProjectJudge, { times = 3, only }: { readonly times?: number; readonly only?: readonly string[] } = {}): AsyncGenerator<Tried> {
  const wrongKit = projectKitProblems(kit);
  if (wrongKit.length > 0) {
    yield { name: "the project", points: 0, ms: 0, problems: wrongKit, tests: [] };
    return;
  }
  const side = kit.languages[language]!;
  const run = serverRunOf(projectSetup(kit, side));
  const tests = projectTests(kit.groups).map(({ id, input }) => ({ id, input, expected: "" }));
  const versions = projectVersions(kit, side);
  const one = async (name: string, files: WebFiles, what: Parameters<typeof projectVerdicts>[1]): Promise<Tried> => {
    const began = performance.now();
    const result = await judge({ language: "web", source: encodeProject(files, run), tests });
    const ms = Math.round(performance.now() - began);
    if (!result.compiled) return { name, points: 0, ms, problems: [result.compileOutput], tests: [] };
    const passed = new Set(result.tests.filter((t) => t.status === "passed").map((t) => t.id));
    const problems = projectVerdicts(kit, what, passed);
    if (what === "reference" && problems.length > 0) problems.push(...result.tests.filter((t) => t.status !== "passed").map((t) => `${t.id}: ${saidOf(t)}`));
    return { name, points: projectScore(kit.groups, passed).points, ms, problems, tests: result.tests };
  };
  const wanted = (name: string) => only === undefined || only.includes(name);
  if (wanted("reference")) for (let i = 1; i <= times; i++) yield one(times === 1 ? "reference" : `reference, time ${i}`, versions.reference, "reference");
  if (wanted("starter")) yield one("starter", versions.starter, "starter");
  for (const w of versions.wrong) if (wanted(w.id)) yield one(`wrong ${w.id}`, w.files, w);
}
