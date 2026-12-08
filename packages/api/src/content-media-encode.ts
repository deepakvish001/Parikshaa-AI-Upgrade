import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * Re-encoding a picture, off the request path and out of the server's
 * process (plan P13; docs/learn/launch/F3-media.md §3.3 M6 with F3-A8 and
 * F3-A15; lane 2H of STAGING-FINISH.md). Every picture a learner sees is one
 * this made: the decode that could go wrong (a file built to crash or
 * exhaust a decoder, a polyglot that is also a web page) happens in a child
 * process, `content-media-worker.ts`, which:
 *
 * - starts with an empty environment, so it holds no database address, server
 *   secret, storage key or runner token, whatever it is made to do;
 * - runs under `ulimit -v` (1 GiB of address space) and `ulimit -t` (15 s of
 *   CPU), and is killed (SIGKILL) at a wall-clock deadline;
 * - reads the file on stdin and answers on stdout, nothing else.
 *
 * `MediaEncoder` runs one encode at a time per organisation, so one bundle's
 * pictures cannot take every core. The upload's worker phase (P18) calls it
 * for each new picture, after the header checks (content-media-inspect.ts)
 * and the library's look-up by source hash (`ContentMediaStore.bySource`).
 */

/** The encoder's settings version: kept with each picture (`content_media.pipeline`). A change to the worker's output raises it. */
export const MEDIA_PIPELINE = 1;

/** Output above this is refused (F3-A15: 600 KB); above `MEDIA_OUT_WARN_BYTES`, kept with a warning. */
export const MEDIA_OUT_MAX_BYTES = 614_400;
export const MEDIA_OUT_WARN_BYTES = 204_800;

/**
 * The child's limits: address space (KiB, for `ulimit -v`), CPU seconds, and
 * the wall clock (ms). F3-A8 asked for 768 MB of address space; measured with
 * Node 22 and sharp 0.35 (8 Dec 2026), a 24-megapixel decode at 768 MB is on
 * the edge (some runs refused or crashed), so 1 GiB. Address space is not
 * memory used: a 6000 × 4000 picture's encode stays far below it.
 */
export const MEDIA_CHILD_LIMITS = { memoryKiB: 1_048_576, cpuSeconds: 15, timeoutMs: 20_000 } as const;

/**
 * The child's whole environment: none of the server's. One allocator arena
 * and one thread-pool thread keep libvips and Node inside the address-space
 * limit; they name no host and hold no secret.
 */
export const MEDIA_CHILD_ENV: Readonly<Record<string, string>> = { MALLOC_ARENA_MAX: "1", UV_THREADPOOL_SIZE: "1" };

export type MediaRefusedCode = "not_a_picture" | "animated" | "too_many_pixels" | "decode_failed" | "too_big" | "timeout" | "crashed";

/** A picture the encoder will not make, with a message to put after the file's name. */
export class MediaRefused extends Error {
  constructor(
    readonly code: MediaRefusedCode,
    message: string,
    /** For the server's log, never the author: the end of the child's stderr when it crashed (a shell that refused a limit, a native module that did not load). */
    readonly detail?: string,
  ) {
    super(message);
    this.name = "MediaRefused";
  }
}

export interface EncodedRendition {
  readonly width: number;
  readonly height: number;
  readonly bytes: Buffer;
  readonly sha256: string;
}

/** What the encoder made: WebP at most 1600 px, and an 800 px copy when the picture is larger. */
export interface EncodedPicture {
  readonly pipeline: number;
  readonly mime: "image/webp";
  /** What the file was, read by the decoder. */
  readonly from: "png" | "jpeg" | "webp" | "gif";
  readonly large: EncodedRendition;
  readonly small: EncodedRendition | null;
  /** SHA-256 of the file as uploaded. */
  readonly sourceSha256: string;
  /** Kept, but worth a look (an output over 200 KB). */
  readonly warnings: readonly string[];
}

export interface EncodeOptions {
  /** The child's script; for tests. Default: the built worker beside this file, or its source in development. */
  readonly worker?: string;
  readonly timeoutMs?: number;
}

/** The worker beside this module: `.js` when built, `.ts` when run from source (tests, `node` strips the types). */
export function defaultWorker(): string {
  const built = fileURLToPath(new URL("./content-media-worker.js", import.meta.url));
  return existsSync(built) ? built : fileURLToPath(new URL("./content-media-worker.ts", import.meta.url));
}

