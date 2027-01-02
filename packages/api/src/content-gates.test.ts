import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { RunnerUnavailable, type TestStatus } from "@parikshaa/runner";
import { filesBundle } from "./content-bundle.js";
import { NOT_CHECKED, overRunnerLimit, runGates } from "./content-gates.js";
import { cells } from "./content-markdown.js";
import { lessonBody, pipesEscaped, project, projectionProblems, stripVizMarkers, TEXT_FORMATS, visualText } from "./content-publish.js";
import { ruleProblems } from "./content-rules.js";
import type { DsaItem, LessonItem } from "./content/types.js";
import { ADD, dsaItem, FAKE_PROGRAMS, fakeRunner, HELLO, lessonItem, mcqItem, ORDERS, SOLVER, sqlItem, SUM } from "./testing/content-fixtures.js";

/** Gates 3–11 of a content upload, on a fake runner that knows what the fixtures' programs print (row 141 part B). */

const messages = (o: { problems: readonly { gate: string; message: string }[] }) => o.problems.map((p) => `${p.gate}: ${p.message}`);

describe("a DSA problem's gates", () => {
  it("make the tests from the generators and the Python reference, and run every solution and starter against them", async () => {
    const { run, requests } = fakeRunner();
    const out = await runGates("dsa-problem", dsaItem(), run);
    expect(messages(out)).toEqual([]);
    const tests = out.built.tests!;
    expect(tests).toHaveLength(25);
    expect(tests[0]).toEqual({ id: "samples-1", group: "samples", hidden: false, input: "3\n1 2 3\n", expected: "6\n", explanation: "1 + 2 + 3 = 6." });
    expect(tests.find((t) => t.id === "random_small-1")).toMatchObject({ hidden: true, input: expect.stringMatching(/^5\n/) });
    // Producing steps ask for the whole output; judging steps run each solution as a learner's.
    expect([...new Set(requests.filter((r) => r.fullOutput === true).map((r) => r.source))]).toEqual([SUM.generator, SUM.validator, SUM.python]);
    expect(requests.filter((r) => r.source === SUM.brute).flatMap((r) => r.tests)).toHaveLength(tests.filter((t) => ["samples", "minimal", "edge", "random_small"].includes(t.group)).length);
    expect(requests.filter((r) => r.source === SUM.cpp)[0]?.limits).toEqual({ timeMs: 1000, memoryMb: 256 });
    expect(out.warnings).toEqual(expect.arrayContaining([NOT_CHECKED.mutation, NOT_CHECKED.timeLimit]));
  });

  it("fails an item whose wrong solution passes, whose literal output disagrees, or whose starter passes", async () => {
    const item = dsaItem();
    const plan = item.test_plan.map((g) => (g.group === "samples" ? { ...g, tests: [{ input: "3\n1 2 3\n", expected: "7\n", explanation: "Wrong on purpose." }, g.tests![1]!] } : g));
    const solutions = item.solutions.map((s) => (s.src === SUM.wrongMax ? { ...s, src: SUM.brute } : s));
    const out = await runGates("dsa-problem", dsaItem({ test_plan: plan }), fakeRunner().run);
    expect(messages(out)).toEqual(["reference: test samples-1: the expected output given differs from the Python reference's"]);
    const weak = await runGates("dsa-problem", dsaItem({ solutions }), fakeRunner().run);
    expect(messages(weak)).toEqual(["wrong: the wrong solution (python, prints the largest value instead of the total) passes every test: the tests are too weak to catch it"]);
    const ready = await runGates("dsa-problem", dsaItem({ starters: { ...item.starters, python: SUM.python } }), fakeRunner().run);
    expect(messages(ready)).toEqual(["starter: the starter (python) already passes the samples"]);
    const broken = await runGates("dsa-problem", dsaItem({ starters: { ...item.starters, java: "class Main {" } }), fakeRunner().run);
    expect(messages(broken)).toEqual([expect.stringMatching(/^starter: the starter \(java\) does not compile/)]);
  });

  it("stops an item whose programs print more than the server holds of one", async () => {
    const line = "1\n".repeat(500_000);
    const loud = fakeRunner(new Map([[SUM.generator, () => ({ stdout: line })], [SUM.python, () => ({ stdout: line })]]));
    const plan = dsaItem().test_plan.map((g) => (g.gen === undefined ? g : { ...g, args: Array.from({ length: 30 }, (_, i) => [5, i + 1]) }));
    const out = await runGates("dsa-problem", dsaItem({ test_plan: plan }), loud.run);
    expect(messages(out)).toEqual(["size: the item's programs print more than 64 MiB together (its tests' inputs and expected outputs): use fewer or smaller tests"]);
    expect(out.built).toEqual({});
  });

  it("fails an input the validator rejects, and a reference that crashes", async () => {
    const strict = fakeRunner(new Map([[SUM.validator, (input: string) => (input.startsWith("4\n") ? { stdout: "", status: "runtime_error" as const } : { stdout: "" })]]));
    const out = await runGates("dsa-problem", dsaItem(), strict.run);
    expect(messages(out)).toEqual(["constraints: test edge-3 breaks the constraints (validator): RE"]);
    const crash = fakeRunner(new Map([[SUM.python, (input: string) => (input.startsWith("1\n") ? { stdout: "", status: "runtime_error" as const } : { stdout: "1\n" })]]));
    const failed = await runGates("dsa-problem", dsaItem(), crash.run);
    expect(messages(failed)).toEqual(expect.arrayContaining(["reference: the Python reference fails on minimal-1: RE"]));
  });

  it("holds a wrong solution to its expected verdict: a crash is RE (and counts as MLE), a time limit TLE", async () => {
    // A C++ division by zero, as the runner reports it since it tells a death by signal from a normal exit.
    const divides = "#include <cstdio>\nint main(){int n;scanf(\"%d\",&n);printf(\"%d\\n\",1/(n-n));}\n";
    const loops = "int main(){for(;;){}}\n";
    const runner = fakeRunner(
      new Map<string, (input: string) => { stdout: string; status?: TestStatus }>([
        [divides, (i) => (i.startsWith("1\n") ? { stdout: "", status: "runtime_error" } : { stdout: "0\n" })],
        [loops, () => ({ stdout: "", status: "time_limit" })],
      ]),
    );
    const withWrong = (src: string, verdict: string) =>
      dsaItem({ solutions: [...dsaItem().solutions.filter((s) => s.src !== SUM.wrongMax), { role: "wrong", lang: "cpp", src, expect: verdict, why: "the bug" }] });
    for (const [src, verdict] of [[divides, "RE"], [divides, "MLE"], [divides, "WA"], [divides, "FAIL"], [loops, "TLE"]] as const) {
      expect(messages(await runGates("dsa-problem", withWrong(src, verdict), runner.run)), verdict).toEqual([]);
    }
    expect(messages(await runGates("dsa-problem", withWrong(loops, "RE"), runner.run))).toEqual([
      expect.stringMatching(/^wrong: the wrong solution \(cpp, the bug\) fails, but not with RE: 0\/\d+ passed; samples-1 TLE/),
    ]);
  });

  it("checks only the default variant set, and says so", async () => {
    const item = dsaItem({ variants: { params: [{ name: "shop", description: "the shop's name" }], sets: [{ shop: "tea stall" }, { shop: "juice stall" }] }, statement: `${dsaItem().statement} The shop is a {{shop}}.` });
    const out = await runGates("dsa-problem", item, fakeRunner().run);
    expect(messages(out)).toEqual([]);
    expect(out.warnings).toContain(NOT_CHECKED.variants(2));
    const projected = project("dsa-problem", item, out.built);
    expect(projected.kind === "problem" && projected.problem.question.stem).toMatch(/The shop is a tea stall\.$/);
  });

  it("numbers a group that comes in parts on from part to part, so every id is its own", async () => {
    const parts = dsaItem({ test_plan: [...dsaItem().test_plan, { group: "random_small", hidden: true, brute: false, gen: "random_list", args: [[3, 7001], [3, 7002]] }] });
    const { run } = fakeRunner();
    const out = await runGates("dsa-problem", parts, run);
    expect(messages(out)).toEqual([]);
    const ids = out.built!.tests!.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(projectionProblems(project("dsa-problem", parts, out.built))).toEqual([]);
  });

  it("splits a run into requests the runner takes", async () => {
    const many = dsaItem({ test_plan: [...dsaItem().test_plan, { group: "random_small", hidden: true, gen: "random_list", args: Array.from({ length: 150 }, (_, i) => [3, 100 + i]) }] });
    const { run, requests } = fakeRunner();
    const out = await runGates("dsa-problem", many, run);
    expect(messages(out)).toEqual([]);
    expect(Math.max(...requests.map((r) => r.tests.length))).toBeLessThanOrEqual(100);
    // A 1-second limit: 72 tests to a request, so no request outlasts the runner client's two minutes.
    expect(requests.filter((r) => r.source === SUM.c).map((r) => r.tests.length)).toEqual([72, 72, 31]);
  });
});

