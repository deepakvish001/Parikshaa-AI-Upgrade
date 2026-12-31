import { describe, expect, it } from "vitest";
import { holdLab, labDifference, readLabRun, type LabRule, type LabValue } from "./lab-check.js";
import { LAB_MARK } from "./lab-driver.js";
import { cellsUpTo, labAnswerCells, labFirstCells, labKitProblems, layCells, type LabKit, type LabVariable } from "./lab.js";

const run = (made: unknown, more: object = {}) => ({ status: "wrong_answer", stdout: `noise\n${LAB_MARK}${JSON.stringify({ errors: [], there: true, made, ...more })}\n` });
const value = (made: unknown): LabValue => readLabRun(run(made).stdout)!.made!;
const num = (...v: unknown[]) => ({ k: "number", v });
const text = (...v: (string | null)[]) => {
  const d = [...new Set(v.filter((x) => x !== null))];
  return { k: "text", d, c: v.map((x) => (x === null ? -1 : d.indexOf(x))) };
};
const table = (columns: Record<string, unknown>, n: number) => ({ t: "table", type: "DataFrame", n, names: Object.keys(columns), columns: Object.values(columns) });
const RULE: LabRule = { name: "t" };
const say = (got: unknown, want: unknown, rule: Partial<LabRule> = {}) => labDifference({ ...RULE, ...rule }, value(got), value(want))?.en ?? null;

describe("what the driver said", () => {
  it("is read from the last mark, and nothing that does not fit is taken", () => {
    expect(readLabRun("no mark")).toBeNull();
    expect(readLabRun(`${LAB_MARK}{`)).toBeNull();
    expect(readLabRun(`${LAB_MARK}{"errors":[],"there":true,"made":{"t":"list","type":"x","n":9,"values":{"k":"none","n":9}}}\n${run({ t: "list", type: "list", n: 1, values: num(1) }).stdout}`)?.made?.n).toBe(1);
    for (const bad of [
      { t: "list", type: "list", n: 3, values: num(1) },
      { t: "list", type: "list", n: 1, values: num("1") },
      { t: "list", type: "list", n: 1, values: { k: "text", d: ["a"], c: [4] } },
      { t: "table", type: "x", n: 1, names: ["a", "b"], columns: [num(1)] },
      { t: "list", type: "list", n: -1, values: num() },
      { t: "nothing" },
      null,
    ]) expect(readLabRun(run(bad).stdout)?.made, JSON.stringify(bad)).toBeNull();
  });
});

