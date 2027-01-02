import type { Readable, Writable } from "node:stream";

/**
 * The browser's own control protocol (CDP) over its two pipes (`--remote-debugging-pipe`): messages of JSON, each
 * ended by a zero byte. A pipe and not a port, so nothing a page can reach (not even its own loopback) speaks it.
 */
export type CdpParams = Readonly<Record<string, unknown>>;
type Handler = (params: Record<string, any>, sessionId: string | undefined) => void;

/** The browser went away, or did not answer in time. */
export class BrowserGone extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BrowserGone";
  }
}
/** It never started: the judge's own fault, whoever asked for it, and no verdict on a page. So it is no `BrowserGone`. */
export class BrowserNotStarted extends Error {
  constructor(why: string) {
    super(`Chromium did not start: ${why}`);
    this.name = "BrowserNotStarted";
  }
}
export class CdpTimeout extends BrowserGone {
  constructor(method: string) {
    super(`The browser did not answer ${method} in time`);
    this.name = "CdpTimeout";
  }
}
/** The page's own script holds its thread: it burned processor time while a question that takes a moment waited. */
export class PageHung extends BrowserGone {
  constructor() {
    super("The page's script never gave the thread back");
    this.name = "PageHung";
  }
}

/** A check went on past its time, though the page answered each question. */
export class TooLate extends BrowserGone {
  constructor() {
    super("The check took too long in all");
    this.name = "TooLate";
  }
}
/** Work on a page, given up after so long in all. It goes on until its browser is ended, and what comes of it is heard no more. */
export async function inTime<T>(ms: number, work: Promise<T>): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const late = new Promise<never>((_resolve, reject) => (timer = setTimeout(() => reject(new TooLate()), ms)));
  work.catch(() => undefined);
  try {
    return await Promise.race([work, late]);
  } finally {
    clearTimeout(timer);
  }
}

/** Most the browser may send in one message: a page's text and styles fit many times over. */
const MAX_MESSAGE = 16 * 1024 * 1024;
/** Processor seconds the browser may burn while one question waits: a probe takes milliseconds. */
const HUNG_CPU_S = 2.5;
/** Seconds one answer may take on a judge that is slow, not hung. */
const PATIENCE_S = 25;

export class Cdp {
  readonly #write: Writable;
  readonly #cpuSeconds: () => number;
  readonly #waiting = new Map<number, { readonly resolve: (value: Record<string, any>) => void; readonly reject: (error: Error) => void; readonly timer: NodeJS.Timeout }>();
  readonly #handlers = new Map<string, Set<Handler>>();
  #next = 1;
  #gone: BrowserGone | null = null;

  /** `cpuSeconds`: the processor time the browser's processes have used so far. */
  constructor(write: Writable, read: Readable, cpuSeconds: () => number) {
    this.#write = write;
    this.#cpuSeconds = cpuSeconds;
    let parts: Buffer[] = [];
    let size = 0;
    write.on("error", () => this.close("The browser stopped"));
    read.on("error", () => this.close("The browser stopped"));
    read.on("close", () => this.close("The browser stopped"));
    read.on("data", (chunk: Buffer) => {
      let from = 0;
      for (let end = chunk.indexOf(0); end !== -1; end = chunk.indexOf(0, from)) {
        parts.push(chunk.subarray(from, end));
        const text = Buffer.concat(parts).toString("utf8");
        parts = [];
        size = 0;
        from = end + 1;
        this.#take(text);
      }
      if (from < chunk.length) {
        parts.push(chunk.subarray(from));
        size += chunk.length - from;
        if (size > MAX_MESSAGE) this.close("The browser said too much");
      }
    });
  }

  #take(text: string): void {
    let message: { id?: number; method?: string; params?: Record<string, any>; result?: Record<string, any>; error?: { message: string }; sessionId?: string };
    try {
      message = JSON.parse(text) as typeof message;
    } catch {
      return;
    }
    if (message.id !== undefined) {
      const waiting = this.#waiting.get(message.id);
      if (waiting === undefined) return;
      this.#waiting.delete(message.id);
      clearTimeout(waiting.timer);
      if (message.error !== undefined) waiting.reject(new Error(message.error.message));
      else waiting.resolve(message.result ?? {});
    } else if (message.method !== undefined) {
      for (const handler of this.#handlers.get(message.method) ?? []) handler(message.params ?? {}, message.sessionId);
    }
  }

  on(method: string, handler: Handler): () => void {
    const set = this.#handlers.get(method) ?? new Set<Handler>();
    this.#handlers.set(method, set.add(handler));
    return () => void set.delete(handler);
  }

  send(method: string, params: CdpParams = {}, options: { readonly session?: string | undefined; readonly timeoutMs?: number } = {}): Promise<Record<string, any>> {
    if (this.#gone !== null) return Promise.reject(this.#gone);
    const id = this.#next++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.#waiting.delete(id);
        reject(new CdpTimeout(method));
      }, options.timeoutMs ?? 5_000);
      this.#waiting.set(id, { resolve, reject, timer });
      this.#write.write(`${JSON.stringify({ id, method, params, ...(options.session === undefined ? {} : { sessionId: options.session }) })}\0`);
    });
  }

  /**
   * Work on the page, given up when the page is to blame or when the judge is. Told apart by processor time, not by the
   * clock: a loop burns seconds of it while a probe waits, a slow or busy machine does not. So a right answer is never
   * called an endless loop because the judge had a bad moment: that is `CdpTimeout`, and the learner is asked to try again.
   */
  async patient<T>(what: string, work: Promise<T>): Promise<T> {
    let done = false;
    work.then(
      () => (done = true),
      () => (done = true),
    );
    const watch = async (): Promise<never> => {
      const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
      await wait(1_000);
      if (done) return new Promise<never>(() => undefined);
      const before = this.#cpuSeconds();
      for (let waited = 1; waited < PATIENCE_S; waited++) {
        await wait(1_000);
        if (done) return new Promise<never>(() => undefined);
        if (this.#cpuSeconds() - before >= HUNG_CPU_S) throw new PageHung();
      }
      throw new CdpTimeout(what);
    };
    return Promise.race([work, watch()]);
  }

  /** A command whose answer does not matter, and whose failure is the browser's going, which others see. */
  tell(method: string, params: CdpParams = {}, session?: string): void {
    this.send(method, params, { session }).catch(() => undefined);
  }

  close(why: string): void {
    if (this.#gone !== null) return;
    this.#gone = new BrowserGone(why);
    for (const { reject, timer } of this.#waiting.values()) {
      clearTimeout(timer);
      reject(this.#gone);
    }
    this.#waiting.clear();
  }
}
