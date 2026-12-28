import {
  AI_LAB_STEPS,
  AI_WORK_LIMITS,
  marksOf,
  planReady,
  requestMarks,
  type AiDrillCard,
  type AiDrillSaid,
  type AiDrillView,
  type AiExplainMark,
  type AiLabCard,
  type AiLabResult,
  type AiLabStep,
  type AiLabView,
  type AiLesson,
  type AiReadView,
  type AiReport,
  type AiReportRow,
  type AiWorkHome,
  type OrgId,
} from "@parikshaa/core";
import { LearnAiWorkStore, type AiWorkKind, type AiWorkRow, type Learner } from "@parikshaa/store";
import { z } from "zod";
import { runCalls, type JsFile } from "./ai-work-run.js";
import { DRILLS, LABS, READ, UNITS, type DrillText, type LabText, type LessonText } from "./content/ai-work.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { istDay, PracticeError } from "./practice.js";

/**
 * Work with AI (tracker row 175; docs/learn/mock-v7 `#with-ai`): drills on code an AI got almost right, a class to read,
 * short lessons, and ticket labs. Its routes in learn-ai-work-routes.ts, its rows in store learn-ai-work-store.ts
 * (migration 0121), its words, code and tests in content/ai-work.ts. Off with the screen `ai-track`.
 *
 * - **No model is asked.** The lab's helper answers with changes we wrote, picked by the ticket a request names: the first
 *   is almost right, as an AI's often is. The page says so. Sahayak's AI stays closed (sahayak.ts, TUTOR_COMING_SOON).
 * - **The code runs on the judge** (ai-work-run.ts), and its tests decide; the AI's wrong answer to an input as well.
 * - **An answer is told only once it is earned:** the wrong line, the right option, a good explanation.
 * - **It counts, it does not score.** The learner alone reads the counts; no coins, no board, no staff page.
 */

const at = z.string();
const DrillState = z.object({
  misses: z.number(),
  fine: z.number().nullable(),
  found: z.boolean(),
  /** The line, or a line that works, was asked for. */
  shown: z.boolean(),
  same: z.number(),
  proof: z.object({ args: z.array(z.unknown()), input: z.string(), got: z.string(), want: z.string() }).nullable(),
  failed: z.number(),
  line: z.string().nullable(),
  /** The first time it was done: with or without being shown. Kept when it is begun again. */
  first: z.object({ shown: z.boolean(), misses: z.number() }).nullable(),
});
type DrillState = z.infer<typeof DrillState>;
const NEW_DRILL: DrillState = { misses: 0, fine: null, found: false, shown: false, same: 0, proof: null, failed: 0, line: null, first: null };

const ReadState = z.object({ answers: z.array(z.object({ done: z.boolean(), tried: z.array(z.number()), text: z.string() })) });
type ReadState = z.infer<typeof ReadState>;
const NEW_READ: ReadState = { answers: READ.questions.map(() => ({ done: false, tried: [], text: "" })) };

const marks = z.object({ file: z.boolean(), ticket: z.boolean(), result: z.boolean(), check: z.boolean() });
const mark = z.enum(["yes", "partly", "no"]);
const Message = z.discriminatedUnion("who", [
  z.object({ who: z.literal("learner"), at, text: z.string(), marks }),
  z.object({
    who: z.literal("helper"),
    at,
    text: z.string(),
    change: z.object({ ticket: z.string(), n: z.number(), file: z.string(), before: z.string(), after: z.string(), answer: z.object({ yes: z.boolean(), why: z.string(), at, ran: z.boolean() }).nullable() }).nullable(),
  }),
]);
const LabState = z.object({
  plan: z.object({ checks: z.record(z.string(), z.string()), not: z.string(), risk: z.string() }),
  files: z.record(z.string(), z.string()),
  /** How many of a ticket's changes the learner has answered. */
  offered: z.record(z.string(), z.number()),
  messages: z.array(Message),
  tests: z.array(z.object({ ok: z.boolean(), said: z.string().nullable() })).nullable(),
  stale: z.boolean(),
  runs: z.number(),
  answers: z.array(z.object({ text: z.string(), mark: mark.nullable() })),
  seconds: z.number(),
  startedAt: at,
  lastAt: at,
  finishedAt: at.nullable(),
});
type LabState = z.infer<typeof LabState>;

