import { spawnSync } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { execute, underFilter, type RunRequest, type SandboxOptions } from "./execute.js";
import { normalise } from "./judge.js";

/**
 * These run real compilers and real hostile programs. The isolation cases need
 * root, to drop to a slot uid and enter fresh namespaces; CI runs this suite
 * under sudo for that reason. Without root they are reported as skipped, never
 * silently passed.
 */

const isRoot = process.getuid?.() === 0;
let options: SandboxOptions;

beforeAll(async () => {
  options = { workRoot: await mkdtemp(join(tmpdir(), "runner-test-")), slot: isRoot ? { uid: 61001, gid: 61001 } : null };
});

const sumTests = [
  { id: "t1", input: "2 3\n", expected: "5\n" },
  { id: "t2", input: "10 -4\n", expected: "6" },
];

const run = (language: RunRequest["language"], source: string, tests = sumTests, limits?: RunRequest["limits"]) =>
  execute({ language, source, tests, ...(limits === undefined ? {} : { limits }) }, options);

const statuses = (result: Awaited<ReturnType<typeof run>>) =>
  result.compiled ? result.tests.map((t) => t.status) : ["compile_error"];

describe("every language", () => {
  // SQL reads tables, not numbers: it has its own cases below.
  const solutions: Record<Exclude<RunRequest["language"], "sql">, string> = {
    python: "a, b = map(int, input().split())\nprint(a + b)\n",
    javascript: "const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(a + b);\n",
    c: '#include <stdio.h>\nint main(void){long a,b;scanf("%ld %ld",&a,&b);printf("%ld\\n",a+b);return 0;}\n',
    cpp: "#include <iostream>\nint main(){long a,b;std::cin>>a>>b;std::cout<<a+b<<\"\\n\";}\n",
    java: "import java.util.*;\npublic class Main{public static void main(String[] x){Scanner s=new Scanner(System.in);System.out.println(s.nextLong()+s.nextLong());}}\n",
  };

  for (const [language, source] of Object.entries(solutions)) {
    it(`builds and runs ${language}`, async () => {
      expect(statuses(await run(language as RunRequest["language"], source))).toEqual(["passed", "passed"]);
    }, 30_000);
  }
});

describe("SQL", () => {
  const tables =
    "CREATE TABLE employee (id INTEGER, name TEXT, salary INTEGER, manager INTEGER);\n" +
    "INSERT INTO employee VALUES (1, 'Asha', 90000, NULL), (2, 'Ravi', 60000, 1), (3, 'Meena', 75000, 1);\n";
  const sql = (source: string, expected: string, checker?: RunRequest["checker"]) =>
    execute({ language: "sql", source, tests: [{ id: "t", input: tables, expected }], ...(checker === undefined ? {} : { checker }) }, options);

  it("prints a query's rows, a tab between columns and NULL as NULL", async () => {
    expect(statuses(await sql("SELECT name, manager FROM employee ORDER BY id;", "Asha\tNULL\nRavi\t1\nMeena\t1\n"))).toEqual(["passed"]);
  });

  it("judges rows in any order with the unordered checker, and in order without it", async () => {
    const query = "-- highest paid first\nSELECT name FROM employee WHERE salary > 70000 ORDER BY salary DESC;";
    expect(statuses(await sql(query, "Meena\nAsha\n"))).toEqual(["wrong_answer"]);
    expect(statuses(await sql(query, "Meena\nAsha\n", { kind: "unordered" }))).toEqual(["passed"]);
  });

  it("runs several statements and prints the last rows, as for a CTE after a temporary table", async () => {
    const source = "CREATE TEMP TABLE rich AS SELECT * FROM employee WHERE salary >= 75000;\nWITH n AS (SELECT count(*) AS c FROM rich) SELECT c FROM n;";
    expect(statuses(await sql(source, "2\n"))).toEqual(["passed"]);
  });

  it("reports a mistake in the query as a runtime error, with SQLite's message", async () => {
    const result = await sql("SELECT nme FROM employee;", "");
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]!.status).toBe("runtime_error");
    expect(result.tests[0]!.stderr).toContain("no such column: nme");
  });

  it("may not attach a file", async () => {
    const result = await sql("ATTACH DATABASE 'x.db' AS x;\nSELECT 1;", "1\n");
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]!.status).toBe("runtime_error");
    expect(result.tests[0]!.stderr).toContain("not authorized");
  });
});

