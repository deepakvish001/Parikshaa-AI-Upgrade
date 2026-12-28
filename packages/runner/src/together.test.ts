import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { execute, framesOf, type RunRequest, type RunResult, type Slot } from "./execute.js";

/**
 * `together`: the tests of a producing run in one sandbox (TOGETHER). What it gives is held to what a sandbox each
 * gives, for programs that behave and for those that do not: the content import stores these outputs.
 */
const root = process.getuid?.() === 0;
let workRoot: string;
beforeAll(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "parikshaa-together-"));
});
afterAll(() => rm(workRoot, { recursive: true, force: true }));

/** All but what no two runs share: how long, how much memory, where a flood of output was cut, and the run directory's name in a traceback. */
const settled = (r: RunResult) => (r.compiled ? r.tests.map(({ timeMs: _t, memoryKb: _m, ...t }) => ({ ...t, ...(t.status === "output_limit" ? { stdout: t.stdout.slice(0, 1_000_000) } : {}), stderr: t.stderr.replaceAll(/run-\w+/g, "run-x") })) : r);

const LIMITS = { timeMs: 1500, memoryMb: 256 };
const cases: Readonly<Record<string, { readonly source: string; readonly inputs: readonly string[] }>> = {
  "sums, and an input it never reads": { source: "import sys\nd = sys.stdin.read().split()\nprint(sum(map(int, d)))", inputs: ["1 2", "", "3\n4\n", "9".repeat(200_000)] },
  "no newline at the end, a tab, a carriage return, nothing at all": { source: "import sys\nsys.stdout.write(sys.stdin.read())", inputs: ["a", "b\t\r\nc  \n\n", "", "x\n"] },
  "Hindi, long enough to come in many pieces": { source: "n = int(input())\nprint('नमस्ते दुनिया ' * n)\nprint('क' * n)", inputs: ["1", "9000", "3"] },
  "bytes that are no text": { source: "import sys\nsys.stdout.buffer.write(bytes([255, 65, 0, 128, 10]))\nsys.stdin.read()", inputs: ["1", "2"] },
  "words on stderr": { source: "import sys\nprint(input())\nprint('note', file=sys.stderr)", inputs: ["1", "2"] },
  "an input of a megabyte echoed": { source: "import sys\nsys.stdout.write(sys.stdin.read())", inputs: ["ab\n".repeat(300_000), "z"] },
  "ends before its input is read": { source: "print('done')", inputs: ["q".repeat(900_000), "1"] },
  "its own source changed, folders left, and the folder shut": { source: "import os\nprint(sorted(os.listdir('.')), len(open('main.py').read()))\nos.makedirs('a/b')\nopen('a/b/c', 'w').close()\nos.chmod('a', 0)\nopen('main.py', 'a').write('#more')\nos.chmod('.', 0o500)", inputs: ["1", "2", "3"] },
  "a file left for the next test": { source: "import os\nprint(os.path.exists('left'))\nopen('left', 'w').close()", inputs: ["1", "2", "3"] },
  "what only the process knows: its own names, a clean start": { source: "import sys\nprint(len(sys.argv), sys.argv[0], __name__, 'json' in sys.modules, sys.flags.isolated, sys.dont_write_bytecode)", inputs: ["", ""] },
  "a crash in the middle": { source: "n = int(input())\nprint(10 // n)", inputs: ["5", "2", "0", "1"] },
  "an exit code in the middle": { source: "import sys\nn = int(input())\nprint(n)\nsys.exit(3 if n == 2 else 0)", inputs: ["1", "2", "3"] },
  "a test that never ends": { source: "n = int(input())\nwhile n == 2: pass\nprint(n)", inputs: ["1", "2", "3"] },
  "past the output cap": { source: "n = int(input())\nprint('x' * n)", inputs: ["5", "2000000", "6"] },
  "past the memory": { source: "n = int(input())\nprint(len(bytearray(n)))", inputs: ["5", "900000000", "6"] },
  "killed by a signal": { source: "import os\nn = int(input())\nprint(n, flush=True)\nif n == 2: os.kill(os.getpid(), 11)", inputs: ["1", "2", "3"] },
  "does not parse": { source: "print(", inputs: ["1", "2"] },
};

