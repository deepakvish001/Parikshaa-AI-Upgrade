import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { runnable, type CodeQuestion } from "@parikshaa/core";
import { execute, RunnerUnavailable, type RunRequest, type SandboxOptions } from "@parikshaa/runner";
import { inputsLike } from "./code-inputs.js";
import { changesOf, loopsOf, maskCode, probed, saidValues, tooLong } from "./code-probe.js";
import { answerRight, canAskAbout, CodeQuestions, QUESTION_BUDGET, shownQuestion, type MadeCodeQuestion } from "./code-questions.js";

/** The question engine on the real runner (its sandbox has tests of its own, packages/runner): every answer it gives is what the code itself gives. */

let options: SandboxOptions;
beforeAll(async () => {
  options = { workRoot: await mkdtemp(join(tmpdir(), "questions-")), slot: null };
});
/**
 * The judge, without the learner's wait: these tests ask what the questions are, and on a busy machine the values' run
 * (the compile is part of it) can pass QUESTION_BUDGET.wallMs, after which there is rightly no "value" question. What
 * the engine itself asks for is held by "stays inside its budget"; a program that never ends still stops at one time limit.
 */
const run = (request: RunRequest) => execute(request.stop?.wallMs === undefined ? request : { ...request, stop: { ...request.stop, wallMs: 45_000 } }, options);

const code = (over: Partial<CodeQuestion>): CodeQuestion => ({ id: "q", kind: "code", prompt: "", maxScore: 1, language: "python", languages: ["python", "cpp", "java", "javascript"], ...over }) as unknown as CodeQuestion;
const tests = (...inputs: readonly string[]) => inputs.map((input, i) => ({ id: `t${i}`, input, expected: "", hidden: false, weight: 1 }));
const HIDDEN = { id: "h", input: "7\n91 82 73 64 55 46 37\n", expected: "1", hidden: true, weight: 1 };

/** The largest sum of a run of neighbours, in the four languages, reading "n" then the list. */
const KADANE = code({ tests: [...tests("5\n3 -4 6 2 -1\n", "6\n-2 1 -3 4 -1 2\n"), HIDDEN] as never });
const PROGRAMS: Readonly<Record<string, string>> = {
  python: `import sys
def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    best = a[0]
    now = 0
    for x in a:  # a "for" in a comment
        now = max(x, now + x)
        if now > best:
            best = now
    print(best)
main()
`,
  cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long best = a[0], now = 0;
    for (int i = 0; i < n; i++) {
        now = max((long long)a[i], now + a[i]);
        if (now > best) best = now; // for (x) { }
    }
    cout << best << "\\n";
    return 0;
}
`,
  java: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int best = a[0], now = 0;
        for (int i = 0; i < n; i++) {
            now = Math.max(a[i], now + a[i]);
            if (now > best) best = now;
        }
        System.out.println(best);
    }
}
`,
  javascript: `const data = require("fs").readFileSync(0, "utf8").split(/\\s+/).map(Number);
const n = data[0];
let best = data[1], now = 0;
for (let i = 1; i <= n; i++) {
  now = Math.max(data[i], now + data[i]);
  if (now > best) best = now;
}
console.log(best);
`,
};

/** What a program prints on each input, run by itself. */
async function gives(question: CodeQuestion, language: string, source: string, inputs: readonly string[]): Promise<readonly string[]> {
  const ready = runnable(question, { language, source });
  const r = await run({ language: language as never, source: ready.source, tests: inputs.map((input, i) => ({ id: String(i), input, expected: "" })), ...(ready.resultMarker === undefined ? {} : { resultMarker: ready.resultMarker }) });
  if (!r.compiled) throw new Error(r.compileOutput);
  return r.tests.map((t) => (t.status === "runtime_error" ? "failed" : (t.result ?? t.stdout).trim()));
}