describe("whole output", () => {
  const big = "print('x' * 9000)\n";
  const tests = [{ id: "t", input: "", expected: "" }];

  it("cuts standard output to a report's few kilobytes by default", async () => {
    const result = await execute({ language: "python", source: big, tests }, options);
    if (!result.compiled) throw new Error("did not compile");
    expect(result.tests[0]!.stdout.length).toBeLessThan(9000);
  });

  it("keeps all of it when asked, for a content upload's gates", async () => {
    const result = await execute({ language: "python", source: big, tests, fullOutput: true }, options);
    if (!result.compiled) throw new Error("did not compile");
    expect(result.tests[0]!.stdout).toBe(`${"x".repeat(9000)}\n`);
  });
});

describe("judging", () => {
  it("tells a wrong answer from a right one", async () => {
    expect(statuses(await run("python", "print(0)"))).toEqual(["wrong_answer", "wrong_answer"]);
  });

  it("forgives line endings and trailing space, not content", () => {
    expect(normalise("5 \r\n6\n\n")).toBe(normalise("5\n6"));
    expect(normalise("5 6")).not.toBe(normalise("56"));
  });

  it("reports a compile error with the compiler's own words", async () => {
    const result = await run("cpp", "int main( { return 0; }");
    expect(result.compiled).toBe(false);
    if (!result.compiled) expect(result.compileOutput).toMatch(/error/);
  }, 30_000);

  it("reports a crash as a runtime error, with its stderr", async () => {
    const result = await run("python", "raise ValueError('boom')", [{ id: "t", input: "", expected: "" }]);
    expect(statuses(result)).toEqual(["runtime_error"]);
    if (result.compiled) expect(result.tests[0]?.stderr).toMatch(/boom/);
  });
});

describe("measuring", () => {
  const one = [{ id: "t", input: "", expected: "" }];

  it("reports each test's time and peak memory", async () => {
    const result = await run("python", "x = bytearray(40 * 1024 * 1024)\nprint(len(x))", [{ id: "t", input: "", expected: String(40 * 1024 * 1024) }]);
    if (!result.compiled) throw new Error("expected to run");
    const [test] = result.tests;
    expect(test!.status).toBe("passed");
    // At least the 40 MB it asked for, and nowhere near the limit.
    expect(test!.memoryKb).toBeGreaterThan(40 * 1024);
    expect(test!.memoryKb).toBeLessThan(200 * 1024);
    expect(test!.timeMs).toBeGreaterThanOrEqual(0);
  });

  it("does not hand the meter's descriptor to the program", async () => {
    const result = await run("python", "import os\ntry:\n    os.write(3, b'x'); print('open')\nexcept OSError: print('closed')", one);
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]!.stdout.trim()).toBe("closed");
  });
});

describe("checkers", () => {
  const withChecker = (source: string, tests: RunRequest["tests"], checker: RunRequest["checker"]) =>
    execute({ language: "python", source, tests, ...(checker === undefined ? {} : { checker }) }, options);

  it("accepts a float within tolerance", async () => {
    const tests = [{ id: "t", input: "", expected: "0.3333333333\n" }];
    const printed = "print(1 / 3)";
    expect(statuses(await withChecker(printed, tests, undefined))).toEqual(["wrong_answer"]);
    expect(statuses(await withChecker(printed, tests, { kind: "numbers", tolerance: 1e-6 }))).toEqual(["passed"]);
  });

  it("accepts lines in any order when the question says so", async () => {
    const tests = [{ id: "t", input: "", expected: "a\nb\nc\n" }];
    expect(statuses(await withChecker("print('c'); print('a'); print('b')", tests, { kind: "unordered" }))).toEqual(["passed"]);
    expect(statuses(await withChecker("print('c'); print('a')", tests, { kind: "unordered" }))).toEqual(["wrong_answer"]);
  });

  it("runs a question's own checker, and passes on its reason", async () => {
    // Any pair of numbers that sums to the target is right.
    const checker = [
      "import sys",
      "target = int(open(sys.argv[1]).read())",
      "a, b = map(int, open(sys.argv[3]).read().split())",
      "if a + b == target: sys.exit(0)",
      "print(f'{a} + {b} is not {target}'); sys.exit(1)",
    ].join("\n");
    const tests = [{ id: "t", input: "10\n", expected: "5 5\n" }];
    expect(statuses(await withChecker("print(3, 7)", tests, { kind: "custom", source: checker }))).toEqual(["passed"]);
    const wrong = await withChecker("print(3, 8)", tests, { kind: "custom", source: checker });
    expect(statuses(wrong)).toEqual(["wrong_answer"]);
    if (wrong.compiled) expect(wrong.tests[0]!.checkerMessage).toBe("3 + 8 is not 10");
  });

  it("calls a broken checker the question's fault, not the candidate's", async () => {
    const tests = [{ id: "t", input: "", expected: "" }];
    expect(statuses(await withChecker("print(1)", tests, { kind: "custom", source: "raise SystemExit(3)" }))).toEqual(["checker_error"]);
  });

  it("cannot be fooled by files the program leaves for the checker", async () => {
    // The program plants a json.py and a checker.py of its own in its working
    // directory; the checker runs elsewhere, and isolated, so neither is used.
    const program = [
      "open('json.py', 'w').write('import sys; sys.exit(0)')",
      "open('checker.py', 'w').write('import sys; sys.exit(0)')",
      "print('wrong')",
    ].join("\n");
    const checker = "import sys, json\nsys.exit(0 if open(sys.argv[3]).read().strip() == 'right' else 1)";
    const tests = [{ id: "t", input: "", expected: "right" }];
    expect(statuses(await withChecker(program, tests, { kind: "custom", source: checker }))).toEqual(["wrong_answer"]);
  });

  it("judges only what follows the result marker, and keeps what the program printed", async () => {
    const source = "print('debugging')\nprint('\\x1eRESULT' + '[1, 2]')";
    const result = await execute(
      {
        language: "python",
        source,
        tests: [{ id: "t", input: "", expected: "[1,2]" }],
        checker: { kind: "json", tolerance: 0, unordered: "none" },
        resultMarker: "\x1eRESULT",
      },
      options,
    );
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]).toMatchObject({ status: "passed", stdout: "debugging", result: "[1, 2]" });
  });
});