describe("the first difference", () => {
  const want = table({ crop: text("Onion", "Onion"), price: num(10, null) }, 2);
  it("is none for the same table, numbers a hair apart and empty places too", () => {
    expect(say(want, want)).toBeNull();
    expect(say(table({ crop: text("Onion", "Onion"), price: num(10.000000001, null) }, 2), want)).toBeNull();
    expect(say({ t: "one", type: "float", k: "number", v: 2 }, { t: "one", type: "int", k: "number", v: 2 })).toBeNull();
  });
  it("says what kind it is, which column is missing, too many or out of order, and how many rows", () => {
    expect(say({ t: "series", type: "Series", n: 2, values: { k: "bool", v: [true, false] }, index: [num(0, 1)] }, want)).toContain("the True and False answers, not the rows");
    expect(say({ t: "other", type: "DataFrameGroupBy" }, want)).toContain("is a DataFrameGroupBy");
    expect(say(table({ crop: text("Onion", "Onion") }, 2), want)).toBe("The column `price` is not in `t`.");
    expect(say(table({ crop: text("Onion", "Onion"), price: num(10, null), more: num(1, 2) }, 2), want)).toContain("a column too many: `more`");
    expect(say(table({ price: num(10, null), crop: text("Onion", "Onion") }, 2), want)).toContain("It should be crop, price.");
    expect(say(table({ crop: text("Onion"), price: num(10) }, 1), want)).toBe("`t` has 1 rows. It should have 2.");
    expect(say({ t: "table", type: "DataFrame", n: 9_000_000, names: ["crop", "price"], cut: true }, want)).toContain("90,00,000 rows");
  });
  it("says where a value is not ours, or that the column holds something else", () => {
    expect(say(table({ crop: text("Onion", "Onion"), price: num(10, 4) }, 2), want)).toBe("In row 2, `price`, you have 4. It should be NaN.");
    expect(say(table({ crop: text("Onion", "Onion"), price: text("10", null) }, 2), want)).toBe("`price` holds text. It should hold numbers.");
    expect(say(table({ crop: text("Onion", "Onion"), price: num(10.001, null) }, 2), want)).toBe("In row 1, `price`, you have 10.001. It should be 10.");
  });
  it("says that numbers were rounded, and only when the rounding is all that is wrong", () => {
    const mean = table({ crop: text("Onion", "Garlic", "Tomato"), price: num(33.07142857, 912.6666667, null) }, 3);
    const told = (price: unknown, rule: Partial<LabRule> = {}, crops = text("Onion", "Garlic", "Tomato")) => say(table({ crop: crops, price }, 3), mean, { tolerance: 0.001, ...rule });
    const rounded = "The numbers in `price` of `t` are rounded. Leave them as they come.";
    for (const price of [num(33, 913, null), num(33.1, 912.7, null), num(33.07, 912.67, null)]) expect(told(price)).toBe(rounded);
    expect(told(num(912.67, null, 33.07), { order: "any" }, text("Garlic", "Tomato", "Onion"))).toBe(rounded);
    expect(told(num(33.071, 912.667, null))).toBeNull();
    // Rounded, but wrong too; not rounded; a share that a whole-number division made 0.
    expect(told(num(34.1, 912.7, null))).toContain("In row 1, `price`, you have 34.1.");
    expect(told(num(33.08142857, 912.6666667, null))).toContain("you have 33.08.");
    expect(say({ t: "list", type: "list", n: 2, values: num(0, 0) }, { t: "list", type: "list", n: 2, values: num(0.31, 0.42) })).toContain("you have 0. It should be 0.31.");
    expect(say({ t: "list", type: "list", n: 2, values: num(31, 42) }, { t: "list", type: "list", n: 2, values: num(31.2, 42.4) })).toBe("The numbers in `t` are rounded. Leave them as they come.");
  });
  it("calls NumPy's arrays by their name, and counts a grid's columns", () => {
    const grid = (columns: number, type = "ndarray", names = Array.from({ length: columns }, (_, i) => String(i))) => ({ t: "table", type, n: 1, names, columns: names.map(() => num(1)) });
    const list = { t: "list", type: "ndarray", n: 2, values: num(1, 2) };
    expect(say({ t: "series", type: "Series", n: 2, values: num(1, 2), index: [num(0, 1)] }, list)).toBe("`t` is a Series. It should be an array (NumPy).");
    expect(say({ ...list, type: "list" }, list)).toBeNull();
    expect(say(list, grid(2))).toBe("`t` is an array (NumPy). It should be a 2-D array (NumPy).");
    expect(say(grid(2), grid(3))).toBe("`t` has 2 columns. It should have 3.");
    expect(say(grid(3, "DataFrame"), grid(3))).toBeNull();
    expect(say(grid(3, "DataFrame", ["22", "23", "24"]), grid(3))).toBe("`t` is a table (DataFrame). It should be a 2-D array (NumPy).");
    expect(say(grid(2), table({ a: num(1), b: num(1) }, 1))).toBe("`t` is a 2-D array (NumPy). It should be a table (DataFrame).");
  });
  it("takes the rows in any order only where the activity does", () => {
    const [a, b] = [table({ n: num(1, 2, 3), s: text("x", "y", null) }, 3), table({ n: num(3, 1, 2), s: text(null, "x", "y") }, 3)];
    expect(say(b, a)).toContain("in another order");
    expect(say(b, a, { order: "any" })).toBeNull();
    expect(say(table({ n: num(3, 1, 9), s: text(null, "x", "y") }, 3), a, { order: "any" })).toBe("Some values of `n` in `t` are not right.");
    expect(say(table({ n: num(3, 1, 2), s: text("y", "x", null) }, 3), a, { order: "any" })).toContain("some of it is not right");
  });
  it("holds a Series' labels only where they are asked for", () => {
    const months = (index: unknown) => ({ t: "series", type: "Series", n: 2, values: num(5, 6), index: [index] });
    expect(say(months(num(0, 1)), months(num(1, 2)))).toBeNull();
    expect(say(months(num(0, 1)), months(num(1, 2)), { labels: true })).toContain("its index");
    expect(say({ ...months(num(1, 2)), values: num(5, 7) }, months(num(1, 2)), { labels: true })).toBe("At 2, you have 7. It should be 6.");
  });
});

