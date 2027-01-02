import { gzipSync } from "node:zlib";
import { holdLab, labAnswerCells, LAB_DRIVER, LAB_LIMITS, labFiles, labInput, labFirstCells, cellsUpTo, readLabRun, type LabActivity, type LabCell, type LabDataView, type LabKit, type LabRan, type LabValue } from "@parikshaa/core";
import type { RunRequest, RunResult } from "@parikshaa/runner";
import type { GateMode } from "@parikshaa/store";
import type { LabItem } from "./content/types.js";

/**
 * A lab on the code judge (docs/content/LAB.md): how its cells are sent there, for a learner's Check (learn-labs.ts) and
 * for the gates a lab passes before it is published.
 */
export type LabBuilt = Readonly<Record<string, { readonly shown: LabValue; readonly other: LabValue }>>;

export const LAB_RUN = { language: "python", source: LAB_DRIVER, limits: { timeMs: 10_000, memoryMb: 768 }, fullOutput: true } as const;

/** Tables too large to be sent to the judge as they are go packed: the driver opens them. */
const packed = (files: Readonly<Record<string, string>>): Parameters<typeof labInput>[0] =>
  Object.values(files).reduce((n, text) => n + text.length, 0) <= LAB_LIMITS.inputBytes - 2 * LAB_LIMITS.sources
    ? files
    : Object.fromEntries(Object.entries(files).map(([name, text]) => [name, { gz: gzipSync(text, { level: 9 }).toString("base64") }]));

/** A lab's tables as they are sent, packed once: a check sends the same ones every time. */
const sent = new WeakMap<LabKit["data"], Readonly<Record<"content" | "other", ReturnType<typeof packed>>>>();
function tablesOf(kit: Pick<LabKit, "data">): Readonly<Record<"content" | "other", ReturnType<typeof packed>>> {
  const had = sent.get(kit.data);
  if (had !== undefined) return had;
  const made = { content: packed(labFiles(kit, "content")), other: packed(labFiles(kit, "other")) };
  sent.set(kit.data, made);
  return made;
}

/** The cells on the learner's table and on the second one; what is wanted is a variable, or the last cell's last value. */
export const labTests = (kit: Pick<LabKit, "data">, cells: readonly LabCell[], want: string | null): RunRequest["tests"] =>
  (["shown", "other"] as const).map((id) => ({ id, input: labInput(tablesOf(kit)[id === "shown" ? "content" : "other"], cells, want), expected: "" }));

export const labRuns = (result: RunResult): { readonly shown: LabRan | undefined; readonly other: LabRan | undefined } =>
  result.compiled ? { shown: result.tests.find((t) => t.id === "shown"), other: result.tests.find((t) => t.id === "other") } : { shown: { status: "runtime_error", stdout: "" }, other: undefined };

/** A lab's tables as pages tell of them: never their second ones. */
export const labTables = (kit: Pick<LabKit, "data">): readonly LabDataView[] => kit.data.map((d) => ({ file: d.file, rows: d.rows, bytes: Buffer.byteLength(d.content), columns: d.columns, note: d.note }));

/** What a lab's gates need of the gates' runner (content-gates.ts `Runner`). */
interface GateRunner {
  all(request: RunRequest): Promise<RunResult>;
}

const why = (ran: LabRan | undefined): string => {
  const said = readLabRun(ran?.stdout ?? "");
  if (said === null) return ran?.status ?? "not run";
  const e = said.errors.at(-1);
  return e === undefined ? "nothing to read" : `${e.name}: ${e.text}`;
};
const answerOf = (a: LabActivity): number | string | null => (a.kind === "number" ? a.answer : a.kind === "choice" ? (a.gives ?? null) : null);
const says = (v: LabValue | null | undefined): number | string | null => {
  const c = v?.t === "one" ? v.columns[0] : undefined;
  if (c === undefined || c.k === "none" || c.k === "bool") return null;
  return c.k === "number" ? (c.v[0] ?? null) : (c.d[0] ?? null);
};

