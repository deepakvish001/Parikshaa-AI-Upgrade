import { SERVER_FILES, serverRunProblems, type ServerPackage, type ServerRuns } from "./server-project.js";
import { serverCheckProblems, type ServerCheck, type ServerStep } from "./server-checks.js";
import type { WebWords } from "./web-checks.js";
import { encodeWebFiles, webFilesProblems, type WebFiles, type WebSetup } from "./web-project.js";

/**
 * A project (docs/content/PROJECT.md; docs/learn/PROJECTS-PLAN.md): a small real system a learner builds or mends in a
 * timed run, held to checks for points out of 100. What of it runs is here, and how its points are counted.
 *
 * Its checks are a server problem's (server-checks.ts) and see it from outside alone: requests, runs, files, its log. So
 * one set of them holds a project in every language it can be written in, and the points mean the same in each.
 *
 * Checks stand in groups. A group gives its weight when every one of its checks passes, and nothing before.
 */
export const PROJECT_LANGUAGES = ["node", "python"] as const;
export type ProjectLanguage = (typeof PROJECT_LANGUAGES)[number];
export const PROJECT_LANGUAGE_NAMES: Readonly<Record<ProjectLanguage, string>> = { node: "Node.js", python: "Python" };

export interface ProjectFile {
  readonly path: string;
  readonly content: string;
}
/** A project in one language. */
export interface ProjectSide {
  /** `node server.js` or `python3 server.py`: the entry is its last file named so. */
  readonly start: string;
  readonly entry: string;
  readonly packages?: readonly ServerPackage[];
  /** What the shared texts call things in this language: `{{main}}` in the README is `words.main`. */
  readonly words: Readonly<Record<string, string>>;
  readonly files: readonly (ProjectFile & { readonly read_only?: boolean })[];
  /** Laid over the files: an answer with all the points. */
  readonly reference: readonly ProjectFile[];
  /** For each wrong answer of the project, by its id, the files laid over the reference. */
  readonly wrong: Readonly<Record<string, readonly ProjectFile[]>>;
}
export interface ProjectCheck extends Pick<ServerCheck, "cookies" | "env" | "files"> {
  readonly id: string;
  readonly hidden: boolean;
  readonly title: WebWords;
  readonly steps: readonly ServerStep[];
}
export interface ProjectGroup {
  readonly id: string;
  readonly title: WebWords;
  readonly weight: number;
  readonly checks: readonly ProjectCheck[];
}
export interface ProjectKit {
  readonly runs: ServerRuns;
  readonly allow_new: boolean;
  readonly env?: Readonly<Record<string, string>>;
  readonly languages: Readonly<Partial<Record<ProjectLanguage, ProjectSide>>>;
  readonly groups: readonly ProjectGroup[];
  /** Mistakes learners really make; `fails` names every group one loses, and no other. */
  readonly wrong: readonly { readonly id: string; readonly why: string; readonly fails: readonly string[] }[];
}

/** The file the learner reads first. We write it from the project's text, so no language brings one. */
export const PROJECT_README = "README.md";
export const PROJECT_LIMITS = { groups: [3, 6], checks: [8, 30], wrong: 4, starterPoints: 40 } as const;

export const projectLanguagesOf = (kit: Pick<ProjectKit, "languages">): readonly ProjectLanguage[] => PROJECT_LANGUAGES.filter((l) => kit.languages[l] !== undefined);

const filesOf = (list: readonly ProjectFile[]): WebFiles => Object.fromEntries(list.map((f) => [f.path, f.content]));

/** A side as the Studio and the judge read any project with a server side. */
export function projectSetup(kit: Pick<ProjectKit, "runs" | "allow_new" | "env">, side: ProjectSide): WebSetup {
  return {
    entry: side.entry,
    allowNew: kit.allow_new,
    files: side.files.map((f) => ({ path: f.path, content: f.content, ...(f.read_only === true ? { readOnly: true } : {}) })),
    runs: kit.runs,
    start: side.start,
    packages: side.packages ?? [],
    ...(kit.env === undefined ? {} : { env: kit.env }),
  };
}

/** The whole projects a side stands for: what a learner starts from, a right answer, and each wrong one. */
export function projectVersions(kit: Pick<ProjectKit, "wrong">, side: ProjectSide): { readonly starter: WebFiles; readonly reference: WebFiles; readonly wrong: readonly { readonly id: string; readonly why: string; readonly fails: readonly string[]; readonly files: WebFiles }[] } {
  const starter = filesOf(side.files);
  const reference = { ...starter, ...filesOf(side.reference) };
  return { starter, reference, wrong: kit.wrong.map((w) => ({ ...w, files: { ...reference, ...filesOf(side.wrong[w.id] ?? []) } })) };
}

