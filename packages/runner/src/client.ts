import type { RunRequest, RunResult } from "./execute.js";

/**
 * How the API reaches the runner: over HTTP, to a separate container.
 *
 * The runner is its own service so that candidate code never executes in the
 * process — or the container, or the network — that holds the database
 * credentials and the model API key.
 */
export interface CodeRunner {
  run(request: RunRequest): Promise<RunResult>;
  /** How many programs of this language's judge are running or waiting there now; null where it cannot be said. */
  ahead?(language: RunRequest["language"]): Promise<number | null>;
}

/** Raised when the runner cannot be reached or refuses the work. */
export class RunnerUnavailable extends Error {
  /**
   * The runner's HTTP status, when it answered with one: 400, 413 or 422 is
   * this request, refused as it is (sent again, it is refused again); the
   * rest is the runner (down, full, failing).
   */
  readonly status: number | undefined;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "RunnerUnavailable";
    this.status = status;
  }
}

/** What the runner said with an error status, in a line: its message (or error) from the JSON it answers, cut short. */
function said(text: string): string {
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    body = null;
  }
  const fields = typeof body === "object" && body !== null ? (body as { error?: unknown; message?: unknown }) : {};
  const parts = [fields.error, fields.message].filter((p): p is string => typeof p === "string" && p !== "");
  const line = (parts.length > 0 ? parts.join(": ") : text).replace(/\s+/g, " ").trim();
  return line === "" ? "" : `: ${line.length > 300 ? `${line.slice(0, 300)}…` : line}`;
}

/**
 * The runner did not answer within the client's timeout. Not the same as
 * down or full: the runner may have the request and still be running it (it
 * does not stop when the client goes), so sending the same work again at once
 * only gives it a second copy to run.
 */
export class RunnerTimedOut extends RunnerUnavailable {
  constructor(message: string) {
    super(message);
    this.name = "RunnerTimedOut";
  }
}

export class HttpCodeRunner implements CodeRunner {
  readonly #url: string;
  readonly #token: string;
  readonly #timeoutMs: number;

  constructor(url: string, token: string, options: { readonly timeoutMs?: number } = {}) {
    this.#url = url.replace(/\/$/, "");
    this.#token = token;
    this.#timeoutMs = options.timeoutMs ?? 120_000;
  }

  /** From its `/health`, which needs no token. */
  async ahead(): Promise<number | null> {
    try {
      const response = await fetch(`${this.#url}/health`, { signal: AbortSignal.timeout(2_000) });
      const { free, waiting } = (await response.json()) as { free?: unknown; waiting?: unknown };
      return typeof free === "number" && typeof waiting === "number" ? waiting + (free === 0 ? 1 : 0) : null;
    } catch {
      return null;
    }
  }

  async run(request: RunRequest): Promise<RunResult> {
    let response: Response;
    try {
      response = await fetch(`${this.#url}/run`, {
        method: "POST",
        headers: { authorization: `Bearer ${this.#token}`, "content-type": "application/json" },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(this.#timeoutMs),
      });
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") {
        const within = this.#timeoutMs >= 1000 ? `${Math.round(this.#timeoutMs / 1000)} s` : `${this.#timeoutMs} ms`;
        throw new RunnerTimedOut(`The code runner did not answer within ${within}`);
      }
      throw new RunnerUnavailable(`The code runner could not be reached: ${error instanceof Error ? error.message : String(error)}`);
    }
    // What it said goes with it, so a worker's log or an item's report shows why (staging, 1 Dec 2026: "survived cleanup").
    if (!response.ok) throw new RunnerUnavailable(`The code runner answered ${response.status}${said(await response.text().catch(() => ""))}`, response.status);
    return (await response.json()) as RunResult;
  }
}
