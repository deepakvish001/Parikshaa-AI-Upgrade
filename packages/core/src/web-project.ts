import type { CodeQuestion } from "./domain.js";

/**
 * A web problem's files (Code Studio, docs/learn/CODE-STUDIO.md).
 *
 * A web problem is a code problem in the language `web`: its answer is a small site of a few files, its starter
 * (`starters.web`) is a {@link WebSetup} as JSON, and each of its tests' `input` is a check as JSON (web-checks.ts).
 * So submissions, progress, locks and hidden tests are the practice site's own, unchanged. `web` is not one of
 * `CODE_LANGUAGES`: an exam cannot offer it, and the code runner refuses it. The web judge (packages/webjudge) takes it.
 */
export const WEB_LANGUAGE = "web";
/** A web problem whose answer is a program for Node (part three): `setup.runtime` is `node`, its checks are server-checks.ts's. */
export const SERVER_LANGUAGE = "server";
/** The file such a program starts from. */
export const SERVER_ENTRY = "server.js";

/** Most a project may hold. A submission is stored whole, so the total stays well under the column's 256 KB. */
export const WEB_LIMITS = { files: 12, fileBytes: 60_000, totalBytes: 180_000 } as const;

/** One optional folder, then a plain name with an ending the Studio knows: no `..`, no absolute path, no odd bytes. */
const PATH = /^(?:[a-z0-9][a-z0-9_-]{0,30}\/)?[a-z0-9][a-z0-9_-]{0,40}(?:\.[a-z0-9_-]{1,20}){0,2}\.(html|css|js|jsx|ts|tsx|json|svg|txt)$/;
export const isWebPath = (path: string): boolean => path.length <= 80 && PATH.test(path);

export type WebFileKind = "html" | "css" | "js" | "jsx" | "ts" | "tsx" | "json" | "svg" | "txt";
export const webFileKind = (path: string): WebFileKind => (PATH.exec(path)?.[1] ?? "txt") as WebFileKind;

export const WEB_CONTENT_TYPE: Readonly<Record<WebFileKind, string>> = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  // Served as what the compiler makes of them (packages/studio-kit), under their own names.
  jsx: "text/javascript; charset=utf-8",
  ts: "text/javascript; charset=utf-8",
  tsx: "text/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  svg: "image/svg+xml; charset=utf-8",
  txt: "text/plain; charset=utf-8",
};

/** Whether a project goes through the compiler before a browser can open it: it has TypeScript or JSX. */
export const needsBuild = (files: WebFiles): boolean => Object.keys(files).some((path) => ["jsx", "ts", "tsx"].includes(webFileKind(path)));

export interface WebStartFile {
  readonly path: string;
  readonly content: string;
  /** Shown, never changed: the judge puts the problem's own copy back whatever was sent. */
  readonly readOnly?: boolean;
}

/** What a learner starts from. */
export interface WebSetup {
  /** Where the files run: in a browser unless this says `node`. */
  readonly runtime?: "node";
  /** The page that opens, always `index.html`; or the program that starts, always `server.js`. */
  readonly entry: string;
  readonly files: readonly WebStartFile[];
  /** Whether files may be added, renamed and deleted. The entry, and a read-only file, never. */
  readonly allowNew: boolean;
}

/** A learner's files, by path. */
export type WebFiles = Readonly<Record<string, string>>;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const bytes = (text: string): number => new TextEncoder().encode(text).length;

/** What is wrong with a set of files; empty when nothing is. */
export function webFilesProblems(files: unknown): string[] {
  if (!isRecord(files)) return ["files: an object of path to text"];
  const paths = Object.keys(files);
  const out: string[] = [];
  if (paths.length === 0) out.push("files: at least one");
  if (paths.length > WEB_LIMITS.files) out.push(`files: at most ${WEB_LIMITS.files}`);
  let total = 0;
  for (const path of paths) {
    const text = files[path];
    if (!isWebPath(path)) out.push(`${path.slice(0, 80)}: not a file name the Studio takes`);
    if (typeof text !== "string") {
      out.push(`${path.slice(0, 80)}: not text`);
      continue;
    }
    const size = bytes(text);
    total += size;
    if (size > WEB_LIMITS.fileBytes) out.push(`${path.slice(0, 80)}: over ${WEB_LIMITS.fileBytes / 1000} KB`);
  }
  if (total > WEB_LIMITS.totalBytes) out.push(`files: over ${WEB_LIMITS.totalBytes / 1000} KB together`);
  return out;
}

