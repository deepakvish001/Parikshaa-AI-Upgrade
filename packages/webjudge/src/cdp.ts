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
export class CdpTimeout extends BrowserGone {
  constructor(method: string) {
    super(`The page did not answer ${method} in time`);
    this.name = "CdpTimeout";
  }
}

/** Most the browser may send in one message: a page's text and styles fit many times over. */
const MAX_MESSAGE = 16 * 1024 * 1024;

export class Cdp {
  readonly #write: Writable;
  readonly #waiting = new Map<number, { readonly resolve: (value: Record<string, any>) => void; readonly reject: (error: Error) => void; readonly timer: NodeJS.Timeout }>();
  readonly #handlers = new Map<string, Set<Handler>>();
  #next = 1;
  #gone: BrowserGone | null = null;

  constructor(write: Writable, read: Readable) {
    this.#write = write;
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