/**
 * Our answers make what each activity is held to, on both tables. Then, in full: a notebook as it comes passes nothing,
 * our own answer passes, and each wrong one is caught where it says it is.
 */
export async function labGate(item: LabItem, runner: GateRunner, problems: { gate: string; message: string }[], mode: GateMode): Promise<LabBuilt | null> {
  const say = (gate: string, message: string) => void problems.push({ gate, message });
  const run = async (cells: readonly LabCell[], want: string | null) => labRuns(await runner.all({ ...LAB_RUN, tests: labTests(item, cells, want) }));
  const built: Record<string, { shown: LabValue; other: LabValue }> = {};
  const room = LAB_LIMITS.inputBytes - LAB_LIMITS.sources;
  for (const t of labTests(item, [], null)) if (Buffer.byteLength(t.input) > room) say("data", `the ${t.id === "shown" ? "learner's" : "second"} tables make ${Buffer.byteLength(t.input)} bytes even packed, more than a check can send the judge (${room})`);
  if (problems.length > 0) return null;
  for (const a of item.activities) {
    if (a.solution === undefined) continue;
    const ran = await run(labAnswerCells(item, a.id, a.solution), a.kind === "variable" ? a.name : null);
    const [shown, other] = [readLabRun(ran.shown?.stdout ?? ""), readLabRun(ran.other?.stdout ?? "")];
    if (a.kind === "variable") {
      for (const [table, r, said] of [["the learner's table", ran.shown, shown], ["the second table", ran.other, other]] as const) {
        if (said?.made == null || said.errors.length > 0) say("solution", `activities ${a.id}: our answer does not make ${a.name} on ${table} (${why(r)})`);
        else if (said.made.cut || said.made.t === "other") say("solution", `activities ${a.id}: ${a.name} is too large, or of a kind (${said.made.type}), that cannot be checked`);
        else if (said.made.n === 0) say("solution", `activities ${a.id}: ${a.name} is empty on ${table}, so any empty answer would pass there`);
      }
      if (shown?.made != null && other?.made != null) built[a.id] = { shown: shown.made, other: other.made };
      continue;
    }
    const want = answerOf(a);
    const got = says(shown?.made);
    const near = typeof got === "number" && typeof want === "number" ? Math.abs(got - want) <= Math.max(a.kind === "number" ? (a.tolerance ?? 0) : 0, Math.abs(want) * 1e-9) : got === want;
    if (!near) say("solution", `activities ${a.id}: our answer's cell gives ${got === null ? why(ran.shown) : got}, not ${want}`);
  }
  if (problems.length > 0) return null;
  if (mode === "produce") return built;
  for (const a of item.activities) {
    if (a.kind !== "variable") continue;
    const held = async (cells: readonly LabCell[]) => holdLab(item, a, cells, await run(cells, a.name), built[a.id]!);
    if ((await held(cellsUpTo(labFirstCells(item), a.id))).right) say("starter", `activities ${a.id}: the notebook as it comes already passes`);
    const ours = await held(labAnswerCells(item, a.id, a.solution));
    if (!ours.right && a.score !== undefined) say("solution", `activities ${a.id}: our answer does not pass the bar of ${a.score.bar} (${ours.score === null ? (ours.say?.en ?? "no score") : `${ours.score.shown} on the learner's table, ${ours.score.other ?? "none"} on the second`})`);
    else if (!ours.right) say("solution", `activities ${a.id}: our answer does not pass its own check a second time: it is not the same each run`);
    for (const w of a.wrong) {
      const h = await held(labAnswerCells(item, a.id, w.source));
      if (h.right) say("wrong", `activities ${a.id}: the wrong answer ${w.id} (${w.why}) passes`);
      else if (h.tables.shown !== (w.caught === "other")) say("wrong", `activities ${a.id}: the wrong answer ${w.id} is caught on ${h.tables.shown ? "the second table" : "the learner's table"}, not where it says`);
    }
  }
  return problems.length > 0 ? null : built;
}
