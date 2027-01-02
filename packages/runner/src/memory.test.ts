import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setFlagsFromString } from "node:v8";
import { runInNewContext } from "node:vm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { execute, measureRuntimes, readOnlyFilesKb, truncate, type RunRequest, type SandboxOptions } from "./execute.js";
import { statusOf } from "./watch.js";

/** The memory a learner is shown: what the program held, neither its runtime's own files nor the meter's share. */
const root = process.getuid?.() === 0;
let options: SandboxOptions;
beforeAll(async () => {
  options = { workRoot: await mkdtemp(join(tmpdir(), "parikshaa-memory-")), slot: root ? { uid: 61_801, gid: 61_801 } : null };
  await measureRuntimes(options);
}, 60_000);
afterAll(() => rm(options.workRoot, { recursive: true, force: true }));

const MB = 1024;
const shown = async (language: RunRequest["language"], source: string): Promise<number> => {
  const r = await execute({ language, source, tests: [{ id: "t", input: "", expected: "" }], limits: { timeMs: 10_000, memoryMb: 256 } }, options);
  const test = r.compiled ? r.tests[0]! : null;
  expect(test, JSON.stringify(r)).toMatchObject({ status: "passed" });
  return test!.memoryKb!;
};

/**
 * The middle of seven runs. A runtime's own memory is not the same from run to run: under gVisor an empty Node program
 * shows 10 to 20 MB, so one run against one other missed the limits below about 4 times in 100.
 */
const usually = async (language: RunRequest["language"], source: string): Promise<number> => {
  const runs: number[] = [];
  for (let i = 0; i < 7; i++) runs.push(await shown(language, source));
  return runs.sort((a, b) => a - b)[3]!;
};

/** A program of each language that holds and touches this many megabytes, and nothing else. */
const HOLDS: Readonly<Record<string, (mb: number) => string>> = {
  c: (mb) => `#include <stdlib.h>\nint main(void){size_t n=${mb}u<<20;volatile char*p=malloc(n+1);for(size_t i=0;i<n;i+=4096)p[i]=1;return 0;}`,
  cpp: (mb) => `#include <vector>\nint main(){std::vector<char> v((${mb}u<<20)+1);volatile char*p=v.data();for(size_t i=0;i<v.size();i+=4096)p[i]=1;}`,
  python: (mb) => `x = bytearray(${mb} << 20)\nfor i in range(0, len(x), 4096): x[i] = 1`,
  javascript: (mb) => `Buffer.alloc(${mb}<<20, 1)`,
  java: (mb) => `public class Main{public static void main(String[] a){byte[] b=new byte[${mb}<<20];java.util.Arrays.fill(b,(byte)1);}}`,
};

describe.skipIf(!root)("the memory shown", () => {
  it.each([
    ["c", 6],
    ["cpp", 8],
    ["python", 16],
    ["javascript", 32],
    ["java", 72],
  ] as const)("%s: a program that holds nothing shows its runtime's own working memory at most", async (language, most) => {
    expect(await shown(language, HOLDS[language]!(0))).toBeLessThan(most * MB);
  }, 30_000);

  it.each(Object.keys(HOLDS) as RunRequest["language"][])("%s: forty megabytes more are shown as forty megabytes more", async (language) => {
    const none = await usually(language, HOLDS[language]!(0));
    const forty = await usually(language, HOLDS[language]!(40));
    expect(forty - none).toBeGreaterThan(32 * MB);
    expect(forty - none).toBeLessThan(52 * MB);
  }, 120_000);

  it("counts what a script starts", async () => {
    expect(await shown("bash", "python3 -c 'x = b\"a\" * (60 << 20)'")).toBeGreaterThan(55 * MB);
  }, 30_000);

  it("leaves a program its signals and its exit, watched as it is", async () => {
    const source = "#include <signal.h>\n#include <unistd.h>\n#include <thread>\n#include <cstdlib>\nstatic volatile int got;\nint main(){signal(SIGUSR1,[](int){got=1;});raise(SIGUSR1);if(!got)return 4;std::thread t([]{exit(0);});t.join();}";
    expect(await shown("cpp", source)).toBeLessThan(8 * MB);
  }, 30_000);
});

/** Programs that hold far more than their limit, none of it where the limits of one process or of a heap see it. */
const TAKES: Readonly<Record<string, readonly [RunRequest["language"], string]>> = {
  "buffers outside Node's heap": ["javascript", "const kept = []; for (;;) kept.push(Buffer.alloc(48 << 20, 1));"],
  "many processes, each inside its limit": ["python", "import os, time\nfor _ in range(12):\n    if os.fork() == 0:\n        kept = b'x' * (80 << 20)\n        time.sleep(60)\ntime.sleep(60)"],
  "processes whose first thread is over": ["c", "#include <pthread.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\nstatic void *rest(void *a){sleep(60);return a;}\nint main(void){for(int i=0;i<12;i++)if(fork()==0){pthread_t t;volatile char *p=malloc(80<<20);for(size_t j=0;j<80u<<20;j+=4096)p[j]=1;pthread_create(&t,0,rest,0);pthread_exit(0);}sleep(60);return 0;}"],
};

