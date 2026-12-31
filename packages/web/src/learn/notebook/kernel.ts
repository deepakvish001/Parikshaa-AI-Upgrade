import { previewOrigin } from "../studio/preview-origin.ts";
import KERNEL from "./kernel.py?raw";
import WORKER from "./kernel-worker.js?raw";
import KIT from "./python-kit.json";
import { isRecord, readOutput, readVariables, type Output, type Variable } from "./outputs.ts";

/**
 * A notebook's Python: Pyodide in a worker, in a frame that is nobody's origin (public/notebook-frame.html). This page
 * fetches everything Python needs from its own site and hands it over; the frame itself reaches no network, so a
 * learner's code can read neither this page, nor its session, nor any address (docs/learn/DATA-LABS.md §2).
 */
export const NOTEBOOK_PAGE = "/notebook-frame.html";
/** Our own page in the frame not there after this long: no network. */
const OPEN_MS = 15_000;

type KitSet = "python" | "pandas" | Extra;
/** What is fetched only once a cell needs it. */
export type Extra = "charts" | "learn";
interface KitFile {
  readonly name: string;
  readonly set: string;
  readonly bytes: number;
}
const FILES: readonly KitFile[] = KIT.files;
const filesOf = (...sets: readonly KitSet[]) => FILES.filter((f) => sets.includes(f.set as KitSet));
/** What the first start downloads, in bytes. */
export const FIRST_BYTES = filesOf("python", "pandas").reduce((n, f) => n + f.bytes, 0);

/** A cell that draws: matplotlib is a third of the kit, so it is fetched when the first one runs. */
export const draws = (source: string): boolean => /\bmatplotlib\b|\bplt\b|\.(?:plot|hist|boxplot)\b/.test(source);

/** A cell that trains a model: scikit-learn, and SciPy under it, are as large as all the rest. */
export const learns = (source: string): boolean => /\b(?:sklearn|scipy)\b/.test(source);
const EXTRAS: readonly { readonly set: Extra; readonly packages: readonly string[]; readonly wants: (source: string) => boolean }[] = [
  { set: "charts", packages: ["matplotlib"], wants: draws },
  { set: "learn", packages: ["scikit-learn"], wants: learns },
];

export interface DataFile {
  readonly name: string;
  /** Its address on this site. */
  readonly path: string;
}

export type KernelState =
  | { readonly at: "loading"; readonly part: number }
  | { readonly at: "starting" }
  | { readonly at: "ready" }
  /** Fetching matplotlib or scikit-learn, for the cell about to run. */
  | { readonly at: "fetching"; readonly what: Extra; readonly n: number }
  | { readonly at: "running"; readonly n: number }
  /** `missing`: this build has no Python for the browser. */
  | { readonly at: "failed"; readonly why: "network" | "missing" | "browser" };

export interface Ran {
  readonly n: number;
  readonly fine: boolean;
  readonly ms: number;
  readonly variables: readonly Variable[];
  /** Stop, or Python itself gave up: every variable is gone. */
  readonly stopped?: "asked" | "down";
}

export interface Kernel {
  /** One at a time: refused (null) unless it is ready. */
  run(source: string, hear: (output: Output) => void): Promise<Ran | null>;
  /** Ends what runs and forgets every variable; Python starts again by itself. */
  restart(): void;
  close(): void;
}

class KitError extends Error {
  constructor(readonly why: "network" | "missing") {
    super(why);
  }
}

async function fetchBytes(url: string, got: (bytes: number) => void, signal: AbortSignal): Promise<ArrayBuffer> {
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch {
    throw new KitError("network");
  }
  // A site without the file may answer with its own page.
  if (!response.ok || (response.headers.get("content-type") ?? "").startsWith("text/html")) throw new KitError(response.status >= 500 ? "network" : "missing");
  if (response.body === null) return response.arrayBuffer();
  const parts: Uint8Array[] = [];
  let size = 0;
  const reader = response.body.getReader();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      size += value.length;
      got(value.length);
    }
  } catch {
    throw new KitError("network");
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    all.set(part, at);
    at += part.length;
  }
  return all.buffer;
}

type Named = readonly [name: string, bytes: ArrayBuffer];
const fetchKit = (files: readonly KitFile[], got: (bytes: number) => void, signal: AbortSignal): Promise<Named[]> => Promise.all(files.map(async (f) => [f.name, await fetchBytes(`/python/${KIT.version}/${f.name}`, got, signal)] as const));
const buffers = (files: readonly Named[]): ArrayBuffer[] => files.map(([, bytes]) => bytes);

