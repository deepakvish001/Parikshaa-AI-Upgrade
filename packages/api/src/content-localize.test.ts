import { readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { CodeQuestion, CodeTest } from "@parikshaa/core";
import { lessonTextOverlay, problemTextOverlay } from "@parikshaa/store";
import { describe, expect, it } from "vitest";
import { contentTypeOf } from "./content-bundle.js";
import { runGates, type Built } from "./content-gates.js";
import { readFolder } from "./content-import.js";
import { overlayProblems, overlaysOf as rowTexts, pipesEscaped, project, projectIn, projectionProblems, SECTION_CALLOUTS, shownText, textOf, trackSpecs, trackTexts, type Projection, type ProjectionText } from "./content-publish.js";
import { keptInBase, localizeItem } from "./content-text.js";
import type { DsaItem, LessonItem, McqItem, ProblemTextOverlay } from "./content/types.js";
import { bilingualDsa, bilingualLesson, bilingualMcq, bilingualSql, withHinglish } from "./testing/bilingual-fixtures.js";
import { dsaItem, fakeRunner, HELLO, mcqItem, sqlItem } from "./testing/content-fixtures.js";

/**
 * An item in each of its languages (plan P19's pure half, slice H1 of
 * docs/learn/launch/NEXT-UI.md; F1-bilingual.md §3.5): `localizeItem` puts the
 * translation's text in place of the item's by the gate's own walk, `projectIn`
 * projects that, and `textOf` takes out what a learner reads. The base language
 * is `project()`'s, byte for byte; a translation gives text and nothing else.
 */

const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));
const FRAMES = "parikshaa.visual/frames@1";
/** What an overlay may hold (F1 §3.4): text, never a key, a tolerance, an expected output or a test. */
const OVERLAY_KEYS = new Set(["title", "stem", "inputFormat", "outputFormat", "constraints", "options", "passage", "editorial", "hint", "tests", "extras"]);
/** The MCQ fixture's solver values for its default set (12 and 30). */
const VALUES = { values: { s: 42, s1: 43, s2: 41, s3: 360 } };
/** What publishing said in English before H1 (17e15d9f): the base language's projection keeps saying it. */
const SQL_OUTPUT_EN = "One row to a line, columns separated by a tab, `NULL` for a null.";

/**
 * What the gates build for an item, without running anything: a DSA problem's tests by the ids the gates give them
 * (content-gates.ts: `<group>-<n>`, literal tests first, then each generator call), each literal one's explanation.
 * The samples test below checks the ids against the gates' own (`runGates`), and `projectIn` refuses a built without them.
 */
function builtOf(type: string, item: unknown): Built {
  if (type !== "dsa-problem") return {};
  // Numbered on through a group that comes in parts, as the gates do (content-gates.ts).
  const numbered = new Map<string, number>();
  const nextId = (group: string) => {
    numbered.set(group, (numbered.get(group) ?? 0) + 1);
    return `${group}-${numbered.get(group)!}`;
  };
  const tests = (item as DsaItem).test_plan.flatMap((g) => {
    const literal = g.tests ?? [];
    return [
      ...literal.map((t, i) => ({ id: nextId(g.group), group: g.group, hidden: g.hidden, input: t.input, expected: t.expected ?? `out ${i}\n`, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) })),
      ...(g.args ?? []).map((a) => ({ id: nextId(g.group), group: g.group, hidden: g.hidden, input: `${a.join(" ")}\n`, expected: "made\n" })),
    ];
  });
  return { tests };
}

const fences = (md: string) => (md.match(/```[\s\S]*?```/g) ?? []).sort();
const problemOf = (p: Projection | null) => {
  if (p?.kind !== "problem") throw new Error("expected a problem");
  return p.problem;
};
const lessonOf = (p: Projection | null) => {
  if (p?.kind !== "lesson") throw new Error("expected a lesson");
  return p;
};
const problemText = (t: ProjectionText | null) => {
  if (t?.kind !== "problem") throw new Error("expected a problem's text");
  return t.problem;
};
/** A code question's tests, wherever they are, without what a language may change (an explanation). */
const testsOf = (q: CodeQuestion) => (q.tests ?? q.storedTests?.samples ?? []).map(({ explanation: _, ...t }) => t);
/** Every overlay of a projection's text: the problem's, or the lesson's quiz and hands-on problems'. */
const overlaysOf = (t: ProjectionText): readonly ProblemTextOverlay[] => (t.kind === "problem" ? [t.problem] : [...t.quiz, ...t.handsOn]);
/** A string as it sits inside JSON: what to look for in a JSON text. */
const inJson = (s: string) => JSON.stringify(s).slice(1, -1);

/**
 * A lesson whose concept section has a code caption and an authored dry run (frames@1), in Hinglish too. `layers`: the
 * translation's (by default the second has no label, so the item's shows).
 */
function framesLesson(layers: readonly Record<string, string>[] = [{ id: "mem", label: "yaad (memory)" }, { id: "out" }]) {
  const item = bilingualLesson();
  const visual = {
    id: "two-runs",
    kind: "dry-run",
    alt: "Two runs of one program, each with its own memory.",
    data: {
      schema: FRAMES,
      layers: [
        { id: "mem", layer: "vars", label: "memory" },
        { id: "out", layer: "output", label: "output" },
      ],
      frames: [
        { step: "start", caption: "The shell starts the program: one process.", state: { mem: { vars: [{ name: "x", v: 1 }] } } },
        { step: "again", caption: "A second run starts: a second process, its own x.", state: { mem: { vars: [{ name: "x", v: 2 }] } } },
      ],
    },
  };
  const hi = item.translations["hi-Latn"];
  return {
    ...item,
    sections: item.sections.map((s, i) => (i === 1 ? { ...s, code: [{ lang: "python", src: HELLO, runnable: true, expected_output: "hello, parikshaa\n", caption: "Run the program." }], visual } : s)),
    translations: {
      "hi-Latn": {
        ...hi,
        sections: hi.sections.map((s, i) =>
          i === 1
            ? {
                ...s,
                code: [{ caption: "Program chalao." }],
                visual: {
                  alt: "Ek program ke do run, har ek ki apni memory.",
                  data: { layers, frames: [{ caption: "Shell program shuru karta hai: ek process." }, { caption: "Doosra run shuru: doosra process, apna x." }] },
                },
              }
            : s,
        ),
      },
    },
  };
}