describe("an SQL problem's gates", () => {
  it("make each dataset a test, the reference's rows its expected output, and run the right and wrong queries", async () => {
    const { run, requests } = fakeRunner();
    const out = await runGates("sql-problem", sqlItem(), run);
    expect(messages(out)).toEqual([]);
    expect(out.built.tests?.map((t) => [t.id, t.hidden])).toEqual([
      ["sample", false],
      ["empty", true],
      ["nulls", true],
      ["ties", true],
      ["dupes", true],
      ["many", true],
    ]);
    expect(out.built.tests?.[0]?.expected).toBe("asha\t17\nravi\t5\n");
    expect(out.built.tests?.[5]?.input.split("\n").filter((l) => l.startsWith("INSERT")).length).toBe(200);
    expect(requests.filter((r) => r.source === ORDERS.alternative)[0]?.checker).toEqual({ kind: "unordered" });
  });

  it("fails a wrong query that every dataset lets through", async () => {
    const out = await runGates("sql-problem", sqlItem({ wrong: [{ src: ORDERS.alternative, why: "is not wrong at all" }, sqlItem().wrong[1]] }), fakeRunner().run);
    expect(messages(out)).toEqual(["wrong: the wrong query (is not wrong at all) passes every dataset: add a dataset that catches it"]);
  });
});

