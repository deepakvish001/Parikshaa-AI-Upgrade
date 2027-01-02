import { execFile } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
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
 * What of each process's memory (its numbers are the arguments) is its own, in KiB, added up: of what several share, its
 * part, and of a file it has mapped to read, only what was written over. One it may not read is named on a line by itself.
 * Run as the slot's uid, which the kernel shows its own processes to; the runner's root, without more, it does not.
 */
const OWN = `import sys
kb = 0
for pid in sys.argv[1:]:
    own = 0
    try:
        with open('/proc/' + pid + '/smaps', 'rb') as f:
            word = b'Pss:'
            for line in f:
                if line.startswith(word): own += int(line.split()[1])
                elif b'-' in line.split(b' ', 1)[0]:
                    at = line.split(None, 5)
                    path = at[5].strip() if len(at) > 5 else b''
                    file = path.startswith(b'/') and b'w' not in at[1] and not path.startswith((b'/tmp/', b'/dev/', b'/proc/')) and not path.endswith(b'(deleted)')
                    word = b'Anonymous:' if file else b'Pss:'
    except (FileNotFoundError, ProcessLookupError): continue
    except OSError:
        print(pid)
        continue
    kb += own
print('own', kb)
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

/** What a process's status file says: whose it is, what it holds, and whether it has ended and only waits to be collected. */
export function statusOf(status: string): { readonly uid: number; readonly residentKb: number; readonly ended: boolean } | null {
  const uid = /^Uid:\s+(\d+)/m.exec(status);
  if (uid === null) return null;
  return {
    uid: Number(uid[1]),
    residentKb: Number(/^VmRSS:\s+(\d+) kB/m.exec(status)?.[1] ?? 0),
    // A first thread that is over, with others that run on, is shown as ended too: that process has not.
    ended: /^State:\s+[ZX]/m.test(status) && /^Threads:\s+[01]$/m.test(status),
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

/**
 * Where in /proc a process's memory is told, and how much it holds there. One whose first thread is over, while others
 * run on, tells it at a thread that runs.
 */
function memoryAt(pid: string, { residentKb }: NonNullable<ReturnType<typeof statusOf>>): readonly [at: string, kb: number] {
  if (residentKb > 0) return [pid, residentKb];
  let threads: string[] = [];
  try {
    threads = readdirSync(`/proc/${pid}/task`);
  } catch {
    // It ended meanwhile.
  }
  for (const thread of threads) {
    const at = `${pid}/task/${thread}`;
    const kb = readStatus(at)?.residentKb ?? 0;
    if (kb > 0) return [at, kb];
  }
  return [pid, 0];
}

/** By where in /proc it is told, in KiB. */
type Held = ReadonlyMap<string, number>;
const sumOf = (held: Held): number => [...held.values()].reduce((n, kb) => n + kb, 0);

/** The exact sum for processes that hold this much by the quick one. What cannot be told is taken as the quick one has it. */
function ownOf({ uid, gid }: Slot, held: Held): Promise<number> {
  return new Promise((resolve) => {
    execFile("python3", ["-I", "-S", "-c", OWN, ...held.keys()], { uid, gid, cwd: "/", env: { PATH: process.env["PATH"] ?? "/usr/bin:/bin" }, timeout: EXACT_MS, killSignal: "SIGKILL" }, (error, stdout) => {
      const own = /^own (\d+)$/m.exec(stdout);
      if (error !== null || own === null) return resolve(sumOf(held));
      resolve(stdout.split("\n").reduce((n, pid) => n + (held.get(pid) ?? 0), Number(own[1])));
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
  const held = new Map<number, Map<string, number>>();
  for (const pid of readdirSync("/proc")) {
    if (!/^\d+$/.test(pid)) continue;
    const process = readStatus(pid);
    if (process === null || process.ended || !watched.has(process.uid)) continue;
    if (!held.has(process.uid)) held.set(process.uid, new Map());
    held.get(process.uid)!.set(...memoryAt(pid, process));
  }
  for (const [uid, processes] of held) {
    const run = watched.get(uid)!;
    const kb = sumOf(processes);
    // From the least since then: what an ended process gave back must not hide what another takes.
    run.exact.heldKb = Math.min(run.exact.heldKb, kb);
    if (kb > SURE * run.limitKb) stop(run);
    else if (!run.asking && run.exact.ownKb + kb - run.exact.heldKb > run.limitKb) void askExactly(run, processes);
  }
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