/** Every question's answer checked against the code itself, not against the engine's own word. */
async function check(question: CodeQuestion, language: string, source: string, made: readonly MadeCodeQuestion[]) {
  for (const q of made) {
    expect(shownQuestion(q)).not.toHaveProperty("answer");
    if (q.kind === "output") expect(await gives(question, language, source, q.inputs)).toEqual(q.answer);
    if (q.kind === "change") {
      const lines = source.split("\n");
      expect(lines[q.line! - 1]!.trim()).toBe(q.change!.from);
      // Python's own indentation, which the shown line leaves out.
      const indent = /^\s*/.exec(source.split("\n")[q.line! - 1]!)![0];
      lines[q.line! - 1] = indent + q.change!.to;
      const [own, now] = await Promise.all([gives(question, language, source, q.inputs), gives(question, language, lines.join("\n"), q.inputs)]);
      expect(own.flatMap((o, i) => (o === now[i] ? [] : [String(i)]))).toEqual(q.answer);
      expect(q.inputs.length).toBeGreaterThanOrEqual(3);
    }
    if (q.kind === "value") {
      expect(source.split("\n")[q.line! - 1]).toMatch(/for|while/);
      expect(q.answer[0]).toMatch(/^-?\w+$/);
    }
    for (const input of q.inputs) expect(input).not.toContain("91 82");
  }
}