export interface ProjectTest {
  readonly id: string;
  readonly group: string;
  readonly hidden: boolean;
  /** The check as the judge reads it. */
  readonly input: string;
}
/** Every check, in the order of the groups. */
export const projectTests = (groups: readonly ProjectGroup[]): readonly ProjectTest[] =>
  groups.flatMap((g) => g.checks.map(({ id, hidden, ...check }) => ({ id, group: g.id, hidden, input: JSON.stringify(check) })));

export interface ProjectPart {
  readonly id: string;
  readonly weight: number;
  readonly points: number;
  readonly passed: number;
  readonly of: number;
}
export interface ProjectScore {
  /** 0 to 100. */
  readonly points: number;
  readonly parts: readonly ProjectPart[];
}
/** The points of a submission, from the ids of the checks that passed: one the judge did not come to has not. */
export function projectScore(groups: readonly { readonly id: string; readonly weight: number; readonly checks: readonly { readonly id: string }[] }[], passed: ReadonlySet<string>): ProjectScore {
  const parts = groups.map((g): ProjectPart => {
    const n = g.checks.filter((c) => passed.has(c.id)).length;
    return { id: g.id, weight: g.weight, points: n === g.checks.length ? g.weight : 0, passed: n, of: g.checks.length };
  });
  return { points: parts.reduce((n, p) => n + p.points, 0), parts };
}

const WORD = /\{\{([a-z][a-z0-9_]{0,30})\}\}/g;
/** A project's text in one language: each `{{name}}` as that language's `words` say it. */
export const projectText = (text: string, words: Readonly<Record<string, string>>): string => text.replace(WORD, (whole, name: string) => (Object.hasOwn(words, name) ? words[name]! : whole));
/** The names a text leaves to the languages. */
export const projectWords = (text: string): readonly string[] => [...new Set([...text.matchAll(WORD)].map((m) => m[1]!))];

const repeats = (ids: readonly string[]): string | undefined => ids.find((id, i) => ids.indexOf(id) !== i);
const between = (n: number, [least, most]: readonly [number, number]) => n >= least && n <= most;

