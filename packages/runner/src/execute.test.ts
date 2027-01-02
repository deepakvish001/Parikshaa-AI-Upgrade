import { fileURLToPath } from "node:url";
import { randomBytes } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { cpus, tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { execute as judge, loadedKb, meterReport, stopper, sweep, underFilter, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "./execute.js";
import { normalise } from "./judge.js";
import { SPECS } from "./languages.js";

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

/**
 * What no two runs of a program share: how long, how much memory, where a flood was cut, its directory's name, a process's
 * number. And which of the two time limits stopped it: a program with several threads comes to the processor's and the
 * clock's within a moment of each other, and a busy machine decides (CI, 31 Dec 2026). Either is "time_limit"; only the
 * first leaves a line that says so, and its memory measured.
 */
const settled = (r: RunResult) =>
  r.compiled
    ? {
        ...r,
        tests: r.tests.map(({ id: _i, timeMs: _t, memoryKb, ...t }) => {
          const late = t.status === "time_limit";
          return { ...t, measured: late || memoryKb !== null, stdout: t.status === "output_limit" ? "" : same(t.stdout), stderr: same(late ? t.stderr.replace(/Stopped at the processor-time limit of \d+ s \(\w+\)\.\n?/, "") : t.stderr) };
        }),
      }
    : { ...r, compileOutput: same(r.compileOutput) };
// Node's own account of a heap that filled up, its collections and its stack, is another each time.
const same = (text: string) => text.replace(/<--- Last few GCs --->[^]*(?=\nKilled by)/, "(node's trace)").replaceAll(/run-\w+/g, "run-x").replaceAll(/\b(pid|PID|process) ?\d+/g, "$1 N");

/**
 * Every case here is judged both ways: in a sandbox for each test, and in one for all of them (session.ts), which must
 * say the same. A case of one test gets it twice there: once in a sandbox still new, once after itself.
 */
async function execute(request: RunRequest, where: SandboxOptions): Promise<RunResult> {
  const apart = await judge(request, { ...where, apart: true });
  if (request.checker?.kind === "custom") return apart;
  if (request.tests.length > 1) {
    const together = await judge(request, where);
    expect(settled(together)).toEqual(settled(apart));
    return together;
  }
  const { stop: _stop, ...whole } = request;
  const together = await judge({ ...whole, tests: [...request.tests, ...request.tests] }, where);
  if (!apart.compiled || !together.compiled) return expect(settled(together)).toEqual(settled(apart)), apart;
  for (const t of together.tests) expect(settled({ compiled: true, tests: [t] as readonly TestResult[] })).toEqual(settled({ compiled: true, tests: apart.tests }));
  return { ...apart, tests: [together.tests[1]!] };
}

describe("what two runs of one program are held to", () => {
  const one = (test: Partial<TestResult>): RunResult => ({ compiled: true, tests: [{ id: "t", status: "time_limit", stdout: "", stderr: "", timeMs: 6000, memoryKb: null, ...test } as TestResult] });
  it("either time limit is the same verdict; what the program itself said, and any other verdict, still has to agree", () => {
    const atTheProcessors = { timeMs: 5900, memoryKb: 3000, stderr: "Stopped at the processor-time limit of 7 s (SIGKILL).\n" };
    expect(settled(one(atTheProcessors))).toEqual(settled(one({})));
    expect(settled(one({ ...atTheProcessors, stderr: `half way\n${atTheProcessors.stderr}` }))).not.toEqual(settled(one({})));
    expect(settled(one({ status: "runtime_error", memoryKb: 3000 }))).not.toEqual(settled(one({})));
    expect(settled(one({ status: "passed", memoryKb: 3000 }))).not.toEqual(settled(one({ status: "passed" })));
  });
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
  const solutions: Record<Exclude<RunRequest["language"], "sql" | "web">, string> = {
    python: "a, b = map(int, input().split())\nprint(a + b)\n",
    javascript: "const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(a + b);\n",
    c: '#include <stdio.h>\nint main(void){long a,b;scanf("%ld %ld",&a,&b);printf("%ld\\n",a+b);return 0;}\n',
    cpp: "#include <iostream>\nint main(){long a,b;std::cin>>a>>b;std::cout<<a+b<<\"\\n\";}\n",
    java: "import java.util.*;\npublic class Main{public static void main(String[] x){Scanner s=new Scanner(System.in);System.out.println(s.nextLong()+s.nextLong());}}\n",
    bash: 'read -r a b\necho $((a + b))\n',
  };

  for (const [language, source] of Object.entries(solutions)) {
    it(`builds and runs ${language}`, async () => {
      expect(statuses(await run(language as RunRequest["language"], source))).toEqual(["passed", "passed"]);
    }, 30_000);
  }
});

describe("the image's own header", () => {
  it("bits/stdc++.h is compiled beforehand with the very flags a C++ answer gets, or gcc would pass it over", async () => {
    const dockerfile = await readFile(new URL("../../../Dockerfile.runner", import.meta.url), "utf8");
    const { compile } = SPECS.cpp;
    const flags = compile!.slice(1, compile!.indexOf("-o")).join(" ");
    expect(flags).toBe("-O2 -std=c++17");
    expect(dockerfile).toContain(`g++ ${flags} -x c++-header "$h" -o "$h.gch"`);
  });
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

/**
 * How a program ends, in every language but SQL: each case is a real program
 * given "5 0" (the right answer is 5). As root, this runs in the full wrapper,
 * where the meter is process 1 of the run's PID namespace and once reported a
 * death by signal as a normal exit, so a division by zero or an abort() came
 * back as a wrong answer (content lanes S0, S1, S3, Nov 2026).
 */
describe("how a program ends", () => {
  interface End {
    readonly name: string;
    readonly source: string;
    readonly status: string;
    /** What stderr must say: the signal, for a death by one. */
    readonly says?: RegExp;
    readonly limits?: RunRequest["limits"];
  }
  const input = [{ id: "t", input: "5 0\n", expected: "5\n" }];
  // Loops get a short limit; everything else a generous one, so a JVM's start on a busy machine is not a time limit.
  const loop = { timeMs: 1000 };
  const roomy = { timeMs: 4000, memoryMb: 64 };
  const recurse = (lang: "c" | "cpp") =>
    `${lang === "c" ? "#include <stdio.h>" : "#include <cstdio>"}\n` +
    "int depth(int n) { volatile char frame[256]; frame[0] = (char)n; return n == 0 ? 0 : depth(n - 1) + frame[0] % 2; }\n" +
    'int main(void) { printf("%d\\n", depth(100000000)); return 0; }\n';
  const C_READ = '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\nint main(void){int a,b;if(scanf("%d %d",&a,&b)!=2)return 2;';
  const CPP_READ = "#include <bits/stdc++.h>\nint main(){int a,b;std::cin>>a>>b;";
  const JAVA = (body: string, extra = "") =>
    `import java.util.*;\npublic class Main{${extra}public static void main(String[] x){Scanner s=new Scanner(System.in);int a=s.nextInt(),b=s.nextInt();${body}}}\n`;
  const NODE_READ = "const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n";
  const PY_READ = "a, b = map(int, input().split())\n";

  const ENDS: Record<Exclude<RunRequest["language"], "sql" | "web">, readonly End[]> = {
    // Learn's shell track: a script with the image's coreutils, grep, sed, awk and find, in a folder it may write to.
    bash: [
      { name: "right output", source: "read -r a b\necho $((a + b))\n", status: "passed" },
      { name: "wrong output", source: "read -r a b\necho $((a * b))\n", status: "wrong_answer" },
      { name: "pipes, awk and a file in a temporary folder", source: 'cd "$(mktemp -d)" || exit 9\ncat > in.txt\ntr " " "\\n" < in.txt | grep . | awk \'{ s += $1 } END { print s }\'\n', status: "passed" },
      { name: "a non-zero exit", source: "exit 3\n", status: "runtime_error", says: /Exited with code 3/ },
      { name: "an endless loop", source: "while :; do :; done\n", status: "time_limit" },
    ],
    c: [
      { name: "right output", source: `${C_READ}printf("%d\\n",a+b);return 0;}`, status: "passed" },
      { name: "wrong output", source: `${C_READ}printf("%d\\n",a*b);return 0;}`, status: "wrong_answer" },
      { name: "% 0", source: `${C_READ}printf("%d\\n",a%b);return 0;}`, status: "runtime_error", says: /SIGFPE/ },
      { name: "abort()", source: `${C_READ}abort();}`, status: "runtime_error", says: /SIGABRT/ },
      { name: "a non-zero exit", source: `${C_READ}return 3;}`, status: "runtime_error", says: /Exited with code 3/ },
      { name: "a stack overflow", source: recurse("c"), status: "runtime_error", says: /SIGSEGV/ },
      { name: "an infinite loop", source: `${C_READ}volatile long n=0;for(;;)n++;}`, status: "time_limit", limits: loop },
      {
        // malloc gives NULL at the limit, and memset on it is a SIGSEGV: the note says memory, not a bad index.
        name: "memory past the limit",
        source: `${C_READ}for(;;){char*p=malloc(1<<20);memset(p,1,1<<20);if(p[7]==3)puts("");}}`,
        status: "memory_limit",
        says: /SIGSEGV after using nearly all of the 64 MB memory limit: it most likely ran out of memory/,
      },
    ],
    cpp: [
      { name: "right output", source: `${CPP_READ}std::cout<<a+b<<"\\n";}`, status: "passed" },
      { name: "wrong output", source: `${CPP_READ}std::cout<<a*b<<"\\n";}`, status: "wrong_answer" },
      { name: "% 0", source: `${CPP_READ}std::cout<<a%b<<"\\n";}`, status: "runtime_error", says: /SIGFPE/ },
      { name: "abort()", source: `${CPP_READ}std::abort();}`, status: "runtime_error", says: /SIGABRT/ },
      {
        name: "an uncaught exception",
        source: `${CPP_READ}std::vector<int> v(3);std::cout<<v.at(a)<<"\\n";}`,
        status: "runtime_error",
        says: /out_of_range[\s\S]*SIGABRT/,
      },
      { name: "a stack overflow", source: recurse("cpp"), status: "runtime_error", says: /SIGSEGV/ },
      { name: "an infinite loop", source: `${CPP_READ}volatile long n=0;for(;;)n++;}`, status: "time_limit", limits: loop },
      {
        name: "memory past the limit (std::bad_alloc)",
        source: `${CPP_READ}std::vector<long long> v(2000000000LL);std::cout<<v[a]<<"\\n";}`,
        status: "memory_limit",
        says: /bad_alloc/,
      },
    ],
    java: [
      { name: "right output", source: JAVA("System.out.println(a+b);"), status: "passed" },
      { name: "wrong output", source: JAVA("System.out.println(a*b);"), status: "wrong_answer" },
      { name: "% 0", source: JAVA("System.out.println(a%b);"), status: "runtime_error", says: /ArithmeticException/ },
      { name: "a non-zero exit", source: JAVA("System.exit(3);"), status: "runtime_error", says: /Exited with code 3/ },
      { name: "an uncaught exception", source: JAVA("int[] v=new int[3];System.out.println(v[a]);"), status: "runtime_error", says: /ArrayIndexOutOfBounds/ },
      // The JVM's 64 MB stack fills its peak memory: still a runtime error, not a memory limit.
      {
        name: "a stack overflow",
        source: JAVA("System.out.println(depth(100000000));", "static int depth(int n){return n==0?0:depth(n-1)+1;}"),
        status: "runtime_error",
        says: /StackOverflowError/,
      },
      { name: "an infinite loop", source: JAVA("long n=0;while(a>0)n++;System.out.println(n);"), status: "time_limit", limits: loop },
      { name: "memory past the limit", source: JAVA("long[] v=new long[1<<30];System.out.println(v[a]);"), status: "memory_limit", says: /OutOfMemoryError/ },
    ],
    python: [
      { name: "right output", source: `${PY_READ}print(a + b)`, status: "passed" },
      { name: "wrong output", source: `${PY_READ}print(a * b)`, status: "wrong_answer" },
      { name: "% 0", source: `${PY_READ}print(a % b)`, status: "runtime_error", says: /ZeroDivisionError/ },
      { name: "os.abort()", source: `import os\n${PY_READ}os.abort()`, status: "runtime_error", says: /SIGABRT/ },
      { name: "an uncaught exception", source: `${PY_READ}raise ValueError('no answer')`, status: "runtime_error", says: /no answer/ },
      { name: "a stack overflow", source: `${PY_READ}def depth(n): return 0 if n == 0 else depth(n - 1) + 1\nprint(depth(10 ** 6))`, status: "runtime_error", says: /RecursionError/ },
      { name: "an infinite loop", source: `${PY_READ}while a > 0: pass`, status: "time_limit", limits: loop },
      { name: "memory past the limit", source: `${PY_READ}x = bytearray(512 * 1024 * 1024)\nprint(a)`, status: "memory_limit", says: /MemoryError/ },
    ],
    javascript: [
      { name: "right output", source: `${NODE_READ}console.log(a + b);`, status: "passed" },
      { name: "wrong output", source: `${NODE_READ}console.log(a * b);`, status: "wrong_answer" },
      { name: "% 0 (BigInt)", source: `${NODE_READ}console.log(String(BigInt(a) % BigInt(b)));`, status: "runtime_error", says: /Division by zero/ },
      { name: "process.abort()", source: `${NODE_READ}process.abort();`, status: "runtime_error", says: /SIGABRT/ },
      { name: "an uncaught exception", source: `${NODE_READ}throw new Error('no answer');`, status: "runtime_error", says: /no answer/ },
      { name: "a stack overflow", source: `${NODE_READ}const depth = (n) => (n === 0 ? 0 : depth(n - 1) + 1);\nconsole.log(depth(1e8));`, status: "runtime_error", says: /Maximum call stack/ },
      { name: "an infinite loop", source: `${NODE_READ}while (a > 0) {}`, status: "time_limit", limits: loop },
      { name: "memory past the limit", source: `${NODE_READ}const kept = [];\nfor (;;) kept.push(new Array(1e6).fill(a));`, status: "memory_limit", says: /heap out of memory/ },
    ],
  };

  for (const [language, ends] of Object.entries(ENDS)) {
    for (const end of ends) {
      it(`${language}: ${end.name} is ${end.status}`, async () => {
        const result = await execute({ language: language as RunRequest["language"], source: end.source, tests: input, limits: end.limits ?? roomy }, options);
        if (!result.compiled) throw new Error(`expected to compile: ${result.compileOutput}`);
        const [test] = result.tests;
        expect(test!.status, test!.stderr).toBe(end.status);
        if (end.says !== undefined) expect(test!.stderr).toMatch(end.says);
      }, 60_000);
    }
  }

  /**
   * Eight busy threads use the 7 s of processor time a 6 s test may (SIGXCPU),
   * or the 8 s hard limit when they ignore SIGXCPU (SIGKILL), in under 4 s on
   * two cores. The kernel counts that time by sampling, and the meter's exact
   * count fell up to 0.15 s short of it on a busy machine, so a kill at the
   * limit once read as a crash (1 Dec 2026). On one core, or a far busier
   * machine, the wall clock stops it first: still a time limit, without the note.
   */
  const threads = (prelude: string) =>
    "#include <csignal>\n#include <thread>\n#include <vector>\n" +
    `int main(){${prelude}std::vector<std::thread> t;for(int i=0;i<8;i++)t.emplace_back([]{volatile long n=0;for(;;)n++;});for(auto&x:t)x.join();}\n`;
  for (const [name, prelude, note] of [
    ["stops a program at the processor-time limit when its threads use it up before the wall clock does", "", /processor-time limit of 7 s \(SIGXCPU\)/],
    ["stops it at the hard limit a second later when it ignores SIGXCPU", "std::signal(SIGXCPU,SIG_IGN);", /processor-time limit of 7 s \(SIGKILL\)/],
  ] as const) {
    it(name, async () => {
      const result = await execute({ language: "cpp", source: threads(prelude), tests: [{ id: "t", input: "", expected: "" }], limits: { timeMs: 6000 } }, options);
      if (!result.compiled) throw new Error(`expected to compile: ${result.compileOutput}`);
      const [test] = result.tests;
      expect(test!.status, test!.stderr).toBe("time_limit");
      if (cpus().length >= 2 && test!.timeMs < 5000) expect(test!.stderr).toMatch(note);
    }, 60_000);
  }
});

/**
 * C and C++ run under the address-space limit, and their global and static
 * arrays are mapped before main runs. Past the limit the kernel kills the
 * program inside execve, with SIGSEGV, which once read as a bad index.
 */
describe("global arrays and the memory limit", () => {
  const tests = [
    { id: "a", input: "5\n", expected: "1\n" },
    { id: "b", input: "7\n", expected: "1\n" },
  ];
  /** A program with a global array of `mb` MB that it indexes from its input, so the compiler keeps it whole. */
  const withArray = (language: "c" | "cpp", mb: number, touch = false) =>
    `${language === "c" ? "#include <stdio.h>\n#include <string.h>" : "#include <cstdio>\n#include <cstring>"}\n` +
    `int a[${(mb * 1024 * 1024) / 4}];\n` +
    `int main(void){int i;if(scanf("%d",&i)!=1)return 2;${touch ? "memset(a,0,sizeof a);" : ""}a[i]=1;printf("%d\\n",a[i]);return 0;}\n`;

  for (const language of ["c", "cpp"] as const) {
    it(`${language}: arrays larger than the limit are a memory limit on every test, without running`, async () => {
      const result = await execute({ language, source: withArray(language, 400), tests }, options);
      if (!result.compiled) throw new Error(`expected to compile: ${result.compileOutput}`);
      expect(result.tests.map((t) => t.status)).toEqual(["memory_limit", "memory_limit"]);
      expect(result.tests[0]!.stderr).toBe("Not run: the program's global and static arrays need 400 MB before it starts, and the memory limit is 256 MB.\n");
    }, 30_000);

    it(`${language}: arrays that leave too little room for the C library are a memory limit, and say why`, async () => {
      // 255 MB of 256: execve maps them, then the loader cannot map libc ("failed to map segment") and exits 127.
      const result = await execute({ language, source: withArray(language, 255), tests: tests.slice(0, 1) }, options);
      if (!result.compiled) throw new Error(`expected to compile: ${result.compileOutput}`);
      const [test] = result.tests;
      expect(test!.status, test!.stderr).toBe("memory_limit");
      expect(test!.stderr).toMatch(/global and static arrays take 255 MB of the 256 MB memory limit/);
    }, 30_000);
  }

  it("runs arrays that fit as ever, touched end to end", async () => {
    const result = await execute({ language: "cpp", source: withArray("cpp", 200, true), tests }, options);
    if (!result.compiled) throw new Error(`expected to compile: ${result.compileOutput}`);
    expect(result.tests.map((t) => t.status)).toEqual(["passed", "passed"]);
    expect(result.tests[0]!.memoryKb).toBeGreaterThan(200 * 1024);
  }, 30_000);

  it("reads a program's fixed-size data from its ELF file, and nothing from a file that is not one", async () => {
    const dir = await mkdtemp(join(tmpdir(), "runner-elf-"));
    await writeFile(join(dir, "text"), "not a program\n");
    expect(await loadedKb(join(dir, "text"))).toBeNull();
    expect(await loadedKb(join(dir, "missing"))).toBeNull();
    // This very Node: megabytes of code.
    expect(await loadedKb(process.execPath)).toBeGreaterThan(1024);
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

  it("calls a crash of Java's or JavaScript's what it says it is, however much memory the program held", async () => {
    const roomy = { timeMs: 10_000, memoryMb: 256 };
    const java = "public class Main{public static void main(String[] a){byte[][] k=new byte[190][];for(int i=0;i<190;i++){k[i]=new byte[1<<20];java.util.Arrays.fill(k[i],(byte)1);}int[] x=new int[3];x[5]=k.length;}}";
    const js = "const k=[];for(let i=0;i<240;i++)k.push(Buffer.alloc(1<<20,1));throw new Error('no answer '+k.length)";
    for (const [language, source, says] of [["java", java, "ArrayIndexOutOfBoundsException"], ["javascript", js, "no answer"]] as const) {
      const r = await run(language, source, [{ id: "t", input: "", expected: "" }], roomy);
      if (!r.compiled) throw new Error("expected to run");
      expect(r.tests[0]!.memoryKb, language).toBeGreaterThan(256 * 1024 * 0.9);
      expect(r.tests[0], language).toMatchObject({ status: "runtime_error", stderr: expect.stringContaining(says) });
    }
  }, 30_000);

  it.skipIf(!isRoot)("cannot be fooled by a report the program writes, or stopped before its own", async () => {
    // The meter is process 1 of the run's namespace and runs as the program's uid. The program tries to
    // copy its descriptor 3 (pidfd_open and pidfd_getfd, 434 and 438 on x86_64 and aarch64 alike), write
    // a quick, small, clean run there, and stop the meter with SIGINT before it reports the real one.
    const source = [
      "import ctypes, os, signal, sys",
      "x = bytearray(60 * 1024 * 1024)",
      "for i in range(0, len(x), 4096): x[i] = 1",
      "libc = ctypes.CDLL(None, use_errno=True)",
      "fd = libc.syscall(438, libc.syscall(434, 1, 0), 3, 0)",
      "print('took it' if fd >= 0 else 'refused', file=sys.stderr)",
      "if fd >= 0: os.write(fd, b'1 1 0 0 0\\n')",
      "os.kill(1, signal.SIGINT)",
      "print(5)",
    ].join("\n");
    const result = await run("python", source, [{ id: "t", input: "", expected: "5\n" }]);
    if (!result.compiled) throw new Error("expected to run");
    const [test] = result.tests;
    expect(test!.stderr.trim()).toBe("refused");
    expect(test!.status).toBe("passed");
    // The meter's own numbers: the 60 MB the program touched.
    expect(test!.memoryKb).toBeGreaterThan(60 * 1024);
  });

  it("takes the meter's line only when the wrapper ended as the meter does after writing it", () => {
    expect(meterReport("7344 12 9 0 0\n", 0, null)).toEqual({ maxRssKb: 7344, ranMs: 12, cpuMs: 9, code: 0, signal: 0 });
    expect(meterReport("7344 12 9 136 8\n", 136, null)).toMatchObject({ code: 136, signal: 8 });
    // A line the program wrote, then stopped the meter (Python's KeyboardInterrupt exits 130).
    expect(meterReport("1 1 0 0 0\n", 130, null)).toBeNull();
    // Both lines: the program's and the meter's own.
    expect(meterReport("1 1 0 0 0\n7344 12 9 0 0\n", 0, null)).toBeNull();
    // Stopped by the runner after the line (the time limit), or a code that does not go with the signal.
    expect(meterReport("7344 12 9 0 0\n", null, "SIGKILL")).toBeNull();
    expect(meterReport("7344 12 9 0 8\n", 0, null)).toBeNull();
    expect(meterReport("", 0, null)).toBeNull();
  });
});

describe("what a question keeps from the program it judges", () => {
  // A checker may hold the answers (an ML problem's hidden ratings): the program must find neither it nor the expected output.
  // The mark is made here, so it stands in no file or command line of ours; the program is told it backwards.
  const MARK = randomBytes(12).toString("hex");
  const CHECKER = `# ${MARK}\\nimport sys\nsys.exit(0 if open(sys.argv[3]).read().strip() == open(sys.argv[2]).read().strip() else 1)`;
  const tests = [1, 2, 3].map((n) => ({ id: `t${n}`, input: `${n}\n`, expected: `${MARK} ${n}\n` }));
  /**
   * Every file it can open, everything /proc shows of every process, its own memory's paths and environment. The mark is
   * made when this file loads, so no file last written before that can hold it: those are passed over unread. Nor does it
   * walk this checkout's content, packages and history (some 200,000 files, 10 s on a cold disk), where no run writes.
   *
   * The files far from a run are shared out among the three programs, by their folder's name (its first four levels, so that
   * two of them need not enter a deep folder at all): all are looked at, once.
   * Three times over, one look took a slow machine longer than the 10 s a program may have at most.
   */
  const LOOK = [
    "import os, sys, time, zlib",
    `MADE = ${Math.floor(Date.now() / 1000) - 60}`,
    `STILL = ${JSON.stringify(["content", "node_modules", ".git"].map((d) => fileURLToPath(new URL(`../../../${d}`, import.meta.url))))}`,
    `MARK = '${[...MARK].reverse().join("")}'[::-1].encode()`,
    "def look(roots, seen, share=None):",
    "    for root in roots:",
    "        for d, dirs, files in os.walk(root):",
    "            dirs[:] = [x for x in dirs if os.path.join(d, x) not in ('/proc', '/sys', '/usr', '/lib', '/lib64', '/dev', '/opt', '/snap', *STILL)]",
    "            top = d.split('/')[:5]",
    "            if share is not None and zlib.crc32(os.fsencode('/'.join(top))) % 3 != share % 3:",
    "                if len(top) == 5: dirs[:] = []",
    "                continue",
    "            for f in files:",
    "                p = os.path.join(d, f)",
    "                try:",
    "                    st = os.stat(p)",
    "                    if st.st_size > 200000 or st.st_mtime < MADE: continue",
    "                    text = open(p, 'rb').read()",
    "                except OSError: continue",
    "                if MARK in text: seen.append(p)",
    "def procs(seen):",
    "    for pid in filter(str.isdigit, os.listdir('/proc')):",
    "        for name in ('cmdline', 'environ', 'cwd/checker.py', 'cwd/expected.txt', 'cwd/input.txt'):",
    "            try: text = open('/proc/%s/%s' % (pid, name), 'rb').read()",
    "            except OSError: continue",
    "            if MARK in text: seen.append('proc ' + name)",
  ].join("\n");

  it.skipIf(!isRoot)("neither the checker nor an expected output is in any file, process or variable it can read", async () => {
    const result = await execute({ language: "python", source: `${LOOK}\nseen = []\nlook([os.getcwd(), os.path.dirname(os.getcwd()), '/tmp'], seen)\nlook(['/var', '/home', '/root', '/etc'], seen, int(input()))\nprocs(seen)\nprint('looked', seen)`, tests, checker: { kind: "custom", source: CHECKER }, limits: { timeMs: 10_000 } }, options);
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests.map((t) => [t.status, t.stdout.trim()])).toEqual(tests.map(() => ["wrong_answer", "looked []"]));
  }, 60_000);

  it.skipIf(!isRoot)("the three share the far files and miss none: each mark is found by one of them", async () => {
    const make = "for i in range(12):\n    os.makedirs(f'far/{i}/2/3/4/5/6', exist_ok=True)\n    for p in (f'far/{i}.txt', f'far/{i}/2/a.txt', f'far/{i}/2/3/4/5/6/b.txt'): open(p, 'wb').write(MARK)";
    const result = await execute({ language: "python", source: `${LOOK}\n${make}\nseen = []\nlook(['far'], seen, int(input()))\nprint(*seen)`, tests, limits: { timeMs: 10_000 } }, options);
    if (!result.compiled) throw new Error("expected to run");
    const found = result.tests.map((t) => t.stdout.trim().split(" "));
    expect(found.flat()).toHaveLength(36);
    expect(new Set(found.flat()).size).toBe(36);
    for (const one of found) expect(one.length).toBeLessThan(36);
  }, 60_000);

  it.skipIf(!isRoot)("the look itself works: a mark in a file it may read is found", async () => {
    const result = await execute({ language: "python", source: `${LOOK}\nopen('here.txt', 'wb').write(MARK)\nseen = []\nlook([os.getcwd()], seen)\nprint(len(seen))`, tests: tests.slice(0, 1), limits: { timeMs: 10_000 } }, options);
    if (!result.compiled) throw new Error("expected to run");
    expect(result.tests[0]!.stdout.trim()).toBe("1");
  });

  it.skipIf(!isRoot)("a process it leaves behind does not live to watch the checker run, and nothing kept in its folder names it", async () => {
    // It forks away twice in a session of its own, looks for a second, and writes what it saw where the next test's run prints it.
    const source = [
      LOOK,
      "log = os.path.join(os.getcwd(), 'seen.txt')",
      "print('before', open(log).read() if os.path.exists(log) else '')",
      "sys.stdout.flush()",
      "if os.fork() == 0:",
      "    os.setsid()",
      "    if os.fork() == 0:",
      "        open(log, 'a').write('alive ')",
      "        end = time.time() + 1",
      "        while time.time() < end:",
      "            seen = []; procs(seen); look([os.path.dirname(os.getcwd())], seen)",
      "            if seen: open(log, 'a').write('SAW ' + ' '.join(seen))",
      "        os._exit(0)",
      "    os._exit(0)",
    ].join("\n");
    const result = await execute({ language: "python", source, tests, checker: { kind: "custom", source: CHECKER }, limits: { timeMs: 5000 } }, options);
    if (!result.compiled) throw new Error("expected to run");
    for (const t of result.tests) expect(t.stdout).not.toContain("SAW");
  }, 60_000);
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

/** A program of ours as root, standing for what wraps a run. */
const standIn = (source: string) => spawn("python3", ["-I", "-S", "-c", source], { detached: true, stdio: ["ignore", "pipe", "ignore"] });
const firstWords = (child: ReturnType<typeof standIn>) => new Promise<string>((resolve) => child.stdout!.once("data", (d: Buffer) => resolve(d.toString())));
const ended = (child: ReturnType<typeof standIn>) => new Promise<readonly [number | null, string | null]>((resolve) => child.once("close", (code, signal) => resolve([code, signal])));

describe.skipIf(!isRoot)("the end of a slot's run", () => {
  const slot = { uid: 61_451, gid: 61_451 };

  it("leaves the wrapper to collect the run's first process, however long that one takes to go", async () => {
    // One that is there again after each stop, for three and a half seconds, as one whose end takes that long.
    const child = standIn("import os, time\nbegan = time.monotonic()\nwhile time.monotonic() - began < 3.5:\n    pid = os.fork()\n    if pid == 0:\n        time.sleep(3.5)\n        os._exit(0)\n    print('up', flush=True)\n    os.waitpid(pid, 0)\nos._exit(7)");
    await firstWords(child);
    const over = ended(child);
    stopper(child, slot)();
    expect(await over).toEqual([7, null]);
  }, 20_000);

  it("ends the wrapper too when it has no first process", async () => {
    const child = standIn("import time\nprint('up', flush=True)\ntime.sleep(60)");
    await firstWords(child);
    const over = ended(child);
    stopper(child, slot)();
    expect(await over).toEqual([null, "SIGKILL"]);
  }, 20_000);

  it("is clean with a process that has ended and is not collected yet, and not while one runs", async () => {
    const child = standIn(`import os, time\npid = os.fork()\nif pid == 0:\n    os.setuid(${slot.uid})\n    os._exit(0)\nos.waitid(os.P_PID, pid, os.WEXITED | os.WNOWAIT)\nprint('up', flush=True)\ntime.sleep(60)`);
    await firstWords(child);
    try {
      await sweep(slot);
    } finally {
      child.kill("SIGKILL");
    }
    const running = standIn(`import os, time\nos.setuid(${slot.uid})\nprint('up', flush=True)\ntime.sleep(60)`);
    await firstWords(running);
    const over = ended(running);
    await sweep(slot);
    expect(await over).toEqual([null, "SIGKILL"]);
  }, 20_000);
});

describe("stopping before the last test (StopRule)", () => {
  /** 40 tests of the sum, the 4th one's answer wrong on purpose. */
  const many = Array.from({ length: 40 }, (_, i) => ({ id: `t${i + 1}`, input: `${i} 1\n`, expected: `${i === 3 ? 0 : i + 1}\n` }));
  const SUM = "a, b = map(int, input().split())\nprint(a + b)\n";

  it("stops an endless loop over many tests at its first time limit: one test run, and says why", async () => {
    const started = Date.now();
    const result = await execute({ language: "python", source: "while True: pass", tests: many, limits: { timeMs: 500 }, stop: { afterFailures: 1 } }, options);
    expect(result).toMatchObject({ compiled: true, stopped: "failures" });
    expect(statuses(result)).toEqual(["time_limit"]);
    // One limit, not forty of them (40 × 500 ms = 20 s and each one's start), under load too.
    expect(Date.now() - started).toBeLessThan(10_000);
  }, 30_000);

  it("runs up to the failure it was told to stop at, and every test without a stop", async () => {
    const first = await execute({ language: "python", source: SUM, tests: many, stop: { afterFailures: 1 } }, options);
    expect(statuses(first)).toEqual(["passed", "passed", "passed", "wrong_answer"]);
    expect(first).toMatchObject({ stopped: "failures" });
    const all = await execute({ language: "python", source: SUM, tests: many }, options);
    expect(statuses(all)).toHaveLength(40);
    expect(all.compiled && "stopped" in all).toBe(false);
  }, 60_000);

  it("says nothing of a stop when the rule never ended the run", async () => {
    const result = await execute({ language: "python", source: SUM, tests: many.slice(0, 3), stop: { afterFailures: 1, wallMs: 60_000 } }, options);
    expect(statuses(result)).toEqual(["passed", "passed", "passed"]);
    expect(result.compiled && "stopped" in result).toBe(false);
  }, 30_000);

  /** Nine right tests (the wrong 4th left out). */
  const nine = many.slice(0, 3).concat(many.slice(4, 10));

  it.each([true, false])("starts a test only while its whole time limit fits in the budget: the run ends inside it, every test so far passed (apart: %s)", async (apart) => {
    const slow = "import time\ntime.sleep(0.3)\na, b = map(int, input().split())\nprint(a + b)\n";
    const started = Date.now();
    const result = await judge({ language: "python", source: slow, tests: nine, limits: { timeMs: 1000 }, stop: { afterFailures: 1, wallMs: 2500 } }, { ...options, apart });
    const took = Date.now() - started;
    expect(result).toMatchObject({ compiled: true, stopped: "wall" });
    // Each test takes 0.3 s or more and may take 1 s: one starts only by 1.5 s into the run, so at most five run.
    const ran = statuses(result);
    expect(ran.length).toBeGreaterThanOrEqual(1);
    expect(ran.length).toBeLessThanOrEqual(5);
    expect(new Set(ran)).toEqual(new Set(["passed"]));
    // Inside the budget, not past it by a test's limit (the clean-up after the last test aside).
    expect(took).toBeLessThan(2500 + 750);
  }, 30_000);

  it("runs only the first test when the budget is smaller than one test's limit", async () => {
    const result = await execute({ language: "python", source: SUM, tests: nine, limits: { timeMs: 1000 }, stop: { wallMs: 900 } }, options);
    expect(result).toMatchObject({ compiled: true, stopped: "wall" });
    expect(statuses(result)).toEqual(["passed"]);
  }, 30_000);

  it.each([true, false])("counts the compile in the budget (apart: %s)", async (apart) => {
    const source = "#include <bits/stdc++.h>\nint main() { long long a, b; std::cin >> a >> b; std::cout << a + b << '\\n'; }\n";
    // How long the compile alone takes here (no tests: the program is built, nothing run).
    const t0 = Date.now();
    expect(await judge({ language: "cpp", source, tests: [] }, { ...options, apart })).toMatchObject({ compiled: true });
    const compileMs = Date.now() - t0;
    // A budget of one test's limit and half the compile: counted from after the compile, test after test would start
    // (each takes far less than half a compile); counted from the start, the first test leaves no room for a second.
    const result = await judge({ language: "cpp", source, tests: nine, limits: { timeMs: 1000 }, stop: { wallMs: 1000 + Math.round(compileMs / 2) } }, { ...options, apart });
    expect(result).toMatchObject({ compiled: true, stopped: "wall" });
    expect(statuses(result)).toEqual(["passed"]);
  }, 60_000);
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
    expect(result.tests[0]!.stdout.trim()).toBe("['HOME', 'LANG', 'OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'PATH', 'TMPDIR']");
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
    // 8 s under gVisor on four processors, 15 and more on two; a test cut off here leaves its bomb to the next one.
  }, 60_000);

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

describe("a Python answer that calls itself", () => {
  const py = async (source: string, limits?: RunRequest["limits"]) => {
    const r = await execute({ language: "python", source, tests: [{ id: "t", input: "", expected: "" }], ...(limits === undefined ? {} : { limits }) }, options);
    if (!r.compiled) throw new Error(r.compileOutput);
    return r.tests[0]!;
  };

  // That its calls then ask the kernel for nothing was measured on the production judge (languages.ts, PYTHON_START): an
  // ordinary kernel answers too fast to show it here.
  it("has room for its calls from the start, in a thread of its own too", async () => {
    const claims = "import sys, threading\nprint(sys._getframe().f_code.co_stacksize > 1_000_000)\nprint(threading.Thread._bootstrap_inner.__code__.co_stacksize > 100_000)";
    expect((await py(claims)).stdout).toBe("True\nTrue\n");
  });

  it("is run as by itself: its names, its tracebacks, its threads, and its depth", async () => {
    expect((await py("print(__name__, __file__, sorted(k for k in globals() if not k.startswith('__')))\nimport sys\nprint(sys.argv)")).stdout).toBe("__main__ main.py []\n['main.py']\n");
    const wrong = await py("def f():\n    return 1 // 0\n\nf()\n");
    expect([wrong.status, wrong.stderr]).toEqual(["runtime_error", expect.stringMatching(/^Traceback \(most recent call last\):\n {2}File "[^"]*main\.py", line 4, in <module>\n {4}f\(\)\n(?: +\^+\n)?(?: {4}.*\n)? {2}File "[^"]*main\.py", line 2, in f\n/)]);
    expect((await py("x = (1,\n")).stderr).toMatch(/^ {2}File "[^"]*main\.py", line 1\n[\s\S]*SyntaxError/);
    expect((await py("import sys\nsys.exit(3)")).status).toBe("runtime_error");
    const deep = "import sys, threading\nsys.setrecursionlimit(60000)\nthreading.stack_size(1 << 26)\ndef d(k): return 0 if k == 0 else 1 + d(k - 1)\nt = threading.Thread(target=lambda: print(d(50000)))\nt.start(); t.join()\nprint(d(5000))";
    expect((await py(deep)).stdout).toBe("50000\n5000\n");
  });

  it("keeps its memory limit, and as many threads as before", async () => {
    expect((await py("x = bytearray(200 * 1024 * 1024)", { memoryMb: 64 })).status).toBe("memory_limit");
    expect((await py("import threading\nt = [threading.Thread(target=lambda: None) for _ in range(4)]\nfor x in t: x.start()\nfor x in t: x.join()\nprint('ok')", { memoryMb: 256 })).stdout).toBe("ok\n");
  });
});