describe("an MCQ's gates", () => {
  it("hold the key to the solver for every variant set, and keep the default set's values", async () => {
    const { run, requests } = fakeRunner();
    const out = await runGates("mcq", mcqItem(), run);
    expect(messages(out)).toEqual([]);
    expect(requests.map((r) => r.tests[0]?.input)).toEqual(['{"a":12,"b":30}', '{"a":15,"b":40}']);
    expect(out.built.values).toEqual({ s: 42, s1: 43, s2: 41, s3: 360 });
    const projected = project("mcq", mcqItem(), out.built);
    expect(projected.kind === "problem" && projected.problem.question).toMatchObject({ kind: "mcq", stem: expect.stringContaining("12 mangoes"), options: ["42", "43", "41", "360"], correctIndex: 0 });
    // Section, then topic, lead: Learn's aptitude screen groups by them (K2-8).
    expect(projected.kind === "problem" && projected.problem.tags).toEqual(["aptitude-quant", "arithmetic"]);
    // A choice question of FDE, LLD or HLD Problems is listed on its page by its topics: its section is none.
    for (const slug of ["fde-mangoes", "lld-mangoes", "hld-mangoes"]) {
      const own = project("mcq", mcqItem({ slug }), out.built);
      expect(own.kind === "problem" && own.problem.tags, slug).not.toContain("aptitude-quant");
    }
    // A number of HLD Problems: its case, its unit in both languages, its answer in the key alone.
    const number = { options: undefined, correct: undefined, distractors: undefined, variants: undefined, kind: "numeric", slug: "hld-peak-reads", section: "sd-hld", stem: "How many reads a second?", answer: 1200, tolerance: 120, unit: "reads per second", passage: { id: "canteen", title: "The menu", text: "14,400 students, 12 seconds." }, explanation: "People over seconds." };
    const numeric = project("mcq", mcqItem(number), {});
    expect(numeric.kind === "problem" && numeric.problem.question).toMatchObject({ kind: "numeric", stem: "How many reads a second?\n\nGive the answer in reads per second.", expected: 1200, tolerance: 120, passage: { title: "The menu", text: "14,400 students, 12 seconds." } });
    expect(numeric.kind === "problem" && numeric.problem.tags).not.toContain("sd-hld");
    expect(ruleProblems("mcq", mcqItem(number)).errors).toEqual([]);
    expect(ruleProblems("mcq", mcqItem({ ...number, unit: undefined, tolerance: undefined, solver: undefined })).errors).toEqual(["unit", "tolerance", "solver"].map((x) => `${x}: an HLD number question needs it`));
    // The shortcut is filled like the rest: a variant's parameter from the default set, a derived value from the solver.
    const short = project("mcq", mcqItem({ shortcut: "Add {{a}} and {{b}}: {{s}}." }), out.built);
    expect(short.kind === "problem" && short.problem.editorial).toMatch(/> \*\*Shortcut:\*\* Add 12 and 30: 42\.$/);
  });

  it("fails a solver whose value is too long where it is shown, the shortcut included", async () => {
    const item = mcqItem({ shortcut: "{{s}} ".repeat(400) });
    const long = fakeRunner(new Map([[SOLVER, () => ({ stdout: JSON.stringify({ answer: "42", values: { s: "9".repeat(10_000), s1: 43, s2: 41, s3: 360 } }) })]]));
    expect(messages(await runGates("mcq", item, long.run))[0]).toBe("solver: the values the solver prints are too long for a question [set 1]");
  });

  it("fails a key the solver disagrees with, naming the set", async () => {
    const out = await runGates("mcq", mcqItem({ correct: 1, distractors: [] }), fakeRunner().run);
    expect(messages(out)).toEqual(['solver: the solver says "42", the key is "43" [set 1]', 'solver: the solver says "55", the key is "56" [set 2]']);
  });

  it("needs no runner without a solver", async () => {
    const { solver: _, ...plain } = mcqItem({ variants: undefined, section: "aptitude-verbal", stem: "Pick the word that means fast.", options: ["quick", "slow", "late", "tired"], explanation: "### Understand\n\nA synonym.\n\n### Plan\n\nMatch.\n\n### Solve\n\nQuick.\n\n### Check\n\nThe rest mean other things." });
    expect(await runGates("mcq", plain, null)).toEqual({ problems: [], warnings: [], built: {} });
  });
});

describe("a lesson's gates", () => {
  it("run each code block with an expected output, and its hands-on solution and starter", async () => {
    const { run, requests } = fakeRunner();
    const out = await runGates("lesson", lessonItem(), run);
    expect(messages(out)).toEqual([]);
    expect(requests.map((r) => r.source)).toEqual([HELLO, ADD.solution, ADD.starter]);
  });

  it("fails a block that prints something else, and a hands-on starter that passes already", async () => {
    const lesson = lessonItem();
    const sections = lesson.sections.map((s) => (s.code === undefined ? s : { ...s, code: [{ ...s.code[0]!, expected_output: "hi\n" }] }));
    const out = await runGates("lesson", lessonItem({ sections, hands_on: [{ ...lesson.hands_on[0]!, starter: ADD.solution }] }), fakeRunner().run);
    expect(messages(out)).toEqual([expect.stringMatching(/^code: the code block in "The idea" \(python\) does not print its expected_output/), "hands-on: hands_on add-two: the starter already passes every test"]);
  });
});

describe("the runner", () => {
  it("missing, fails an item that needs it", async () => {
    expect(messages(await runGates("sql-problem", sqlItem(), null))).toEqual([expect.stringMatching(/^runner: No code runner is set up/)]);
  });

  it("unreachable, stops the gates so the item waits for another try", async () => {
    const down = async () => {
      throw new RunnerUnavailable("down");
    };
    await expect(runGates("mcq", mcqItem(), down)).rejects.toBeInstanceOf(RunnerUnavailable);
  });

  it("is not asked about a project, which says what was not checked", async () => {
    expect(await runGates("project", {}, null)).toEqual({ problems: [], warnings: [NOT_CHECKED.project], built: {} });
  });

  it("is asked nothing without a heartbeat first, and a heartbeat that throws stops the gates (P16)", async () => {
    const { run, requests } = fakeRunner();
    const order: string[] = [];
    const counted = async (request: Parameters<typeof run>[0]) => {
      order.push("run");
      return run(request);
    };
    const out = await runGates("dsa-problem", dsaItem(), counted, { heartbeat: async () => void order.push("beat") });
    expect(messages(out)).toEqual([]);
    expect(requests.length).toBeGreaterThan(5);
    // One heartbeat before every request: between every step, and between one step's batches.
    expect(order).toEqual(requests.flatMap(() => ["beat", "run"]));

    class Gone extends Error {}
    let beats = 0;
    const stopping = runGates("dsa-problem", dsaItem(), run, {
      heartbeat: async () => {
        if (++beats === 3) throw new Gone("the claim is gone");
      },
    });
    await expect(stopping).rejects.toBeInstanceOf(Gone);
  });
});