/** A lesson with two hands-on tasks, which its Hinglish lists the other way round: matched by id, never by position. */
function twoTasksLesson() {
  const item = bilingualLesson();
  const first = item.hands_on[0]!;
  const double = { ...first, id: "double", title: "Double a number", task: "Read one integer and print twice its value.", solution: "print(2 * int(input()))\n", tests: [{ id: "t1", input: "4\n", expected: "8\n", hidden: false }] };
  const hi = item.translations["hi-Latn"];
  return { ...item, hands_on: [first, double], translations: { "hi-Latn": { ...hi, hands_on: [{ id: "double", title: "Number ko dugna karo", task: "Ek integer padho aur uska dugna chhapo." }, ...hi.hands_on] } } };
}

describe("localizeItem: the item as a learner reads it in a language", () => {
  it("gives the item itself in its own language, and null in a language it has no text in", () => {
    const item = bilingualDsa();
    expect(localizeItem("dsa-problem", item, "en")).toBe(item);
    const { translations: _, ...english } = item;
    expect(localizeItem("dsa-problem", english, "hi-Latn")).toBeNull();
    // A translation in a language Learn does not read: none.
    expect(localizeItem("dsa-problem", { ...item, translations: { ...item.translations, fr: { title: "Le total d'une liste" } } }, "fr")).toBeNull();
    // A type with no page on Learn has no text schema: null (F1-A1).
    expect(localizeItem("project", { ...item, schema: "parikshaa.content/project@1" }, "hi-Latn")).toBeNull();
  });

  it("puts each translated text in place of the item's, lists by their x-match key or by position, and leaves the rest the item's", () => {
    const item = bilingualDsa();
    const hi = item.translations["hi-Latn"];
    const out = localizeItem("dsa-problem", item, "hi-Latn")!;
    expect(out).toMatchObject({ title: hi.title, statement: hi.statement, input_format: hi.input_format, output_format: hi.output_format, hints: hi.hints, editorial: hi.editorial, text_language: "hi-Latn" });
    expect(out.statement_rules).toEqual({ output_when_empty: "Hamesha kam se kam ek value hoti hai." });
    expect(out.approaches).toEqual(item.approaches.map((a, i) => ({ ...a, summary: hi.approaches[i]!.summary })));
    // The test plan by group, its tests by position: the explanation translated, the input and the group's flags the item's.
    expect(out.test_plan[0]!.tests).toEqual(item.test_plan[0]!.tests!.map((t, i) => ({ ...t, explanation: hi.test_plan[0]!.tests[i]!.explanation })));
    expect(out.test_plan.slice(1)).toEqual(item.test_plan.slice(1));
    // A legacy dry run: its alt and notes; its steps and variables are data.
    expect(out.visuals).toEqual([{ ...item.visuals[0], alt: hi.visuals[0]!.alt, data: { frames: [{ step: 1, note: "1 jodo", vars: { total: 1 } }, { step: 2, note: "2 jodo", vars: { total: 3 } }] } }]);
    // Code and everything else: the item's own values.
    for (const key of ["slug", "solutions", "starters", "generators", "validator", "limits", "tags", "languages", "constraints_structured", "related"]) {
      expect((out as unknown as Record<string, unknown>)[key], key).toBe((item as Record<string, unknown>)[key]);
    }
    expect(out).not.toHaveProperty("translations");
  });

  it("translates a traced dry run's step and end captions and its view labels, and nothing else of it", () => {
    const trace = {
      id: "walk",
      kind: "dry-run",
      alt: "The running total after each value of 1 2 3.",
      data: {
        schema: "parikshaa.visual/trace@1",
        input: { test: "samples-1" },
        watch: ["total"],
        steps: { add: { caption: "Add {x}: the total is {total}.", focus: { layer: "vars", at: "'total'" } } },
        end: { caption: "Printed {join($out)}." },
        view: [
          { id: "vars", layer: "vars", names: ["total"], label: "running total" },
          { id: "out", layer: "output", label: "output" },
        ],
        frames: { min: 3, max: 4 },
      },
    };
    const item = withHinglish(bilingualDsa({ visuals: [trace] }), {
      visuals: [{ id: "walk", alt: "1 2 3 ki har value ke baad chalta total.", data: { steps: { add: { caption: "{x} jodo: total {total} hai." } }, end: { caption: "Chhapa {join($out)}." }, view: [{ id: "vars", label: "chalta total" }] } }],
    });
    const out = localizeItem("dsa-problem", item, "hi-Latn") as DsaItem;
    expect(out.visuals).toEqual([
      {
        ...trace,
        alt: "1 2 3 ki har value ke baad chalta total.",
        data: {
          ...trace.data,
          steps: { add: { caption: "{x} jodo: total {total} hai.", focus: { layer: "vars", at: "'total'" } } },
          end: { caption: "Chhapa {join($out)}." },
          view: [{ ...trace.data.view[0], label: "chalta total" }, trace.data.view[1]],
        },
      },
    ]);
  });

  it("keeps the item's text where the translation keeps it (keep_base), and an optional label it leaves out", () => {
    const { statement: _, ...rest } = bilingualDsa().translations["hi-Latn"];
    const item = { ...bilingualDsa(), translations: { "hi-Latn": { ...rest, input_format: dsaItem().input_format, keep_base: ["statement", "input_format", "statement_rules.output_when_empty"] } } };
    const out = localizeItem("dsa-problem", item, "hi-Latn")!;
    expect(out.statement).toBe(item.statement);
    expect(out.input_format).toBe(item.input_format);
    // Kept, though the translation has text there (the gate refuses that): the item's.
    expect(out.statement_rules).toEqual(item.statement_rules);
    expect(out.output_format).toBe(rest.output_format);
    expect(out).not.toHaveProperty("keep_base");
    // An empty text gives none (the gate refuses it): the item's shows, never a blank.
    expect(localizeItem("dsa-problem", withHinglish(bilingualDsa(), { title: " " }), "hi-Latn")!.title).toBe("Total of a list");
    // A dry run's layer label: the translation's where it gives one, else the item's, whether the layer's entry is there
    // without a label or not there at all.
    const layers = [
      { id: "mem", layer: "vars", label: "yaad (memory)" },
      { id: "out", layer: "output", label: "output" },
    ];
    const lesson = localizeItem("lesson", framesLesson(), "hi-Latn") as LessonItem;
    expect(lesson.sections[1]!.visual!.data.layers).toEqual(layers);
    expect((localizeItem("lesson", framesLesson([{ id: "mem", label: "yaad (memory)" }]), "hi-Latn") as LessonItem).sections[1]!.visual!.data.layers).toEqual(layers);
    expect(lesson.sections[1]!.code![0]).toMatchObject({ caption: "Program chalao.", src: HELLO, expected_output: "hello, parikshaa\n" });
  });

  it("takes nothing but text from a translation: code, tests, keys, ids and numbers stay the item's", () => {
    const lesson = bilingualLesson();
    const hi = lesson.translations["hi-Latn"];
    const table = { id: "ops", kind: "table", alt: "Two operators.", data: { headers: ["Operator", "Result"], rows: [["+", 9], ["-", "5"]] } };
    const item = {
      ...lesson,
      sections: lesson.sections.map((s, i) => (i === 0 ? { ...s, visual: table } : s)),
      translations: {
        "hi-Latn": {
          ...hi,
          // None of these is text the schema names: a gate refuses them, and they never reach the item.
          slug: "leaked",
          est_minutes: 1,
          sections: hi.sections.map((s, i) => (i === 0 ? { ...s, kind: "summary", visual: { alt: "Do operator.", data: { headers: ["Operator", "Nateeja"], rows: [["+", "nau"], ["-", "5"]] } } } : s)),
          quiz: hi.quiz.map((q) => ({ ...q, correct: 0 })),
          hands_on: [{ id: "add-two", title: "Do numbers jodo", task: "Do integers padho.", solution: "print('leak')", tests: [], starter: "x" }],
        },
      },
    };
    const out = localizeItem("lesson", item, "hi-Latn") as LessonItem;
    expect(out).toMatchObject({ slug: lesson.slug, est_minutes: lesson.est_minutes, course: lesson.course });
    expect(out.sections[0]).toMatchObject({ kind: "why", visual: { id: "ops", kind: "table", alt: "Do operator.", data: { headers: ["Operator", "Nateeja"], rows: [["+", 9], ["-", "5"]] } } });
    expect(out.quiz.map((q) => q.correct)).toEqual(lesson.quiz.map((q) => q.correct));
    expect(out.quiz.map((q) => q.stem)).toEqual(hi.quiz.map((q) => q.stem));
    expect(out.hands_on).toEqual([{ ...lesson.hands_on[0], title: "Do numbers jodo", task: "Do integers padho." }]);
    // A list matched by a key: an entry whose key the item lacks is never taken; the item's text stays.
    const dsa = withHinglish(bilingualDsa(), { approaches: [{ name: "fastest", summary: "Sabse tez." }, { name: "optimal", summary: "Ek hi pass." }] });
    expect((localizeItem("dsa-problem", dsa, "hi-Latn") as DsaItem).approaches.map((a) => a.summary)).toEqual([dsa.approaches[0]!.summary, "Ek hi pass."]);
  });

  it("takes a text only with the item's code blocks, markers and placeholders: never code or a solver's value of the translation's", () => {
    const hiStem = bilingualMcq().translations["hi-Latn"].stem;
    // The solver's answer ({{s}}) in a stem shown before answering: gate 2 refuses it (L4); here the item's stem shows.
    const mcq = withHinglish(bilingualMcq(), { stem: `${hiStem} (Jawab: {{s}})` });
    expect(localizeItem("mcq", mcq, "hi-Latn")!.stem).toBe(mcq.stem);
    expect(problemOf(projectIn("mcq", mcq, VALUES, "hi-Latn")).question.stem).toBe(problemOf(project("mcq", mcq, VALUES)).question.stem);
    const hi = bilingualDsa().translations["hi-Latn"];
    // Another code block than the item's, or the code tabs' marker gone: the item's text, with its code.
    const dsa = withHinglish(bilingualDsa(), { statement: `${hi.statement}\n\n\`\`\`python\nprint(sum(a))\n\`\`\``, editorial: hi.editorial.replace("[[code-tabs]]", "") });
    const out = localizeItem("dsa-problem", dsa, "hi-Latn") as DsaItem;
    expect([out.statement, out.editorial]).toEqual([dsa.statement, dsa.editorial]);
    // The rest of the translation still holds.
    expect(out.title).toBe("List ka total");
  });

  it("matches a lesson's hands-on tasks by id, whatever order the translation lists them in", () => {
    const item = twoTasksLesson();
    const out = localizeItem("lesson", item, "hi-Latn") as LessonItem;
    expect((out.hands_on ?? []).map((h) => [h.id, h.title, h.task, h.solution])).toEqual([
      ["add-two", "Do numbers jodo", "Ek line par do integers padho aur unka jod chhapo.", item.hands_on[0]!.solution],
      ["double", "Number ko dugna karo", "Ek integer padho aur uska dugna chhapo.", item.hands_on[1]!.solution],
    ]);
    const en = lessonOf(projectIn("lesson", item, {}, "en"));
    const hi = lessonOf(projectIn("lesson", item, {}, "hi-Latn"));
    expect(hi.handsOn.map((h) => [h.slug, h.title, h.question.stem, h.editorial])).toEqual([
      [en.handsOn[0]!.slug, "Do numbers jodo", "Ek line par do integers padho aur unka jod chhapo.", en.handsOn[0]!.editorial],
      [en.handsOn[1]!.slug, "Number ko dugna karo", "Ek integer padho aur uska dugna chhapo.", en.handsOn[1]!.editorial],
    ]);
    expect(en.handsOn.map((h) => h.slug)).toEqual(["os-what-a-process-is-add-two", "os-what-a-process-is-double"]);
  });
});

