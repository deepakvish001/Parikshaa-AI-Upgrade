#!/usr/bin/env node
/**
 * Are the labs' own answers right in the browser's Python too? (docs/content/LAB.md)
 *
 *   node scripts/labs-in-browser.mjs [content/labs/<lab> …]      every lab, unless some are named
 *
 * A learner's notebook runs on the browser's pandas (the kit of Labs, scripts/fetch-python-kit.mjs), their checks on the
 * judge's. Each answer is made on both, here, and held as a learner's own would be: a lab whose answer one of the two
 * reads another way fails. The judge is this machine's python3, with the judge's pandas (.github/actions/e2e-setup).
 *
 * It runs our own labs without a sandbox, as the browser tests do: never one that came from somebody else.
 */
import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const { labGate, labRuns, LAB_RUN, labTests } = await import(join(ROOT, "packages/api/dist/content-lab.js"));
const { holdLab, labAnswerCells } = await import(join(ROOT, "packages/core/dist/index.js"));
const { execute } = await import(join(ROOT, "packages/runner/dist/index.js"));

const LABS = join(ROOT, "content/labs");
const folders = process.argv.length > 2 ? process.argv.slice(2).map((p) => resolve(p)) : readdirSync(LABS, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => join(LABS, d.name));
const itemOf = (folder) => {
  const fill = (v) => (v === null || typeof v !== "object" ? v : Array.isArray(v) ? v.map(fill) : typeof v.$file === "string" ? readFileSync(join(folder, v.$file), "utf8") : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)])));
  return fill(JSON.parse(readFileSync(join(folder, "item.json"), "utf8")));
};

/** The kit as the site serves it. Its loader is a script, which Node takes for a module there: it is copied under another name. */
async function browser(work) {
  const { version } = JSON.parse(readFileSync(join(ROOT, "packages/web/src/learn/notebook/python-kit.json"), "utf8"));
  const kit = join(ROOT, "packages/web/public/python", version);
  for (const name of readdirSync(kit)) symlinkSync(join(kit, name), join(work, name));
  copyFileSync(join(kit, "pyodide.js"), join(work, "pyodide.cjs"));
  const { loadPyodide } = createRequire(import.meta.url)(join(work, "pyodide.cjs"));
  const python = await loadPyodide({ indexURL: `${work}/`, packageBaseUrl: `${work}/` });
  await python.loadPackage(["pandas", "scikit-learn"], { messageCallback() {} });
  // The driver as the judge has it, but for its last word: it hands over what it would write, and does not end Python.
  const parts = [["    real = os.dup(1)\n    away = os.open(os.devnull, os.O_WRONLY)\n    os.dup2(away, 1)\n", "    real = 1\n"], ["os.write(real, data)", "say(data)"], ["    os._exit(0)\n", ""]];
  const source = parts.reduce((s, [from, to]) => {
    if (s.split(from).length !== 2) throw new Error(`The lab driver has changed: ${JSON.stringify(from)} is not in it once.`);
    return s.replace(from, to);
  }, LAB_RUN.source);
  python.globals.set("driver", source);
  const run = python.runPython(`
import io, sys
kept = sys.stdin, sys.stdout, sys.stderr
def run(given):
    said = []
    sys.stdin = io.StringIO(given)
    try:
        exec(compile(driver, "driver", "exec"), {"__name__": "driver", "say": lambda data: said.append(bytes(data)) or len(data)})
    finally:
        sys.stdin, sys.stdout, sys.stderr = kept
    return b"".join(said).decode()
run`);
  return { all: async (request) => ({ compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: "passed", stdout: run(t.input) })) }) };
}

const work = mkdtempSync(join(tmpdir(), "labs-in-browser-"));
const kit = mkdtempSync(join(tmpdir(), "labs-python-kit-"));
let failed = 0;
try {
  const judge = { all: (request) => execute(request, { workRoot: work, slot: null }) };
  const pandas = await judge.all({ language: "python", source: "import numpy, pandas\nprint(pandas.__version__)", tests: [{ id: "pandas", input: "", expected: "" }], limits: { timeMs: 10_000, memoryMb: 768 } });
  if (!pandas.compiled || !/^\d/.test(pandas.tests[0].stdout)) throw new Error("This machine's python3 has no pandas that a run on the judge can import: install it for every user (.github/actions/e2e-setup).");
  const there = await browser(kit);
  for (const folder of folders) {
    const item = itemOf(folder);
    const problems = [];
    // On the judge what each activity is held to; in the browser the same gate: every answer is made, each number is right.
    const [ours] = await Promise.all([labGate(item, judge, problems, "produce"), labGate(item, there, problems, "produce")]);
    if (ours !== null)
      for (const a of item.activities) {
        if (a.kind !== "variable") continue;
        const cells = labAnswerCells(item, a.id, a.solution);
        const held = holdLab(item, a, cells, labRuns(await there.all({ ...LAB_RUN, tests: labTests(item, cells, a.name) })), ours[a.id]);
        if (!held.right) problems.push({ gate: "browser", message: `activities ${a.id}: ${held.say?.en ?? "not the same as on the judge"}` });
      }
    if (problems.length > 0) failed++;
    console.log(`${problems.length === 0 ? "PASS" : "FAIL"} ${item.slug}`);
    for (const p of problems) console.log(`  ${p.gate}: ${p.message}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
  rmSync(kit, { recursive: true, force: true });
}
console.log(`${folders.length - failed} of ${folders.length} labs give the same answers in the browser's Python`);
process.exit(failed === 0 ? 0 : 1);