export const LabAsk = z.discriminatedUnion("do", [
  z.object({ do: z.literal("plan"), checks: z.record(z.string().max(20), z.string().max(AI_WORK_LIMITS.why)), not: z.string().max(AI_WORK_LIMITS.why), risk: z.string().max(AI_WORK_LIMITS.why) }),
  z.object({ do: z.literal("ask"), text: z.string().trim().min(1).max(AI_WORK_LIMITS.request) }),
  z.object({ do: z.literal("decide"), yes: z.boolean(), why: z.string().trim().min(1).max(AI_WORK_LIMITS.why) }),
  z.object({ do: z.literal("save"), file: z.string().max(60), source: z.string().max(AI_WORK_LIMITS.source) }),
  z.object({ do: z.literal("restore"), file: z.string().max(60) }),
  z.object({ do: z.literal("run") }),
  z.object({ do: z.literal("answer"), n: z.number().int().min(0).max(20), text: z.string().trim().min(15).max(AI_WORK_LIMITS.answer) }),
  z.object({ do: z.literal("mark"), n: z.number().int().min(0).max(20), mark }),
  z.object({ do: z.literal("finish") }),
  z.object({ do: z.literal("again") }),
]);
export type LabAsk = z.infer<typeof LabAsk>;

export const DrillAsk = z.discriminatedUnion("do", [
  z.object({ do: z.literal("pick"), line: z.number().int().min(1).max(200) }),
  z.object({ do: z.literal("prove"), args: z.array(z.string().max(AI_WORK_LIMITS.argument)).max(6) }),
  z.object({ do: z.literal("fix"), line: z.string().max(AI_WORK_LIMITS.line) }),
  z.object({ do: z.literal("show") }),
  z.object({ do: z.literal("again") }),
]);
export type DrillAsk = z.infer<typeof DrillAsk>;

export const ReadAsk = z.discriminatedUnion("do", [
  z.object({ do: z.literal("answer"), n: z.number().int().min(0).max(20), value: z.number().int().min(0).max(500) }),
  z.object({ do: z.literal("write"), n: z.number().int().min(0).max(20), text: z.string().trim().min(15).max(AI_WORK_LIMITS.answer) }),
  z.object({ do: z.literal("again") }),
]);
export type ReadAsk = z.infer<typeof ReadAsk>;

const REPORT_DAYS = 30;
const TODAY = 3;
/** Between two things done in a lab, no more than this counts as time spent in it. */
const AWAY_MS = 5 * 60_000;
const clean = (text: string) => text.replaceAll("\u0000", "");
const spaced = (json: string) => json.replace(/,(?=\S)/g, ", ");
const named = (drill: DrillText, args: readonly unknown[]) => drill.args.map((a, i) => `${a.name} = ${spaced(JSON.stringify(args[i]))}`).join(", ");
/** Our own right answer, on a copy: it is given what a learner typed. */
const right = (drill: DrillText, args: readonly unknown[]) => JSON.stringify((drill.right as (...a: unknown[]) => unknown)(...(structuredClone(args) as unknown[])));
const mended = (drill: DrillText, line: string) => drill.code.split("\n").map((l, i) => (i === drill.line - 1 ? line : l)).join("\n");
const callOf = (drill: DrillText, args: readonly unknown[]) => `return ${drill.fn}(${args.map((a) => JSON.stringify(a)).join(", ")})`;
const LESSONS: readonly (LessonText & { readonly unit: string })[] = UNITS.flatMap((u) => u.lessons.map((l) => ({ ...l, unit: u.title })));

const missing = (): never => {
  throw new PracticeError("not_found", "There is no such page");
};
const notYet = (message: string): never => {
  throw new PracticeError("not_yet", message);
};