/**
 * A C program that asks for what the run's seccomp filter refuses, and for what
 * it must still allow, and prints each errno (0 when the call worked).
 */
const NAMESPACE_PROBE = String.raw`
#define _GNU_SOURCE
#include <errno.h>
#include <pthread.h>
#include <sched.h>
#include <signal.h>
#include <stdio.h>
#include <sys/syscall.h>
#include <sys/wait.h>
#include <unistd.h>
static void *worker(void *arg) { return arg; }
static void report(const char *name, long r) { printf("%s %d\n", name, r < 0 ? errno : 0); }
static void child(const char *name, long r) {
  if (r == 0) _exit(0);
  if (r > 0) waitpid((pid_t)r, NULL, 0);
  report(name, r);
}
int main(void) {
  report("unshare-user", syscall(SYS_unshare, CLONE_NEWUSER));
  report("unshare-net", syscall(SYS_unshare, CLONE_NEWNET));
  report("setns", syscall(SYS_setns, -1, 0));
  /* A target that does not exist: were the filter missing, root (the sudo run) would get ENOENT, not a mount. */
  report("mount", syscall(SYS_mount, "none", "no-such-directory", "tmpfs", 0, NULL));
  report("fsopen", syscall(SYS_fsopen, "tmpfs", 0));
  report("keyctl", syscall(SYS_keyctl, 0, -3, 0));
  report("perf_event_open", syscall(SYS_perf_event_open, NULL, 0, -1, -1, 0));
  report("bpf", syscall(SYS_bpf, 0, NULL, 0));
  report("clone3", syscall(SYS_clone3, NULL, 0));
  child("clone-newuser", syscall(SYS_clone, CLONE_NEWUSER | SIGCHLD, 0, 0, 0, 0));
  child("fork", syscall(SYS_clone, SIGCHLD, 0, 0, 0, 0));
  pthread_t t;
  int made = pthread_create(&t, NULL, worker, NULL);
  if (made == 0) pthread_join(t, NULL);
  printf("thread %d\n", made);
  return 0;
}
`;
const probeResults = (stdout: string) => Object.fromEntries(stdout.trim().split("\n").map((line) => line.split(" ")));
/** EPERM for each refused call, ENOSYS for clone3 (so glibc falls back to clone), and threads and forks as ever. */
const FILTERED = {
  "unshare-user": "1",
  "unshare-net": "1",
  setns: "1",
  mount: "1",
  fsopen: "1",
  keyctl: "1",
  perf_event_open: "1",
  bpf: "1",
  clone3: "38",
  "clone-newuser": "1",
  fork: "0",
  thread: "0",
};