export const encodeWebFiles = (files: WebFiles): string => JSON.stringify({ files });

/** The files of a stored or sent answer; null when it is not one. */
export function decodeWebFiles(source: string): WebFiles | null {
  try {
    const parsed: unknown = JSON.parse(source);
    if (!isRecord(parsed) || webFilesProblems(parsed["files"]).length > 0) return null;
    return { ...(parsed["files"] as Record<string, string>) };
  } catch {
    return null;
  }
}

export function webSetupProblems(setup: unknown): string[] {
  if (!isRecord(setup)) return ["setup: an object"];
  const files = setup["files"];
  if (!Array.isArray(files) || !files.every((f) => isRecord(f) && typeof f["path"] === "string" && typeof f["content"] === "string" && (f["readOnly"] === undefined || typeof f["readOnly"] === "boolean"))) {
    return ["files: a list of {path, content, readOnly?}"];
  }
  const list = files as WebStartFile[];
  const out = webFilesProblems(Object.fromEntries(list.map((f) => [f.path, f.content])));
  if (new Set(list.map((f) => f.path)).size !== list.length) out.push("files: a path repeats");
  if (typeof setup["allowNew"] !== "boolean") out.push("allowNew: true or false");
  // One name for every project: the judge is given the files alone.
  if (setup["runtime"] !== undefined && setup["runtime"] !== "node") out.push("runtime: node, or left out");
  const entry = setup["runtime"] === "node" ? SERVER_ENTRY : "index.html";
  if (setup["entry"] !== entry || !list.some((f) => f.path === entry)) out.push(`entry: ${entry}, a file of the list`);
  // Its types and packages are not the browser compiler's yet.
  if (setup["runtime"] === "node" && list.some((f) => ["jsx", "ts", "tsx"].includes(webFileKind(f.path)))) out.push("files: a Node program's scripts are .js");
  return out;
}

export function readWebSetup(text: string | null | undefined): WebSetup | null {
  try {
    const parsed: unknown = JSON.parse(text ?? "");
    return webSetupProblems(parsed).length === 0 ? (parsed as WebSetup) : null;
  } catch {
    return null;
  }
}

export const isServerQuestion = (question: { readonly kind: string; readonly language?: string }): boolean => question.kind === "code" && question.language === SERVER_LANGUAGE;
/** Any of Code Studio's: a page's, or a Node program's. */
export const isWebQuestion = (question: { readonly kind: string; readonly language?: string }): boolean => (question.kind === "code" && question.language === WEB_LANGUAGE) || isServerQuestion(question);
export const webSetupOf = (question: Pick<CodeQuestion, "starters">): WebSetup | null => readWebSetup(question.starters?.[WEB_LANGUAGE] ?? question.starters?.[SERVER_LANGUAGE]);

export const startFiles = (setup: WebSetup): WebFiles => Object.fromEntries(setup.files.map((f) => [f.path, f.content]));

/**
 * The files a judge runs for a learner's answer: what was sent, with every read-only file as the problem has it. A file
 * of the problem that was not sent is missing (they deleted it), except the entry and read-only files. Refused: a file
 * the problem does not have where adding is not allowed.
 */
export function submittedFiles(setup: WebSetup, sent: WebFiles): { readonly files: WebFiles } | { readonly problem: string } {
  const own = new Map(setup.files.map((f) => [f.path, f]));
  const files: Record<string, string> = {};
  for (const [path, content] of Object.entries(sent)) {
    if (!own.has(path) && !setup.allowNew) return { problem: `This problem has no file named ${path}` };
    files[path] = content;
  }
  for (const f of setup.files) if (f.readOnly === true || (files[f.path] === undefined && (f.path === setup.entry || !setup.allowNew))) files[f.path] = f.content;
  const problems = webFilesProblems(files);
  return problems.length > 0 ? { problem: problems[0]! } : { files };
}
