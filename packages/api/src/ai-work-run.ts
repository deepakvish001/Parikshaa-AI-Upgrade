import type { Learner } from "@parikshaa/store";
import type { PracticeService } from "./practice.js";

/**
 * Work with AI's programs on the judge (learn-ai-work.ts): small JavaScript files and calls of their functions, each
 * call's answer as JSON. A run is a lesson's Run (`PracticeService.runOwn`): the same runner, limits and rate. The files
 * may hold a learner's lines, so nothing of them runs anywhere else.
 */
export interface JsFile {
  readonly name: string;
  readonly source: string;
  /** The functions it is to define. */
  readonly defines: readonly string[];
}
/** What a call gave, as JSON text; or why it gave nothing. */
export type CallResult = { readonly ok: true; readonly json: string } | { readonly ok: false; readonly why: string };

const NEVER_ENDS = "It ran too long. Does a loop never end?";

/** The program sent: each file by itself, so one that does not read as code spoils only what it defines. */
export function programOf(files: readonly JsFile[], calls: readonly string[], mark: string): string {
  const given = files.map((f) => ({ ...f, source: f.source.replace(/^export /gm, "") }));
  return `const files = ${JSON.stringify(given)};
const calls = ${JSON.stringify(calls)};
const scope = {};
const broken = {};
for (const f of files) {
  try {
    Object.assign(scope, new Function(f.source + "\\n;return {" + f.defines.join(",") + "};")());
  } catch (error) {
    for (const name of f.defines) broken[name] = f.name + ": " + (error && error.message);
  }
}
const names = Object.keys(scope);
const out = calls.map((code) => {
  try {
    const value = new Function(...names, code)(...names.map((name) => scope[name]));
    return { json: JSON.stringify(value) ?? "nothing" };
  } catch (error) {
    const missing = Object.keys(broken).find((name) => code.includes(name + "("));
    return { why: missing === undefined ? String((error && error.message) || error) : broken[missing] };
  }
});
process.stdout.write("\\n" + ${JSON.stringify(mark)} + JSON.stringify(out) + "\\n");
`;
}

export async function runCalls(practice: Pick<PracticeService, "runOwn">, learner: Learner, files: readonly JsFile[], calls: readonly string[]): Promise<readonly CallResult[]> {
  const mark = `@@${crypto.randomUUID()}@@`;
  const run = await practice.runOwn(learner, { language: "javascript", source: programOf(files, calls, mark) }, ["javascript"]);
  const all = (why: string): readonly CallResult[] => calls.map(() => ({ ok: false, why }));
  if (!run.compiled) return all("This does not read as code.");
  const one = run.results[0];
  const line = one?.stdout.slice(one.stdout.lastIndexOf(mark)).split("\n")[0];
  if (one === undefined || line === undefined || !line.startsWith(mark)) return all(one?.status === "time_limit" ? NEVER_ENDS : one?.status === "memory_limit" ? "It used too much memory. Does a list grow without end?" : "It stopped before it gave an answer.");
  const out = JSON.parse(line.slice(mark.length)) as readonly { readonly json?: string; readonly why?: string }[];
  return calls.map((_, i) => (out[i]?.json === undefined ? { ok: false, why: out[i]?.why ?? "It gave no answer." } : { ok: true, json: out[i].json }));
}