async function both(slot: Slot | null, source: string, inputs: readonly string[]) {
  const request: RunRequest = { language: "python", source, tests: inputs.map((input, i) => ({ id: `t${i + 1}`, input, expected: "" })), limits: LIMITS, fullOutput: true };
  return { each: settled(await execute(request, { workRoot, slot })), one: settled(await execute({ ...request, together: true }, { workRoot, slot })) };
}

describe("tests run together", () => {
  for (const [where, slot] of [["without root", null], ["in a slot", { uid: 61_400, gid: 61_400 }]] as const) {
    describe.skipIf(slot !== null && !root)(where, () => {
      it.each(Object.entries(cases))("gives what a sandbox each gives: %s", async (_, { source, inputs }) => {
        const { each, one } = await both(slot, source, inputs);
        expect(one).toEqual(each);
      }, 40_000);
    });
  }

  it.runIf(root)("keeps nothing a test started from the next, nor after the last", async () => {
    // Each test leaves a child behind that would write into the next one's folder.
    const source = "import os, sys, time\nprint(os.path.exists('late'))\nsys.stdout.flush()\nif os.fork() == 0:\n    os.setsid()\n    time.sleep(0.3)\n    open('late', 'w').close()\n    os._exit(0)\ntime.sleep(0.05)";
    const request: RunRequest = { language: "python", source, tests: ["1", "2", "3", "4", "5", "6", "7", "8"].map((id) => ({ id, input: "", expected: "" })), limits: LIMITS, fullOutput: true, together: true };
    const r = await execute(request, { workRoot, slot: { uid: 61_401, gid: 61_401 } });
    expect(r.compiled && r.tests.map((t) => t.stdout)).toEqual(Array(8).fill("False\n"));
    expect(await readdir(workRoot)).toEqual([]);
  }, 20_000);

  it.each([["without root", null], ["in a slot", { uid: 61_402, gid: 61_402 }]] as const)("is only for a producing run, %s: a checker, a stop rule or a cut output keeps a sandbox each", async (_, slot) => {
    if (slot !== null && !root) return;
    // The first process of a namespace, or the meter: one for all of them, or one each. In a slot it is process 1 every
    // time, and what tells is the test's own number: 2 in a namespace of its own, a new one each in a shared one.
    const source = `import os\nprint(os.${slot === null ? "getppid" : "getpid"}())`;
    const base: RunRequest = { language: "python", source, tests: ["a", "b", "c"].map((id) => ({ id, input: "", expected: "" })), limits: LIMITS, together: true };
    const shared = async (more: Partial<RunRequest>) => {
      const r = await execute({ ...base, ...more }, { workRoot, slot });
      const kinds = new Set(r.compiled ? r.tests.map((t) => t.stdout) : []).size;
      return slot === null ? kinds === 1 : kinds === 3;
    };
    expect(await shared({ fullOutput: true })).toBe(true);
    expect(await shared({})).toBe(false);
    expect(await shared({ fullOutput: true, checker: { kind: "tokens" } })).toBe(false);
    expect(await shared({ fullOutput: true, stop: { afterFailures: 5 } })).toBe(false);
    expect(await shared({ fullOutput: true, together: false })).toBe(false);
  }, 20_000);

  it("takes no report that is not whole and in order", () => {
    const frame = (at: number, out: string, err = "") => Buffer.from(`${at} ${Buffer.byteLength(out)} ${Buffer.byteLength(err)} 900 12\n${out}${err}`);
    expect(framesOf(Buffer.concat([frame(0, "एक\n"), frame(1, "", "e")]), 2).map((f) => [f.stdout, f.stderr])).toEqual([["एक\n", ""], ["", "e"]]);
    expect(framesOf(Buffer.alloc(0), 2)).toEqual([]);
    for (const bad of [Buffer.concat([frame(0, "a"), frame(2, "b")]), frame(1, "a"), Buffer.concat([frame(0, "a"), frame(1, "b"), frame(2, "c")]), frame(0, "abc").subarray(0, -1), Buffer.from("junk\n"), Buffer.concat([frame(0, "a"), Buffer.from("x")])]) expect(framesOf(bad, 2)).toEqual([]);
  });
});
