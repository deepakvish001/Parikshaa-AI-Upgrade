import { execFile, spawn, spawnSync, type ChildProcess } from "node:child_process";
import { randomUUID } from "node:crypto";
import { chmod, chown, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { Readable, Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import type { WebFiles } from "@parikshaa/core";
import { confined, NAMESPACES, sweep, type Slot } from "@parikshaa/runner";
import { CALLER, SUPERVISOR } from "./inside.js";

/**
 * A learner's server and what calls it, in namespaces of their own (docs/learn/WEB-STUDIO.md, part three).
 *
 *   judge (here) ── orders, news ──> supervisor, root in the namespaces
 *        │                             ├─ caller, uid B: sends a request to 127.0.0.1, hands the answer back
 *        └── requests, answers ─────────┘
 *                                      └─ the learner's `node server.js`, uid A: its log goes to the judge
 *
 * What a check expects never enters: the judge alone knows it. The program and the caller each have a uid without a
 * capability and the run's seccomp filter, and the network is a loopback nobody else is on.
 *
 * Without a slot (a developer's machine, no root) there is none of that: a random port of the machine itself.
 */
export interface BoxOptions {
  readonly files: WebFiles;
  /** The file that starts: `server.js`. */
  readonly entry: string;
  readonly workRoot: string;
  readonly slot: Slot | null;
}

export interface SentRequest {
  readonly method: string;
  readonly path: string;
  readonly headers: readonly (readonly [name: string, value: string])[];
  readonly body: Uint8Array | null;
}
export type Answer =
  | { readonly status: number; readonly headers: readonly (readonly [name: string, value: string])[]; readonly body: Buffer; readonly ms: number }
  /** `late`: no whole answer in time. `long`: over the size an answer may have. `refused`: nobody listens. `closed`: the line was dropped. `bad`: not HTTP. */
  | { readonly error: "late" | "long" | "refused" | "closed" | "bad" };

/** How the program ended by itself, or was ended for its memory. */
export type End = { readonly code: number } | { readonly memory: true };

export interface Box {
  /** Starts the program and waits until it takes a connection: `up`, how it ended, or `silent` when it does neither in time. */
  start(env?: Readonly<Record<string, string>>): Promise<"up" | "silent" | End>;
  /** Runs the program to its end, with what it writes to standard output alone; `null` when it had to be ended. */
  run(args: readonly string[], stdin: string, env?: Readonly<Record<string, string>>): Promise<{ readonly end: End | null; readonly output: string }>;
  /** A file of the project as it is now, read with the program's own rights and no more. Null when there is none to read. */
  file(path: string): Promise<string | null>;
  /** Ends the program and everything it left running; its files stay. */
  stop(): Promise<void>;
  /** Several at once when more than one. */
  ask(requests: readonly SentRequest[], ms?: number): Promise<readonly Answer[]>;
  /** What the program has printed since it first started, both outputs as they came, cut at `LOG_MOST`. */
  log(): Promise<string>;
  /** How the program running now has ended; null while it runs. */
  ended(): End | null;
  close(): Promise<void>;
}

/** The box itself broke, which is never the learner's doing: no verdict. */
export class BoxBroken extends Error {
  override readonly name = "BoxBroken";
}

export const START_MS = 10_000;
export const RUN_MS = 10_000;
export const ANSWER_MS = 5_000;
export const ANSWER_MOST = 1024 * 1024;
export const LOG_MOST = 256 * 1024;
const FILE_MOST = 256 * 1024;
const MEMORY_MB = 256;
/** Of all its threads and children together. */
const PROGRAM = { files: 256, processes: 64, fileBytes: 16 * 1024 * 1024, cpuSeconds: 20 } as const;
const PORT = 3000;

export const SERVER_KIT = fileURLToPath(new URL("../../server-kit/node_modules", import.meta.url));

/** The caller's own uid, far from every slot's (62000 and up, sixteen at most). */
const callerOf = (slot: Slot): Slot => ({ uid: slot.uid + 1000, gid: slot.gid + 1000 });

export async function openBox(options: BoxOptions): Promise<Box> {
  const { slot } = options;
  const dir = await mkdtemp(join(options.workRoot, "server-"));
  const home = join(dir, "app");
  await mkdir(home);
  for (const [path, text] of Object.entries(options.files)) {
    await mkdir(dirname(join(home, path)), { recursive: true });
    await writeFile(join(home, path), text);
    if (slot !== null) await chown(join(home, path), slot.uid, slot.gid);
  }
  // Beside the project and not in it: found by Node on its way up, and not the program's to change.
  await symlink(SERVER_KIT, join(dir, "node_modules"));
  if (slot !== null) {
    for (const path of new Set(["", ...Object.keys(options.files).map((f) => dirname(f))])) await chown(join(home, path), slot.uid, slot.gid);
    await chmod(dir, 0o711);
    await chmod(home, 0o700);
  }

  const port = slot === null ? 20_000 + Math.floor(Math.random() * 30_000) : PORT;
  const wrap = (argv: readonly string[], who: Slot | null, process: typeof PROGRAM | undefined) =>
    confined(argv, { limits: { timeMs: 60_000, memoryMb: MEMORY_MB }, addressSpace: false, slot: who, process: process ?? { files: 64, processes: 32, fileBytes: 0, cpuSeconds: 60 } });
  const conf = {
    up: slot !== null,
    uid: slot?.uid ?? null,
    gid: slot?.gid ?? null,
    memoryKb: MEMORY_MB * 1024,
    env: { PATH: "/usr/local/bin:/usr/bin:/bin", LANG: "C.UTF-8", HOME: home, TMPDIR: home },
    caller: wrap(["python3", "-I", "-S", "-u", "-c", CALLER], slot === null ? null : callerOf(slot), undefined),
    program: wrap([process.execPath, "--max-old-space-size=128", options.entry], slot, PROGRAM),
  };
  const argv = [...(slot === null ? [] : NAMESPACES), "python3", "-I", "-S", "-c", SUPERVISOR, JSON.stringify(conf)];
  const child: ChildProcess = spawn(argv[0]!, argv.slice(1), {
    cwd: home,
    // Nothing of the judge's own environment, its token least of all.
    env: { PATH: conf.env.PATH, LANG: conf.env.LANG },
    detached: true,
    stdio: ["pipe", "pipe", "pipe", "pipe", "pipe", "pipe", "pipe"],
  });
  const pipes = child.stdio as readonly unknown[];
  const [asks, answers] = [pipes[4] as Writable, pipes[5] as Readable];
  let said = "";
  child.stderr!.on("data", (chunk: Buffer) => (said = (said + chunk.toString("utf8")).slice(-4000)));
  const both = new Printed();
  const output = new Printed();
  let marks: { readonly word: Buffer; readonly seen: () => void } | null = null;
  for (const [from, to] of [[pipes[3] as Readable, [both, output]], [pipes[6] as Readable, [both]]] as const) {
    let held = Buffer.alloc(0);
    // Read to its end whatever its length: a program that talks too much must not stand still for it.
    from.on("data", (chunk: Buffer) => {
      let text = held.length === 0 ? chunk : Buffer.concat([held, chunk]);
      held = Buffer.alloc(0);
      if (marks !== null) {
        const at = text.indexOf(marks.word);
        if (at >= 0) {
          for (const each of to) each.add(text.subarray(0, at));
          text = text.subarray(at + marks.word.length);
          marks.seen();
        } else {
          // Its beginning may stand at the end of this piece.
          const keep = Math.min(text.length, marks.word.length - 1);
          held = Buffer.from(text.subarray(text.length - keep));
          text = text.subarray(0, text.length - keep);
        }
      }
      for (const each of to) each.add(text);
    });
  }

  let gone: BoxBroken | null = null;
  const waiting = new Set<(broken: BoxBroken) => void>();
  const closed = new Promise<void>((resolve) => {
    const over = (why: string) => {
      gone ??= new BoxBroken(`The box ended: ${said.trim().split("\n").slice(-3).join(" | ") || why}`);
      for (const fail of waiting) fail(gone);
      waiting.clear();
      resolve();
    };
    child.once("close", () => over("it said nothing"));
    child.once("error", (error) => over(error.message));
  });
  for (const pipe of child.stdio) pipe?.on("error", () => undefined);

  let end: End | null = null;
  const heard: ((news: Record<string, unknown>) => void)[] = [];
  lines(child.stdout!, 1024 * 1024, (news) => {
    if (news["news"] === "exit") end ??= { code: Number(news["code"]) };
    else if (news["news"] === "memory") end = { memory: true };
    else if (news["news"] === "caller") {
      gone ??= new BoxBroken("The caller ended");
      for (const fail of waiting) fail(gone);
      waiting.clear();
    }
    for (const hear of [...heard]) hear(news);
  });
  const answered: ((answer: Record<string, unknown>) => void)[] = [];
  // Its answers may hold `ANSWER_MOST` each, in base64, several at once.
  lines(answers, 40 * 1024 * 1024, (answer) => answered.shift()?.(answer));

  /** Settles with `ask`'s answer, or fails when the box ends or says nothing in `ms`. */
  const within = <T>(ms: number, what: string, ask: (done: (value: T) => void) => void): Promise<T> =>
    new Promise((resolve, reject) => {
      if (gone !== null) return reject(gone);
      const fail = (broken: BoxBroken) => (clearTimeout(timer), waiting.delete(fail), reject(broken));
      const timer = setTimeout(() => fail(new BoxBroken(`${what}: nothing in ${ms} ms`)), ms);
      waiting.add(fail);
      ask((value) => (clearTimeout(timer), waiting.delete(fail), resolve(value)));
    });
  const order = <T extends Record<string, unknown>>(to: object, news: string, ms: number): Promise<T> =>
    within(ms, news, (done) => {
      const hear = (got: Record<string, unknown>) => {
        if (got["news"] !== news) return;
        heard.splice(heard.indexOf(hear), 1);
        done(got as T);
      };
      heard.push(hear);
      child.stdin!.write(`${JSON.stringify(to)}\n`);
    });
  const call = (to: object, ms: number): Promise<Record<string, unknown>> =>
    within(ms, "caller", (done) => {
      answered.push(done);
      asks.write(`${JSON.stringify(to)}\n`);
    });

  /** Waits until all that was printed before now has been read. */
  const settled = () =>
    within<void>(10_000, "the log", (done) => {
      const word = `\n${randomUUID()}${randomUUID()}\n`;
      let left = 2;
      marks = { word: Buffer.from(word), seen: () => --left === 0 && ((marks = null), done()) };
      child.stdin!.write(`${JSON.stringify({ do: "mark", word })}\n`);
    });
  const stop = async () => {
    const { clean } = await order<{ clean?: unknown }>({ do: "stop" }, "stopped", 30_000);
    if (clean !== true) throw new BoxBroken("The program could not be ended");
  };
  return {
    async start(env = {}) {
      end = null;
      await order({ do: "start", args: [], stdin: "", env: { ...env, PORT: String(port) } }, "started", 20_000);
      const until = Date.now() + START_MS;
      // A little at a time: a program that ends at once is told at once.
      while (end === null && Date.now() < until) if ((await call({ do: "wait", port, ms: 250 }, 20_000))["up"] === true) return "up";
      return end ?? "silent";
    },
    stop,
    async ask(requests, ms = ANSWER_MS) {
      const said = await call(
        { do: "ask", port, ms, cap: ANSWER_MOST, requests: requests.map((r) => ({ ...r, body: r.body === null ? null : Buffer.from(r.body).toString("base64") })) },
        ms + 20_000,
      );
      return (said["answers"] as Record<string, unknown>[]).map((a): Answer => ("error" in a ? { error: a["error"] as "late" } : { status: Number(a["status"]), headers: a["headers"] as [string, string][], body: Buffer.from(String(a["body"]), "base64"), ms: Number(a["ms"]) }));
    },
    async run(args, stdin, env = {}) {
      end = null;
      await settled();
      output.clear();
      const over = new Promise<void>((resolve) => {
        const hear = () => end !== null && (heard.splice(heard.indexOf(hear), 1), resolve());
        heard.push(hear);
      });
      await order({ do: "start", args, stdin, env }, "started", 20_000);
      let late: NodeJS.Timeout | undefined;
      await Promise.race([over, new Promise((resolve) => (late = setTimeout(resolve, RUN_MS)))]);
      clearTimeout(late);
      const how = end as End | null;
      await stop();
      await settled();
      return { end: how, output: output.text() };
    },
    file: (path) =>
      new Promise((resolve) => {
        const [cmd, ...rest] = wrap(["head", "-c", String(FILE_MOST), "--", `./${path}`], slot, undefined);
        execFile(cmd!, rest, { cwd: home, env: { PATH: conf.env.PATH }, timeout: 5_000, killSignal: "SIGKILL", maxBuffer: FILE_MOST * 2 }, (error, text) => resolve(error === null ? text : null));
      }),
    async log() {
      await settled();
      return both.text();
    },
    ended: () => end,
    async close() {
      if (gone === null) child.stdin!.end();
      const whole = () => {
        try {
          if (child.pid !== undefined) process.kill(-child.pid, "SIGKILL");
        } catch {
          // Already gone.
        }
      };
      if (child.pid !== undefined) {
        // As the runner ends a slot's run: the first process of the namespaces first, so unshare reaps it (execute.ts).
        if (slot !== null) spawnSync("pkill", ["-KILL", "-P", String(child.pid)]);
        const late = setTimeout(() => {
          whole();
          // Whoever still holds an end of them, this box is over.
          for (const pipe of child.stdio) pipe?.destroy();
        }, slot === null ? 6_000 : 1_000);
        await closed;
        clearTimeout(late);
      }
      if (slot !== null) {
        await sweep(slot);
        await sweep(callerOf(slot));
        // Folders anyone may write in: what this one leaves there must not be the next one's to find.
        spawnSync("find", ["/tmp", "/var/tmp", "/dev/shm", "-xdev", "-mindepth", "1", "(", "-uid", String(slot.uid), "-o", "-uid", String(slot.uid + 1000), ")", "-not", "-path", `${options.workRoot}/*`, "-delete"], { stdio: "ignore" });
      }
      await rm(dir, { recursive: true, force: true, maxRetries: 3 });
    },
  };
}

/** What was printed, as far as it is kept. */
class Printed {
  #parts: Buffer[] = [];
  #size = 0;
  add(chunk: Buffer): void {
    if (this.#size < LOG_MOST && chunk.length > 0) this.#parts.push(Buffer.from(chunk.subarray(0, LOG_MOST - this.#size)));
    this.#size += chunk.length;
  }
  clear(): void {
    this.#parts = [];
    this.#size = 0;
  }
  text(): string {
    return Buffer.concat(this.#parts).toString("utf8");
  }
}

/** Each line of a stream as JSON. The two that are read so are written by our own programs; a line past `most` ends it. */
function lines(from: Readable, most: number, each: (value: Record<string, unknown>) => void): void {
  let held: Buffer[] = [];
  let size = 0;
  from.on("data", (chunk: Buffer) => {
    let rest = chunk;
    for (let at = rest.indexOf(10); at >= 0; at = rest.indexOf(10)) {
      const line = Buffer.concat([...held, rest.subarray(0, at)]).toString("utf8");
      held = [];
      size = 0;
      rest = rest.subarray(at + 1);
      each(JSON.parse(line) as Record<string, unknown>);
    }
    held.push(rest);
    size += rest.length;
    if (size > most) from.destroy(new Error("A line without end"));
  });
}