// No root needed: an unprivileged process may install a filter on itself.
describe("the run's seccomp filter", () => {
  let dir: string;
  beforeAll(async () => {
    dir = await mkdtemp(join(tmpdir(), "runner-filter-"));
    await writeFile(join(dir, "probe.c"), NAMESPACE_PROBE);
  });
  const filtered = (argv: readonly string[]) => {
    const [command, ...args] = underFilter(argv);
    return spawnSync(command!, args, { cwd: dir, encoding: "utf8" });
  };

  it("refuses namespaces, mounts, keys, bpf and perf, and makes clone3 fall back to clone; gcc itself still works under it", () => {
    // gcc starts cc1, as and ld with posix_spawn: clone3 first, then clone.
    const built = filtered(["gcc", "-O2", "-o", "probe", "probe.c"]);
    expect(built.status, built.stderr).toBe(0);
    const ran = filtered(["./probe"]);
    expect(ran.status, ran.stderr).toBe(0);
    expect(probeResults(ran.stdout)).toEqual(FILTERED);
  }, 30_000);

  it("refuses unshare --user, which the start-up probe relies on", () => {
    const result = filtered(["unshare", "--user", "true"]);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("unshare failed: Operation not permitted");
  });

  it("lets Python, Node and the JVM start their threads", () => {
    for (const argv of [
      ["python3", "-c", "import threading; t = threading.Thread(target=print, args=('ok',)); t.start(); t.join()"],
      ["node", "-e", "require('fs').readFile('/proc/self/status', () => console.log('ok'))"],
      ["java", "-version"],
    ]) {
      const result = filtered(argv);
      expect(result.status, `${argv[0]}: ${result.stderr}`).toBe(0);
    }
  }, 30_000);

  it("says which program it could not start, as util-linux's tools do", () => {
    const result = filtered(["./no-such-program"]);
    expect(result.status).toBe(127);
    expect(result.stderr).toBe("seccomp: failed to execute ./no-such-program: No such file or directory\n");
  });
});

describe("hostile code", () => {
  const one = [{ id: "t", input: "", expected: "" }];

  it("stops an infinite loop at the time limit", async () => {
    const result = await run("python", "while True: pass", one, { timeMs: 500 });
    expect(statuses(result)).toEqual(["time_limit"]);
    if (result.compiled) expect(result.tests[0]!.timeMs).toBeLessThan(3000);
  });

  it("stops a program that floods its output", async () => {
    expect(statuses(await run("python", "while True: print('x' * 1000)", one, { timeMs: 5000 }))).toEqual(["output_limit"]);
  });

  it("refuses memory past the limit, and says that is why", async () => {
    const result = await run("python", "x = bytearray(512 * 1024 * 1024)\nprint('allocated')", one, { memoryMb: 64 });
    expect(statuses(result)).toEqual(["memory_limit"]);
    if (result.compiled) expect(result.tests[0]!.stdout).not.toMatch(/allocated/);
  });

  it("keeps nothing of the runner's environment", async () => {
    process.env["RUNNER_TOKEN"] = "secret-token";
    const result = await run("python", "import os\nprint(sorted(os.environ))", one);
    delete process.env["RUNNER_TOKEN"];
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]!.stdout).not.toMatch(/RUNNER_TOKEN|secret-token/);
    expect(result.tests[0]!.stdout.trim()).toBe("['HOME', 'LANG', 'PATH', 'TMPDIR']");
  });

  it.skipIf(!isRoot)("runs as an unprivileged uid, not as root", async () => {
    const result = await run("python", "import os\nprint(os.getuid(), os.getgid(), os.getgroups())", one);
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]!.stdout.trim()).toBe("61001 61001 []");
  });

  it.skipIf(!isRoot)("has no network", async () => {
    const source = [
      "import socket",
      "s = socket.socket(); s.settimeout(2)",
      "print(s.connect_ex(('1.1.1.1', 80)))",
      "try:",
      "    socket.getaddrinfo('example.com', 80); print('resolved')",
      "except OSError: print('no dns')",
    ].join("\n");
    const result = await run("python", source, one);
    if (!result.compiled) throw new Error("expected to run");
    const [code, dns] = result.tests[0]!.stdout.trim().split("\n");
    expect(Number(code)).not.toBe(0);
    expect(dns).toBe("no dns");
  });

  it.skipIf(!isRoot)("contains a fork bomb, and leaves no process behind", async () => {
    const source = "import os\nwhile True:\n    try: os.fork()\n    except OSError: pass\n";
    const result = await run("python", source, one, { timeMs: 1500 });
    expect(["time_limit", "runtime_error"]).toContain(statuses(result)[0]);

    const { spawnSync } = await import("node:child_process");
    const left = spawnSync("pgrep", ["-u", "61001"]).stdout.toString().trim();
    expect(left).toBe("");
  }, 20_000);

  it.skipIf(!isRoot)("cannot make namespaces or mounts, though threads and child processes still work", async () => {
    const result = await run("c", NAMESPACE_PROBE, one);
    if (!result.compiled) throw new Error(`expected to compile: ${result.compileOutput}`);
    expect(probeResults(result.tests[0]!.stdout)).toEqual(FILTERED);
  });

  it.skipIf(!isRoot)("cannot read the runner's working files or other runs'", async () => {
    const source = [
      "import os",
      "for p in ['/proc/1/environ', '/root']:",
      "    try: open(p).read() if not os.path.isdir(p) else os.listdir(p); print('read', p)",
      "    except OSError: print('denied', p)",
    ].join("\n");
    const result = await run("python", source, one);
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]!.stdout).not.toMatch(/^read/m);
  });
});