export function openKernel(options: { readonly into: HTMLElement; readonly data: readonly DataFile[]; readonly state: (state: KernelState) => void }): Kernel {
  const ending = new AbortController();
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-scripts");
  frame.setAttribute("referrerpolicy", "no-referrer");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.title = "Python";
  frame.src = `${previewOrigin()}${NOTEBOOK_PAGE}`;

  let state: KernelState = { at: "loading", part: 0 };
  let n = 0;
  const extras: Record<Extra, "none" | "coming" | "there"> = { charts: "none", learn: "none" };
  let running: { readonly n: number; readonly hear: (output: Output) => void; readonly done: (ran: Ran) => void; readonly from: number } | null = null;
  let added: { readonly done: () => void; readonly fail: (error: Error) => void } | null = null;
  const closed = () => ending.signal.aborted;
  const become = (next: KernelState) => {
    if (closed()) return;
    state = next;
    options.state(next);
  };
  const send = (message: object, hand: ArrayBuffer[] = []) => frame.contentWindow?.postMessage(message, "*", hand);
  const fail = (why: "network" | "missing" | "browser") => {
    become({ at: "failed", why });
    close();
  };
  const settle = (ran: Omit<Ran, "n">) => {
    const was = running;
    running = null;
    was?.done({ n: was.n, ...ran });
  };

  let framed: () => void = () => undefined;
  const ready = new Promise<void>((done) => (framed = done));
  const listen = (event: MessageEvent<unknown>) => {
    if (event.source === null || event.source !== frame.contentWindow || !isRecord(event.data)) return;
    const said = event.data;
    if (said["kind"] === "ready") framed();
    else if (said["kind"] === "up") {
      if (state.at === "starting") become({ at: "ready" });
    } else if (said["kind"] === "say") {
      const output = readOutput(said["what"]);
      if (running !== null && said["n"] === running.n && output !== null) running.hear(output);
    } else if (said["kind"] === "done") {
      if (running === null || said["n"] !== running.n) return;
      become({ at: "ready" });
      settle({ fine: said["fine"] === true, ms: typeof said["ms"] === "number" ? said["ms"] : 0, variables: readVariables(said["variables"]) });
    } else if (said["kind"] === "added") {
      added?.done();
      added = null;
    } else if (said["kind"] === "down") {
      // It fell while starting: starting it again would only do the same.
      if (state.at === "starting") return fail("browser");
      again("down");
    }
  };
  function again(why: "asked" | "down"): void {
    if (closed() || state.at === "loading" || state.at === "failed") return;
    const from = running?.from ?? Date.now();
    added?.fail(new Error("restarted"));
    added = null;
    // The frame gives a new start every file it was given, these too.
    for (const { set } of EXTRAS) if (extras[set] === "coming") extras[set] = "none";
    n = 0;
    become({ at: "starting" });
    send({ kind: "stop" });
    settle({ fine: false, ms: Date.now() - from, variables: [], stopped: why });
  }
  function close(): void {
    if (closed()) return;
    ending.abort();
    window.removeEventListener("message", listen);
    frame.remove();
    settle({ fine: false, ms: 0, variables: [], stopped: "down" });
  }

  window.addEventListener("message", listen);
  options.into.append(frame);
  options.state(state);

  void (async () => {
    let part = 0;
    const files = filesOf("python", "pandas");
    // Compressed on the way or not, the bytes counted are the files' own.
    const got = (bytes: number) => {
      part += bytes;
      become({ at: "loading", part: Math.min(1, part / FIRST_BYTES) });
    };
    try {
      const [kit, data] = await Promise.all([
        fetchKit(files, got, ending.signal),
        Promise.all(options.data.map(async (d) => [d.name, await fetchBytes(d.path, () => undefined, ending.signal)] as const)),
        Promise.race([ready, new Promise<never>((_, late) => setTimeout(() => late(new KitError("network")), OPEN_MS))]),
      ]);
      if (closed()) return;
      become({ at: "starting" });
      send({ kind: "start", worker: WORKER, kernel: KERNEL, files: kit, packages: ["pandas"], data }, [...buffers(kit), ...buffers(data)]);
    } catch (error) {
      if (!closed()) fail(error instanceof KitError ? error.why : "browser");
    }
  })();

  /** What a cell needs, before the first one that does; where it does not come, the cell runs without it, and says so. */
  async function bring({ set, packages }: (typeof EXTRAS)[number]): Promise<void> {
    extras[set] = "coming";
    try {
      const files = await fetchKit(filesOf(set), () => undefined, ending.signal);
      if (extras[set] !== "coming" || closed()) return;
      await new Promise<void>((done, failed) => {
        added = { done, fail: failed };
        send({ kind: "add", files, packages }, buffers(files));
      });
      extras[set] = "there";
    } catch {
      if (extras[set] === "coming") extras[set] = "none";
    }
  }

  return {
    async run(source, hear) {
      if (state.at !== "ready") return null;
      const mine = ++n;
      const from = Date.now();
      const over = new Promise<Ran>((done) => (running = { n: mine, hear, done, from }));
      for (const extra of EXTRAS) {
        // Stopped, or closed, while the one before was coming.
        if (running?.n !== mine || extras[extra.set] !== "none" || !extra.wants(source)) continue;
        become({ at: "fetching", what: extra.set, n: mine });
        await bring(extra);
      }
      if (running?.n === mine) {
        become({ at: "running", n: mine });
        send({ kind: "run", n: mine, source });
      }
      return over;
    },
    restart: () => again("asked"),
    close,
  };
}