describe.concurrent("questions on accepted code", () => {
  it.each(Object.entries(PROGRAMS))("%s: three kinds, each answered by the code itself", async (language, source) => {
    const engine = new CodeQuestions({ run });
    const kinds = new Set<string>();
    for (const seed of ["a", "b"]) {
      const made = await engine.make({ question: KADANE, language, source, count: 3, seed });
      expect(made.length, seed).toBeGreaterThanOrEqual(2);
      await check(KADANE, language, source, made);
      for (const q of made) kinds.add(q.kind);
      const value = made.find((q) => q.kind === "value");
      if (value !== undefined) {
        // The loop leaves the best in `best`, which is what is printed; and `now` is the last run's sum, worked out here.
        const list = value.inputs[0]!.split("\n")[1]!.split(" ").map(Number);
        let now = 0;
        let best = list[0]!;
        for (const x of list) best = Math.max(best, (now = Math.max(x, now + x)));
        const want: Record<string, number> = { now, best, x: list.at(-1)! };
        expect(value.answer).toEqual([String(want[value.variable!])]);
      }
    }
    expect([...kinds].sort()).toEqual(["change", "output", "value"]);
  }, 90_000);

  it("asks about a function's result, and forgives how a list is spaced", async () => {
    const question = code({ signature: { name: "running", params: [{ name: "nums", type: "int[]" }], returns: "int[]" }, tests: tests("[1,2,3,4]", "[3,1,2,10,1]") as never });
    const source = "class Solution:\n    def running(self, nums):\n        out = []\n        total = 0\n        for x in nums:\n            total += x\n            out.append(total)\n        return out\n";
    const made = await new CodeQuestions({ run }).make({ question, language: "python", source, count: 3, seed: "s" });
    await check(question, "python", source, made);
    const output = made.find((q) => q.kind === "output")!;
    expect(answerRight(output, output.answer.map((a) => a.replace(/,/g, ",  ")))).toBe(true);
    expect(answerRight(output, output.answer.map(() => "[0]"))).toBe(false);
  }, 60_000);

  it("gives C++, Java and JavaScript functions their values too", async () => {
    const question = code({ signature: { name: "sumTo", params: [{ name: "n", type: "int" }], returns: "int" }, tests: tests("5", "9", "14") as never });
    const programs = {
      cpp: "class Solution {\npublic:\n    int sumTo(int n) {\n        int total = 0;\n        for (int i = 1; i <= n; i++) {\n            total += i;\n        }\n        return total * 2;\n    }\n};\n",
      java: "class Solution {\n    public int sumTo(int n) {\n        int total = 0;\n        for (int i = 1; i <= n; i++) {\n            total += i;\n        }\n        return total * 2;\n    }\n}\n",
      javascript: "var sumTo = function(n) {\n    let total = 0;\n    for (let i = 1; i <= n; i++) {\n        total += i;\n    }\n    return total * 2;\n};\n",
    };
    for (const [language, source] of Object.entries(programs)) {
      const made = await new CodeQuestions({ run }).make({ question, language, source, count: 3, seed: "f" });
      await check(question, language, source, made);
      const value = made.find((q) => q.kind === "value");
      const n = Number(value!.inputs[0]);
      expect([language, value!.variable, value!.answer]).toEqual([language, "total", [String((n * (n + 1)) / 2)]]);
    }
  }, 90_000);

  it("asks a yes-or-no program about three inputs at once, not all the same", async () => {
    const question = code({ tests: tests("4\n", "7\n", "10\n") as never });
    const source = "n = int(input())\nprint('YES' if n % 2 == 0 else 'NO')\n";
    for (const seed of ["1", "2", "3"]) {
      const output = (await new CodeQuestions({ run }).make({ question, language: "python", source, count: 3, seed })).find((q) => q.kind === "output");
      if (output === undefined) continue;
      expect(output.inputs).toHaveLength(3);
      expect(new Set(output.answer).size).toBe(2);
    }
  }, 60_000);

  it("throws away an answer that is not the same twice", async () => {
    const question = code({ tests: tests("5\n", "9\n") as never });
    const made = await new CodeQuestions({ run, wait: async () => undefined }).make({ question, language: "python", source: "import random\nn = int(input())\nt = 0\nfor i in range(n):\n    t += random.randint(1, 10**9)\nprint(t)\n", count: 3, seed: "x" });
    expect(made).toEqual([]);
  }, 60_000);

  it("another seed asks something else; the same one the same", async () => {
    const engine = new CodeQuestions({ run });
    const ask = (seed: string) => engine.make({ question: KADANE, language: "python", source: PROGRAMS["python"]!, count: 3, seed });
    const [a, b, again] = [await ask("one"), await ask("two"), await ask("one")];
    expect(a).not.toEqual(b);
    expect(again).toEqual(a);
  }, 60_000);

  it("asks nothing again whose answer was told, while the code has something else to ask", async () => {
    const engine = new CodeQuestions({ run });
    // One small number to change: a few inputs in all, so that chance alone soon asks the same again.
    const question = code({ tests: tests("3\n", "5\n") as never });
    const source = "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i * i\nprint(total)\n";
    const ask = (seed: string, asked: readonly MadeCodeQuestion[], count = 3, least = 2) => engine.make({ question, language: "python", source, count, seed, asked, least });
    const told = (asked: readonly MadeCodeQuestion[], q: MadeCodeQuestion) => asked.some((a) => a.kind === q.kind && (q.kind === "change" ? JSON.stringify(a.change) === JSON.stringify(q.change) : a.variable === q.variable && a.inputs.some((i) => q.inputs.includes(i))));
    await Promise.all(
      Array.from({ length: 12 }, async (_, i) => {
        const first = await ask(`a${i}`, []);
        const second = await ask(`b${i}`, first);
        expect(second.length).toBeGreaterThanOrEqual(2);
        for (const q of second) expect(told(first, q), JSON.stringify([first, q])).toBe(false);
      }),
    );
    // Everything it has was asked: questions again, only as many as are needed, rather than none.
    let all: readonly MadeCodeQuestion[] = [];
    let last: readonly MadeCodeQuestion[] = [];
    for (let i = 0; i < 40; i++) {
      last = await ask(`c${i}`, all);
      expect(last.length).toBeGreaterThanOrEqual(2);
      if (last.every((q) => told(all, q))) break;
      all = [...all, ...last];
    }
    expect(last).toHaveLength(2);
    expect(last.every((q) => told(all, q))).toBe(true);
  }, 90_000);

  it("stays inside its budget, and never for a program that goes on for ever", async () => {
    const sent: RunRequest[] = [];
    const engine = new CodeQuestions({ run: (r) => (sent.push(r), run(r)) });
    await engine.make({ question: KADANE, language: "cpp", source: PROGRAMS["cpp"]!, count: 3, seed: "z" });
    // The probed code, the plain one when that does not build, and the changed ones.
    expect(sent.length).toBeLessThanOrEqual(2 + QUESTION_BUDGET.changes);
    for (const r of sent) expect([r.tests.length <= 30, r.limits!.timeMs! <= 1_000, r.stop!.wallMs! <= QUESTION_BUDGET.wallMs, r.stop!.timeLimits]).toEqual([true, true, true, 1]);
    expect(await engine.make({ question: KADANE, language: "python", source: "while True:\n    pass\n", count: 3, seed: "z" })).toEqual([]);
  }, 60_000);

  it("asks nothing where it cannot, and says when the judge could not take it", async () => {
    const never = new CodeQuestions({ run: () => Promise.reject(new RunnerUnavailable("down")) });
    expect(await never.make({ question: KADANE, language: "sql", source: "select 1", count: 3, seed: "z" })).toEqual([]);
    expect(await never.make({ question: code({ tests: [HIDDEN] as never }), language: "python", source: "print(1)", count: 3, seed: "z" })).toEqual([]);
    await expect(never.make({ question: KADANE, language: "python", source: "print(1)", count: 3, seed: "z" })).rejects.toThrow(RunnerUnavailable);
    expect([canAskAbout(KADANE, "java"), canAskAbout(KADANE, "sql"), canAskAbout(KADANE, "bash"), canAskAbout(code({ language: "web" }), "javascript")]).toEqual([true, false, false, false]);
  });

  it("asks an AI nothing unless one was opened, and lives when that one fails", async () => {
    const ask = { question: KADANE, language: "python", source: PROGRAMS["python"]!, count: 1, seed: "w" };
    expect(await new CodeQuestions({ run }).make(ask)).toHaveLength(1);
    expect(await new CodeQuestions({ run, why: () => Promise.reject(new Error("no key")) }).make(ask)).toHaveLength(1);
  }, 60_000);
});

