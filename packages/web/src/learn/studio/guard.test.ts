import { describe, expect, it } from "vitest";
import { GUARD, guardLoops, renameImports } from "./guard.ts";

/** The loop guard on many shapes: each is run with a guard that throws after a number of turns, so a loop left out would hang the test. */
function run(source: string, most = 500): { readonly value: unknown; readonly turns: number } {
  let turns = 0;
  const guard = () => {
    if (++turns > most) throw new RangeError("stopped");
  };
  return { value: new Function(GUARD, guardLoops(source))(guard), turns };
}

describe("guardLoops", () => {
  it.each([
    "while (true) {}",
    "while (true);",
    "let i = 0; while (true) i++;",
    "for (;;) {}",
    "for (;;);",
    "let i = 0; do i++; while (true)",
    "do { } while (1);",
    "l: for (;;) { for (;;) continue l }",
    "if (true) while (true) ; else for (;;) ;",
    "for (;;) for (;;) ;",
    "const f = () => { while (true) {} }; f();",
    "for (const x of (function* () { while (true) yield 1 })()) x;",
    "while (true) { try { while (true) {} } catch {} }",
    "while /* why */ (true) /* so */ { }",
    "const f = () => f(); f();",
    "class A { go() { this.go() } } new A().go();",
  ])("stops %s", (source) => {
    expect(() => run(source)).toThrow(RangeError);
  });

  it.each([
    ["let n = 0; for (let i = 0; i < 5; i++) n += i; return n", 10],
    ["let n = 0; for (const x of [1, 2]) for (const y in { a: 1, b: 2 }) n += x; return n", 6],
    ["let i = 0; do i++; while (i < 3); return i", 3],
    ["let i = 0; while (i < 3) if (i === 1) i += 2; else i++\nreturn i", 3],
    ["const add = (a, b) => a + b; return add(1, 2)", 3],
    ["const make = () => ({ a: 1 }); return make().a", 1],
    ["const f = a => b => c => a + b + c; return f(1)(2)(3)", 6],
    ["return [3, 1, 2].sort((a, b) => a - b).map((x) => x * 2).join()", "2,4,6"],
    ["function f() { 'use strict'; return this === undefined } return f()", true],
    ["class A { constructor() { this.x = 1 } get y() { return this.x + 1 } static z() { return 3 } } class B extends A { constructor() { super(); this.x = 5 } } return new B().y + A.z()", 9],
    ["let s = ''; for (;;) s = [1].map(() => 'a').join(); return s", null],
  ])("keeps what %s gives", (source, value) => {
    if (value === null) expect(() => run(source)).toThrow(RangeError);
    else expect(run(source).value).toBe(value);
  });

  it("never moves a line, and leaves what does not parse as it is", () => {
    const source = "// one\nfor (let i = 0; i < 2; i++)\n  go(i)\nwhile (x)\n{\n}\nconst f = () =>\n  3;\n";
    const guarded = guardLoops(source);
    expect(guarded.split("\n")).toHaveLength(source.split("\n").length);
    expect(guarded.split("\n")[2]).toContain("go(i)");
    expect(guardLoops("while (true) {")).toBe("while (true) {");
    expect(guardLoops("const a = 1;")).toBe("const a = 1;");
    expect(guardLoops('const s = "while (true) {}"; // for (;;)')).toBe('const s = "while (true) {}"; // for (;;)');
  });
});

describe("renameImports", () => {
  it("renames the project's own modules alone, wherever an import may stand", () => {
    const name = (s: string) => (s === "./gone.js" ? null : `#${s}`);
    expect(renameImports('import a from "./a.js";\nimport "../b.js"; export * from \'./c.js\'; const d = import("./d.js"); import e from "lodash"; import "./gone.js"; f("./a.js")', name)).toBe(
      'import a from "#./a.js";\nimport "#../b.js"; export * from "#./c.js"; const d = import("#./d.js"); import e from "lodash"; import "./gone.js"; f("./a.js")',
    );
  });
});
