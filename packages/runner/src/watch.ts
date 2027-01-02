import { execFile } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import type { Limits, Slot } from "./execute.js";

/**
 * The memory of a whole run, held to a bound.
 *
 * The limits set on a run (execute.ts) count for each process by itself, and what Node and the JVM keep outside their heap
 * is under none of them. The container's own limit is shared by every slot and by this server. So the runner looks at what
 * each slot's uid holds, many times a second, and stops a run past `wholeRunMb`.
 *
 * That bound is no judge of an answer, whose limit is the question's own: it is wide enough for every runtime at its
 * heap's limit, with as much again beside it. From this server's /proc, outside the run's namespaces, so a program can
 * neither see the look nor stop it.
 *
 * What each process holds, added up, is quick to ask and says too much: a page shared by a program and what it forked
 * counts for each, and so does its runtime's own file. So past the bound the exact sum is taken (OWN), beside the looks,
 * and again only when the quick one has grown by what was still free. Past `SURE` times the bound it is not waited for.
 */

/** Megabytes a runtime takes with nothing in its heap, its own files counted: Java's 212 is the most (as gVisor counts). */
const RUNTIME_MB = 320;

/** The most a run may hold in all its processes together, in MB. */
export const wholeRunMb = (limits: Limits): number => 2 * limits.memoryMb + RUNTIME_MB;

/** Between two looks. A look at many processes takes longer, and the next one waits in proportion. */
const LOOK_MS = 50;

/** How many times the bound the quick sum may reach without the exact one. */
const SURE = 3;
/** The longest the exact sum may take, in ms: a program can make its own list very long. Then the quick one holds. */
const EXACT_MS = 1000;

/**
 * What of each process's memory is its own, in KiB: of what several share, its part, and of a file it has mapped to
 * read, only what was written over. The arguments are where in /proc to read it; a line for each that could be read.
 * Run as the slot's uid, which the kernel shows its own processes to; the runner's root, without more, it does not.
 */
const OWN = `import sys
for at in sys.argv[1:]:
    own, any_map = 0, False
    try:
        with open('/proc/' + at + '/smaps', 'rb') as f:
            word = b'Pss:'
            for line in f:
                if line.startswith(word): own += int(line.split()[1])
                elif b'-' in line.split(b' ', 1)[0]:
                    any_map = True
                    parts = line.split(None, 5)
                    path = parts[5].strip() if len(parts) > 5 else b''
                    file = path.startswith(b'/') and b'w' not in parts[1] and not path.startswith((b'/tmp/', b'/dev/', b'/proc/')) and not path.endswith(b'(deleted)')
                    word = b'Anonymous:' if file else b'Pss:'
    except OSError: continue
    if any_map: print(at, own)
print('done')
`;

interface Watched {
  readonly slot: Slot;
  readonly limitKb: number;
  readonly over: () => void;
  /** The exact sum last taken, and the quick one when it was. */
  exact: { readonly ownKb: number; heldKb: number };
  asking: boolean;
}
const watched = new Map<number, Watched>();
let timer: ReturnType<typeof setTimeout> | null = null;

/** What a process's status file says, or a thread's: which process it is of, whose it is, what it holds, and whether it has ended and only waits to be collected. */
export function statusOf(status: string): { readonly process: number; readonly uid: number; readonly residentKb: number; readonly ended: boolean; readonly firstOver: boolean } | null {
  const uid = /^Uid:\s+(\d+)/m.exec(status);
  if (uid === null) return null;
  const over = /^State:\s+[ZX]/m.test(status);
  const others = !/^Threads:\s+[01]$/m.test(status);
  return {
    process: Number(/^Tgid:\s+(\d+)/m.exec(status)?.[1] ?? 0),
    uid: Number(uid[1]),
    residentKb: Number(/^VmRSS:\s+(\d+) kB/m.exec(status)?.[1] ?? 0),
    // A first thread that is over, with others that run on, is shown as ended too: that process has not.
    ended: over && !others,
    firstOver: over && others,
  };
}

/** A process's status; null when it is gone. */
export function readStatus(pid: string): ReturnType<typeof statusOf> {
  try {
    return statusOf(readFileSync(`/proc/${pid}/status`, "latin1"));
  } catch {
    return null;
  }
}

/** How many ids after a process's own its other threads are looked for among. Looking costs some 10 us each. */
const NEAR = 4096;
/** How long a process may have no thread to be found before it is taken to hold more than any bound. */
const LOST_MS = 500;
/** By process whose first thread is over: the thread its memory is read at, or since when none is found. */
const others = new Map<string, string | number>();

/**
 * Where in /proc the memory of a process is told whose first thread is over while others run on, and how much it holds:
 * the kernel tells it at a thread that runs, and not at the first. gVisor does not list those threads, nor Linux among
 * the processes, but both answer for one by its number, which is a little above the process's own.
 */