describe("an answer", () => {
  const q = (...answer: readonly string[]): MadeCodeQuestion => ({ kind: "output", inputs: answer.map(() => "1"), line: null, change: null, variable: null, answer });
  it("is right with other spaces, and without the quotes round a text", () => {
    expect(answerRight(q("1 2 3"), [" 1  2 3 "])).toBe(true);
    expect(answerRight(q('"abc"'), ["abc"])).toBe(true);
    expect(answerRight(q("true"), ["True"])).toBe(true);
    expect(answerRight(q("YES", "NO"), ["YES", "NO"])).toBe(true);
  });
  it("is wrong when one part is, or when there are too few or none", () => {
    expect(answerRight(q("12"), ["13"])).toBe(false);
    expect(answerRight(q("YES", "NO"), ["YES", "YES"])).toBe(false);
    expect(answerRight(q("YES", "NO"), ["YES"])).toBe(false);
    expect(answerRight(q("0"), [""])).toBe(false);
    expect(answerRight(q(), [])).toBe(false);
  });
});

describe("reading code", () => {
  it("leaves strings and comments out, each character in its place", () => {
    const js = "const a = 'for (;;) {'; // while (x) {\n/* { */ let b = `}`;";
    const masked = maskCode(js, "javascript");
    expect(masked).toHaveLength(js.length);
    expect(masked).not.toMatch(/for|while|\{|\}/);
    expect(maskCode("#include <map>\nint a = 1'000;", "cpp")).toMatch(/^ +\nint a = 1'000;$/);
    expect(maskCode('x = """a\n# b"""  # c', "python").trim()).toBe("x =");
  });

  it("finds the outer loops with braces, and the plain variables declared before them", () => {
    const source = "int main() {\n  int n = 3, s = 0; vector<int> v;\n  for (int i = 0; i < n; i++) {\n    int t = i;\n    while (t) { t--; s += t; }\n    v.push_back(s);\n  }\n  for (int j = 0; j < 2; j++) s++;\n}";
    expect(loopsOf(source, "cpp")).toEqual([{ line: 3, end: source.indexOf("\n  for (int j"), variables: ["s"] }]);
    // Java refuses a variable that may have no value yet, and code after a loop without an end.
    expect(loopsOf("void f() { int s; for (int i = 0; i < 2; i++) { s = i; } }", "java")).toEqual([]);
    expect(loopsOf("void f() { int s = 0; while (true) { s++; } }", "java")).toEqual([]);
  });

  it("reads what a run said strictly: a loop that ended twice says nothing", () => {
    expect(saidValues("\nM4:s=12\nnoise\nM9:t=1\n\nM9:t=2\nM5:x=<b>\nM6:y=-3\n", "M")).toEqual([{ line: 4, name: "s", value: "12" }, { line: 6, name: "y", value: "-3" }]);
    expect(probed("int main() { return 0; }", "cpp", "M")).toBeNull();
  });

  it("takes a short while for the worst text there may be, and does not read a longer one", async () => {
    const full = (piece: string) => piece.repeat(Math.floor(11_900 / piece.length));
    const worst = [full(",int "), full("for(;;){a=1;}"), full("for(;a;){"), full("{(["), full('"'), full("a < b "), full("int a,"), `int main(){int a=0;${full("int b,")};for(;;){${Array.from({ length: 40 }, (_, i) => `v${i}=1;`).join("")}}}`.slice(0, 12_000), full("/*"), `class M{static void f(){g(${"(int )i,".repeat(700)}${"i,".repeat(700)}i);${"while(i<0){i++;}".repeat(290)}`.slice(0, 11_990), full("x += 1\n").slice(0, 2_700)];
    for (const source of worst)
      for (const language of ["cpp", "java", "javascript"] as const) {
        expect(tooLong(source)).toBe(false);
        const start = performance.now();
        probed(source, language, "M");
        changesOf(source, language);
        expect(performance.now() - start, `${language}: ${source.slice(0, 20)}`).toBeLessThan(1_000);
      }
    const never = new CodeQuestions({ run: () => Promise.reject(new Error("asked")) });
    expect(await never.make({ question: KADANE, language: "cpp", source: "int a;\n".repeat(500), count: 3, seed: "x" })).toEqual([]);
  });

  it("changes one place of one line, never what reads the input", () => {
    const source = PROGRAMS["cpp"]!;
    const changes = changesOf(source, "cpp");
    expect(changes.length).toBeGreaterThan(3);
    for (const c of changes) {
      const [a, b] = [source.split("\n"), c.source.split("\n")];
      expect(a.flatMap((l, i) => (l === b[i] ? [] : [i + 1]))).toEqual([c.line]);
      expect(c.from).not.toMatch(/cin|include/);
    }
  });
});

describe("inputs to ask about", () => {
  it("keeps the shape: as many numbers, inside what the list had, an ordered list in order", () => {
    const made = inputsLike(["5 9\n1 3 4 8 9\n"], undefined, 7, "k");
    expect(made.length).toBeGreaterThan(3);
    for (const input of made) {
      const [head, row] = input.split("\n");
      const list = row!.split(" ").map(Number);
      expect(head).toBe("5 9");
      expect(list).toHaveLength(5);
      expect(list).toEqual([...list].sort((a, b) => a - b));
      expect(Math.min(...list)).toBeGreaterThanOrEqual(1);
      expect(Math.max(...list)).toBeLessThanOrEqual(9);
    }
  });

  it("gives none of the examples back, and nothing for inputs too long to follow", () => {
    expect(inputsLike(["12"], undefined, 7, "k")).not.toContain("12");
    expect(inputsLike([Array.from({ length: 100 }, (_, i) => i).join(" ")], undefined, 7, "k")).toEqual([]);
  });

  it("gives a function's parameters values of their types", () => {
    const signature = { name: "f", params: [{ name: "a", type: "int[]" }, { name: "s", type: "string" }, { name: "k", type: "int" }], returns: "int" } as const;
    for (const input of inputsLike(['[4,1,7]\n"abca"\n9'], signature, 7, "k")) {
      const [a, s, k] = input.split("\n").map((l) => JSON.parse(l) as unknown);
      expect([Array.isArray(a) && a.length, typeof s === "string" && s.length, Number.isInteger(k)]).toEqual([3, 4, true]);
    }
  });
});

