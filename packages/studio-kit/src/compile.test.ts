import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type TS from "typescript-js";
// @ts-expect-error made by build.mjs, without declarations of its own
import compiler from "../kit/compiler.js";
import { errorLines, importedFile, makeCompiler, sourceLines, type Declarations } from "./compile.js";
import { reactModules, usesReact, type ReactKit } from "./react.js";

/** The compiler as it is served (kit/compiler.js), over the declarations as they are served. */
const json = <T>(name: string) => JSON.parse(readFileSync(new URL(`../kit/${name}`, import.meta.url), "utf8")) as T;
const types: Declarations = { ...json<Declarations>("types.json"), ...json<Declarations>("react-types.json") };
const ts = compiler as typeof TS;
const { build, check } = makeCompiler(ts);
const at = (errors: readonly { file: string; line: number; column: number; kind: string }[]) => errors.map((e) => `${e.file}:${e.line}:${e.column} ${e.kind}`);

const APP = `import { useState } from "react";
import { createRoot } from "react-dom/client";
import { rupees, type Item } from "./lib/money";

interface Props {
  item: Item;
}

function Row({ item }: Props) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{item.name}: {rupees(item.price * n)}</button>;
}

createRoot(document.getElementById("root")!).render(<Row item={{ name: "Chai", price: 12 }} />);
`;
const MONEY = `export type Item = { name: string; price: number };\nexport const rupees = (n: number): string => \`₹\${n}\`;\n`;
const project = { "index.html": "<div id=root></div>", "App.tsx": APP, "lib/money.ts": MONEY };
const files = Object.fromEntries(Object.entries(project).map(([k, v]) => [k.toLowerCase(), v]));

describe("the compiler", () => {
  it("is the one pinned, and has no way to the machine", () => {
    expect(ts.version).toBe("6.0.3");
    expect(ts.sys).toBeUndefined();
  });

  it("makes modules a browser runs, each import by its file's whole name", () => {
    const made = build(files);
    expect(made.errors).toEqual([]);
    const app = made.files["app.tsx"]!;
    expect(app).toContain(`from "react/jsx-runtime"`);
    expect(app).toContain(`import { rupees } from "./lib/money.ts"`);
    expect(app).not.toMatch(/interface|: Props|sourceMappingURL/);
    expect(made.files["lib/money.ts"]).toContain("export const rupees = (n) =>");
    expect(made.files["index.html"]).toBe(files["index.html"]);
    expect(check(files, types)).toEqual([]);
    expect(usesReact(made.files)).toBe(true);
    expect(usesReact({ "a.js": "const from = 'react'" })).toBe(false);
  });

  it("knows the learner's line of each line that came out", () => {
    const made = build(files);
    const out = made.files["app.tsx"]!.split("\n");
    const i = out.findIndex((l) => l.includes("useState(0)"));
    expect(made.lines["app.tsx"]![i]).toBe(10);
    expect(sourceLines("AAAA;;AAEA,QAAQ;AADR")).toEqual([1, 1, 3, 2]);
  });

  it("gives a type error by file, line and column, and still a page to run", () => {
    const wrong = { ...files, "app.tsx": APP.replace("price: 12", 'price: "12"') };
    expect(build(wrong).errors).toEqual([]);
    const errors = check(wrong, types);
    expect(at(errors)).toEqual(["app.tsx:14:80 type"]);
    expect(errorLines(errors)).toMatch(/^app\.tsx:14:80 {2}Type 'string' is not assignable to type 'number'/);
    // An import of a name that is not there is a type error too.
    expect(at(check({ "a.ts": `import { nope } from "./b";\nnope();`, "b.ts": "export const x = 1;" }, types))).toEqual(["a.ts:1:10 type"]);
  });

  it("stops at a syntax error, a missing file, a package that is not ours and a style sheet", () => {
    expect(at(build({ "a.tsx": "const a = <b>;\n" }).errors)[0]).toMatch(/^a\.tsx:1:\d+ build$/);
    const errors = build({ "a.ts": `import "./gone";\nimport x from "lodash";\nimport "./s.css";\nexport * from "../../etc/passwd";\nvoid import("./z");`, "s.css": "" }).errors;
    expect(at(errors)).toEqual(["a.ts:1:8 build", "a.ts:2:15 build", "a.ts:3:8 build", "a.ts:4:15 build", "a.ts:5:13 build"]);
    expect(errors[1]!.text).toContain(`no package "lodash"`);
    // What did not build comes back as it was.
    expect(build({ "a.ts": "let x: = 1" }).files).toEqual({ "a.ts": "let x: = 1" });
  });

  it("checks no types in .js and .jsx, and leaves a plain script alone", () => {
    const js = { "a.jsx": `import React from "react";\nexport const A = () => <p title={1 + "x" * 2}>x</p>;`, "b.js": `var x = "plain"`, "c.js": `import { A } from "./a";\nA();` };
    const made = build(js);
    expect(made.errors).toEqual([]);
    expect(check(js, types)).toEqual([]);
    expect(made.files["b.js"]).toBe(js["b.js"]);
    expect(made.files["c.js"]).toContain(`"./a.jsx"`);
  });

  it("does nothing to a project without TypeScript or JSX", () => {
    const plain = { "index.html": "", "app.js": `import "./x.js"; import y from "lodash"` };
    expect(build(plain)).toEqual({ files: plain, lines: {}, errors: [] });
  });

  it("finds an import's file as an editor would, and never above the project", () => {
    const all = { "a.ts": "", "lib/index.tsx": "", "lib/b.jsx": "", "c.ts": "" };
    expect([importedFile("lib/b.jsx", "../a", all), importedFile("a.ts", "./lib", all), importedFile("a.ts", "./c.js", all), importedFile("a.ts", "../a", all), importedFile("a.ts", "./toString", all)]).toEqual(["a.ts", "lib/index.tsx", "c.ts", null, null]);
  });

  it("reads no file but the project's and our declarations", () => {
    const text = `/// <reference path="/etc/passwd" />\n/// <reference types="node" />\nimport type { X } from "/etc/passwd";\nexport const a: X = 1;`;
    const errors = check({ "a.ts": text }, types);
    expect(errors.length).toBeGreaterThan(0);
    expect(errorLines(errors)).not.toContain("root:");
  });
});

describe("our React", () => {
  it("is one copy under four names, the version of the lock file", async () => {
    const modules = reactModules(json<ReactKit>("react.json"));
    expect(modules.map(([name]) => name)).toEqual(["#react", "react", "react-dom", "react-dom/client", "react/jsx-runtime"]);
    for (const [name, text] of modules) expect([name, text.length > 50, /\bfetch\(|process\.env/.test(text)]).toEqual([name, true, false]);
    expect(modules[1]![1]).toMatch(/useState/);
    const all = (await import(`data:text/javascript;base64,${Buffer.from(modules[0]![1]).toString("base64")}`)) as { React: { version: string }; Client: { createRoot: unknown } };
    expect(all.React.version).toBe("19.3.1");
    expect(typeof all.Client.createRoot).toBe("function");
  });
});