describe("the runner's 1 MiB per test (until P37, VF2)", () => {
  const MIB = 1024 * 1024;
  const big = (mib: number) => `1\n${"5".repeat(Math.round(mib * MIB))}\n`;

  it("says it in MiB, never as 1.0", () => {
    expect(overRunnerLimit("test edge-6", 2.3 * MIB)).toBe("test edge-6 is 2.3 MiB; the runner takes at most 1 MiB until P37");
    expect(overRunnerLimit("test edge-6", 1.04 * MIB)).toBe("test edge-6 is 1.04 MiB; the runner takes at most 1 MiB until P37");
    expect(overRunnerLimit("test edge-6", MIB + 1)).toBe("test edge-6 is just over 1 MiB; the runner takes at most 1 MiB until P37");
  });

  it("names a DSA test whose input or expected output is over it", async () => {
    const item = dsaItem();
    const plan = item.test_plan.map((g) => (g.group === "edge" ? { ...g, tests: [...(g.tests ?? []), { input: big(2.3) }] } : g));
    const out = await runGates("dsa-problem", dsaItem({ test_plan: plan }), fakeRunner().run);
    expect(messages(out)).toEqual(["generator: test edge-6 is 2.3 MiB; the runner takes at most 1 MiB until P37"]);
    const sum = FAKE_PROGRAMS.get(SUM.python) as (input: string) => { stdout: string };
    const huge = fakeRunner(new Map([[SUM.python, (input: string) => ({ stdout: input.startsWith("5\n5 4") ? "9".repeat(Math.round(1.5 * MIB)) : sum(input).stdout })]]));
    const outputs = await runGates("dsa-problem", item, huge.run, { mode: "produce" });
    expect(messages(outputs)).toEqual(["reference: test edge-5's expected output is 1.5 MiB; the runner takes at most 1 MiB until P37"]);
  });

  it("names an SQL dataset over it", async () => {
    const item = sqlItem();
    const datasets = item.datasets.map((d, i) => (i === 1 ? { ...d, rows_sql: `INSERT INTO orders VALUES (1, 'a', 1); -- ${"x".repeat(Math.round(1.2 * MIB))}` } : d));
    const out = await runGates("sql-problem", sqlItem({ datasets }), fakeRunner().run);
    expect(messages(out)).toEqual([`generator: test ${item.datasets[1]!.id} is 1.2 MiB; the runner takes at most 1 MiB until P37`]);
    // The reference's rows are each test's expected output: over 1 MiB, no learner's query could be judged. In every mode.
    const many = (input: string) => input.split("\n").filter((l) => l.startsWith("INSERT")).length === 200;
    const huge = fakeRunner(new Map([[ORDERS.reference, (input: string) => ({ stdout: many(input) ? "c\t1\n".repeat(Math.round((1.5 * MIB) / 4)) : (FAKE_PROGRAMS.get(ORDERS.reference) as (i: string) => { stdout: string })(input).stdout })]]));
    for (const mode of ["full", "produce"] as const) {
      const rows = await runGates("sql-problem", item, huge.run, { mode });
      expect(messages(rows), mode).toEqual(["reference: test many's expected output is 1.5 MiB; the runner takes at most 1 MiB until P37"]);
      expect(rows.built, mode).toEqual({});
    }
  });

  it("names a lesson's hands-on test and a code block's input or expected output over it, in every mode, before anything runs", async () => {
    const lesson = lessonItem();
    const item = {
      ...lesson,
      sections: lesson.sections.map((s, i) => (i === 1 ? { ...s, code: [{ ...s.code![0]!, stdin: big(1.1), expected_output: big(1.2) }] } : s)),
      hands_on: lesson.hands_on.map((h) => ({ ...h, tests: h.tests.map((t, i) => (i === 1 ? { ...t, input: big(2) } : i === 2 ? { ...t, expected: big(3) } : t)) })),
    };
    const want = [
      'code: the code block in "The idea" (python): its stdin is 1.1 MiB; the runner takes at most 1 MiB until P37',
      'code: the code block in "The idea" (python): its expected_output is 1.2 MiB; the runner takes at most 1 MiB until P37',
      "hands-on: hands_on add-two: test t2 is 2.0 MiB; the runner takes at most 1 MiB until P37",
      "hands-on: hands_on add-two: test t3's expected output is 3.0 MiB; the runner takes at most 1 MiB until P37",
    ];
    for (const mode of ["full", "produce"] as const) {
      const { run, requests } = fakeRunner();
      const out = await runGates("lesson", item, run, { mode });
      expect(messages(out), mode).toEqual(want);
      expect(requests, mode).toEqual([]);
    }
  });
});

describe("expected_from (v1.1, D20)", () => {
  it("says cpp is not used yet: the Python reference makes the expected outputs until P35g", async () => {
    const { run, requests } = fakeRunner();
    const out = await runGates("dsa-problem", dsaItem({ expected_from: "cpp" }), run);
    expect(messages(out)).toEqual([]);
    expect(out.warnings).toContain(NOT_CHECKED.expectedFrom);
    expect(requests.filter((r) => r.fullOutput === true && r.source === SUM.cpp)).toEqual([]);
    expect((await runGates("dsa-problem", dsaItem({ expected_from: "python" }), fakeRunner().run)).warnings).not.toContain(NOT_CHECKED.expectedFrom);
  });
});

