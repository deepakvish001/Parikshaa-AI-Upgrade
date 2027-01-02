import { Worker } from "node:worker_threads";

/**
 * A resume's text, for the profile and for screening (docs/HIRE-V2.md §1,
 * §10 S1, F26; H1b). PDF and Word (.docx) only, told apart by their bytes, not
 * their names. The reading happens in a worker with a small heap, stopped
 * when it takes too long (resume-worker.ts), so no file can hold or crash the
 * server.
 */

export type ResumeType = "pdf" | "docx";

/** The file itself: 2 MB, which a resume of ten pages fits in with room to spare. */
export const MAX_RESUME_BYTES = 2 * 1024 * 1024;
/** What is read of it: the first ten pages, and at most 60,000 characters. */
export const MAX_RESUME_PAGES = 10;
export const MAX_RESUME_CHARS = 60_000;
/** Resumes read at once in this process, each in a worker of its own, and how many more may wait for their turn. */
export const RESUMES_AT_ONCE = 2;
export const RESUMES_WAITING = 60;

export class ResumeRefused extends Error {
  constructor(
    readonly code: "unsupported" | "too_large" | "encrypted" | "unreadable" | "timeout" | "busy",
    message: string,
  ) {
    super(message);
    this.name = "ResumeRefused";
  }
}

export interface ResumeText {
  readonly type: ResumeType;
  readonly text: string;
  /** A PDF's page count, all of them (only the first ten are read). Null for Word. */
  readonly pages: number | null;
}

/** What a file is, by its first bytes: a PDF, a zip that may be a .docx, or neither. */
export function sniffResume(bytes: Uint8Array): ResumeType | null {
  const head = Buffer.from(bytes.subarray(0, 1024)).toString("latin1");
  if (head.startsWith("%PDF-")) return "pdf";
  if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) return "docx";
  return null;
}

/** The worker's own file: the TypeScript source under the tests, the build in production. */
const WORKER = new URL(import.meta.url.endsWith(".ts") ? "./resume-worker.ts" : "./resume-worker.js", import.meta.url);

type Outcome =
  | { readonly ok: true; readonly text: string; readonly pages: number | null }
  | { readonly ok: false; readonly code: "unsupported" | "too_large" | "encrypted" | "unreadable"; readonly message: string };

/** Tidy the text: no control characters, runs of blank space folded, and no more than the limit. */
function tidy(text: string): string {
  return text
    .replace(/[\u000b-\u000d]/g, " ")
    .replace(/[\u0000-\u0008\u000e-\u001f\u007f]/g, "")
    .replace(/[^\S\n]+/g, " ")
    // One space at most on either side by now, so each line is a step.
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_RESUME_CHARS);
}

let reading = 0;
const waiting: (() => void)[] = [];

/** `read` when its turn comes, one of `RESUMES_AT_ONCE`; refused at once when as many as may wait do already. */
async function inTurn<T>(read: () => Promise<T>): Promise<T> {
  if (reading < RESUMES_AT_ONCE) reading++;
  else if (waiting.length >= RESUMES_WAITING) throw new ResumeRefused("busy", "Many resumes are being read just now. Try again in a minute");
  else await new Promise<void>((turn) => waiting.push(turn));
  try {
    return await read();
  } finally {
    // The turn goes on to the next, or is free.
    const next = waiting.shift();
    if (next === undefined) reading--;
    else next();
  }
}

export async function readResume(bytes: Uint8Array, options: { readonly timeoutMs?: number } = {}): Promise<ResumeText> {
  if (bytes.length === 0) throw new ResumeRefused("unsupported", "The file is empty");
  if (bytes.length > MAX_RESUME_BYTES) throw new ResumeRefused("too_large", "A resume may be at most 2 MB");
  const type = sniffResume(bytes);
  if (type === null) throw new ResumeRefused("unsupported", "Only PDF and Word (.docx) files are taken");

  return inTurn(() => readInWorker(bytes, type, options.timeoutMs ?? 10_000));
}

async function readInWorker(bytes: Uint8Array, type: ResumeType, timeoutMs: number): Promise<ResumeText> {
  const worker = new Worker(WORKER, {
    workerData: { bytes, type, maxPages: MAX_RESUME_PAGES, maxChars: MAX_RESUME_CHARS },
    resourceLimits: { maxOldGenerationSizeMb: 256, maxYoungGenerationSizeMb: 32, stackSizeMb: 4 },
    stdout: true,
    stderr: true,
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const outcome = await new Promise<Outcome>((resolve, reject) => {
      timer = setTimeout(() => reject(new ResumeRefused("timeout", "This file took too long to read. Save it again as a simpler PDF or .docx")), timeoutMs);
      worker.once("message", (message: Outcome) => resolve(message));
      worker.once("error", (error) =>
        reject(
          (error as { code?: string }).code === "ERR_WORKER_OUT_OF_MEMORY"
            ? new ResumeRefused("too_large", "This file is too large to read")
            : new ResumeRefused("unreadable", "This file could not be read. Save it again as PDF or .docx"),
        ),
      );
      worker.once("exit", (code) => reject(new ResumeRefused("unreadable", `This file could not be read (${code})`)));
    });
    if (!outcome.ok) throw new ResumeRefused(outcome.code, outcome.message);
    const text = tidy(outcome.text);
    if (text === "") throw new ResumeRefused("unreadable", "No text was found in this file. If it is a scan, save it as text first");
    return { type, text, pages: outcome.pages };
  } finally {
    clearTimeout(timer);
    await worker.terminate();
  }
}
