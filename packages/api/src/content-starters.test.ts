import { describe, expect, it } from "vitest";
import { emptyPythonBlock, starterRules, unusedPythonImports } from "./content-starters.js";

const check = (starters: Record<string, string>, languages = Object.keys(starters)) => {
  const r = { errors: [] as string[], warnings: [] as string[] };
  starterRules({ languages, starters }, r);
  return r;
};

describe("a problem's starters, before a learner opens them", () => {
  it("takes one that runs as given and gives nothing away", () => {
    const python = 'import sys\nfrom math import gcd\n\n\nclass Box:\n    """A box."""\n\n    def size(self):  # the one to write\n        pass\n\n\ndef main():\n    print(gcd(~4, 6), sys.maxsize)\n\n\nmain()\n';
    expect(check({ python, cpp: "struct A { ~A() {} };\nint x = ~1;\n", javascript: "let y = ~1;\n" })).toEqual({ errors: [], warnings: [] });
  });

  it("refuses the writers' mark in any language", () => {
    expect(check({ python: "def f():\n    pass\n~\n", javascript: "function g() {} ~\n", java: "class M {\n~     void h() {}\n}\n" }).errors).toEqual([
      "starters.python: line 3 has a writer's mark (~), which does not run",
      "starters.javascript: line 1 has a writer's mark (~), which does not run",
      "starters.java: line 2 has a writer's mark (~), which does not run",
    ]);
  });

  it("refuses a Python function or class with nothing in it", () => {
    expect(emptyPythonBlock("def a(x):\n\n\ndef b():\n    return 0\n")).toBe(1);
    expect(emptyPythonBlock("def a():\n    return 0\n\n\ndef main():\n    # read, solve, print\n\n\nmain()\n")).toBe(5);
    expect(emptyPythonBlock("class A:\n    def b(self):\n        # yours\n        return 1\n")).toBeNull();
    expect(emptyPythonBlock("def last():")).toBe(1);
    expect(check({ python: "def a():\n\nmain()\n" }).errors).toEqual(["starters.python: line 1 opens a function or class with nothing in it: write pass"]);
  });

  it("warns of a module the starter does not use, except where one language is the lesson", () => {
    const python = "import heapq\nfrom collections import deque, Counter as Tally\nimport os.path\n\ndef f(q):\n    # use deque\n    return os.path\n";
    expect(unusedPythonImports(python)).toEqual(["heapq", "Tally"]);
    expect(check({ python, cpp: "" }).warnings).toEqual(["starters.python: imports heapq, Tally and does not use them: a hint the learner did not ask for"]);
    expect(check({ python }).warnings).toEqual([]);
  });
});