describe("projectIn and textOf: what a learner reads in each language", () => {
  it("is project()'s own projection in the item's language, byte for byte, saying what it said before (17e15d9f)", () => {
    for (const [type, item] of [["dsa-problem", bilingualDsa()], ["sql-problem", bilingualSql()], ["mcq", bilingualMcq()], ["lesson", framesLesson()]] as const) {
      const built = type === "mcq" ? VALUES : builtOf(type, item);
      expect(JSON.stringify(projectIn(type, item, built, "en")), type).toBe(JSON.stringify(project(type, item, built)));
    }
    // project() itself, as before H1: the sentences publishing writes, in English.
    expect((problemOf(project("sql-problem", bilingualSql(), {})).question as CodeQuestion).outputFormat).toBe(SQL_OUTPUT_EN);
    const numeric = mcqItem({ kind: "numeric", options: undefined, correct: undefined, answer: 42, unit: "mangoes" });
    expect(problemOf(project("mcq", numeric, VALUES)).question.stem).toBe("A stall has 12 mangoes in one pile and 30 in another. How many mangoes are there in all?\n\nGive the answer in mangoes.");
  });

  it("says publishing's own sentences in English in an item's own language, whatever it is: only a translation's are in its language", () => {
    // A Hinglish-base item: its projection and the text the language rule compares with the live row's (F1-A2) as before.
    const numeric = mcqItem({ kind: "numeric", options: undefined, correct: undefined, answer: 42, unit: "saal", text_language: "hi-Latn" });
    expect(problemOf(project("mcq", numeric, VALUES)).question.stem).toMatch(/\n\nGive the answer in saal\.$/);
    expect(shownText("mcq", numeric)).toMatch(/\n\nGive the answer in saal\.$/);
    expect(JSON.stringify(projectIn("mcq", numeric, VALUES, "hi-Latn"))).toBe(JSON.stringify(project("mcq", numeric, VALUES)));
    const sql = sqlItem({ text_language: "hi-Latn" });
    expect((problemOf(project("sql-problem", sql, {})).question as CodeQuestion).outputFormat).toBe(SQL_OUTPUT_EN);
    // An English item's Hinglish: in Hinglish.
    expect((problemOf(projectIn("sql-problem", bilingualSql(), {}, "hi-Latn")).question as CodeQuestion).outputFormat).toBe("Har row ek line me, columns ke beech ek tab, null ke liye `NULL`.");
  });

  it("shows the same code tabs in both languages, and the translation's text around them", () => {
    const item = bilingualDsa();
    const built = builtOf("dsa-problem", item);
    const en = problemOf(projectIn("dsa-problem", item, built, "en"));
    const hi = problemOf(projectIn("dsa-problem", item, built, "hi-Latn"));
    expect(fences(hi.editorial)).toEqual(fences(en.editorial));
    expect(fences(hi.editorial).length).toBeGreaterThanOrEqual(5);
    expect(hi.editorial).toContain("## Samasya");
    expect(hi.editorial).not.toContain("viz:");
    expect(hi).toMatchObject({ slug: en.slug, title: "List ka total", hint: "List par ek baar chalo.", difficulty: en.difficulty, tags: en.tags });
    const q = hi.question as CodeQuestion;
    expect(q).toMatchObject({ inputFormat: "Pehli line me n. Doosri me n integers.", outputFormat: "Ek integer: total.", starters: (en.question as CodeQuestion).starters, limits: (en.question as CodeQuestion).limits });
    expect(testsOf(q)).toEqual(testsOf(en.question as CodeQuestion));
  });

  it("translates a lesson's dry-run captions and alt, numbered as in English, with the same code", () => {
    const item = framesLesson();
    // Drawn (lane 3A): its marker in both languages, one doc with both languages' words.
    const drawn = { en: lessonOf(projectIn("lesson", item, {}, "en")), hi: lessonOf(projectIn("lesson", item, {}, "hi-Latn")) };
    for (const p of [drawn.en, drawn.hi]) expect(p.lesson.body).toContain("\n\n[[visual:two-runs]]\n\n");
    expect(drawn.hi.visuals).toEqual(drawn.en.visuals);
    const doc = drawn.en.visuals[0]!.doc as { alt: unknown; frames: { caption: unknown }[] };
    expect(doc.alt).toEqual({ en: "Two runs of one program, each with its own memory.", "hi-Latn": "Ek program ke do run, har ek ki apni memory." });
    expect(doc.frames[1]!.caption).toEqual({ en: "A second run starts: a second process, its own x.", "hi-Latn": "Doosra run shuru: doosra process, apna x." });
    // As text, where it is not drawn: numbered as in English.
    const en = lessonOf(projectIn("lesson", item, {}, "en", "before-3a"));
    const hi = lessonOf(projectIn("lesson", item, {}, "hi-Latn", "before-3a"));
    expect(en.lesson.body).toContain("*Two runs of one program, each with its own memory.*\n\n1. The shell starts the program: one process.\n2. A second run starts: a second process, its own x.");
    expect(hi.lesson.body).toContain("*Ek program ke do run, har ek ki apni memory.*\n\n1. Shell program shuru karta hai: ek process.\n2. Doosra run shuru: doosra process, apna x.");
    expect(en.lesson.body.replace("*Two runs of one program, each with its own memory.*\n\n1. The shell starts the program: one process.\n2. A second run starts: a second process, its own x.", "[[visual:two-runs]]")).toBe(drawn.en.lesson.body);
    expect(hi.lesson.body).toContain("*Program chalao.*");
    expect(fences(hi.lesson.body)).toEqual(fences(en.lesson.body));
    expect(hi.lesson).toMatchObject({ slug: en.lesson.slug, title: "Process kya hai", estMinutes: en.lesson.estMinutes, videoUrl: en.lesson.videoUrl });
    expect(hi.lesson.body).toContain(item.translations["hi-Latn"].sections[0]!.body);
    // The quiz by position: the same slugs and keys; the hands-on task by id: the same code and tests.
    expect(hi.quiz.map((q) => [q.slug, q.question.kind === "mcq" ? q.question.correctIndex : -1])).toEqual(en.quiz.map((q) => [q.slug, q.question.kind === "mcq" ? q.question.correctIndex : -1]));
    expect(hi.quiz[0]!.question.stem).toBe(item.translations["hi-Latn"].quiz[0]!.stem);
    expect(hi.handsOn[0]).toMatchObject({ slug: en.handsOn[0]!.slug, title: "Do numbers jodo", editorial: en.handsOn[0]!.editorial, question: { stem: "Ek line par do integers padho aur unka jod chhapo." } });
    expect(testsOf(hi.handsOn[0]!.question as CodeQuestion)).toEqual(testsOf(en.handsOn[0]!.question as CodeQuestion));
  });

  it("fills an MCQ's solver values in both languages, its options in the same order", () => {
    const item = bilingualMcq();
    const en = problemOf(projectIn("mcq", item, VALUES, "en"));
    const hi = problemOf(projectIn("mcq", item, VALUES, "hi-Latn"));
    expect(hi.question).toMatchObject({ kind: "mcq", stem: "Ek thele par ek dher me 12 aam hain aur doosre me 30. Kul kitne aam hain?", options: ["42", "43", "41", "360"], correctIndex: 0 });
    if (en.question.kind !== "mcq") throw new Error("expected an MCQ");
    expect(hi.question).toMatchObject({ options: en.question.options, correctIndex: en.question.correctIndex });
    expect(hi.editorial).toContain("12 + 30 = 42.");
    const text = problemText(textOf(projectIn("mcq", item, VALUES, "hi-Latn")!));
    expect(text).toEqual({ title: "Aam ke do dher", stem: hi.question.stem, options: ["42", "43", "41", "360"], editorial: hi.editorial, hint: "" });
    // A numeric one: its unit, and the sentence publishing adds, in the language.
    const numeric = { ...mcqItem({ kind: "numeric", options: undefined, correct: undefined, answer: 42, unit: "mangoes" }), translations: { "hi-Latn": { ...item.translations["hi-Latn"], options: undefined, distractors: undefined, unit: "aam" } } };
    const n = problemText(textOf(projectIn("mcq", numeric, VALUES, "hi-Latn")!));
    expect(n.stem).toBe("Ek thele par ek dher me 12 aam hain aur doosre me 30. Kul kitne aam hain?\n\nJawab aam me do.");
    expect(n).not.toHaveProperty("options");
    expect(problemOf(projectIn("mcq", numeric, VALUES, "en")).question.stem).toMatch(/\n\nGive the answer in mangoes\.$/);
  });

  it("gives an MCQ's passage in the language: the same id, its title and text translated, its values filled", () => {
    const item = withHinglish(bilingualMcq({ passage: { id: "stall", title: "The fruit stall", text: "A stall sells mangoes: {{a}} in one pile." } }), {
      passage: { id: "stall", title: "Phal ka thela", text: "Ek thela aam bechta hai: ek dher me {{a}}." },
    });
    expect((localizeItem("mcq", item, "hi-Latn") as McqItem).passage).toEqual({ id: "stall", title: "Phal ka thela", text: "Ek thela aam bechta hai: ek dher me {{a}}." });
    const hi = projectIn("mcq", item, VALUES, "hi-Latn")!;
    expect(problemOf(hi).question.passage).toEqual({ id: "stall", text: "Ek thela aam bechta hai: ek dher me 12.", title: "Phal ka thela" });
    expect(problemText(textOf(hi)).passage).toEqual({ title: "Phal ka thela", text: "Ek thela aam bechta hai: ek dher me 12." });
    expect(problemText(textOf(projectIn("mcq", item, VALUES, "en")!)).passage).toEqual({ title: "The fruit stall", text: "A stall sells mangoes: 12 in one pile." });
  });

  it("maps sample explanations to the gates' ids (samples-<n>), in each language, and never a hidden test's", async () => {
    // The translation explains a hidden test too: the overlay drops it, as it drops the item's.
    const item = withHinglish(bilingualDsa({ test_plan: bilingualDsa().test_plan.map((g) => (g.group === "minimal" ? { ...g, tests: [{ input: "1\n7\n", explanation: "Only 7." }, { input: "1\n-7\n" }] } : g)) }), {
      test_plan: [...bilingualDsa().translations["hi-Latn"].test_plan, { group: "minimal", tests: [{ explanation: "Sirf 7." }, {}] }],
    });
    // The gates' own tests, by the ids they give them.
    const gated = await runGates("dsa-problem", item, fakeRunner().run);
    expect(gated.problems).toEqual([]);
    const built = gated.built;
    expect(problemText(textOf(projectIn("dsa-problem", item, built, "en")!)).tests).toEqual({ "samples-1": "1 + 2 + 3 = 6.", "samples-2": "The two cancel out." });
    expect(problemText(textOf(projectIn("dsa-problem", item, built, "hi-Latn")!)).tests).toEqual({ "samples-1": "1 + 2 + 3 = 6.", "samples-2": "Dono ek doosre ko kaat dete hain." });
    // Tests kept in storage (over 64 KiB): their samples hold the explanations.
    const tests = built.tests!;
    const samples: CodeTest[] = tests.filter((t) => !t.hidden).map((t) => ({ id: t.id, input: t.input, expected: t.expected, hidden: false, weight: 1, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) }));
    const stored = { storedTests: { sha256: "a".repeat(64), count: tests.length, hidden: tests.length - samples.length, bytes: 70_000, samples } };
    const hi = problemOf(projectIn("dsa-problem", item, stored, "hi-Latn"));
    expect((hi.question as CodeQuestion).storedTests).toMatchObject({ sha256: "a".repeat(64), count: tests.length });
    expect(problemText(textOf(projectIn("dsa-problem", item, stored, "hi-Latn")!)).tests).toEqual({ "samples-1": "1 + 2 + 3 = 6.", "samples-2": "Dono ek doosre ko kaat dete hain." });
  });

  it("refuses a DSA problem's built without the samples its explanations are on: a re-projection's { values } would lose them unseen", () => {
    const item = bilingualDsa();
    for (const lang of ["en", "hi-Latn"]) {
      // The shape a re-projection of the live rows builds (content-reproject.ts): no tests at all.
      expect(() => projectIn("dsa-problem", item, {}, lang), lang).toThrow(/samples-1, samples-2/);
      expect(() => projectIn("dsa-problem", item, { values: {} }, lang), lang).toThrow(/samples-1, samples-2/);
    }
    // Tests by other ids than the gates give: the Hinglish overlay would hold the English explanations.
    const renamed = builtOf("dsa-problem", item).tests!.map((t) => ({ ...t, id: t.id.replace("samples-", "sample-") }));
    expect(() => projectIn("dsa-problem", item, { tests: renamed }, "hi-Latn")).toThrow(/samples-1, samples-2/);
    // With no explanation to lose, any built projects.
    const plain = withHinglish(bilingualDsa({ test_plan: item.test_plan.map((g) => ({ ...g, ...(g.tests === undefined ? {} : { tests: (g.tests as readonly { readonly input: string; readonly expected?: string; readonly explanation?: string }[]).map(({ explanation: _, ...t }) => t) }) })) }), { test_plan: undefined });
    expect(problemText(textOf(projectIn("dsa-problem", plain, {}, "hi-Latn")!))).not.toHaveProperty("tests");
  });

  it("shows the item's text for a field kept in its language (keep_base)", () => {
    const { statement: _, ...rest } = bilingualDsa().translations["hi-Latn"];
    const constraints = "Seemayein: 1 ≤ n ≤ 10^5, -1000 ≤ a_i ≤ 1000";
    const item = { ...bilingualDsa(), translations: { "hi-Latn": { ...rest, constraints, keep_base: ["statement"] } } };
    const hi = problemOf(projectIn("dsa-problem", item, builtOf("dsa-problem", item), "hi-Latn"));
    expect(problemText(textOf(projectIn("dsa-problem", item, builtOf("dsa-problem", item), "hi-Latn")!))).toEqual({
      title: "List ka total",
      stem: item.statement,
      inputFormat: rest.input_format,
      outputFormat: rest.output_format,
      constraints,
      editorial: hi.editorial,
      hint: rest.hints[0],
      tests: { "samples-1": "1 + 2 + 3 = 6.", "samples-2": "Dono ek doosre ko kaat dete hain." },
      // Its extras' text (migration 0100, TP1 L4a): every hint rung and the approaches' summaries, in Hinglish.
      extras: { hints: rest.hints, approaches: rest.approaches.map((a: { summary: string }) => ({ summary: a.summary })) },
    });
  });

  it("holds text only: no answer key, tolerance, expected output, hidden test or solution the base does not show", () => {
    const sql = bilingualSql();
    const sqlBuilt = { tests: [{ id: "sample", group: "samples", hidden: false, input: "INSERT 1", expected: "asha\t17\n" }, { id: "empty", group: "empty", hidden: true, input: "", expected: "" }] };
    const texts = [
      textOf(projectIn("dsa-problem", bilingualDsa(), builtOf("dsa-problem", bilingualDsa()), "hi-Latn")!),
      textOf(projectIn("sql-problem", sql, sqlBuilt, "hi-Latn")!),
      textOf(projectIn("mcq", bilingualMcq(), VALUES, "hi-Latn")!),
      textOf(projectIn("lesson", framesLesson(), {}, "hi-Latn")!),
    ];
    for (const t of texts) {
      for (const o of overlaysOf(t!)) for (const k of Object.keys(o)) expect(OVERLAY_KEYS.has(k), k).toBe(true);
      expect(JSON.stringify(t)).not.toMatch(/"(correctIndex|expected|tolerance|hidden|storedTests|weight|solution)":/);
    }
    // The SQL problem's output format line, in Hinglish; its tests have no explanation, so no tests.
    expect(problemText(texts[1]!).outputFormat).toBe("Har row ek line me, columns ke beech ek tab, null ke liye `NULL`.");
    expect(problemText(texts[1]!)).not.toHaveProperty("tests");
    // A lesson: its own text, and each quiz and hands-on problem's.
    const lesson = texts[3]!;
    if (lesson.kind !== "lesson") throw new Error("expected a lesson's text");
    expect(lesson.lesson.title).toBe("Process kya hai");
    expect(lesson.quiz).toHaveLength(3);
    expect(lesson.quiz[1]).toEqual({ title: "Process kya hai: sawaal 2", stem: framesLesson().translations["hi-Latn"].quiz[1]!.stem, options: ["Yes", "No"], editorial: framesLesson().translations["hi-Latn"].quiz[1]!.explanation, hint: "" });
    // The hands-on task's editorial is its solution, shown after solving in every language: the same code.
    expect(lesson.handsOn.map((h) => h.editorial)).toEqual([lessonOf(project("lesson", framesLesson(), {})).handsOn[0]!.editorial]);
    expect(textOf({ kind: "none", reason: "no page" })).toBeNull();
  });
});