describe("the projection", () => {
  it("makes a DSA problem with its tests, every language, the references in its editorial and the dry run as a table", async () => {
    const out = await runGates("dsa-problem", dsaItem(), fakeRunner().run);
    const projected = project("dsa-problem", dsaItem(), out.built);
    if (projected.kind !== "problem") throw new Error("expected a problem");
    const q = projected.problem.question;
    expect(q).toMatchObject({ kind: "code", language: "python", languages: ["c", "cpp", "java", "python", "javascript"], limits: { timeMs: 3000, memoryMb: 256 } });
    expect(q.kind === "code" && q.tests?.length).toBe(25);
    expect(projected.problem.editorial).toContain("```cpp\n#include <bits/stdc++.h>");
    expect(projected.problem.editorial).not.toContain("[[code-tabs]]");
    expect(projected.problem.editorial).toContain("| Step | total | Note |");
    expect(projected.problem).toMatchObject({ hint: "Walk the list once.", tags: ["arrays", "simulation"] });
    expect(projectionProblems(projected)).toEqual([]);
  });

  it("makes a lesson's body from its sections, and its quiz and hands-on tasks problems of their own", () => {
    const projected = project("lesson", lessonItem(), {});
    if (projected.kind !== "lesson") throw new Error("expected a lesson");
    expect(projected.lesson.body).toMatch(/^## Why it matters\n\n/);
    expect(projected.lesson.body).toContain("```python\nprint(\"hello, parikshaa\")\n```");
    expect(projected.lesson.body).toContain("**Q:** What is a process?");
    expect(projected.quiz.map((q) => q.slug)).toEqual(["os-what-a-process-is-q1", "os-what-a-process-is-q2", "os-what-a-process-is-q3"]);
    expect(projected.handsOn.map((h) => [h.slug, h.question.kind])).toEqual([["os-what-a-process-is-add-two", "code"]]);
    // The course leads, as an MCQ's section does.
    expect(projected.quiz[0]!.tags).toEqual(["os", "processes"]);
    expect(projectionProblems(projected)).toEqual([]);
  });

  it("leaves a project in the old form as a draft", () => {
    expect(project("project", {}, {})).toEqual({ kind: "none", reason: expect.stringContaining("write it as project@2") });
  });

  it("shows a visual it cannot draw as what it shows", () => {
    expect(visualText({ id: "g", kind: "graph", alt: "Three towns joined in a ring.", data: {} })).toBe("*Three towns joined in a ring.*");
    expect(SOLVER).toContain("json.dumps");
  });

  // Plan 142p (3 Dec 2026): the 112 authored lesson dry runs went live as a row of pipes with an empty Note column.
  // frames@1 keeps a step's text in `caption`, the table read only vars and note, and the brand Markdown has no table.
  const FIB = {
    id: "fib-stack",
    kind: "dry-run",
    alt: "The call stack while fib(2) runs.",
    data: {
      schema: "parikshaa.visual/frames@1",
      layers: [{ id: "stack", layer: "array", label: "call stack (bottom to top)" }],
      frames: [
        { step: "call", caption: "main calls fib(2). Its frame goes on the stack.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
        { step: "base", caption: "fib(1) is a base case:\n  it returns 1 at once.", state: { stack: { cells: ["fib(2)", "fib(1)"], active: 1 } } },
        { step: "return", caption: "fib(2) has both answers and returns 1 + 0 = 1.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
      ],
    },
  };

  it("shows an authored dry run (frames@1) as its description, then every step's caption as a numbered list", () => {
    const text = visualText(FIB);
    expect(text).toBe(
      [
        "*The call stack while fib(2) runs.*",
        "",
        "1. main calls fib(2). Its frame goes on the stack.",
        "2. fib(1) is a base case: it returns 1 at once.",
        "3. fib(2) has both answers and returns 1 + 0 = 1.",
      ].join("\n"),
    );
    expect(text).not.toContain("| Step |");
    expect(text).not.toMatch(/\|\s*\|/);
    // In a lesson's body, under its section.
    const projected = project("lesson", lessonItem({ sections: [{ ...lessonItem().sections[0]!, visual: FIB }, ...lessonItem().sections.slice(1)] }), {});
    if (projected.kind !== "lesson") throw new Error("expected a lesson");
    for (const f of FIB.data.frames) expect(projected.lesson.body).toContain(f.caption.replace(/\s*\n\s*/g, " "));
    expect(projected.lesson.body).not.toContain("|");
  });

  it("writes the dry run as the server before plan 142p did, when re-projecting asks (content-reproject.ts): the table, the Note column empty", () => {
    expect(visualText(FIB, "before-142p")).toBe(["*The call stack while fib(2) runs.*", "", "| Step | Note |", "| --- | --- |", "| call |  |", "| base |  |", "| return |  |"].join("\n"));
    const item = lessonItem({ sections: [{ ...lessonItem().sections[0]!, visual: FIB }, ...lessonItem().sections.slice(1)] });
    const [p142, before] = [project("lesson", item, {}, "142p"), project("lesson", item, {}, "before-142p")];
    if (p142.kind !== "lesson" || before.kind !== "lesson") throw new Error("expected a lesson");
    expect(before.lesson.body).toBe(p142.lesson.body.replace(visualText(FIB, "142p"), visualText(FIB, "before-142p")));
    expect([before.quiz, before.handsOn]).toEqual([p142.quiz, p142.handsOn]);
  });

  // Plan 142r (owner, 3 Dec 2026: "haa"): 144 of the 909 S0-S5 steps keep the loop's state in their label (`i = 1`,
  // `a = 1, b = 2`), which the numbered list of plan 142p did not show.
  const LOOP = {
    id: "sum-loop",
    kind: "dry-run",
    alt: "The loop adds 1, 2 and 3.",
    data: {
      schema: "parikshaa.visual/frames@1",
      layers: [{ id: "vars", layer: "vars" }],
      frames: [
        { step: "start", caption: "total = 0 before the loop.", state: {} },
        { step: "i = 1", caption: "total = 0 + 1 = 1.", state: {} },
        { step: "a = 1, b = 2", caption: "Two at once.", state: {} },
        { step: "x == y", caption: "A comparison is shown too: it holds an =.", state: {} },
        { step: "i = 4", caption: "  ", state: {} },
        { step: "end", caption: "The loop ends.", state: {} },
      ],
    },
  };

  it("gives the loop's state first, as code, in a step whose label holds an = (plan 142r); a step without one, as before", () => {
    expect(visualText(LOOP)).toBe(
      [
        "*The loop adds 1, 2 and 3.*",
        "",
        "1. total = 0 before the loop.",
        "2. `i = 1`: total = 0 + 1 = 1.",
        "3. `a = 1, b = 2`: Two at once.",
        "4. `x == y`: A comparison is shown too: it holds an =.",
        // A step with no caption is not listed, its state with it (as plan 142p lists none such).
        "5. The loop ends.",
      ].join("\n"),
    );
    // As plan 142p wrote it: no state.
    expect(visualText(LOOP, "142p")).toBe(["*The loop adds 1, 2 and 3.*", "", "1. total = 0 before the loop.", "2. total = 0 + 1 = 1.", "3. Two at once.", "4. A comparison is shown too: it holds an =.", "5. The loop ends."].join("\n"));
    // A label with a backtick in it stays code: in more backticks.
    const odd = { ...LOOP, data: { ...LOOP.data, frames: [{ step: "s = `x`", caption: "Quoted.", state: {} }] } };
    expect(visualText(odd).split("\n")[2]).toBe("1. `` s = `x` ``: Quoted.");
  });

  // Plan 1A (3 Dec 2026): the 14 S0-S5 table visuals went live as their description alone.
  const GROWTH = {
    id: "growth",
    kind: "table",
    alt: "How fast each function grows.",
    data: {
      headers: ["f(n)", "n = 10", "A || B"],
      rows: [
        ["log n", "3", "x | y"],
        ["n", "10"],
        ["n²", "100", "two\nlines", "past the head"],
      ],
    },
  };

  it("shows a table visual as its description, then its cells as a GFM table: pipes escaped, one line a cell, as wide as its head", () => {
    expect(visualText(GROWTH)).toBe(
      [
        "*How fast each function grows.*",
        "",
        "| f(n) | n = 10 | A \\|\\| B |",
        "| --- | --- | --- |",
        "| log n | 3 | x \\| y |",
        "| n | 10 |  |",
        "| n² | 100 | two lines |",
      ].join("\n"),
    );
    // As plan 142p and the server before it wrote it: the description alone.
    expect(visualText(GROWTH, "142p")).toBe("*How fast each function grows.*");
    expect(visualText(GROWTH, "before-142p")).toBe("*How fast each function grows.*");
    // No head, nothing to draw: the description.
    expect(visualText({ ...GROWTH, data: { rows: [["a"]] } })).toBe("*How fast each function grows.*");
  });

  // CodeQL js/incomplete-sanitization (PR #137) asks for the backslash to be doubled before a pipe is escaped. A cell is
  // Markdown source, and both readers take `\|` as a pipe with any backslash before it left alone, so doubling would
  // show learners two backslashes (in code too, where `\\` stays two). Here each value reads back as written.
  it("escapes a cell's pipes so the renderer reads every cell back as written, backslashes included", () => {
    const values = ["a|b", "x || y", "a\\|b", "a\\\\|b", "\\|", "C:\\path\\", "`\\\\` and `\\`", "`a|b` | c", "\\*not em\\*", "|", "||", "\\"];
    for (const value of values) {
      const row = `| ${pipesEscaped(value)} | z |`;
      expect(cells(row, 2), row).toEqual([value, "z"]);
      expect(pipesEscaped(value).replace(/\\\|/g, "|"), value).toBe(value);
    }
    expect(pipesEscaped("C:\\path")).toBe("C:\\path");
    // The table a visual's cells make reads back cell for cell, in the renderer's reading.
    const data = { headers: ["regex", "means"], rows: [["`a\\|b`", "a pipe after a backslash"], ["x | y", "\\d+ digits"]] };
    const table = visualText({ ...GROWTH, data }).split("\n").slice(2);
    expect(table.filter((_, i) => i !== 1).map((line) => cells(line, 2))).toEqual([data.headers, ...data.rows]);
  });

  // Review of PR #137: `/\s*\n\s*/g` took a second on a cell or caption of 50,000 spaces with no line break in it (a
  // staff upload, content-uploads.ts → project()). newlinesAsSpaces (linear-text.ts) takes each run once.
  it("puts a table cell and a step's caption on one line in time linear in them", () => {
    const spaces = " ".repeat(50_000);
    const table = { ...GROWTH, data: { headers: ["a", "b"], rows: [[`x${spaces}y`, `${spaces}\n${spaces}z`]] } };
    const caption = { ...FIB, data: { ...FIB.data, frames: [{ step: "s", caption: `a${spaces}b`, state: {} }, { step: "t", caption: `c${spaces}\n${spaces}d`, state: {} }] } };
    const start = performance.now();
    const [shownTable, shownCaption] = [visualText(table), visualText(caption)];
    expect(performance.now() - start).toBeLessThan(250);
    expect(shownTable.split("\n").at(-1)).toBe(`| x${spaces}y | z |`);
    expect(shownCaption.split("\n").slice(2)).toEqual([`1. a${spaces}b`, "2. c d"]);
  });

  it("puts a lesson's cheat sheet, mistakes and interview angle in callouts under their headings (§3), the rest as before", () => {
    const item = lessonItem() as unknown as LessonItem;
    const body = lessonBody(item);
    const section = (heading: string) => body.slice(body.indexOf(`## ${heading}\n`)).split("\n## ")[0]!;
    expect(section("A common mistake")).toMatch(/^## A common mistake\n\n> \[!WARNING\]\n> \S/);
    expect(section("In short")).toMatch(/^## In short\n\n> \[!SUMMARY\]\n> \S/);
    // The interview angle holds its questions and answers, every line quoted.
    const interview = section("In an interview");
    expect(interview).toMatch(/^## In an interview\n\n> \[!INTERVIEW\]\n/);
    expect(interview).toContain("\n>\n> **Q:** What is a process?\n>\n> **A:** A program while it runs, with its own memory and state.\n>\n> **Q:** Is a program a process?");
    expect(interview.trimEnd().split("\n").slice(2).every((l) => l === ">" || l.startsWith("> "))).toBe(true);
    // why, concept and example stay plain, the concept's code outside any callout.
    for (const heading of ["Why it matters", "The idea", "An example"]) expect(section(heading)).not.toContain("> [!");
    expect(section("The idea")).toContain("```python\nprint(\"hello, parikshaa\")\n```");
    // The formats before lane 1A wrote none: only re-projecting asks for them. Lane 3A's earlier one wrote the same,
    // with no visual drawn.
    for (const format of TEXT_FORMATS.filter((f) => f === "142p" || f === "before-142p")) expect(lessonBody(item, format)).not.toContain("> [!");
    expect(lessonBody(item, "before-3a")).toBe(body);
    expect(lessonBody(item, "142p")).toBe(body.replace(/^> \[![A-Z]+\]\n/gm, "").replace(/^>(?: |$)/gm, ""));
  });

  it("keeps a section as it was when a callout cannot hold it: fenced code, a heading, an author's own callout", () => {
    const base = lessonItem().sections as unknown as LessonItem["sections"];
    const withBody = (kind: "summary" | "misconception" | "note", body: string) => lessonBody({ ...(lessonItem() as unknown as LessonItem), sections: [{ kind, heading: "H", body }] });
    expect(withBody("summary", "Run it:\n\n```cpp\nint main() {}\n```")).toBe("## H\n\nRun it:\n\n```cpp\nint main() {}\n```\n");
    expect(withBody("summary", "### A sub-heading\n\nText.")).toBe("## H\n\n### A sub-heading\n\nText.\n");
    expect(withBody("misconception", "> [!NOTE]\n> The author's own.")).toBe("## H\n\n> [!NOTE]\n> The author's own.\n");
    // A quote in it becomes the callout's own paragraph; a table stays a table, its lines quoted.
    expect(withBody("summary", "First.\n\n> **Note:** quoted\n> on two lines.\n\n| a | b |\n| --- | --- |\n| 1 | 2 |")).toBe(
      "## H\n\n> [!SUMMARY]\n> First.\n>\n> **Note:** quoted\n> on two lines.\n>\n> | a | b |\n> | --- | --- |\n> | 1 | 2 |\n",
    );
    // A note is no callout of its own: an author's text, code and pictures (146 in S0-S5).
    expect(withBody("note", "- C++ uses `cerr`.")).toBe("## H\n\n- C++ uses `cerr`.\n");
    // Code or a picture between the text and the questions: the questions follow them, outside the callout, as before.
    const coded = lessonBody({ ...(lessonItem() as unknown as LessonItem), sections: [{ ...base[4]!, code: [{ lang: "python", src: "print(1)\n" }] }] });
    expect(coded).toMatch(/^## In an interview\n\n> \[!INTERVIEW\]\n> [^\n]+\n\n```python\nprint\(1\)\n```\n\n\*\*Q:\*\* What is a process\?/);
  });

  // Plan 142p review: the brand Markdown has no escapes, and `*a * a + b * b = 13*` went live as "a " in italics, the
  // rest upright, a stray `*` at its end (S1 nested-loops, S4 number-theory-basics, 13 DSA editorials' trace alts).
  it("puts a description holding a `*` in `_` italics, or upright when it holds a `_` too; the earlier text kept it in `*`", () => {
    const alt = "Dry run of the search for a * a + b * b = 13.";
    const graph = (a: string) => ({ id: "g", kind: "graph", alt: a, data: {} });
    expect(visualText(graph(alt))).toBe(`_${alt}_`);
    expect(visualText({ ...FIB, alt }).split("\n").slice(0, 3)).toEqual([`_${alt}_`, "", "1. main calls fib(2). Its frame goes on the stack."]);
    expect(visualText(graph("dp_table * 2 is read once."))).toBe("dp_table * 2 is read once.");
    expect(visualText(graph(alt), "before-142p")).toBe(`*${alt}*`);
    // A code example's caption, the same way.
    const caption = "C++ Node** against a Java dummy";
    const item = lessonItem({ sections: [{ ...lessonItem().sections[0]!, code: [{ lang: "cpp", src: "int main() {}", caption }] }, ...lessonItem().sections.slice(1)] });
    const [now, before] = [project("lesson", item, {}), project("lesson", item, {}, "before-142p")];
    if (now.kind !== "lesson" || before.kind !== "lesson") throw new Error("expected a lesson");
    expect(now.lesson.body).toContain(`\n_${caption}_\n`);
    expect(before.lesson.body).toContain(`\n*${caption}*\n`);
  });

  it("shows a traced dry run (trace@1) as its description alone: its frames are a range, not steps", () => {
    const trace = { id: "t", kind: "dry-run", alt: "The first sample, call by call.", data: { schema: "parikshaa.visual/trace@1", frames: { min: 5, max: 12, sample: "spread" }, steps: { leaf: { caption: "{row}" } } } };
    expect(visualText(trace)).toBe("*The first sample, call by call.*");
  });

  it("keeps a dry run of vars and notes (the samples) as the table it was", () => {
    const walk = (dsaItem().visuals as { id: string; kind: string; alt: string; data: Record<string, unknown> }[])[0]!;
    expect(visualText(walk)).toBe(
      ["*The running total after each value of 1 2 3.*", "", "| Step | total | Note |", "| --- | --- | --- |", "| 1 | 1 | add 1 |", "| 2 | 3 | add 2 |"].join("\n"),
    );
  });
});

describe("the solution code an editorial shows (plan 142p)", () => {
  it("is not read for markers itself", async () => {
    const item = dsaItem();
    const marker = "[[visual:sum-run]]";
    const solutions = item.solutions.map((x) => (x.role === "reference" ? { ...x, src: `${x.src}\n# ${marker}` } : x));
    const visuals = [{ id: "sum-run", kind: "dry-run", alt: "Adding the list up", data: {} }];
    const shown = project("dsa-problem", { ...item, solutions, visuals, editorial: `${marker}\n\n[[code-tabs]]` }, { tests: [] });
    if (shown.kind !== "problem") throw new Error("no problem");
    expect(shown.problem.editorial.slice(0, 24)).toMatch(/^[*_]Adding the list up[*_]/);
    expect(shown.problem.editorial.split(`# ${marker}`)).toHaveLength(1 + solutions.filter((x) => x.role === "reference").length);
  });

  // A line that held only a marker stays, empty: the player highlights a step's line by its number in the text
  // [[code-tabs]] shows (F2-dryrun.md §3.2.3, "line numbers unchanged"). S0-S5 have none.
  it("drops a trailing `// viz: <id>` or `# viz: <id>` marker, and keeps every line where it was", () => {
    const src = [
      "#include <bits/stdc++.h>",
      "int main() {",
      "    long long total = 0;  // viz: start",
      "    for (int x : v) total += x; // viz: add_one",
      "    // viz: combine-left",
      "",
      "    return 0;\t// viz: end-2 \t",
      "}",
    ].join("\n");
    expect(stripVizMarkers(src)).toBe(["#include <bits/stdc++.h>", "int main() {", "    long long total = 0;", "    for (int x : v) total += x;", "", "", "    return 0;", "}"].join("\n"));
    expect(stripVizMarkers("def f(n):\n    return 1  # viz: leaf\n    # viz: combine\n")).toBe("def f(n):\n    return 1\n\n");
  });

  // A ZIP made on Windows keeps its line endings ($file sources are read as they are).
  it("drops the marker from a line ending \\r\\n too, the line ending kept", () => {
    expect(stripVizMarkers("x = 1  # viz: leaf\r\ny = 2 // viz: add-one \r\n#include <map>\r\n")).toBe("x = 1\r\ny = 2\r\n#include <map>\r\n");
  });

  it("keeps #include, // vizier, a marker inside a string, an ordinary # comment and anything that is not exactly a marker", () => {
    const kept = [
      "#include <vector>",
      "#define N 100 // viz: is the macro's",
      "int vizier = 0; // vizier counts calls",
      'cout << "// viz: leaf" << endl;',
      'print("# viz: leaf")',
      "x = 1  # the total so far",
      "y = 2  # viz:leaf",
      "z = 3  # viz: Leaf",
      "w = 4  # viz: leaf and more",
      "## viz heading",
      "",
    ];
    expect(stripVizMarkers(kept.join("\n"))).toBe(kept.join("\n"));
  });

  it("shows the real S5 problem's C++, Java and Python with no marker, every other line as written", () => {
    const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));
    const folder = join(LAUNCH, "S5", "recursion-tree-and-leap-of-faith", "problems", "triangle-path-target");
    const files = new Map<string, Uint8Array>([["manifest.json", readFileSync(join(LAUNCH, "S5", "manifest.json"))]]);
    const walk = (dir: string): void => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (e.isDirectory()) walk(join(dir, e.name));
        else files.set(relative(LAUNCH, join(dir, e.name)).split("\\").join("/").replace(/^S5\//, ""), readFileSync(join(dir, e.name)));
      }
    };
    walk(folder);
    const bundle = filesBundle(files);
    expect(bundle.items).toHaveLength(1);
    const item = bundle.items[0]!.item as DsaItem;
    const projected = project("dsa-problem", item, {});
    if (projected.kind !== "problem") throw new Error("expected a problem");
    const editorial = projected.problem.editorial;
    expect(editorial).not.toContain("viz:");
    // As the server before plan 142p wrote it (re-projecting matches a live row against it): the markers in.
    const before = project("dsa-problem", item, {}, "before-142p");
    if (before.kind !== "problem") throw new Error("expected a problem");
    expect(before.problem.editorial).toContain("// viz: ");
    expect(stripVizMarkers(before.problem.editorial)).toBe(editorial);
    let markers = 0;
    for (const lang of ["cpp", "java", "python"]) {
      const src = item.solutions.find((s) => s.role === "reference" && s.lang === lang)!.src.replace(/\n+$/, "");
      const before = src.split("\n");
      markers += before.filter((l) => / viz: /.test(l)).length;
      // The [[code-tabs]] block: the editorial's longest in that language (its prose shows short snippets too).
      const blocks = [...editorial.matchAll(new RegExp("```" + lang + "\\n([\\s\\S]*?)\\n```", "g"))].map((m) => m[1]!.split("\n"));
      const shown = blocks.reduce((a, b) => (b.length > a.length ? b : a), []);
      // Line by line: the same, or the same with its trailing marker gone. No line added, dropped or otherwise changed.
      expect(shown).toHaveLength(before.length);
      before.forEach((line, i) => {
        if (shown[i] !== line) expect([line.startsWith(shown[i]!), line.slice(shown[i]!.length)]).toEqual([true, expect.stringMatching(/^[ \t]+(\/\/|#) viz: [a-z0-9_-]+$/)]);
      });
    }
    expect(markers).toBeGreaterThan(5);
  });

  // Review of PR #137: the marker pattern opened with `[ \t]*`, tried from each character of a long run of tabs (1 s on
  // 50,000 of them, in an upload's reference code: a run of tabs before a `#` comment is valid Python). As core's
  // stripVizMarkers, the spaces before the marker are now walked back by hand.
  it("takes time in proportion to the code: 50,000 tabs or spaces, with and without a marker after them", () => {
    const tabs = "\t".repeat(50_000);
    const lines = [`${tabs}x`, `a${tabs}`, `${" \t".repeat(25_000)}# viz`, `x${tabs}// viz: end${tabs}`, `y = 1${tabs}# viz: leaf\r\nz = 2`];
    const start = performance.now();
    const out = lines.map((line) => stripVizMarkers(line));
    expect(performance.now() - start).toBeLessThan(250);
    expect(out).toEqual([lines[0], lines[1], lines[2], "x", "y = 1\r\nz = 2"]);
  });

  it("strips what the old pattern stripped, on random code of the characters that matter, every line end included", () => {
    const OLD = /[ \t]*(?:\/\/|#) viz: [a-z0-9_-]+[ \t]*$/gm;
    // Whole markers among the pieces: about one text in five holds one (5,839 of these 30,000), 582 two or more.
    const parts = [" ", "\t", "//", "#", " viz: ", "viz:", "a", "b-1", "_", "/", "x = 1", "A", "# viz: leaf", "// viz: add_1", "\n", "\r", "\r\n", "\u2028", "\u2029", "\u00a0"];
    let seed = 20261210;
    const next = () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31;
    for (let n = 0; n < 30_000; n++) {
      let src = "";
      for (let k = Math.floor(next() * 14); k > 0; k--) src += parts[Math.floor(next() * parts.length)];
      expect(stripVizMarkers(src), JSON.stringify(src)).toBe(src.replace(OLD, ""));
    }
  });

  it("strips every marker in content/launch's reference solutions and changes no other line", () => {
    const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));
    const counts = { files: 0, lines: 0, slash: 0, hash: 0, changed: 0, dropped: 0, left: 0 };
    const walk = (dir: string): void => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, e.name);
        if (e.isDirectory()) walk(full);
        else if (/^reference\.\w+$/.test(e.name) && dir.endsWith("solutions")) {
          counts.files++;
          const src = readFileSync(full, "utf8");
          const before = src.split("\n");
          const after = stripVizMarkers(src).split("\n");
          counts.lines += before.length;
          counts.slash += before.filter((l) => l.includes("// viz: ")).length;
          counts.hash += before.filter((l) => l.includes("# viz: ")).length;
          counts.left += after.filter((l) => l.includes("viz:")).length;
          counts.dropped += before.length - after.length;
          counts.changed += before.filter((l, i) => after[i] !== l).length;
        }
      }
    };
    walk(LAUNCH);
    // 3 Dec 2026: 1,672 problems' C++, Java and Python references, 9,261 `//` and 4,629 `#` markers, each trailing code.
    expect(counts.files).toBeGreaterThanOrEqual(1672 * 5);
    expect(counts.slash).toBeGreaterThanOrEqual(9261);
    expect(counts.hash).toBeGreaterThanOrEqual(4629);
    expect(counts).toMatchObject({ left: 0, dropped: 0, changed: counts.slash + counts.hash });
  });
});