/** What is wrong with what runs of a project whose schema has passed; empty when nothing is. */
export function projectKitProblems(kit: ProjectKit): string[] {
  const out: string[] = [];
  const checks = kit.groups.flatMap((g) => g.checks);
  if (!between(kit.groups.length, PROJECT_LIMITS.groups)) out.push(`groups: ${PROJECT_LIMITS.groups.join(" to ")}`);
  if (!between(checks.length, PROJECT_LIMITS.checks)) out.push(`checks: ${checks.length} in all, ${PROJECT_LIMITS.checks.join(" to ")} wanted`);
  const sum = kit.groups.reduce((n, g) => n + g.weight, 0);
  if (sum !== 100) out.push(`groups: the weights make ${sum}, not 100`);
  for (const [what, ids] of [["groups", kit.groups.map((g) => g.id)], ["checks", checks.map((c) => c.id)], ["wrong", kit.wrong.map((w) => w.id)]] as const) {
    const twice = repeats(ids);
    if (twice !== undefined) out.push(`${what}: the id ${twice} twice`);
  }
  for (const g of kit.groups) {
    // A learner sees what a part is about before they submit, and an answer made for the shown checks alone does not get its points.
    if (!g.checks.some((c) => !c.hidden)) out.push(`groups ${g.id}: a check that is shown`);
    if (!g.checks.some((c) => c.hidden)) out.push(`groups ${g.id}: a hidden check`);
    for (const { id, hidden: _, ...check } of g.checks) for (const m of serverCheckProblems(check, kit.runs, false)) out.push(`checks ${id}: ${m}`);
  }
  const ids = new Set(kit.groups.map((g) => g.id));
  if (kit.wrong.length < PROJECT_LIMITS.wrong) out.push(`wrong: ${kit.wrong.length}, at least ${PROJECT_LIMITS.wrong}`);
  for (const w of kit.wrong) {
    if (w.fails.length === 0) out.push(`wrong ${w.id}: fails names the groups it loses`);
    for (const g of w.fails) if (!ids.has(g)) out.push(`wrong ${w.id}: there is no group ${g}`);
  }
  // Else a group's hidden checks are not known to catch anything.
  for (const g of ids) if (!kit.wrong.some((w) => w.fails.includes(g))) out.push(`groups ${g}: no wrong answer loses it`);

  const languages = projectLanguagesOf(kit);
  if (languages.length === 0) out.push(`languages: one or more of ${PROJECT_LANGUAGES.join(", ")}`);
  for (const language of languages) {
    const side = kit.languages[language]!;
    const say = (m: string) => out.push(`languages.${language}: ${m}`);
    const paths = side.files.map((f) => f.path);
    const twice = repeats(paths);
    if (twice !== undefined) say(`files: ${twice} twice`);
    // One place is README.md's.
    if (paths.length >= SERVER_FILES) say(`files: at most ${SERVER_FILES - 1}`);
    if (side.start.startsWith("python3 ") !== (language === "python")) say(`start: ${language === "python" ? "python3 server.py" : "node server.js"}`);
    for (const m of serverRunProblems({ runs: kit.runs, start: side.start, packages: side.packages ?? [], ...(kit.env === undefined ? {} : { env: kit.env }) }, side.entry, paths)) say(m);
    if (!side.files.some((f) => f.read_only !== true)) say("files: one the learner may change");

    const own = new Map(side.files.map((f) => [f.path, f]));
    const layer = (at: string, list: readonly ProjectFile[], whole: WebFiles) => {
      const again = repeats(list.map((f) => f.path));
      if (again !== undefined) say(`${at}: ${again} twice`);
      for (const f of list) {
        const mine = own.get(f.path);
        if (mine === undefined && !kit.allow_new) say(`${at}: ${f.path} is not a file of the project, and allow_new is false`);
        if (mine?.read_only === true) say(`${at}: ${f.path} is read-only: a learner cannot change it`);
      }
      if (Object.keys(whole).some((p) => p.toLowerCase() === PROJECT_README.toLowerCase())) say(`${at}: ${PROJECT_README} is made of the project's readme`);
      for (const m of webFilesProblems(whole, kit.runs)) say(`${at}: ${m}`);
    };
    const versions = projectVersions(kit, side);
    layer("files", [], versions.starter);
    layer("reference", side.reference, versions.reference);
    const right = encodeWebFiles(versions.reference);
    for (const w of versions.wrong) {
      const files = side.wrong[w.id];
      if (files === undefined || files.length === 0) {
        say(`wrong: ${w.id} is missing`);
        continue;
      }
      layer(`wrong ${w.id}`, files, w.files);
      if (encodeWebFiles(w.files) === right) say(`wrong ${w.id}: the same files as the reference`);
    }
    for (const id of Object.keys(side.wrong)) if (!kit.wrong.some((w) => w.id === id)) say(`wrong: ${id} is not in the project's list`);
    for (const c of checks) for (const path of Object.keys(c.files ?? {})) if (own.has(path)) say(`checks ${c.id}: files: ${path} is the project's own`);
  }
  // What a language calls a thing, every other must have a name for.
  const names = languages.map((l) => Object.keys(kit.languages[l]!.words).sort().join());
  if (new Set(names).size > 1) out.push("languages: words: the same names in each");
  return out;
}

/** What a run of a version came to, held to what it should: empty when it is as the project says. `passed`: the ids of the checks it passed. */
export function projectVerdicts(kit: Pick<ProjectKit, "groups">, what: "reference" | "starter" | { readonly id: string; readonly why: string; readonly fails: readonly string[] }, passed: ReadonlySet<string>): string[] {
  const { points, parts } = projectScore(kit.groups, passed);
  const lost = parts.filter((p) => p.points < p.weight).map((p) => p.id);
  if (what === "reference") return points === 100 ? [] : [`the reference gets ${points} points, not 100: it loses ${lost.join(", ")}`];
  if (what === "starter") return points < PROJECT_LIMITS.starterPoints ? [] : [`the starter already gets ${points} points; under ${PROJECT_LIMITS.starterPoints} wanted`];
  const missing = what.fails.filter((g) => !lost.includes(g));
  const more = lost.filter((g) => !what.fails.includes(g));
  return [
    ...(missing.length === 0 ? [] : [`the wrong answer ${what.id} (${what.why}) keeps ${missing.join(", ")}: add a check that catches it`]),
    ...(more.length === 0 ? [] : [`the wrong answer ${what.id} loses ${more.join(", ")} too: name every group it loses in fails, or make it wrong in one thing`]),
  ];
}