/**
 * What a learner of an item never reads before it is theirs to read, as strings: a DSA problem's hidden tests' inputs
 * and given outputs, a lesson's hidden hands-on tests' inputs and expected outputs.
 */
function secretsOf(type: string, item: unknown, built: Built): string[] {
  if (type === "dsa-problem") {
    const given = (item as DsaItem).test_plan.flatMap((g) => (g.hidden ? (g.tests ?? []).flatMap((t) => (t.expected === undefined ? [] : [t.expected])) : []));
    return [...(built.tests ?? []).filter((t) => t.hidden).map((t) => t.input), ...given];
  }
  if (type === "lesson") return ((item as LessonItem).hands_on ?? []).flatMap((h) => h.tests.filter((t) => t.hidden).flatMap((t) => [t.input, t.expected]));
  return [];
}

describe("the rows' texts in other languages (plan H3)", () => {
  it("gives a problem's, a lesson's and each of its children's, by slug; none for an item in one language, nothing for one Learn has no page for", () => {
    const lesson = rowTexts("lesson", bilingualLesson(), {})!;
    expect(lesson.own).toBe("en");
    const hi = textOf(projectIn("lesson", bilingualLesson(), {}, "hi-Latn")!);
    if (hi?.kind !== "lesson") throw new Error("expected a lesson's text");
    expect(lesson.main).toEqual({ "hi-Latn": hi.lesson });
    expect(lesson.children["os-what-a-process-is-q2"]).toEqual({ "hi-Latn": hi.quiz[1] });
    expect(Object.keys(lesson.children)).toEqual(["os-what-a-process-is-q1", "os-what-a-process-is-q2", "os-what-a-process-is-q3", "os-what-a-process-is-add-two"]);
    expect(lesson.children["os-what-a-process-is-q1"]!["hi-Latn"]!.title).toBe("Process kya hai: sawaal 1");
    const { translations: _, ...english } = bilingualDsa();
    expect(rowTexts("dsa-problem", english, builtOf("dsa-problem", english))).toEqual({ own: "en", main: {}, children: {} });
    // A Hinglish item: its English is the other language.
    expect(Object.keys(rowTexts("mcq", { ...bilingualMcq(), text_language: "hi-Latn", translations: { en: bilingualMcq().translations["hi-Latn"] } }, VALUES)!.main)).toEqual(["en"]);
    expect(rowTexts("project", { slug: "p" }, {})).toBeNull();
  });

  it("names what the site's strict overlays would refuse, so the gates refuse it and a passed item always publishes", () => {
    expect(overlayProblems("lesson", bilingualLesson(), {})).toEqual([]);
    const long = withHinglish(bilingualLesson(), { title: "Process ".repeat(25).trim() });
    expect(overlayProblems("lesson", long, {})).toEqual([{ gate: "store", message: expect.stringMatching(/^lesson in hi-Latn: title: /) }]);
    // A DSA problem's built without the samples its explanations go on: said, not thrown.
    expect(overlayProblems("dsa-problem", bilingualDsa(), { values: {} })).toEqual([{ gate: "store", message: expect.stringContaining("the texts in other languages:") }]);
  });

  const SPEC = {
    slug: "dsa-cp",
    title: "DSA + CP",
    description: "From the first program.",
    modules: ["Loops", "Arrays"],
    translations: { "hi-Latn": { title: "DSA + CP", description: "Pehle program se.", modules: ["Loops (baar-baar)", "Arrays (dabbe)"] } },
  };
  const ROW = { slug: "dsa-cp", title: "DSA + CP", description: "From the first program.", textLanguage: "en" as const, modules: ["Loops", "Arrays", "Graphs"] };

  it("gives a track's and its modules' from the manifests that declare it, a text only where the manifest's own is the site's", () => {
    const texts = trackTexts(ROW, [SPEC]);
    expect(texts.translations).toEqual({ "hi-Latn": { title: "DSA + CP", description: "Pehle program se." } });
    expect([...texts.modules]).toEqual([
      ["Loops", { "hi-Latn": { title: "Loops (baar-baar)" } }],
      ["Arrays", { "hi-Latn": { title: "Arrays (dabbe)" } }],
    ]);
    // Another stage's manifest describes the track otherwise (S0-S5: three descriptions): its description is not the site's.
    const other = { ...SPEC, description: "Contest level.", modules: ["Graphs"], translations: { "hi-Latn": { title: "DSA + CP", description: "Contest tak.", modules: ["Graphs (jaal)"] } } };
    expect(trackTexts(ROW, [other])).toEqual({ translations: { "hi-Latn": { title: "DSA + CP", description: "From the first program." } }, modules: new Map([["Graphs", { "hi-Latn": { title: "Graphs (jaal)" } }]]) });
    // What the track has in the language now stands for what the manifests do not give (review of lane 1A): never the
    // English description in place of the Hinglish one a publish or a re-projection wrote before; the title likewise.
    const now = { "hi-Latn": { title: "DSA aur CP", description: "Pehle program se." } };
    expect(trackTexts({ ...ROW, translations: now }, [other]).translations).toEqual({ "hi-Latn": { title: "DSA + CP", description: "Pehle program se." } });
    const retitled = { ...SPEC, title: "DSA and CP", translations: { "hi-Latn": { title: "DSA and CP", description: "Pehle program se, naya." } } };
    expect(trackTexts({ ...ROW, translations: now }, [retitled]).translations).toEqual({ "hi-Latn": { title: "DSA aur CP", description: "Pehle program se, naya." } });
    // None, or one with no text in its place: the track's own.
    for (const translations of [undefined, {}, { "hi-Latn": { title: "", description: 3 } }, { "hi-Latn": "Pehle." }, []]) {
      expect(trackTexts({ ...ROW, translations }, [other]).translations).toEqual({ "hi-Latn": { title: "DSA + CP", description: "From the first program." } });
    }
    // The first that gives one wins; a module title it lacks, an empty one, a language not Learn's or the track's own: none.
    const first = { ...SPEC, translations: { "hi-Latn": { title: "Pehla", description: "Pehla.", modules: ["", "Arrays (pehla)"] }, fr: { title: "DSA" }, en: { title: "Own" } } };
    const texts2 = trackTexts(ROW, [first, SPEC]);
    expect(texts2.translations).toEqual({ "hi-Latn": { title: "Pehla", description: "Pehla." } });
    expect(texts2.modules.get("Loops")).toEqual({ "hi-Latn": { title: "Loops (baar-baar)" } });
    expect(texts2.modules.get("Arrays")).toEqual({ "hi-Latn": { title: "Arrays (pehla)" } });
    // Another track's declaration: nothing.
    expect(trackTexts({ ...ROW, slug: "sql" }, [SPEC])).toEqual({ translations: {}, modules: new Map() });
  });

  it("reads a manifest's tracks as far as each has a slug, a title and modules", () => {
    expect(trackSpecs({ tracks: [SPEC, { slug: "x" }, null, { slug: "y", title: "Y", modules: ["A", 3] }] })).toEqual([SPEC, { slug: "y", title: "Y", description: "", modules: ["A"] }]);
    expect(trackSpecs(null)).toEqual([]);
    expect(trackSpecs({ tracks: "no" })).toEqual([]);
  });
});