describe.skipIf(!root)("the memory of a whole run", () => {
  it.each(Object.entries(TAKES))("is bounded, in one sandbox for all the tests or one for each: %s", async (_, [language, source]) => {
    const limits = { timeMs: 10_000, memoryMb: 128 };
    const tests = ["1", "2"].map((id) => ({ id, input: "", expected: "" }));
    for (const apart of [false, true]) {
      const r = await execute({ language, source, tests, limits }, { ...options, apart });
      expect(r.compiled && r.tests.map((t) => t.status), JSON.stringify(r)).toEqual(["memory_limit", "memory_limit"]);
      expect(r.compiled && r.tests[0]!.stderr).toContain("together. The memory limit is 128 MB.");
    }
  }, 60_000);

  it("leaves one that fits its limit alone, whatever its runtime takes beside it, and judges the test after one that did not", async () => {
    const source = "const n = +require('fs').readFileSync(0, 'utf8'); const kept = []; for (let i = 0; i < n; i++) kept.push(Buffer.alloc(16 << 20, i)); setTimeout(() => console.log('ok'), 300);";
    const tests = ["4", "1000", "0"].map((input) => ({ id: input, input, expected: "ok" }));
    const r = await execute({ language: "javascript", source, tests, limits: { timeMs: 10_000, memoryMb: 64 } }, options);
    expect(r.compiled && r.tests.map((t) => t.status)).toEqual(["passed", "memory_limit", "passed"]);
  }, 60_000);

  it("lets a program's first thread end before the others, where it holds what it may", async () => {
    const source = "#include <pthread.h>\n#include <stdio.h>\n#include <unistd.h>\nstatic void *rest(void *a){sleep(2);puts(\"ok\");return a;}\nint main(void){pthread_t t;pthread_create(&t,0,rest,0);pthread_exit(0);}";
    const r = await execute({ language: "c", source, tests: [{ id: "t", input: "", expected: "ok" }], limits: { timeMs: 10_000, memoryMb: 128 } }, options);
    expect(r.compiled && r.tests[0], JSON.stringify(r)).toMatchObject({ status: "passed" });
  }, 30_000);

  it("counts what a program shares with what it forked once", async () => {
    // 80 MB held once, by thirteen processes: as each has it, past the bound.
    const source = "import os, time\nkept = b'x' * (80 << 20)\nids = []\nfor _ in range(12):\n    pid = os.fork()\n    if pid == 0:\n        time.sleep(1)\n        os._exit(0)\n    ids.append(pid)\nfor pid in ids: os.waitpid(pid, 0)\nprint('ok')";
    const r = await execute({ language: "python", source, tests: [{ id: "t", input: "", expected: "ok" }], limits: { timeMs: 10_000, memoryMb: 128 } }, options);
    expect(r.compiled && r.tests[0], JSON.stringify(r)).toMatchObject({ status: "passed" });
  }, 30_000);

  it("has no way around: memory that is in no process is refused", async () => {
    const source = "import ctypes, os\nlibc = ctypes.CDLL(None)\ntry: print(os.memfd_create('x'))\nexcept OSError as e: print(e.errno)\nprint(libc.shmget(0, 1 << 20, 0o600), ctypes.CDLL('librt.so.1').mq_open(b'/x', os.O_CREAT | os.O_RDWR, 0o600, None))";
    const r = await execute({ language: "python", source, tests: [{ id: "t", input: "", expected: "1\n-1 -1" }] }, options);
    expect(r.compiled && r.tests[0]).toMatchObject({ status: "passed" });
  }, 30_000);
});

describe("a process's status", () => {
  it("says whose it is and what it holds, and that it has ended only when no thread of it runs on", () => {
    const status = (state: string, threads: number, held = "VmRSS:\t    2048 kB\n") => `Name:\tx\nState:\t${state}\nTgid:\t77\nUid:\t61000\t61000\t61000\t61000\n${held}Threads:\t${threads}\n`;
    expect(statusOf(status("R (running)", 1))).toEqual({ process: 77, uid: 61000, residentKb: 2048, ended: false, firstOver: false });
    expect(statusOf(status("Z (zombie)", 1, ""))).toEqual({ process: 77, uid: 61000, residentKb: 0, ended: true, firstOver: false });
    expect(statusOf(status("Z (zombie)", 3, ""))).toMatchObject({ ended: false, firstOver: true });
    expect(statusOf("")).toBeNull();
  });
});

describe("a report's text", () => {
  it("holds no more memory than its own length, cut or a part of what was printed", async () => {
    setFlagsFromString("--expose-gc");
    const gc = runInNewContext("gc") as () => void;
    const held = async () => {
      // A buffer's own memory is given back a turn after it is let go of.
      for (let i = 0; i < 3; i++) {
        gc();
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      const { heapUsed, external } = process.memoryUsage();
      return heapUsed + external;
    };
    const before = await held();
    const kept: string[] = [];
    for (let i = 0; i < 60; i++) {
      const printed = Buffer.alloc(1 << 20, 97 + (i % 26)).toString("latin1");
      kept.push(truncate(printed), truncate(printed.slice(100, 400)));
    }
    expect((await held()) - before).toBeLessThan(10 << 20);
    expect(kept[0]).toHaveLength(4096 + "\n… (1044480 more characters)".length);
    expect(truncate("क😀".repeat(3), 5)).toBe("क😀क\ud83d\n… (4 more characters)");
  });
});

describe("a process's read-only files", () => {
  it("adds up the files mapped to be read, and no other memory", () => {
    const map = (range: string, perms: string, path: string, rss: number) => `${range} ${perms} 00000000 00:00 0 ${path}\nSize: 9999 kB\nRss:  ${rss} kB\n`;
    const smaps = [map("55-56", "r-xp", "/usr/bin/node", 100), map("56-57", "rw-p", "/usr/bin/node", 7), map("57-58", "r--p", "/usr/lib/libc.so.6", 20), map("58-59", "rw-p", "", 5000), map("59-5a", "r--p", "[vvar]", 3), map("5a-5b", "r-xp", "/tmp/parikshaa-runs/run-x/main", 40)].join("");
    expect(readOnlyFilesKb(smaps)).toBe(120);
    expect(readOnlyFilesKb("")).toBe(0);
  });
});
