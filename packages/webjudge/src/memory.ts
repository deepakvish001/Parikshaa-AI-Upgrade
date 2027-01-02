import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { atOtherThread, type Slot } from "@parikshaa/runner";

/** How much memory a uid's processes have made their own, and the watch that ends them when it is too much. */

/** What a process's status file says, or a thread's; null when it is gone. */
function statusOf(at: string): { readonly uid: number; readonly heldKb: number; readonly ended: boolean; readonly threads: number } | null {
  let text: string;
  try {
    text = readFileSync(`/proc/${at}/status`, "latin1");
  } catch {
    return null;
  }
  const number = (name: string) => Number(new RegExp(`^${name}:\\s+(\\d+)`, "m").exec(text)?.[1] ?? 0);
  return { uid: number("Uid"), heldKb: number("VmRSS"), ended: /^State:\s+[ZX]/m.test(text), threads: number("Threads") };
}
interface Held {
  readonly pid: number;
  /** Where in /proc its memory is told: a process whose first thread is over tells it at another. */
  readonly at: string;
  readonly kb: number;
}
/** The living processes of a uid, with what each holds. From the judge's own /proc, which shows those of the namespaces too. */
export function processesOf(uid: number): Held[] {
  const out: Held[] = [];
  for (const pid of readdirSync("/proc")) {
    if (!/^\d+$/.test(pid)) continue;
    const is = statusOf(pid);
    if (is === null || is.uid !== uid) continue;
    if (!is.ended) out.push({ pid: Number(pid), at: pid, kb: is.heldKb });
    else if (is.threads > 1) {
      const { at, residentKb } = atOtherThread(pid);
      out.push({ pid: Number(pid), at, kb: residentKb });
    }
  }
  return out;
}

/**
 * What of each process's memory is its own, in KB, from their smaps as `head -v` gives them, in pieces of any size: all but
 * the files of the image it has mapped to read, Node's own program above all (some 110 MB, one copy for every process, which
 * gVisor counts to each). What it can write, what stands under `/tmp` and what it shares without a file is counted whole; of
 * the image's files, the pages it has written to (`Anonymous`), whether or not it may still write there.
 */
export class OwnMemory {
  /** By the number in /proc it was read at; one whose maps could not be read is not here. */
  readonly kb = new Map<number, number>();
  readonly #asked: ReadonlySet<number>;
  #pid = 0;
  #whole = true;
  #rest = "";

  constructor(asked: readonly number[]) {
    this.#asked = new Set(asked);
  }

