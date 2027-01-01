/**
 * What a DSA problem's starter code must be before a learner opens it (gate 2,
 * from content-rules.ts), read without running it. A compiled language's
 * starter is compiled by scripts/content-validate.mjs; Python's and
 * JavaScript's only fail once someone runs them, and on 25 December 2026 39 of
 * them did:
 *
 * - the writers' own mark for the learner's part, `~`, left on a line;
 * - a Python function or class with nothing in it, not even `pass`;
 * - a module Python imports and nothing in the starter uses (a warning): the
 *   reference's, left behind. `import heapq` above an empty function tells the
 *   learner the way before they have thought.
 */
interface Starters {
  readonly languages?: readonly string[];
  readonly starters?: Readonly<Record<string, unknown>>;
}

const MARK = /^~(?: |$)| ~$/;

/** The line of the first function or class with no statement in it, from 1; null when each has one. */
export function emptyPythonBlock(src: string): number | null {
  const lines = src.split("\n");
  const indent = (l: string) => l.length - l.trimStart().length;
  for (const [i, line] of lines.entries()) {
    if (!/^\s*(?:async\s+def|def|class)\b[^#]*:\s*(?:#.*)?$/.test(line)) continue;
    const next = lines.slice(i + 1).find((l) => l.trim() !== "" && !l.trimStart().startsWith("#"));
    if (next === undefined || indent(next) <= indent(line)) return i + 1;
  }
  return null;
}

/** A line up to its `#`, without the spaces before it: what `line.replace(/\s*#.*$/, "")` gave. */
function withoutComment(line: string): string {
  const at = line.indexOf("#", Math.max(...["\n", "\r", "\u2028", "\u2029"].map((end) => line.lastIndexOf(end))) + 1);
  return at === -1 ? line : line.slice(0, at).trimEnd();
}

/** The names a Python starter imports and never says again, in its code or its comments. `sys` is every starter's to offer. */
export function unusedPythonImports(src: string): readonly string[] {
  const lines = src.split("\n");
  const imports = lines.map((l) => /^(?:import\s+(.+)|from\s+(?!__future__)\S+\s+import\s+(.+))$/.exec(withoutComment(l)));
  const said = new Set(lines.flatMap((l, i) => (imports[i] === null ? (l.match(/\w+/g) ?? []) : [])));
  return imports.flatMap((m) =>
    m === null
      ? []
      : (m[1] ?? m[2])!
          .replace(/[()]/g, "")
          .split(",")
          .map((x) => x.trim().replace(/\s+/g, " ").split(" as ").at(-1)!.split(".")[0]!)
          .filter((name) => /^\w+$/.test(name) && name !== "sys" && !said.has(name)),
  );
}

export function starterRules(item: unknown, r: { readonly errors: string[]; readonly warnings: string[] }): void {
  const { languages, starters } = item as Starters;
  for (const [lang, src] of Object.entries(starters ?? {})) {
    if (typeof src !== "string") continue;
    const mark = src.split("\n").findIndex((l) => MARK.test(l));
    if (mark >= 0) r.errors.push(`starters.${lang}: line ${mark + 1} has a writer's mark (~), which does not run`);
    if (lang !== "python") continue;
    const empty = emptyPythonBlock(src);
    if (empty !== null) r.errors.push(`starters.python: line ${empty} opens a function or class with nothing in it: write pass`);
    // A problem of one language teaches that language: its imports may be the lesson.
    const unused = languages?.length === 1 ? [] : unusedPythonImports(src);
    if (unused.length > 0) r.warnings.push(`starters.python: imports ${unused.join(", ")} and does not use ${unused.length === 1 ? "it" : "them"}: a hint the learner did not ask for`);
  }
}