const wrong = (id: string, caught: "shown" | "other") => ({ id, why: "a mistake", source: id, caught });
const words = { hints: ["one", "two", "three"], explain: "why" };
const variable = (id: string, name: string, more: Partial<LabVariable> = {}): LabVariable => ({ id, kind: "variable", part: "p", title: id, ask: `Make \`${name}\`.`, name, starter: "", solution: `${name} = 1`, wrong: [wrong("a", "shown"), wrong("b", "other")], ...words, ...more });
const KIT: LabKit = {
  data: [{ file: "d.csv", rows: 1, columns: [{ name: "a", what: "x" }], note: "ours", content: "a\n1\n", other: "a\n2\n" }],
  parts: [{ id: "p", title: "P", line: "l", cells: [{ id: "read", source: "r" }, { activity: "one" }, { activity: "two" }] }],
  activities: [variable("one", "x"), variable("two", "y"), { id: "n", kind: "number", part: "p", title: "n", ask: "How many?", answer: 1, solution: "1", nudge: "count", ...words }, { id: "c", kind: "choice", part: "p", title: "c", ask: "Which?", options: ["464 rows", "2"], correct: 0, solution: "464", gives: 464, nudge: "look", ...words }],
};

describe("a check's two runs", () => {
  const cells = labAnswerCells(KIT, "two", "y = x");
  const one = { t: "one", type: "int", k: "number", v: 1 };
  const ours = { shown: value(one), other: value({ ...one, v: 2 }) };
  const held = (shown: object | undefined, other?: object) => holdLab(KIT, KIT.activities[1] as LabVariable, cells, { shown: shown as never, other: other as never }, ours);

  it("is right only on both tables, and what is told of the second gives nothing away", () => {
    expect(held(run(one), run({ ...one, v: 2 }))).toEqual({ right: true, tables: { shown: true, other: true }, say: null, error: null, score: null });
    const byHand = held(run(one), run({ ...one, v: 1 }));
    expect(byHand).toMatchObject({ right: false, tables: { shown: true, other: false }, error: null });
    expect(byHand.say?.en).toContain("Right on your table, but not on a second one");
    const fails = held(run(one), run(null, { there: false, errors: [{ cell: 1, line: 1, name: "ValueError", text: "a secret row" }] }));
    expect(JSON.stringify(fails)).not.toContain("secret");
  });
  it("holds guesses to the bar on both tables, and tells both scores", () => {
    const lines = (from: number) => `${Array.from({ length: 60 }, (_, i) => i + from).join("\n")}\n`;
    const scored = { ...KIT.activities.find((a): a is LabVariable => a.kind === "variable" && a.name === "y")!, score: { metric: "mae", bar: 2, content: lines(0), other: lines(5) } } as LabVariable;
    const guesses = (from: number) => ({ t: "list", type: "list", n: 60, values: num(...Array.from({ length: 60 }, (_, i) => i + from)) });
    const cells = labAnswerCells(KIT, scored.id, "y = 1");
    const none = value(one);
    const on = (a: unknown, b: unknown) => holdLab(KIT, scored, cells, { shown: run(a), other: run(b) }, { shown: none, other: none });
    expect(on(guesses(1), guesses(5))).toEqual({ right: true, tables: { shown: true, other: true }, say: null, error: null, score: { shown: 1, other: 0 } });
    expect(on(guesses(3), guesses(5))).toMatchObject({ right: false, tables: { shown: false, other: null }, score: { shown: 3, other: 0 }, say: { en: "Your mean absolute error is 3. It should be 2 or less." } });
    expect(on(guesses(1), guesses(1))).toMatchObject({ right: false, tables: { shown: true, other: false }, score: { shown: 1, other: 4 } });
    expect(on(guesses(1), guesses(1)).say?.en).toBe("1 on your table is enough, but on a second one like it your model gets 4. It should be 2 or less on both.");
    expect(on(guesses(1), { t: "list", type: "list", n: 1, values: num(1) })).toMatchObject({ right: false, score: { shown: 1, other: null }, say: { en: expect.stringContaining("not on a second one") } });
    expect(on({ t: "list", type: "list", n: 1, values: num(1) }, guesses(5))).toMatchObject({ right: false, score: null, say: { en: "`y` has 1 guesses. There are 60 rows to guess for." } });
  });
  it("names the activity whose variable is not there yet, else the cell that stopped", () => {
    const stopped = (name: string, text: string, cell = 2) => held(run(null, { there: false, errors: [{ cell, line: 3, name, text }] }));
    expect(stopped("NameError", "name 'x' is not defined").say?.en).toBe("`x` is not there yet. It is made in activity 1: do that one first.");
    expect(stopped("KeyError", "'Price'")).toMatchObject({ error: { cell: "two", line: 3, name: "KeyError", text: "'Price'" } });
    expect(stopped("KeyError", "'Price'", 0).error?.cell).toBe("read");
    expect(held(run(null, { there: false })).say?.en).toContain("There is no `y` yet");
  });
  it("does not hold an earlier cell's error against a right answer", () => {
    expect(held(run(one, { errors: [{ cell: 0, line: 1, name: "E", text: "x" }] }), run({ ...one, v: 2 })).right).toBe(true);
  });
  it("says when it ran out of time or memory", () => {
    expect(held({ status: "time_limit", stdout: "" }).say?.en).toContain("more than 10 seconds");
    expect(held({ status: "memory_limit", stdout: "" }).say?.en).toContain("more memory");
    expect(held({ status: "passed", stdout: "" }).say?.en).toContain("Python stopped");
    expect(held(run(one), { status: "time_limit", stdout: "" })).toMatchObject({ right: false, tables: { shown: true, other: false }, say: { en: expect.stringContaining("10 seconds") } });
  });
});

