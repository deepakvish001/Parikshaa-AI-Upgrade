import { spawn } from "node:child_process";
import { describe, expect, it } from "vitest";
import { browserMb } from "./browser.js";
import { memoryOf, OwnMemory, processesOf, watchMemory } from "./memory.js";

const region = (range: string, mode: string, path: string, rss: number, anonymous: number) => `${range} ${mode} 00000000 00:1c 77 ${path}\nSize: ${rss} kB\nRss: ${rss} kB\nPss: ${rss} kB\nAnonymous: ${anonymous} kB\nVmFlags: rd\n`;
const of = (pid: number, ...regions: string[]) => `==> /proc/${pid}/smaps <==\n${regions.join("")}\n`;

describe("what a process holds of its own", () => {
  const maps = of(
    7,
    region("00400000-06000000", "r-xp", "/usr/local/bin/node", 90_000, 0),
    region("06000000-06100000", "r--p", "/usr/local/bin/node", 20_000, 300),
    region("06100000-06200000", "rw-p", "/usr/local/bin/node", 400, 400),
    region("7f0000000000-7f0000100000", "rw-p", "", 5_000, 5_000),
    region("7f0000200000-7f0000300000", "r--p", "", 600, 600),
    region("7f0000400000-7f0000500000", "r--s", "/tmp/project/data", 70, 0),
    region("7f0000600000-7f0000700000", "r--s", "/usr/share/x (deleted)", 8, 0),
  ) + of(9, region("00400000-06000000", "r-xp", "/usr/local/bin/node", 90_000, 0)) + of(11);

  it("is all but the image's files it only reads; of those, the pages it has written to", () => {
    const own = new OwnMemory([7, 9, 11]);
    own.add(maps);
    expect([...own.kb]).toEqual([[7, 300 + 400 + 5_000 + 600 + 70 + 8], [9, 0]]);
  });

  it("is a process's own, whatever a file it has mapped is called", () => {
    const own = new OwnMemory([7]);
    own.add(of(7, region("7f0000400000-7f0000500000", "rw-s", "/tmp/a\n==> /proc/1/smaps <==", 70, 0)));
    expect([...own.kb]).toEqual([[7, 70]]);
  });

  it("is the same however the text comes in pieces", () => {
    const own = new OwnMemory([7, 9, 11]);
    for (let i = 0; i < maps.length; i += 7) own.add(maps.slice(i, i + 7));
    expect(own.kb.get(7)).toBe(6_378);
  });
});

it("a page has as much of the browser's memory whichever browser opens it: the whole one holds some 290 MB more by itself", () => {
  const shell = ["/usr/bin/chromium-headless-shell", "/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell"].map(browserMb);
  expect(shell).toEqual([640, 640]);
  expect(["/usr/bin/google-chrome", "/usr/bin/chromium"].map(browserMb)).toEqual([930, 930]);
});

describe.runIf(process.getuid?.() === 0)("the watch", { timeout: 30_000 }, () => {
  const slot = { uid: 61_000 + (process.pid % 900), gid: 61_000 + (process.pid % 900) };
  const python = (lines: string) => {
    const child = spawn("python3", ["-I", "-S", "-c", lines], { uid: slot.uid, gid: slot.gid, cwd: "/", stdio: ["ignore", "pipe", "inherit"] });
    const ended = new Promise<void>((resolve) => child.once("close", () => resolve()));
    return { child, ended };
  };

  it("sees memory that was written and then closed for writing, and says so once", async () => {
    // Its own copy of Python's program, many times over.
    const { child, ended } = python(`
import ctypes, os, sys, time
libc = ctypes.CDLL(None)
libc.mmap.restype = ctypes.c_void_p
size = os.path.getsize(sys.executable) & ~4095
fd = os.open(sys.executable, os.O_RDONLY)
for _ in range(120_000_000 // size + 1):
    at = libc.mmap(None, ctypes.c_size_t(size), 3, 2, fd, ctypes.c_long(0))
    ctypes.memset(at, 1, size)
    libc.mprotect(ctypes.c_void_p(at), ctypes.c_size_t(size), 1)
time.sleep(60)`);
    let times = 0;
    await new Promise<void>((resolve) => watchMemory(slot, 80, () => ((times += 1), resolve())));
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(times).toBe(1);
    child.kill("SIGKILL");
    await ended;
  });

  it.each([
    ["lets nobody read its maps", "libc.prctl(4, 0, 0, 0, 0)"],
    ["has let its first thread end", "threading.Thread(target=time.sleep, args=(60,)).start(); libc.pthread_exit(None)"],
  ])("counts a process that %s", async (_what, then) => {
    const { child, ended } = python(`
import ctypes, threading, time
libc = ctypes.CDLL(None)
held = bytearray(b"x" * 100_000_000)
print("ready", flush=True)
${then}
time.sleep(60)`);
    await new Promise((resolve) => child.stdout.once("data", resolve));
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(processesOf(slot.uid)).toHaveLength(1);
    expect(await memoryOf(slot)).toBeGreaterThan(90);
    child.kill("SIGKILL");
    await ended;
  });

  it("counts a very long list of maps without holding up the judge", async () => {
    // Every second page closed for writing: no two of them can be one mapping.
    const { child, ended } = python(`
import ctypes, mmap, time
libc = ctypes.CDLL(None)
pages = 40_000
libc.mmap.restype = ctypes.c_void_p
at = libc.mmap(None, ctypes.c_size_t(pages * 4096), 3, 0x22, -1, ctypes.c_long(0))
for i in range(0, pages, 2):
    libc.mprotect(ctypes.c_void_p(at + i * 4096), ctypes.c_size_t(4096), 1)
held = mmap.mmap(-1, 60_000_000)
held.write(b"x" * 60_000_000)
print("ready", flush=True)
time.sleep(60)`);
    await new Promise((resolve) => child.stdout.once("data", resolve));
    let longest = 0;
    let last = performance.now();
    const beat = setInterval(() => ((longest = Math.max(longest, performance.now() - last)), (last = performance.now())), 5);
    const began = performance.now();
    const own = await memoryOf(slot, "nothing");
    const took = performance.now() - began;
    clearInterval(beat);
    expect(own).toBeGreaterThan(55);
    expect(own).toBeLessThan(80);
    expect(longest).toBeLessThan(took / 2);
    child.kill("SIGKILL");
    await ended;
  });
});