describe("the repository's content in both languages", () => {
  // content/launch S0-S13 (25 Dec 2026): 4,755 DSA problems and 120 lessons, each in English with its Hinglish.
  it("projects every content/launch item in English and Hinglish: the same code, tests and keys, the texts translated", () => {
    const stages = readdirSync(LAUNCH).filter((s) => /^S\d+$/.test(s)).sort();
    const counts = { items: 0, problems: 0, lessons: 0, quiz: 0, handsOn: 0, captions: 0, states: 0, tables: 0, callouts: 0, samples: 0, secrets: 0, overlays: 0, drawn: 0 };
    for (const stage of stages) {
      for (const b of readFolder(join(LAUNCH, stage)).bundle.items) {
        const type = contentTypeOf(b.item)!;
        const where = `${stage}/${b.file}`;
        const built = builtOf(type, b.item);
        const base = project(type, b.item, built);
        const en = projectIn(type, b.item, built, "en");
        const hi = projectIn(type, b.item, built, "hi-Latn");
        expect(JSON.stringify(en), where).toBe(JSON.stringify(base));
        if (hi === null || en === null) throw new Error(`${where}: no Hinglish`);
        expect([projectionProblems(en), projectionProblems(hi)], where).toEqual([[], []]);
        const enText = textOf(en)!;
        const hiText = textOf(hi)!;
        const [enOverlays, hiOverlays] = [overlaysOf(enText), overlaysOf(hiText)];
        expect(hiOverlays.length, where).toBe(enOverlays.length);
        // What publishing and re-projecting write to the rows (plan H3): the Hinglish of the item and of each child,
        // every one as the store's overlays and the question take it.
        const rows = rowTexts(type, b.item, built)!;
        expect([rows.own, Object.keys(rows.main)], where).toEqual(["en", ["hi-Latn"]]);
        expect(overlayProblems(type, b.item, built), where).toEqual([]);
        if (hi.kind === "lesson") {
          expect(Object.keys(rows.children).sort(), where).toEqual([...hi.quiz, ...hi.handsOn].map((p) => p.slug).sort());
          expect(rows.main["hi-Latn"], where).toEqual(hiText.kind === "lesson" ? hiText.lesson : null);
          for (const p of [...hi.quiz, ...hi.handsOn]) expect(Object.keys(rows.children[p.slug]!), where).toEqual(["hi-Latn"]);
          counts.overlays += 1 + hi.quiz.length + hi.handsOn.length;
        } else {
          expect(rows.main["hi-Latn"], where).toEqual(hiText.kind === "problem" ? hiText.problem : null);
          expect(rows.children, where).toEqual({});
          counts.overlays++;
        }
        // What the store keeps (plan P09): its strict overlays take every one as it is.
        for (const o of [...enOverlays, ...hiOverlays]) expect(problemTextOverlay.safeParse(o).error, where).toBeUndefined();
        for (const t of [enText, hiText]) if (t.kind === "lesson") expect(lessonTextOverlay.safeParse(t.lesson).error, where).toBeUndefined();
        for (const [i, o] of hiOverlays.entries()) {
          for (const k of Object.keys(o)) expect(OVERLAY_KEYS.has(k), `${where}: ${k}`).toBe(true);
          expect(Object.keys(o.tests ?? {}).sort(), where).toEqual(Object.keys(enOverlays[i]!.tests ?? {}).sort());
          expect(o.options?.length, where).toBe(enOverlays[i]!.options?.length);
        }
        // A hidden test's input or output (more than a number) reaches the Hinglish only where the English shows it too.
        const [enJson, hiJson] = [JSON.stringify(enText), JSON.stringify(hiText)];
        for (const s of secretsOf(type, b.item, built)) {
          if (s.trim().length <= 6 || enJson.includes(inJson(s))) continue;
          expect(hiJson.includes(inJson(s)), `${where}: ${s.slice(0, 40)}`).toBe(false);
          counts.secrets++;
        }
        if (en.kind === "problem" && hi.kind === "problem") {
          counts.problems++;
          const [e, h] = [en.problem, hi.problem];
          expect(fences(h.editorial), where).toEqual(fences(e.editorial));
          expect(h.editorial, where).not.toBe(e.editorial);
          // The statement is in Hinglish, unless the translation keeps it in English on purpose (keep_base, DSA-CP §5d).
          const kept = keptInBase(type, b.item).some((k) => k.lang === "hi-Latn" && k.fields.includes("statement"));
          if (kept) expect(h.question.stem, where).toBe(e.question.stem);
          else expect(h.question.stem, where).not.toBe(e.question.stem);
          const [eq, hq] = [e.question as CodeQuestion, h.question as CodeQuestion];
          expect(testsOf(hq), where).toEqual(testsOf(eq));
          expect([hq.starters, hq.limits, hq.languages, hq.checker, h.slug, h.tags, h.difficulty], where).toEqual([eq.starters, eq.limits, eq.languages, eq.checker, e.slug, e.tags, e.difficulty]);
          const tests = problemText(hiText).tests ?? {};
          counts.samples += Object.keys(tests).length;
          for (const id of Object.keys(tests)) expect(id, where).toMatch(/^samples-\d+$/);
        }
        if (en.kind === "lesson" && hi.kind === "lesson") {
          counts.lessons++;
          expect(fences(hi.lesson.body), where).toEqual(fences(en.lesson.body));
          expect(hi.lesson.body, where).not.toBe(en.lesson.body);
          expect([hi.lesson.slug, hi.lesson.estMinutes], where).toEqual([en.lesson.slug, en.lesson.estMinutes]);
          // Each authored dry run is drawn (lane 3A): its marker in its place in both languages, its doc a row with its
          // captions in both. As text (before lane 3A, and for a reader without the player) its Hinglish captions,
          // numbered; a step that holds the loop's state (plan 142r) first gives it, as the item has it, in both.
          const item = b.item as LessonItem;
          const [enText, hiText] = (["en", "hi-Latn"] as const).map((l) => (projectIn(type, b.item, built, l, "before-3a") as Extract<Projection, { kind: "lesson" }>).lesson.body);
          const hiSections = (item.translations?.["hi-Latn"] as { sections: { visual?: { data?: { frames?: { caption?: string }[]; headers?: string[] } } }[] }).sections;
          for (const [s, section] of item.sections.entries()) {
            if (section.visual?.kind === "table") {
              // A table visual is a GFM table, its head in each language (plan 1A), a pipe in a cell escaped (`A || B`).
              const head = (h: readonly string[]) => `| ${h.map(pipesEscaped).join(" | ")} |\n| ${h.map(() => "---").join(" | ")} |`;
              expect(en.lesson.body, where).toContain(head(section.visual.data.headers as string[]));
              expect(hi.lesson.body, where).toContain(head(hiSections[s]!.visual!.data!.headers!));
              // Coordinator, 8 Dec 2026: a table stays a table, with no row.
              expect(en.visuals.map((v) => v.key), where).not.toContain(section.visual.id);
              counts.tables++;
            }
            if (section.visual?.data.schema !== FRAMES) continue;
            const marker = `\n\n[[visual:${section.visual.id}]]\n\n`;
            expect([en.lesson.body.includes(marker), hi.lesson.body.includes(marker)], where).toEqual([true, true]);
            const row = en.visuals.find((v) => v.key === section.visual!.id);
            expect(row, where).toMatchObject({ kind: "dry-run", source: "authored", lockedWith: "lesson", alt: { en: section.visual.alt } });
            expect(JSON.stringify(hi.visuals), where).toBe(JSON.stringify(en.visuals));
            const doc = row!.doc as { frames: { caption: { en: string; "hi-Latn"?: string } }[] };
            counts.drawn++;
            const steps = section.visual.data.frames as { step?: string }[];
            for (const [n, f] of (hiSections[s]!.visual?.data?.frames ?? []).entries()) {
              const step = steps[n]!.step ?? "";
              const state = step.includes("=") ? `\`${step}\`: ` : "";
              expect(hiText, where).toContain(`${n + 1}. ${state}${f.caption!.trim().replace(/\s*\n\s*/g, " ")}`);
              if (state !== "") expect(enText, where).toContain(`${n + 1}. ${state}`);
              expect(doc.frames[n]!.caption["hi-Latn"], where).toBe(f.caption);
              counts.captions++;
              if (state !== "") counts.states++;
            }
          }
          // Its cheat sheet, mistakes and interview angle as callouts, in both languages (§3).
          for (const kind of Object.values(SECTION_CALLOUTS)) {
            const n = (md: string) => md.split("\n").filter((l) => l === `> [!${kind}]`).length;
            expect(n(hi.lesson.body), where).toBe(n(en.lesson.body));
            counts.callouts += n(en.lesson.body);
          }
          // The quiz by position, the hands-on tasks by id: the same problems, keys, code and tests.
          expect(hi.quiz.map((q) => [q.slug, q.question.kind === "mcq" ? [q.question.options.length, q.question.correctIndex] : null]), where).toEqual(
            en.quiz.map((q) => [q.slug, q.question.kind === "mcq" ? [q.question.options.length, q.question.correctIndex] : null]),
          );
          expect(hi.handsOn.map((h) => [h.slug, h.editorial, testsOf(h.question as CodeQuestion), (h.question as CodeQuestion).starter]), where).toEqual(
            en.handsOn.map((h) => [h.slug, h.editorial, testsOf(h.question as CodeQuestion), (h.question as CodeQuestion).starter]),
          );
          counts.quiz += hi.quiz.length;
          counts.handsOn += hi.handsOn.length;
        }
        counts.items++;
      }
    }
    // 3 Dec 2026: 1,792 items; 841 quiz questions and 198 hands-on tasks in the lessons; 112 authored dry runs.
    expect(counts).toMatchObject({ problems: 4755, lessons: 120, quiz: 841, handsOn: 198 });
    expect(counts.items).toBe(4875);
    expect(counts.captions).toBe(909);
    // Lane 3A: every one of the 112 authored dry runs is drawn, its doc built with its Hinglish.
    expect(counts.drawn).toBe(112);
    // Plan 142r: the loop's state in 144 steps; plan 1A: 14 tables, and the 120 lessons' 360 callout sections.
    expect([counts.states, counts.tables, counts.callouts]).toEqual([144, 14, 360]);
    // What the rows get (plan H3): 4,755 problems, 120 lessons, 841 + 198 children: 5,794 problems in all.
    expect(counts.overlays).toBe(4755 + 120 + 841 + 198);
    expect(counts.samples).toBeGreaterThanOrEqual(4755);
    // The hidden data the walk looked for: a lesson's hands-on tests and a problem's literal hidden tests, thousands.
    expect(counts.secrets).toBeGreaterThan(1000);
  }, 120_000);
});
