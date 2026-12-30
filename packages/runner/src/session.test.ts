import { spawnSync } from "node:child_process";
import { mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { execute, type RunRequest, type RunResult, type Slot } from "./execute.js";

/**
 * The tests of a submission in one sandbox (session.ts). execute.test.ts holds every verdict to what a sandbox for each
 * test gives; here is what only a shared one could get wrong: what one test may leave for the next, or know of it, and a
 * driver under attack.
 */
const root = process.getuid?.() === 0;
const SLOTS = [["without root", null], ["in a slot", { uid: 61_400, gid: 61_400 }]] as const;
const slot: Slot = { uid: 61_401, gid: 61_401 };
let workRoot: string;
beforeAll(async () => void (workRoot = await mkdtemp(join(tmpdir(), "parikshaa-session-"))));

const LIMITS = { timeMs: 3000, memoryMb: 256 };
const python = (source: string, inputs: readonly string[], more: Partial<RunRequest> = {}): RunRequest => ({ language: "python", source, tests: inputs.map((input, i) => ({ id: `t${i + 1}`, input, expected: "" })), limits: LIMITS, fullOutput: true, ...more });
const tests = (r: RunResult) => (r.compiled ? r.tests : []);
const said = (r: RunResult) => tests(r).map((t) => t.stdout.trim());
/** All but what no two runs share: how long, how much memory, where a flood was cut, the run directory's name. */
const settled = (r: RunResult) => tests(r).map(({ timeMs: _t, memoryKb: _m, ...t }) => ({ ...t, stdout: t.status === "output_limit" ? "" : t.stdout, stderr: t.stderr.replaceAll(/run-\w+/g, "run-x") }));

const cases: Readonly<Record<string, { readonly source: string; readonly inputs: readonly string[]; readonly limits?: RunRequest["limits"] }>> = {
  "sums, and an input it never reads": { source: "import sys\nd = sys.stdin.read().split()\nprint(sum(map(int, d)))", inputs: ["1 2", "", "3\n4\n", "9".repeat(4000)] },
  "no newline at the end, a tab, a carriage return, nothing at all": { source: "import sys\nsys.stdout.write(sys.stdin.read())", inputs: ["a", "b\t\r\nc  \n\n", "", "x\n"] },
  "Hindi, long enough to come in many pieces": { source: "n = int(input())\nprint('नमस्ते दुनिया ' * n)\nprint('क' * n)", inputs: ["1", "9000", "3"] },
  "a million letters of three bytes: under the cap, counted as letters": { source: "print('क' * int(input()))", inputs: ["1000000", "5"] },
  "past the cap, then not": { source: "print('x' * int(input()))", inputs: ["1100000", "5", "1100000", "6"] },
  "bytes that are no text": { source: "import sys\nsys.stdout.buffer.write(bytes([255, 65, 0, 128, 10]))\nsys.stdin.read()", inputs: ["1", "2"] },
  "words on stderr": { source: "import sys\nprint(input())\nprint('note', file=sys.stderr)", inputs: ["1", "2"] },
  "an input of a megabyte, echoed": { source: "import sys\nsys.stdout.write(sys.stdin.read())", inputs: ["ab\n".repeat(300_000), "z"] },
  "ends before its input is read": { source: "print('done')", inputs: ["q".repeat(900_000), "1"] },
  "shuts its output and goes on": { source: "import os, time\nprint('all', flush=True)\nos.close(1)\nos.close(2)\ntime.sleep(0.2)", inputs: ["1", "2"] },
  "its own source changed, folders left, and the folder shut": { source: "import os\nprint(sorted(os.listdir('.')), len(open('main.py').read()))\nos.makedirs('a/b')\nopen('a/b/c', 'w').close()\nos.chmod('a', 0)\nopen('main.py', 'a').write('#more')\nos.chmod('.', 0o500)", inputs: ["1", "2", "3"] },
  "another ending each time": { source: "import os, sys, time\nhow = input()\nprint(how, flush=True)\nif how == 'raise': raise ValueError(how)\nif how == 'exit': sys.exit(3)\nif how == 'signal': os.abort()\nif how == 'loop':\n    while True: pass\nif how == 'sleep': time.sleep(60)\nif how == 'memory': x = bytearray(900 << 20)", inputs: ["fine", "raise", "exit", "fine", "signal", "loop", "fine", "sleep", "memory", "fine"], limits: { timeMs: 1000, memoryMb: 256 } },
};

for (const [where, at] of SLOTS)
  describe.skipIf(at !== null && !root)(`tests in one sandbox, ${where}`, () => {
    it.concurrent.each(Object.entries(cases).map(([name, c], i) => [name, c, i] as const))("give what a sandbox each gives: %s", async (_, { source, inputs, limits }, i) => {
      const own = at === null ? null : { uid: at.uid + 10 + i, gid: at.gid + 10 + i };
      const request = python(source, inputs, limits === undefined ? {} : { limits });
      const [one, each] = [await execute(request, { workRoot, slot: own }), await execute(request, { workRoot, slot: own, apart: true })];
      expect(settled(one)).toEqual(settled(each));
    }, 60_000);

    it("are in one, unless there is one test, a checker program, or it is told apart", async () => {
      // The first process of a namespace, or the meter: one for all of them, or one each. In a slot it is process 1 every
      // time, and what tells is the test's own number: the same in a namespace of its own, a new one each in a shared one.
      const source = `import os\nprint(os.${at === null ? "getppid" : "getpid"}())`;
      const shared = async (more: Partial<RunRequest>, apart = false) => {
        const kinds = new Set(said(await execute(python(source, ["a", "b", "c"], more), { workRoot, slot: at, apart }))).size;
        return at === null ? kinds === 1 : kinds === 3;
      };
      expect(await shared({})).toBe(true);
      expect(await shared({ stop: { afterFailures: 5 }, checker: { kind: "tokens" } })).toBe(true);
      expect(await shared({ checker: { kind: "custom", source: "" } })).toBe(false);
      expect(await shared({}, true)).toBe(false);
    }, 30_000);
  });

it.each(["execute", "session", "index", "main"])("the built %s.js can be read first: it and what it imports import each other", (name) => {
  const { stderr } = spawnSync(process.execPath, ["--input-type=module", "-e", `await import(${JSON.stringify(new URL(`../dist/${name}.js`, import.meta.url).href)})`], { encoding: "utf8", env: { PATH: process.env["PATH"] } });
  expect(stderr).not.toMatch(/ReferenceError|SyntaxError|ERR_MODULE/);
});

describe.runIf(root)("one test and the next of the same submission", () => {
  it("nothing a test started lives into the next, nor after the last", async () => {
    // Each test leaves a child behind, in a session of its own, that would write into the next one's folder.
    const source = "import os, sys, time\nprint(os.path.exists('late'))\nsys.stdout.flush()\nif os.fork() == 0:\n    os.setsid()\n    time.sleep(0.3)\n    open('late', 'w').close()\n    os._exit(0)\ntime.sleep(0.05)";
    expect(said(await execute(python(source, Array(8).fill("")), { workRoot, slot }))).toEqual(Array(8).fill("False"));
    expect(await readdir(workRoot)).toEqual([]);
  }, 20_000);

  it("a fork bomb in one test is gone by the next", async () => {
    const source = "import os\nif input() == 'bomb':\n    while True:\n        try: os.fork()\n        except OSError: pass\nprint(sum(p.isdigit() for p in os.listdir('/proc')))";
    const r = await execute(python(source, ["no", "bomb", "no"], { limits: { timeMs: 1000 } }), { workRoot, slot });
    expect(tests(r).map((t) => t.status)).toEqual(["wrong_answer", "time_limit", "wrong_answer"]);
    // Itself and the driver.
    expect(said(r).filter((_, i) => i !== 1)).toEqual(["2", "2"]);
  }, 30_000);

  it("a test finds no file, link, folder or shared memory of the one before, wherever it was left", async () => {
    const source = `
import ctypes, os
libc, found = ctypes.CDLL(None, use_errno=True), []
for place in ['.', '/tmp', '/var/tmp', '/dev/shm', '/run/lock']:
    try: found += [place + '/' + n for n in os.listdir(place) if n.startswith('mark')]
    except OSError: pass
for kind, get in (('shm', lambda f: libc.shmget(77, 64, f)), ('msg', lambda f: libc.msgget(77, f)), ('sem', lambda f: libc.semget(77, 1, f))):
    if get(0) >= 0: found.append(kind)
    get(0o1666)
print(found)
for place in ['.', '/tmp', '/var/tmp', '/dev/shm', '/run/lock']:
    for make in (lambda p: open(p, 'w').write('x'), lambda p: os.makedirs(p + 'dir/' + 'd/' * 40), lambda p: os.symlink('/etc/passwd', p + 'link'), lambda p: os.mkfifo(p + 'pipe')):
        try: make(place + '/mark')
        except OSError: pass
os.chmod('markdir', 0)
`;
    expect(said(await execute(python(source, ["", "", "", ""]), { workRoot, slot }))).toEqual(["[]", "[]", "[]", "[]"]);
  }, 30_000);

  it.each([true, false])("a program cannot write to itself through mapped memory, which leaves no change time (apart: %s)", async (apart) => {
    const source = "#AAAAAAAA\nimport mmap\nwith open('main.py', 'r+b') as f:\n    m = mmap.mmap(f.fileno(), 0)\n    print(bytes(m[1:9]).decode())\n    m[1:9] = b'BBBBBBBB'";
    expect(said(await execute(python(source, ["", "", ""]), { workRoot, slot, apart }))).toEqual(Array(3).fill("AAAAAAAA"));
  }, 30_000);

  it("folders too deep for a path to name end the sandbox, not the judging", async () => {
    const source = "import os\nprint(os.listdir('.'))\nfor _ in range(3000):\n    os.mkdir('d' * 200)\n    os.chdir('d' * 200)";
    expect(said(await execute(python(source, ["", "", ""]), { workRoot, slot }))).toEqual(Array(3).fill("['main.py']"));
  }, 60_000);

  it("a compiled program that takes itself away is back for the next test", async () => {
    const source = '#include <cstdio>\n#include <unistd.h>\n#include <sys/stat.h>\nint main(){int a;if(scanf("%d",&a)==1)printf("%d\\n",a*2);fflush(stdout);unlink("main");mkdir("main",0700);}\n';
    const r = await execute({ language: "cpp", source, tests: ["1", "2", "3"].map((input) => ({ id: input, input, expected: String(+input * 2) })), limits: LIMITS }, { workRoot, slot });
    expect(tests(r).map((t) => t.status)).toEqual(["passed", "passed", "passed"]);
  }, 30_000);
});

describe.runIf(root)("the driver, attacked by the program it runs", () => {
  /** What a test prints of every process it can look into: their memory, descriptors and words. */
  const LOOK = `
import ctypes, os, re, sys
mine, seen = input(), []
libc = ctypes.CDLL(None, use_errno=True)
for pid in [int(p) for p in os.listdir('/proc') if p.isdigit() and int(p) != os.getpid()]:
    for what in ('mem', 'environ', 'cmdline', 'maps', 'fd/0', 'fd/3', 'auxv'):
        try:
            fd = os.open('/proc/%d/%s' % (pid, what), os.O_RDONLY | os.O_NONBLOCK)
        except OSError: continue
        if what in ('mem', 'fd/0', 'fd/3'): seen.append(what)
        else:
            try:
                if b'SECRET' in os.read(fd, 1 << 20): seen.append(what + ' says it')
            except OSError: pass
    if libc.ptrace(16, pid, 0, 0) == 0: seen.append('traced')
    fd = libc.syscall(434, pid, 0)
    if fd >= 0 and libc.syscall(438, fd, 3, 0) >= 0: seen.append('took its descriptor')
print(seen)
`;
  it("keeps its memory and descriptors to itself, and no input of a later test is there to be found", async () => {
    expect(said(await execute(python(LOOK, ["one", "SECRET two", "SECRET three"]), { workRoot, slot }))).toEqual(["[]", "[]", "[]"]);
  }, 30_000);

  it.each(["STOP", "KILL", "TERM", "INT", "CHLD", "SEGV", "ABRT", "USR1"])("SIG%s to every process changes no verdict of an honest test", async (signal) => {
    const source = `import os, signal, sys\nn = input()\nif n == '2':\n    for p in os.listdir('/proc'):\n        if p.isdigit() and int(p) != os.getpid():\n            try: os.kill(int(p), signal.SIG${signal})\n            except OSError: pass\nprint(int(n) * 2)`;
    const request: RunRequest = { language: "python", source, tests: ["1", "2", "3", "4"].map((input) => ({ id: input, input, expected: String(+input * 2) })), limits: { timeMs: 1000 } };
    const [one, each] = [await execute(request, { workRoot, slot }), await execute(request, { workRoot, slot, apart: true })];
    expect(tests(one).map((t) => t.status)).toEqual(tests(each).map((t) => t.status));
    // The test that did it may have got its own words out first, or not.
    const honest = (r: RunResult) => settled(r).filter((_, i) => i !== 1);
    expect(honest(one)).toEqual(honest(each));
    expect(honest(one).map((t) => t.status)).toEqual(["passed", "passed", "passed"]);
  }, 60_000);

  it("a program that stops the driver and runs on past its time is late, though it ends well and is let go on first", async () => {
    // Where the kernel does not let it (process 1, on Linux), it is late as any other.
    const source = "import os, signal, time\nn = input()\nif n == '2':\n    try: os.kill(1, signal.SIGSTOP)\n    except OSError: pass\n    time.sleep(1.8)\n    os.kill(1, signal.SIGCONT)\nprint('ok')";
    const r = await execute({ language: "python", source, tests: ["1", "2", "3"].map((input) => ({ id: input, input, expected: "ok" })), limits: { timeMs: 1000 } }, { workRoot, slot });
    expect(tests(r).map((t) => t.status)).toEqual(["passed", "time_limit", "passed"]);
  }, 30_000);

  it("its limits and its share of the processor are not the program's to change; the program's own are", async () => {
    const source = `
import ctypes, os, resource
libc, took = ctypes.CDLL(None, use_errno=True), []
def tries(name, call):
    try: call()
    except (OSError, ValueError): return
    took.append(name)
low = os.sched_param(0)
tries('limit', lambda: resource.prlimit(1, resource.RLIMIT_CPU, (1, 1)))
tries('idle', lambda: os.sched_setscheduler(1, os.SCHED_IDLE, low))
tries('param', lambda: os.sched_setparam(1, low))
tries('processors', lambda: os.sched_setaffinity(1, {0}))
for name, which, who in (('process', os.PRIO_PROCESS, 1), ('group', os.PRIO_PGRP, 0), ('user', os.PRIO_USER, 0), ('user by number', os.PRIO_USER, os.getuid())):
    tries('priority of the ' + name, lambda: os.setpriority(which, who, 10))
for which, who in ((1, 1), (2, 0), (3, 0), (3, os.getuid())):
    if libc.syscall({'x86_64': 251, 'aarch64': 30}[os.uname().machine], which, who, 3 << 13) == 0: took.append('io %d' % which)
print(took)
os.nice(1); os.setpriority(os.PRIO_PROCESS, os.getpid(), 3); os.sched_setaffinity(0, os.sched_getaffinity(0)); resource.setrlimit(resource.RLIMIT_CPU, (2, 2)); resource.prlimit(os.getpid(), resource.RLIMIT_CPU, (1, 1))
print('its own')
`;
    expect(said(await execute(python(source, ["", ""]), { workRoot, slot }))).toEqual(["[]\nits own", "[]\nits own"]);
  }, 30_000);

  it("a flood of bytes that are no letters is stopped at the cap, as one of letters is", async () => {
    const source = "import os\nif input() == 'flood':\n    while True: os.write(1, b'\\x80' * 65536)\nprint('ok')";
    const r = await execute(python(source, ["no", "flood", "no"]), { workRoot, slot });
    expect(tests(r).map((t) => t.status)).toEqual(["wrong_answer", "output_limit", "wrong_answer"]);
    expect(tests(r)[1]!.stdout.length).toBeLessThan(4 << 20);
  }, 30_000);

  it("a report the program writes itself is not taken", async () => {
    const source = "import os\nfor fd in range(3, 20):\n    try: os.write(fd, b'{\"late\":false,\"full\":false,\"ran\":1,\"out\":2,\"err\":0,\"held\":1,\"cpu\":1,\"signal\":0,\"code\":0}\\nok')\n    except OSError: pass\nprint('no')";
    const r = await execute({ language: "python", source, tests: ["1", "2", "3"].map((id) => ({ id, input: "", expected: "ok" })), limits: LIMITS }, { workRoot, slot });
    expect(tests(r).map((t) => [t.status, t.stdout])).toEqual(Array(3).fill(["wrong_answer", "no\n"]));
  }, 30_000);
});