export function atOtherThread(pid: string): { readonly at: string; readonly residentKb: number } {
  const known = others.get(pid);
  const from = Number(pid);
  const places = typeof known === "string" ? [known] : [];
  for (let n = from + 1; n <= from + NEAR; n++) places.push(String(n));
  // Ids begin again at the lowest once the highest is given out.
  if (typeof known === "number") for (let n = 2; n <= NEAR; n++) places.push(String(n));
  for (const at of places) {
    if (!existsSync(`/proc/${at}/status`)) continue;
    const is = readStatus(at);
    if (is === null || is.process !== from || is.residentKb === 0) continue;
    if (others.size > 1000) others.clear();
    others.set(pid, at);
    return { at, residentKb: is.residentKb };
  }
  const since = typeof known === "number" ? known : performance.now();
  // It may have ended between two looks: then it is not asked for again.
  others.set(pid, since);
  return { at: pid, residentKb: performance.now() - since < LOST_MS ? 0 : Number.POSITIVE_INFINITY };
}

/** By process: where in /proc its memory is told, and how much it holds by the quick look, in KiB. */
type Held = ReadonlyMap<string, { readonly at: string; readonly residentKb: number }>;
const sumOf = (held: Held): number => [...held.values()].reduce((n, { residentKb }) => n + residentKb, 0);

/**
 * The exact sum for processes that hold this much by the quick one. One that lives and could not be read (it may not be,
 * or the thread it was to be read at has ended since) is taken as the quick one has it.
 */
function ownOf({ uid, gid }: Slot, held: Held): Promise<number> {
  return new Promise((resolve) => {
    const places = [...held.values()].map(({ at }) => at);
    execFile("python3", ["-I", "-S", "-c", OWN, ...places], { uid, gid, cwd: "/", env: { PATH: process.env["PATH"] ?? "/usr/bin:/bin" }, timeout: EXACT_MS, killSignal: "SIGKILL" }, (error, stdout) => {
      if (error !== null || !stdout.endsWith("done\n")) return resolve(sumOf(held));
      const own = new Map(stdout.split("\n").map((line) => line.split(" ") as [string, string]));
      let kb = 0;
      for (const [pid, { at, residentKb }] of held) {
        const exact = own.get(at);
        if (exact !== undefined) kb += Number(exact);
        else if (readStatus(pid)?.ended === false) kb += residentKb;
      }
      resolve(kb);
    });
  });
}

/** Said once: the run is being stopped. */
function stop(run: Watched): void {
  if (watched.get(run.slot.uid) !== run) return;
  watched.delete(run.slot.uid);
  run.over();
}

async function askExactly(run: Watched, held: Held): Promise<void> {
  run.asking = true;
  const ownKb = await ownOf(run.slot, held);
  run.exact = { ownKb, heldKb: sumOf(held) };
  run.asking = false;
  if (ownKb > run.limitKb) stop(run);
}

function look(): void {
  const began = performance.now();
  const held = new Map<number, Map<string, { readonly at: string; readonly residentKb: number }>>();
  for (const pid of readdirSync("/proc")) {
    if (!/^\d+$/.test(pid)) continue;
    const process = readStatus(pid);
    if (process === null || process.ended || !watched.has(process.uid)) continue;
    if (!held.has(process.uid)) held.set(process.uid, new Map());
    held.get(process.uid)!.set(pid, process.firstOver ? atOtherThread(pid) : { at: pid, residentKb: process.residentKb });
  }
  for (const [uid, processes] of held) {
    const run = watched.get(uid)!;
    const kb = sumOf(processes);
    // From the least since then: what an ended process gave back must not hide what another takes.
    run.exact.heldKb = Math.min(run.exact.heldKb, kb);
    if (kb > SURE * run.limitKb) stop(run);
    else if (!run.asking && run.exact.ownKb + kb - run.exact.heldKb > run.limitKb) void askExactly(run, processes);
  }
  if (watched.size === 0) others.clear();
  timer = watched.size === 0 ? null : setTimeout(look, Math.max(LOOK_MS, 4 * (performance.now() - began))).unref();
}

/** Watches what a slot's uid holds until the function it gives is called; `over` is called once, if it passes the bound. */
export function watchMemory({ uid, gid }: Slot, limits: Limits, over: () => void): () => void {
  const run: Watched = { slot: { uid, gid }, limitKb: wholeRunMb(limits) * 1024, over, exact: { ownKb: 0, heldKb: 0 }, asking: false };
  watched.set(uid, run);
  timer ??= setTimeout(look, LOOK_MS).unref();
  return () => {
    if (watched.get(uid) === run) watched.delete(uid);
  };
}
