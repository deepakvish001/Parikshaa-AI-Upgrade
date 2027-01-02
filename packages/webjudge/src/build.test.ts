import { spawnSync } from "node:child_process";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { encodeWebFiles, type WebCheck, type WebFiles, type WebStep } from "@parikshaa/core";
// The built judge: its compiler is a program of its own, started by path.
import { chromiumPath, webJudge } from "../dist/index.js";

/** TypeScript and React on the web judge: built in the sandbox, then judged as any page (docs/learn/WEB-STUDIO.md, "Part two"). */
const chromium = (() => {
  try {
    return chromiumPath();
  } catch {
    return null;
  }
})();
if (chromium === null && process.env["REQUIRE_CHROMIUM"] === "1") throw new Error("No Chromium for the web judge's tests");
const slot = process.getuid?.() === 0 ? { uid: 66000 + (process.pid % 900), gid: 66000 + (process.pid % 900) } : null;
let workRoot = "";
beforeAll(async () => void (workRoot = await mkdtemp(join(tmpdir(), "webbuild-"))));
afterAll(() => rm(workRoot, { recursive: true, force: true }));

const check = (...steps: WebStep[]): WebCheck => ({ title: { en: "c", hg: "c" }, steps });
const judge = (files: WebFiles, ...checks: WebCheck[]) =>
  webJudge(() => chromium!)({ language: "web", source: encodeWebFiles(files), tests: checks.map((c, i) => ({ id: `c${i}`, input: JSON.stringify(c), expected: "" })) }, { workRoot, slot });
const page = (src: string) => `<!doctype html><html lang="en"><head><title>T</title></head><body><div id="root"></div><script type="module" src="${src}"></script></body></html>`;

describe.skipIf(chromium === null)("a project the judge builds", { timeout: 60_000 }, () => {
  it("runs React from our own build: state, effects, events and a list", async () => {
    const files = {
      "index.html": page("main.tsx"),
      "main.tsx": `import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport Tea from "./tea";\ncreateRoot(document.getElementById("root")!).render(<StrictMode><Tea price={12} /></StrictMode>);`,
      "tea.tsx": `import { useEffect, useState } from "react";
export default function Tea({ price }: { price: number }) {
  const [cups, setCups] = useState<number[]>([]);
  const [name, setName] = useState("");
  useEffect(() => { document.title = \`\${cups.length} cups\`; }, [cups]);
  return <main><label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
    <button onClick={() => setCups([...cups, price])}>Add</button><ul>{cups.map((c, i) => <li key={i}>{name} ₹{c}</li>)}</ul></main>;
}`,
    };
    const got = await judge(
      files,
      check({ do: "type", on: { label: "Name" }, text: "Asha" }, { do: "click", on: { role: "button" } }, { do: "click", on: { role: "button" } }, { expect: "texts", on: { css: "li" }, are: ["Asha ₹12", "Asha ₹12"] }, { expect: "noErrors" }),
    );
    expect(got).toMatchObject({ compiled: true, tests: [{ status: "passed", stdout: "" }] });
  });

  it("answers a type error as a build that failed, with its place, and starts no check", async () => {
    const got = await judge({ "index.html": page("a.ts"), "a.ts": `const n: number = 1;\nconst s: string = n;\n` }, check({ expect: "fits" }));
    expect(got).toEqual({ compiled: false, compileOutput: "a.ts:2:7  Type 'number' is not assignable to type 'string'." });
  });

  it("names a run-time error by the learner's own line", async () => {
    const got = await judge({ "index.html": page("a.ts"), "a.ts": `interface A {\n  a: number;\n}\nconst x = {} as { a: A };\n\nconsole.log(x.a.a);\n` }, check({ expect: "noErrors" }));
    expect(got.compiled && got.tests[0]!.stdout).toContain("(a.ts:6)");
  });

  it("shows no trace of our modules to a check, and a page may not reach outside for one", async () => {
    const files = { "index.html": page("a.jsx"), "a.jsx": `import { createRoot } from "react-dom/client";\nconst out = [];\nfor (const u of ["https://esm.sh/react", "/~kit/9.js"]) await import(u).then(() => out.push("open"), () => out.push("blocked"));\ncreateRoot(document.getElementById("root")).render(<p>{out.join()}</p>);` };
    expect(await judge(files, check({ expect: "text", on: { css: "p" }, is: "blocked,blocked" }))).toMatchObject({ tests: [{ status: "passed" }] });
  });

  describe("a project hostile to the compiler", () => {
    it("is stopped when its types never end, and leaves nothing behind", async () => {
      const spin = `type Grow<T extends unknown[], N> = T["length"] extends N ? T : Grow<[...T, 0], N>;\n${Array.from({ length: 400 }, (_, i) => `type A${i} = Grow<[], ${900 + i}>; type P${i} = { [K in keyof A${i}]: A${i}[K] }; const v${i}: P${i} = 0 as never as A${i};`).join("\n")}`;
      const began = Date.now();
      const got = await judge({ "index.html": page("a.ts"), "a.ts": spin }, check({ expect: "fits" }));
      expect(got.compiled).toBe(false);
      expect(Date.now() - began).toBeLessThan(30_000);
      expect(await readdir(workRoot)).toEqual([]);
    });

    // As in its container, where the judge is the first process and nobody takes away what an ended parent leaves.
    it.runIf(slot !== null)("is stopped when it says too much, and the slot is free again at once", async () => {
      // The name is written twice a member: some 12 MB from a file of 40 KB.
      const files = { "index.html": page("a.ts"), "a.ts": `enum ${"N".repeat(2_000)} { ${Array.from({ length: 3_000 }, (_, i) => `a${i}`).join(", ")} }\nexport {};\n` };
      const script = `import { buildProject } from ${JSON.stringify(new URL("../dist/build.js", import.meta.url).href)};
        const made = await buildProject(${JSON.stringify(files)}, ${JSON.stringify({ workRoot, slot })}).catch((e) => ({ thrown: String(e) }));
        process.stdout.write(JSON.stringify([process.pid, made]));`;
      const { stdout, stderr } = spawnSync("unshare", ["--pid", "--fork", "--mount-proc", process.execPath, "--input-type=module", "-e", script], { encoding: "utf8", timeout: 50_000 });
      expect(JSON.parse(stdout || JSON.stringify(stderr))).toEqual([1, { errors: expect.stringContaining("too long to build") }]);
      expect(await readdir(workRoot)).toEqual([]);
    });

    it("finds no file of the machine, by a reference, an import or a type", async () => {
      const got = await judge({ "index.html": page("a.ts"), "a.ts": `/// <reference path="/etc/passwd" />\nimport x from "/etc/passwd";\nimport y from "../../../../etc/passwd";\nconsole.log(x, y);` }, check({ expect: "fits" }));
      expect(got).toMatchObject({ compiled: false });
      expect(JSON.stringify(got)).not.toContain("root:");
      expect(JSON.stringify(got)).toContain("There is no file");
    });
  });
});