  add(text: string): void {
    const lines = (this.#rest + text).split("\n");
    this.#rest = lines.pop()!;
    for (const line of lines) this.#take(line);
  }

  #take(line: string): void {
    const rss = line.startsWith("Rss:");
    if (rss || line.startsWith("Anonymous:")) {
      const before = this.kb.get(this.#pid) ?? 0;
      this.kb.set(this.#pid, before + (rss === this.#whole ? Number.parseInt(line.slice(line.indexOf(":") + 1), 10) : 0));
      return;
    }
    // Its address, what may be done with it, where in the file, the device, the inode, and the file's name.
    const [address, may, , , , ...name] = line.split(" ");
    if (may !== undefined && /^[0-9a-f]+-[0-9a-f]+$/.test(address!)) {
      const file = name.join(" ").trimStart();
      this.#whole = may.includes("w") || !file.startsWith("/") || ["/tmp/", "/dev/", "/proc/"].some((place) => file.startsWith(place)) || file.endsWith(" (deleted)");
      return;
    }
    // Only one that was asked for: a file's name may hold a line that looks like this.
    const next = Number(/^==> \/proc\/(\d+)\/smaps <==$/.exec(line)?.[1]);
    if (this.#asked.has(next)) this.#pid = next;
  }
}

/** The longest a look at the maps may take, and the most it may read: a program can make its own list very long. */
const MAPS = { ms: 2_000, bytes: 32 * 1024 * 1024 } as const;
/**
 * The kernel shows a smaps to its own uid, or to a root that may trace every process (SYS_PTRACE), which the judge's container
 * may not. So a helper of ours reads them as that uid. It stands outside the program's namespaces, which can neither see it nor
 * signal it. The judge goes on with its other work meanwhile. Cut short, nothing is known: the last would look smaller than it is.
 * `away`: no longer wanted; the helper has the uid of what is looked at, so whoever waits for that uid to be free waits for it too.
 */
function ownKbOf({ uid, gid }: Slot, places: readonly string[], away?: AbortSignal): Promise<ReadonlyMap<number, number>> {
  return new Promise((resolve) => {
    const child = spawn("head", ["-v", "-c", String(MAPS.bytes), ...places.map((at) => `/proc/${at}/smaps`)], { cwd: "/", env: { PATH: "/usr/local/bin:/usr/bin:/bin", LANG: "C.UTF-8" }, uid, gid, stdio: ["ignore", "pipe", "ignore"] });
    const own = new OwnMemory(places.map(Number));
    let bytes = 0;
    let cut = false;
    const stop = () => ((cut = true), child.kill("SIGKILL"));
    const timer = setTimeout(stop, MAPS.ms);
    away?.addEventListener("abort", stop, { once: true });
    child.stdout.setEncoding("latin1").on("data", (text: string) => {
      if (cut) return;
      if ((bytes += text.length) > MAPS.bytes) stop();
      else own.add(text);
    });
    // Its exit code says only that one of them had ended.
    const done = () => (clearTimeout(timer), resolve(cut ? new Map() : own.kb));
    child.once("error", () => ((cut = true), done())).once("close", (_code, signal) => ((cut ||= signal !== null), done()));
  });
}

/** One that lives and whose maps could not be read: counted with all it holds, or not at all. */
export type Unread = "whole" | "nothing";
/** What a uid's processes have made their own of memory, in MB. */
export async function memoryOf(slot: Slot, unread: Unread = "whole", away?: AbortSignal): Promise<number> {
  const held = processesOf(slot.uid);
  if (held.length === 0) return 0;
  const own = await ownKbOf(slot, held.map((p) => p.at), away);
  const living = new Set(processesOf(slot.uid).map((p) => p.pid));
  // One that ended meanwhile holds nothing.
  return held.reduce((n, { pid, at, kb }) => n + (own.get(Number(at)) ?? (unread === "whole" && living.has(pid) ? kb : 0)), 0) / 1024;
}

/** How often a program's memory is looked at. */
const WATCH_MS = 100;
/**
 * Calls `over`, once, when a uid's processes have made more than so many MB their own. The exact count is dear, so it is taken
 * again only when what they hold in all has grown enough since the last one to pass the limit, one at a time, and with as long a
 * rest after it as it took. The answer ends the watch.
 */
export function watchMemory(slot: Slot, limitMb: number, over: () => void, unread: Unread = "whole"): () => void {
  const last = { held: 0, own: 0 };
  const ended = new AbortController();
  let counting = false;
  let rested = 0;
  const look = async () => {
    const held = processesOf(slot.uid).reduce((n, p) => n + p.kb, 0) / 1024;
    // From the least since then: what an ended process gave back must not hide what another takes.
    last.held = Math.min(last.held, held);
    if (counting || last.own + held - last.held <= limitMb || performance.now() < rested) return;
    counting = true;
    last.held = held;
    const began = performance.now();
    last.own = await memoryOf(slot, unread, ended.signal);
    counting = false;
    rested = 2 * performance.now() - began;
    if (last.own <= limitMb || ended.signal.aborted) return;
    stop();
    over();
  };
  const timer = setInterval(() => void look(), WATCH_MS);
  const stop = () => {
    clearInterval(timer);
    ended.abort();
  };
  return stop;
}