const sha256 = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");
const kb = (n: number) => `${Math.round(n / 1024)} KB`;

interface WorkerHead {
  readonly ok: boolean;
  readonly code?: string;
  readonly message?: string;
  readonly format?: "png" | "jpeg" | "webp" | "gif";
  readonly large?: { readonly width: number; readonly height: number; readonly bytes: number };
  readonly small?: { readonly width: number; readonly height: number; readonly bytes: number } | null;
}

const tooBig = (bytes: number, side: number) => new MediaRefused("too_big", `is ${kb(bytes)} even as WebP at ${side} px; at most ${kb(MEDIA_OUT_MAX_BYTES)}: crop it, or use fewer colours`);

const KNOWN: ReadonlySet<string> = new Set(["not_a_picture", "animated", "too_many_pixels", "decode_failed"]);

/** Run the child on `input`; its stdout, or a refusal for a timeout or a crash. */
function runChild(input: Uint8Array, options: EncodeOptions): Promise<Buffer> {
  const worker = options.worker ?? defaultWorker();
  const timeoutMs = options.timeoutMs ?? MEDIA_CHILD_LIMITS.timeoutMs;
  // The paths go in as $0 and $1, never inside the script's text. Without the
  // WebAssembly trap handler, V8 does not reserve its large guard regions,
  // which the address-space limit would refuse (Node strips a `.ts` worker's
  // types with WebAssembly).
  const script = `ulimit -v ${MEDIA_CHILD_LIMITS.memoryKiB} && ulimit -t ${MEDIA_CHILD_LIMITS.cpuSeconds} && exec "$0" --disable-wasm-trap-handler --max-old-space-size=128 --v8-pool-size=1 "$1"`;
  return new Promise((resolve, reject) => {
    const child = spawn("/bin/sh", ["-c", script, process.execPath, worker], { env: { ...MEDIA_CHILD_ENV }, stdio: ["pipe", "pipe", "pipe"] });
    const out: Buffer[] = [];
    let size = 0;
    let errTail = Buffer.alloc(0);
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);
    child.stdout.on("data", (part: Buffer) => {
      size += part.length;
      // Two renditions of at most 600 KB each, and a line: anything far past that is not an answer.
      if (size > 4 * MEDIA_OUT_MAX_BYTES) child.kill("SIGKILL");
      else out.push(part);
    });
    child.stderr.on("data", (part: Buffer) => {
      errTail = Buffer.concat([errTail, part]);
      if (errTail.length > 2048) errTail = errTail.subarray(errTail.length - 2048);
    });
    child.stdin.on("error", () => undefined);
    child.on("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      if (timedOut) reject(new MediaRefused("timeout", `took more than ${Math.round(timeoutMs / 1000)} s to read: make it smaller or simpler`));
      else if (code !== 0 || signal !== null) {
        const said = errTail.toString("utf8").trim();
        reject(new MediaRefused("crashed", "could not be read within the encoder's limits: make it smaller, or export it again", `${signal ?? `exit ${code}`}${said === "" ? "" : `: ${said}`}`));
      }
      else resolve(Buffer.concat(out));
    });
    child.stdin.end(Buffer.from(input));
  });
}

/**
 * Re-encode one picture in a child process. Throws `MediaRefused` with the
 * reason when it cannot be used; resolves with the renditions and their
 * hashes otherwise.
 */