describe("the notebook's cells", () => {
  it("lie over the lab as it is now, an added one after its own", () => {
    const first = labFirstCells(KIT);
    expect(first.map((c) => c.id)).toEqual(["read", "one", "two"]);
    const kept = [{ id: "one", source: "x = 9" }, { id: "gone", source: "old" }, { id: "c-1", source: "x", after: "one" }, { id: "c-2", source: "lost", after: "gone" }, { id: "two", source: "taken over", after: "one" }];
    expect(layCells(first, kept)).toEqual([{ id: "read", source: "r" }, { id: "one", source: "x = 9" }, { id: "c-1", source: "x", after: "one" }, { id: "two", source: "" }, { id: "c-2", source: "lost", after: "two" }]);
  });
  it("go to a check from the top down to its own, without the empty ones", () => {
    expect(cellsUpTo([{ id: "a", source: "1" }, { id: "b", source: " " }, { id: "c", source: "3" }, { id: "d", source: "4" }], "c").map((c) => c.id)).toEqual(["a", "c"]);
    expect(labAnswerCells(KIT, "n", "1").map((c) => c.source)).toEqual(["r", "x = 1", "y = 1", "1"]);
  });
});

describe("a lab's own rules", () => {
  it("pass a whole one", () => expect(labKitProblems(KIT)).toEqual([]));
  it.each<[string, Partial<LabKit>, string]>([
    ["an activity without a cell", { parts: [{ ...KIT.parts[0]!, cells: [{ activity: "one" }] }] }, "activities two: a variable is made in a cell"],
    ["a cell of no activity", { parts: [{ ...KIT.parts[0]!, cells: [...KIT.parts[0]!.cells, { activity: "none" }] }] }, "there is no activity none"],
    ["cells out of order", { parts: [{ ...KIT.parts[0]!, cells: [{ activity: "two" }, { activity: "one" }] }] }, "in the activities' order"],
    ["one name for two", { activities: [variable("one", "x"), variable("two", "x"), ...KIT.activities.slice(2)] }, "x is another activity's too"],
    ["an ask that does not say the name", { activities: [variable("one", "x", { ask: "Do it." }), ...KIT.activities.slice(1)] }, "the ask does not name x"],
    ["a hint that is the answer", { activities: [variable("one", "x", { hints: ["a", "b", "Write x = 1"] }), ...KIT.activities.slice(1)] }, "hints[2]: it is the whole answer"],
    ["nothing for the second table to catch", { activities: KIT.activities.map((a) => (a.kind === "variable" ? { ...a, wrong: [wrong("a", "shown"), wrong("b", "shown")] } : a)) }, "none is caught by the second table"],
    ["a wrong count of rows", { data: [{ ...KIT.data[0]!, rows: 5 }] }, "1 rows, not 5"],
    ["another heading in the second table", { data: [{ ...KIT.data[0]!, other: "b\n2\n" }] }, "the other's first line is not a"],
    ["the same table twice", { data: [{ ...KIT.data[0]!, other: "a\n1\n" }] }, "the second table is the first"],
    ["a table too large to send", { data: [{ ...KIT.data[0]!, content: `a\n${"1".repeat(3_100_000)}\n` }] }, "more than a notebook and a check are to carry"],
    ["a right option that does not say it", { activities: KIT.activities.map((a) => (a.kind === "choice" ? { ...a, correct: 1 } : a)) }, "the right option does not say 464"],
  ])("say no to %s", (_, change, problem) => expect(labKitProblems({ ...KIT, ...change }).join("\n")).toContain(problem));
});
