import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { execute, measureRuntimes, readOnlyFilesKb, type RunRequest, type SandboxOptions } from "./execute.js";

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

describe("a process's read-only files", () => {
  it("adds up the files mapped to be read, and no other memory", () => {
    const map = (range: string, perms: string, path: string, rss: number) => `${range} ${perms} 00000000 00:00 0 ${path}\nSize: 9999 kB\nRss:  ${rss} kB\n`;
    const smaps = [map("55-56", "r-xp", "/usr/bin/node", 100), map("56-57", "rw-p", "/usr/bin/node", 7), map("57-58", "r--p", "/usr/lib/libc.so.6", 20), map("58-59", "rw-p", "", 5000), map("59-5a", "r--p", "[vvar]", 3), map("5a-5b", "r-xp", "/tmp/parikshaa-runs/run-x/main", 40)].join("");
    expect(readOnlyFilesKb(smaps)).toBe(120);
    expect(readOnlyFilesKb("")).toBe(0);
  });
});