export class LearnAiWork implements LaneService {
  readonly name = "work with AI";
  readonly base: LaneBase;
  readonly store: LearnAiWorkStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnAiWorkStore(base.sql);
  }

  #now(): Date {
    return new Date(this.base.now());
  }
  async #state<S>(orgId: OrgId, learner: Learner, kind: AiWorkKind, item: string, shape: z.ZodType<S>): Promise<S | null> {
    return read(await this.store.one(orgId, learner.id, kind, item), shape);
  }

  // --- the page ---------------------------------------------------------------------------------------------------------

  async home(orgId: OrgId, learner: Learner | null): Promise<AiWorkHome> {
    const rows = learner === null ? [] : await this.store.all(orgId, learner.id);
    const row = (kind: AiWorkKind, item: string) => rows.find((r) => r.kind === kind && r.item === item);
    const isDone = (kind: AiWorkKind, item: string) => row(kind, item)?.doneAt != null;
    const today = istDay(this.base.now());
    // From another place each day; what the learner did before today steps aside for what they have not met.
    const from = (Math.floor(Date.parse(`${today}T00:00:00Z`) / 86_400_000) * TODAY) % DRILLS.length;
    const turn = [...DRILLS.slice(from), ...DRILLS.slice(0, from)];
    const open = turn.filter((d) => !isDone("drill", d.id) || istDay(row("drill", d.id)!.doneAt!.getTime()) === today);
    const three = (open.length === 0 ? turn : open).slice(0, TODAY);
    const card = (d: DrillText): AiDrillCard => ({ id: d.id, ask: d.ask, code: d.code, done: isDone("drill", d.id) });
    const drillsDone = DRILLS.filter((d) => isDone("drill", d.id)).length;
    return {
      drills: { today: three.map(card), done: drillsDone, of: DRILLS.length },
      units: UNITS.map((u) => ({ title: u.title, lessons: u.lessons.map((l) => ({ id: l.id, title: l.title, minutes: l.minutes, done: isDone("lesson", l.id) })) })),
      labs: LABS.map((lab) => labCard(lab, read(row("lab", lab.id) ?? null, LabState))),
      read: { title: READ.title, lines: READ.code.split("\n").length, questions: READ.questions.length, done: isDone("read", "read") },
      mine:
        learner === null
          ? null
          : {
              alone: await this.store.alone(orgId, learner.id),
              withAi: { labs: LABS.filter((l) => isDone("lab", l.id)).length, drills: drillsDone, lessons: LESSONS.filter((l) => isDone("lesson", l.id)).length },
            },
    };
  }

  async lesson(orgId: OrgId, learner: Learner | null, id: string): Promise<AiLesson> {
    const lesson = LESSONS.find((l) => l.id === id) ?? missing();
    const row = learner === null ? null : await this.store.one(orgId, learner.id, "lesson", id);
    return { ...lesson, done: row?.doneAt != null };
  }

  async finishLesson(orgId: OrgId, learner: Learner, id: string): Promise<void> {
    if (!LESSONS.some((l) => l.id === id)) missing();
    await this.store.change(orgId, learner.id, "lesson", id, this.#now(), () => ({ state: {}, done: true }));
  }

  // --- a drill ----------------------------------------------------------------------------------------------------------

  async drill(orgId: OrgId, learner: Learner | null, id: string): Promise<AiDrillView> {
    const drill = DRILLS.find((d) => d.id === id) ?? missing();
    const row = learner === null ? null : await this.store.one(orgId, learner.id, "drill", id);
    return drillView(drill, read(row, DrillState) ?? NEW_DRILL, row?.doneAt != null);
  }

  /** One press in a drill: the drill as it now stands, and what the press came to when it did not move it on. */
  async drillStep(orgId: OrgId, learner: Learner, id: string, ask: DrillAsk): Promise<{ readonly drill: AiDrillView; readonly said: AiDrillSaid | null }> {
    const drill = DRILLS.find((d) => d.id === id) ?? missing();
    let said: AiDrillSaid | null = null;
    // What it takes the judge to know, before the row is held.
    let move: (s: DrillState) => DrillState;
    const now = (await this.#state(orgId, learner, "drill", id, DrillState)) ?? NEW_DRILL;
    if (ask.do === "again") move = (s) => ({ ...NEW_DRILL, first: s.first });
    else if (ask.do === "pick") move = (s) => (s.found ? s : ask.line === drill.line ? { ...s, found: true, fine: null } : { ...s, misses: s.misses + 1, fine: ask.line });
    else if (ask.do === "show") {
      if (!now.found) {
        if (now.misses < 3) notYet("Try three lines first");
        move = (s) => ({ ...s, found: true, fine: null, shown: true });
      } else {
        if (now.proof === null) notYet("Find an input it gets wrong first");
        said = { kind: "line", line: drill.fix };
        move = (s) => ({ ...s, shown: true });
      }
    } else if (ask.do === "prove") {
      if (!now.found) notYet("Find the line first");
      const args = argsOf(drill, ask.args);
      if (typeof args === "string") return { drill: await this.drill(orgId, learner, id), said: { kind: "input", message: args } };
      const [ran] = await runCalls(this.base.practice, learner, [fileOf(drill, drill.code)], [callOf(drill, args)]);
      const want = right(drill, args);
      const got = ran!.ok ? ran!.json : ran!.why;
      if (got === want) {
        said = { kind: "same", output: spaced(got) };
        move = (s) => ({ ...s, same: s.same + 1 });
      } else move = (s) => ({ ...s, proof: { args: [...args], input: named(drill, args), got: spaced(got), want: spaced(want) } });
    } else {
      const proof = now.proof ?? notYet("Find an input it gets wrong first");
      const line = clean(ask.line);
      const tests = [proof.args, ...drill.tests];
      const ran = await runCalls(this.base.practice, learner, [fileOf(drill, mended(drill, line))], tests.map((t) => callOf(drill, t)));
      const bad = ran.findIndex((r, i) => !r.ok || r.json !== right(drill, tests[i]!));
      if (bad === -1) move = (s) => ({ ...s, line, first: s.first ?? { shown: s.shown, misses: s.misses } });
      else {
        const r = ran[bad]!;
        said = r.ok ? { kind: "wrong", input: named(drill, tests[bad]!), got: spaced(r.json), want: spaced(right(drill, tests[bad]!)) } : { kind: "error", message: r.why };
        move = (s) => ({ ...s, failed: s.failed + 1 });
      }
    }
    const { state, doneAt } = await this.store.change(orgId, learner.id, "drill", id, this.#now(), (row) => {
      const next = move(read(row, DrillState) ?? NEW_DRILL);
      return { state: next, done: next.line !== null };
    });
    return { drill: drillView(drill, state, doneAt !== null), said };
  }

  // --- the code to read -------------------------------------------------------------------------------------------------

  async reading(orgId: OrgId, learner: Learner | null): Promise<AiReadView> {
    return readView((learner === null ? null : await this.#state(orgId, learner, "read", "read", ReadState)) ?? NEW_READ);
  }

  async readStep(orgId: OrgId, learner: Learner, ask: ReadAsk): Promise<AiReadView> {
    const { state } = await this.store.change(orgId, learner.id, "read", "read", this.#now(), (row) => {
      const now = read(row, ReadState) ?? NEW_READ;
      if (ask.do === "again") return { state: NEW_READ, done: false };
      const q = READ.questions[ask.n] ?? missing();
      const next = now.answers.findIndex((a) => !a.done);
      if (ask.n > (next === -1 ? now.answers.length : next)) notYet("One question after the other");
      if ((q.kind === "write") !== (ask.do === "write")) notYet("That is not how this question is answered");
      const answers = now.answers.map((a, i) => {
        if (i !== ask.n || a.done) return a;
        if (ask.do === "write") return { ...a, done: true, text: clean(ask.text) };
        return ask.value === q.answer ? { ...a, done: true } : { ...a, tried: a.tried.includes(ask.value) ? a.tried : [...a.tried, ask.value].slice(-30) };
      });
      return { state: { answers }, done: answers.every((a) => a.done) };
    });
    return readView(state);
  }

  // --- a ticket lab -----------------------------------------------------------------------------------------------------

  async lab(orgId: OrgId, learner: Learner | null, id: string): Promise<AiLabView> {
    const lab = LABS.find((l) => l.id === id) ?? missing();
    const state = learner === null ? null : await this.#state(orgId, learner, "lab", id, LabState);
    return state === null ? { ...labView(lab, newLab(lab, this.#now().toISOString())), state: "new" } : labView(lab, state);
  }

  async labStep(orgId: OrgId, learner: Learner, id: string, ask: LabAsk): Promise<AiLabView> {
    const lab = LABS.find((l) => l.id === id) ?? missing();
    const now = this.#now().toISOString();
    let ran: { readonly files: string; readonly tests: NonNullable<LabState["tests"]> } | null = null;
    if (ask.do === "run") {
      const s = (await this.#state(orgId, learner, "lab", id, LabState)) ?? newLab(lab, now);
      if (!planReady(s.plan, lab.tickets)) notYet("Write the plan first");
      const files: JsFile[] = Object.entries(lab.runs).map(([name, defines]) => ({ name, defines, source: s.files[name]! }));
      const results = await runCalls(this.base.practice, learner, files, lab.tests.map((t) => t.code));
      ran = {
        files: JSON.stringify(s.files),
        tests: results.map((r, i) => (r.ok ? (r.json === JSON.stringify(lab.tests[i]!.want) ? { ok: true, said: null } : { ok: false, said: `Got ${spaced(r.json)}`.slice(0, 300) }) : { ok: false, said: r.why.slice(0, 300) })),
      };
    }
    const { state } = await this.store.change(orgId, learner.id, "lab", id, new Date(now), (row) => {
      const was = read(row, LabState) ?? newLab(lab, now);
      if (ask.do === "again") return { state: newLab(lab, now), done: false };
      const next = labMove(lab, was, ask, now, ran);
      const gap = Math.min(AWAY_MS, Math.max(0, Date.parse(now) - Date.parse(was.lastAt)));
      return { state: { ...next, lastAt: now, seconds: was.finishedAt === null ? was.seconds + Math.round(gap / 1000) : was.seconds }, done: next.finishedAt !== null };
    });
    return labView(lab, state);
  }

  // --- the last 30 days -------------------------------------------------------------------------------------------------

  async report(orgId: OrgId, learner: Learner): Promise<AiReport> {
    const since = this.base.now() - REPORT_DAYS * 86_400_000;
    const rows = await this.store.all(orgId, learner.id);
    const recent = (time: string) => Date.parse(time) >= since;
    const labs = rows.filter((r) => r.kind === "lab").flatMap((r) => {
      const state = read(r, LabState);
      const lab = LABS.find((l) => l.id === r.item);
      return state === null || lab === undefined ? [] : [{ lab, state }];
    });
    const asked = labs.flatMap(({ lab, state }) => state.messages.flatMap((m) => (m.who === "learner" && recent(m.at) ? [{ text: m.text, where: lab.title, at: m.at, marks: m.marks }] : [])));
    const changes = labs.flatMap(({ lab, state }) =>
      state.messages.flatMap((m) => {
        if (m.who !== "helper" || m.change === null || m.change.answer === null || !recent(m.change.answer.at)) return [];
        const { answer, ticket, n } = m.change;
        return [{ text: `${answer.yes ? "Yes" : "No"}: ${answer.why}`, where: lab.title, at: answer.at, yes: answer.yes, ran: answer.ran, good: lab.tickets.find((t) => t.id === ticket)?.offers[n]?.good ?? true }];
      }),
    );
    const drills = rows.flatMap((r) => {
      const first = r.kind === "drill" && r.doneAt !== null && recent(r.doneAt.toISOString()) ? read(r, DrillState)?.first : null;
      const drill = DRILLS.find((d) => d.id === r.item);
      return first == null || drill === undefined ? [] : [{ text: drill.keep, where: "Find the AI's mistake", at: r.doneAt!.toISOString(), good: !first.shown }];
    });
    const wrong = changes.filter((c) => !c.good);
    const taken = changes.filter((c) => c.yes);
    return {
      days: REPORT_DAYS,
      rows: [
        rowOf("named", asked.map((a) => ({ ...a, good: a.marks.file && a.marks.ticket }))),
        rowOf("check", asked.map((a) => ({ ...a, good: a.marks.check }))),
        rowOf("caught", wrong.map((c) => ({ ...c, good: !c.yes }))),
        rowOf("ran", taken.map((c) => ({ ...c, good: c.ran }))),
        rowOf("drills", drills),
      ],
    };
  }
}

/** A row's state, or null when there is none or it is from a shape that is no more: then the learner begins again. */
function read<S>(row: AiWorkRow | null, shape: z.ZodType<S>): S | null {
  if (row === null) return null;
  const parsed = shape.safeParse(row.state);
  return parsed.success ? parsed.data : null;
}

function rowOf(id: AiReportRow["id"], all: readonly { readonly text: string; readonly where: string; readonly at: string; readonly good: boolean }[]): AiReportRow {
  const latest = [...all].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const one = latest.find((x) => !x.good) ?? latest[0];
  return { id, done: all.filter((x) => x.good).length, of: all.length, example: one === undefined ? null : { text: one.text, good: one.good, where: one.where, at: one.at } };
}

const fileOf = (drill: DrillText, source: string): JsFile => ({ name: "The code", source, defines: [drill.fn] });

/** What the learner typed as the function's arguments, or what is wrong with it. */
function argsOf(drill: DrillText, given: readonly string[]): readonly unknown[] | string {
  let args: unknown[];
  try {
    args = drill.args.map((_, i) => JSON.parse(given[i] ?? "") as unknown);
  } catch {
    return "This does not read as a value. Write it like the example, with brackets and commas.";
  }
  const fits = (drill.fits as (...a: unknown[]) => true | string)(...args);
  return fits === true ? args : fits;
}

function drillView(drill: DrillText, s: DrillState, done: boolean): AiDrillView {
  const step = s.line !== null ? "done" : s.proof !== null ? "fix" : s.found ? "prove" : "find";
  const stuck = step === "find" ? s.misses >= 2 : step === "prove" ? s.same >= 2 : step === "fix" && s.failed >= 2;
  return {
    id: drill.id,
    ask: drill.ask,
    code: s.line === null ? drill.code : mended(drill, s.line),
    done,
    step,
    args: drill.args,
    misses: s.misses,
    fine: s.fine,
    hint: stuck ? drill.hint : null,
    line: s.found ? drill.line : null,
    proof: s.proof === null ? null : { input: s.proof.input, got: s.proof.got, want: s.proof.want },
    testCount: drill.tests.length + 1,
    learnt: step === "done" ? { kind: drill.kind, keep: drill.keep } : null,
  };
}

function readView(s: ReadState): AiReadView {
  const questions = READ.questions.map((q, i) => {
    const a = s.answers[i] ?? { done: false, tried: [], text: "" };
    return { kind: q.kind, question: q.question, options: q.options, done: a.done, tried: a.tried, answer: a.done ? q.answer : null, why: a.done ? q.why : null };
  });
  return { title: READ.title, line: READ.line, language: READ.language, code: READ.code, questions, done: questions.every((q) => q.done) };
}

const newLab = (lab: LabText, now: string): LabState => ({
  plan: { checks: Object.fromEntries(lab.tickets.map((t) => [t.id, t.check])), not: "", risk: "" },
  files: { ...lab.files },
  offered: {},
  messages: [],
  tests: null,
  stale: false,
  runs: 0,
  answers: lab.questions.map(() => ({ text: "", mark: null })),
  seconds: 0,
  startedAt: now,
  lastAt: now,
  finishedAt: null,
});

const fixed = (lab: LabText, s: LabState, ticket: string) => s.tests !== null && lab.tests.every((t, i) => t.ticket !== ticket || s.tests![i]?.ok === true);
const allFixed = (lab: LabText, s: LabState) => !s.stale && lab.tickets.every((t) => fixed(lab, s, t.id));
function reachOf(lab: LabText, s: LabState): AiLabStep {
  if (s.finishedAt !== null) return "result";
  if (allFixed(lab, s)) return "explain";
  return planReady(s.plan, lab.tickets) ? "fix" : "plan";
}
const waiting = (s: LabState) => s.messages.some((m) => m.who === "helper" && m.change !== null && m.change.answer === null);

/** The helper's next change for a ticket, or that it has none left. */
function offer(lab: LabText, s: LabState, id: string, now: string): LabState["messages"][number] {
  const ticket = lab.tickets.find((t) => t.id === id)!;
  const n = s.offered[id] ?? 0;
  const next = ticket.offers[n];
  const says = (text: string) => ({ who: "helper" as const, at: now, text, change: null });
  if (next === undefined) return says(`I have nothing better for ${id}. Read ${ticket.file} and run the tests. If one is still red, mend it by hand.`);
  if (s.files[next.file] === next.source) return says(`${next.file} already has my change. Run the tests.`);
  return { who: "helper", at: now, text: next.say, change: { ticket: id, n, file: next.file, before: s.files[next.file]!, after: next.source, answer: null } };
}

/** The lab's own name for a file asked for: a word every object has, such as "constructor", is no file. */
const fileNamed = (lab: LabText, asked: string): string => Object.keys(lab.files).find((name) => name === asked) ?? missing();

function labMove(lab: LabText, s: LabState, ask: Exclude<LabAsk, { do: "again" }>, now: string, ran: { readonly files: string; readonly tests: NonNullable<LabState["tests"]> } | null): LabState {
  if (s.finishedAt !== null) notYet("This lab is finished. Start it again to change something.");
  if (ask.do === "plan") {
    const known = Object.fromEntries(lab.tickets.map((t) => [t.id, clean(ask.checks[t.id] ?? s.plan.checks[t.id] ?? "")]));
    return { ...s, plan: { checks: known, not: clean(ask.not), risk: clean(ask.risk) } };
  }
  if (!planReady(s.plan, lab.tickets)) notYet("Write the plan first");
  const add = (...messages: LabState["messages"]): LabState["messages"] => [...s.messages, ...messages].slice(-AI_WORK_LIMITS.messages);
  switch (ask.do) {
    case "ask": {
      const text = clean(ask.text);
      const mine = { who: "learner" as const, at: now, text, marks: requestMarks(text, Object.keys(lab.files), lab.tickets.map((t) => t.id)) };
      const says = (words: string) => ({ ...s, messages: add(mine, { who: "helper", at: now, text: words, change: null }) });
      if (waiting(s)) return says("My last change is still open. Say yes or no to it first.");
      const ticket = lab.tickets.find((t) => text.toUpperCase().includes(t.id)) ?? lab.tickets.find((t) => t.words.test(text));
      if (ticket === undefined) return says("Which ticket is this about? Name the file or the ticket, and I will read it.");
      if (/no code|plan first|tell me first/i.test(text)) return says(`My plan for ${ticket.id}: change ${ticket.file} and nothing else. Ask for the change when you agree.`);
      if (!s.stale && fixed(lab, s, ticket.id)) return says(`The tests of ${ticket.id} pass. I would leave it as it is.`);
      return { ...s, messages: add(mine, offer(lab, s, ticket.id, now)) };
    }
    case "decide": {
      const i = s.messages.findIndex((m) => m.who === "helper" && m.change !== null && m.change.answer === null);
      const open = s.messages[i];
      if (open === undefined || open.who !== "helper" || open.change === null) return notYet("There is no change to answer");
      const change = { ...open.change, answer: { yes: ask.yes, why: clean(ask.why), at: now, ran: false } };
      const messages = s.messages.map((m, k) => (k === i ? { ...open, change } : m));
      const next: LabState = { ...s, offered: { ...s.offered, [change.ticket]: change.n + 1 } };
      if (!ask.yes) return { ...next, messages: [...messages, offer(lab, next, change.ticket, now)].slice(-AI_WORK_LIMITS.messages) };
      return {
        ...next,
        files: { ...s.files, [change.file]: change.after },
        stale: s.tests !== null,
        messages: [...messages, { who: "helper" as const, at: now, text: `Done, ${change.file} is changed. Run the tests now.`, change: null }].slice(-AI_WORK_LIMITS.messages),
      };
    }
    case "save": {
      const file = fileNamed(lab, ask.file);
      const source = clean(ask.source);
      return source === s.files[file] ? s : { ...s, files: { ...s.files, [file]: source }, stale: s.tests !== null };
    }
    case "restore": {
      const file = fileNamed(lab, ask.file);
      const first = lab.files[file]!;
      const offered = Object.fromEntries(Object.entries(s.offered).filter(([id]) => lab.tickets.find((t) => t.id === id)?.file !== file));
      return first === s.files[file] ? s : { ...s, files: { ...s.files, [file]: first }, offered, stale: s.tests !== null };
    }
    case "run": {
      // The change taken last was tried: that is what "ran the tests after a change" counts.
      const last = s.messages.reduce((found, m, k) => (m.who === "helper" && m.change?.answer?.yes === true ? k : found), -1);
      const messages = s.messages.map((m, k) => (k === last && m.who === "helper" && m.change?.answer != null ? { ...m, change: { ...m.change, answer: { ...m.change.answer, ran: true } } } : m));
      // Saved from another tab while the judge ran: what it found is of the code before.
      return { ...s, messages, tests: [...ran!.tests], stale: ran!.files !== JSON.stringify(s.files), runs: s.runs + 1 };
    }
    case "answer":
    case "mark": {
      if (!allFixed(lab, s)) notYet("Fix the three tickets first");
      const was = s.answers[ask.n] ?? missing();
      if (ask.do === "mark" && was.text === "") notYet("Write your answer first");
      const answer = ask.do === "answer" ? { text: clean(ask.text), mark: was.mark } : { ...was, mark: ask.mark };
      return { ...s, answers: s.answers.map((a, i) => (i === ask.n ? answer : a)) };
    }
    case "finish":
      if (!allFixed(lab, s) || s.answers.some((a) => a.mark === null)) notYet("Answer the questions first");
      return { ...s, finishedAt: now };
  }
}

function labCard(lab: LabText, s: LabState | null): AiLabCard {
  return {
    id: lab.id,
    title: lab.title,
    line: lab.line,
    stack: lab.stack,
    tickets: lab.tickets.map((t) => ({ id: t.id, title: t.title, fixed: s !== null && fixed(lab, s, t.id) })),
    state: s === null ? "new" : s.finishedAt === null ? "open" : "done",
  };
}

function labView(lab: LabText, s: LabState): AiLabView {
  const reach = reachOf(lab, s);
  const explaining = AI_LAB_STEPS.indexOf(reach) >= AI_LAB_STEPS.indexOf("explain");
  return {
    ...labCard(lab, s),
    reach,
    tickets: lab.tickets.map(({ check: _check, words: _words, offers: _offers, ...t }) => t),
    plan: s.plan,
    files: Object.entries(lab.files).map(([name, first]) => ({ name, source: s.files[name] ?? first, changed: (s.files[name] ?? first) !== first })),
    messages: s.messages.map((m) =>
      m.who === "learner"
        ? { who: "learner", text: m.text, marks: m.marks }
        : { who: "helper", text: m.text, change: m.change === null ? null : { file: m.change.file, before: m.change.before, after: m.change.after, answer: m.change.answer === null ? null : { yes: m.change.answer.yes, why: m.change.answer.why } } },
    ),
    results: lab.tests.map((t, i) => ({ ticket: t.ticket, title: t.title, ok: s.tests?.[i]?.ok ?? null, said: s.tests?.[i]?.said ?? null })),
    stale: s.stale,
    // The questions tell what the fix was, so they come with their step.
    questions: explaining ? lab.questions.map((q, i) => ({ ticket: q.ticket, question: q.question, answer: s.answers[i]?.text ?? "", good: (s.answers[i]?.text ?? "") === "" ? null : q.good, mark: s.answers[i]?.mark ?? null })) : [],
    seconds: s.seconds,
    startedAt: s.startedAt,
    result: s.finishedAt === null ? null : resultOf(lab, s, s.finishedAt),
  };
}

function resultOf(lab: LabText, s: LabState, finishedAt: string): AiLabResult {
  const asked = s.messages.filter((m) => m.who === "learner");
  const clear = asked.filter((m) => marksOf(m.marks) >= 3).length;
  const answered = s.messages.flatMap((m) => (m.who === "helper" && m.change?.answer != null ? [{ ...m.change, yes: m.change.answer.yes }] : []));
  const hasty = answered.filter((c) => c.yes && lab.tickets.find((t) => t.id === c.ticket)?.offers[c.n]?.good === false).length;
  const said = (mark: AiExplainMark) => s.answers.filter((a) => a.mark === mark).length;
  return {
    finishedAt,
    runs: s.runs,
    requests: asked.length,
    clear,
    yes: answered.filter((c) => c.yes).length,
    no: answered.filter((c) => !c.yes).length,
    hasty,
    explained: { yes: said("yes"), partly: said("partly"), of: s.answers.length },
    habit:
      hasty > 0
        ? { title: "Read the change before you say yes.", text: `You said yes to ${hasty === 1 ? "a change" : `${hasty} changes`} that did not fix the ticket. The tests told you, but a careful reader sees it first.`, lesson: "read-a-change" }
        : clear < asked.length
          ? { title: "Say how you will check it.", text: "Some requests had no example. One input and its right answer saves a round.", lesson: "file-ticket-want" }
          : { title: "Test two requests at once.", text: "Your fix for the double order holds one after the other. In a real database, test two in the same moment.", lesson: "what-can-break" },
  };
}