export async function normaliseImage(input: Uint8Array, options: EncodeOptions = {}): Promise<EncodedPicture> {
  const answer = await runChild(input, options);
  const newline = answer.indexOf(0x0a);
  let head: WorkerHead;
  try {
    head = JSON.parse(answer.subarray(0, newline < 0 ? answer.length : newline).toString("utf8")) as WorkerHead;
  } catch {
    throw new MediaRefused("crashed", "could not be read by the encoder: export it again");
  }
  if (!head.ok && head.code === "too_big") {
    const said = (() => {
      try {
        return JSON.parse(head.message ?? "") as { bytes?: unknown; side?: unknown };
      } catch {
        return {};
      }
    })();
    throw tooBig(typeof said.bytes === "number" ? said.bytes : MEDIA_OUT_MAX_BYTES + 1, typeof said.side === "number" ? said.side : 1600);
  }
  if (!head.ok) {
    const code = KNOWN.has(head.code ?? "") ? (head.code as MediaRefusedCode) : "decode_failed";
    throw new MediaRefused(code, head.message ?? "could not be read as a picture");
  }
  const large = head.large;
  const small = head.small ?? null;
  if (large === undefined || head.format === undefined) throw new MediaRefused("crashed", "could not be read by the encoder: export it again");
  const at = newline + 1;
  if (answer.length !== at + large.bytes + (small?.bytes ?? 0)) throw new MediaRefused("crashed", "could not be read by the encoder: export it again");
  const largeBytes = answer.subarray(at, at + large.bytes);
  const smallBytes = small === null ? null : answer.subarray(at + large.bytes, at + large.bytes + small.bytes);
  const biggest = Math.max(largeBytes.length, smallBytes?.length ?? 0);
  if (biggest > MEDIA_OUT_MAX_BYTES) throw tooBig(biggest, Math.max(large.width, large.height));
  const warnings = largeBytes.length > MEDIA_OUT_WARN_BYTES ? [`is ${kb(largeBytes.length)} as WebP; over ${kb(MEDIA_OUT_WARN_BYTES)} is slow on a phone: crop it, or use fewer colours`] : [];
  return {
    pipeline: MEDIA_PIPELINE,
    mime: "image/webp",
    from: head.format,
    large: { width: large.width, height: large.height, bytes: Buffer.from(largeBytes), sha256: sha256(largeBytes) },
    small: small === null || smallBytes === null ? null : { width: small.width, height: small.height, bytes: Buffer.from(smallBytes), sha256: sha256(smallBytes) },
    sourceSha256: sha256(input),
    warnings,
  };
}

/** A 64 × 48 PNG, for `encoderSelfTest`. */
const SELF_TEST_PNG =
  "iVBORw0KGgoAAAANSUhEUgAAAEAAAAAwCAIAAAAuKetIAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVRo3u3PQQkAAAgEsMtiOMOZ0gp+hcEKLDX9WgQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQErhZp3FjTqJzu7gAAAABJRU5ErkJggg==";

/**
 * Encode a small PNG through the real child, limits and all: the check that this machine's shell takes `ulimit -v`
 * and `-t` and that sharp's native module loads under them (P13). Run it in the runtime image before a deploy:
 * `node -e "import('/app/packages/api/dist/content-media-encode.js').then((m) => m.encoderSelfTest()).then((r) => console.log(JSON.stringify(r)))"`.
 * Never throws: `ok: false` says what failed, with the child's stderr.
 */
export async function encoderSelfTest(options: EncodeOptions = {}): Promise<{ readonly ok: boolean; readonly width?: number; readonly height?: number; readonly bytes?: number; readonly error?: string }> {
  try {
    const got = await normaliseImage(Buffer.from(SELF_TEST_PNG, "base64"), options);
    const ok = got.from === "png" && got.large.width === 64 && got.large.height === 48 && got.large.bytes.subarray(8, 12).toString("latin1") === "WEBP";
    return { ok, width: got.large.width, height: got.large.height, bytes: got.large.bytes.length, ...(ok ? {} : { error: "the child answered, but not with a 64 × 48 WebP" }) };
  } catch (e) {
    return { ok: false, error: e instanceof MediaRefused ? `${e.code}: ${e.message}${e.detail === undefined ? "" : ` (${e.detail})`}` : String(e) };
  }
}

/**
 * One encode at a time per organisation (F3-A8): a bundle of many pictures
 * waits its turn rather than starting a child for each.
 */
export class MediaEncoder {
  readonly #queues = new Map<string, Promise<unknown>>();
  readonly #options: EncodeOptions;

  constructor(options: EncodeOptions = {}) {
    this.#options = options;
  }

  encode(orgId: string, input: Uint8Array): Promise<EncodedPicture> {
    const before = this.#queues.get(orgId) ?? Promise.resolve();
    const run = before.then(
      () => normaliseImage(input, this.#options),
      () => normaliseImage(input, this.#options),
    );
    const settled = run.then(
      () => undefined,
      () => undefined,
    );
    this.#queues.set(orgId, settled);
    void settled.then(() => {
      if (this.#queues.get(orgId) === settled) this.#queues.delete(orgId);
    });
    return run;
  }
}
