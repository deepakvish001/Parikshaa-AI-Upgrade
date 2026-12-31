import type { CodeQuestion } from "./domain.js";
import { isNextPath, nextFilesProblems, nextSetupProblems } from "./next-project.js";
import { isServerPath, SERVER_FILES, serverRunProblems, type ServerPackage, type ServerRuns, type ServerSeed } from "./server-project.js";

/**
 * A web problem's files (Code Studio, docs/learn/CODE-STUDIO.md).
 *
 * A web problem is a code problem in the language `web`: its answer is a small site of a few files, its starter
 * (`starters.web`) is a {@link WebSetup} as JSON, and each of its tests' `input` is a check as JSON (web-checks.ts).
 * So submissions, progress, locks and hidden tests are the practice site's own, unchanged. `web` is not one of
 * `CODE_LANGUAGES`: an exam cannot offer it, and the code runner refuses it. The web judge (packages/webjudge) takes it.
 */
export const WEB_LANGUAGE = "web";

/** Most a project may hold. A submission is stored whole, so the total stays well under the column's 256 KB. */
export const WEB_LIMITS = { files: 12, fileBytes: 60_000, totalBytes: 180_000 } as const;

/** One optional folder, then a plain name with an ending the Studio knows: no `..`, no absolute path, no odd bytes. */
const PATH = /^(?:[a-z0-9][a-z0-9_-]{0,30}\/)?[a-z0-9][a-z0-9_-]{0,40}(?:\.[a-z0-9_-]{1,20}){0,2}\.(html|css|js|jsx|ts|tsx|json|svg|txt)$/;
export const isWebPath = (path: string): boolean => path.length <= 80 && PATH.test(path);

/** Whether a project that runs so may have a file of this name. */
export const isProjectPath = (path: string, runs?: WebRuns): boolean => (runs === undefined ? isWebPath(path) : runs === "next" ? isNextPath(path) : isServerPath(path));

export type WebFileKind = "html" | "css" | "js" | "jsx" | "ts" | "tsx" | "json" | "svg" | "txt";
export const webFileKind = (path: string): WebFileKind => (/\.(html|css|js|jsx|ts|tsx|json|svg)$/.exec(path)?.[1] ?? "txt") as WebFileKind;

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
  /** The page that opens: always `index.html`. With `runs`, the script that is started. */
  readonly entry: string;
  readonly files: readonly WebStartFile[];
  /** Whether files may be added, renamed and deleted. The entry, and a read-only file, never. */
  readonly allowNew: boolean;
  /** A server side (server-project.ts): these fields, and checks of its own (server-checks.ts). Absent for a page. */
  readonly runs?: WebRuns;
  readonly start?: string;
  readonly packages?: readonly ServerPackage[];
  readonly env?: Readonly<Record<string, string>>;
  readonly seed?: ServerSeed;
  /** Of a Next.js site alone (next-project.ts): `"use cache"`, `cacheLife` and `cacheTag`. */
  readonly cacheComponents?: boolean;
}

/** What a project runs, when it is not a plain page: a server or a program in Node, or a Next.js site (next-project.ts), which has file names and limits of its own. */
export type WebRuns = ServerRuns | "next";

/** A learner's files, by path. */
export type WebFiles = Readonly<Record<string, string>>;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const bytes = (text: string): number => new TextEncoder().encode(text).length;

/** What is wrong with a set of files; empty when nothing is. */
export function webFilesProblems(files: unknown, runs?: WebRuns): string[] {
  if (runs === "next") return nextFilesProblems(files);
  if (!isRecord(files)) return ["files: an object of path to text"];
  const paths = Object.keys(files);
  const out: string[] = [];
  if (paths.length === 0) out.push("files: at least one");
  const most = runs === undefined ? WEB_LIMITS.files : SERVER_FILES;
  // Too many is all there is to say: none of them is looked at.
  if (paths.length > most) return [`files: at most ${most}`];
  let total = 0;
  for (const path of paths) {
    const text = files[path];
    if (!isProjectPath(path, runs)) out.push(`${path.slice(0, 80)}: not a file name ${runs === undefined ? "the Studio takes" : "a server problem takes (.js .py .json .txt .html .css .svg .csv .md .yml, Dockerfile, up to three folders, lowercase)"}`);
    // One file and a folder of the same name cannot stand together on a disk.
    if (paths.some((other) => other.startsWith(`${path}/`))) out.push(`${path.slice(0, 80)}: a file and a folder of one name`);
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

/** The files of a stored or sent answer, for a project that runs so; null when it is not one. */
export function decodeWebFiles(source: string, runs?: WebRuns): WebFiles | null {
  try {
    const parsed: unknown = JSON.parse(source);
    // A Next.js project is never taken for a page or a program, whose file names some of its own are.
    if (!isRecord(parsed) || (isRecord(parsed["run"]) && parsed["run"]["runs"] === "next" && runs !== "next") || webFilesProblems(parsed["files"], runs).length > 0) return null;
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
  const out = webFilesProblems(Object.fromEntries(list.map((f) => [f.path, f.content])), setup["runs"] as WebRuns | undefined);
  if (new Set(list.map((f) => f.path)).size !== list.length) out.push("files: a path repeats");
  if (typeof setup["allowNew"] !== "boolean") out.push("allowNew: true or false");
  if (setup["runs"] === "next") return [...out, ...nextSetupProblems(setup, list.map((f) => f.path))];
  if (setup["runs"] !== undefined) return [...out, ...serverRunProblems(setup, setup["entry"], list.map((f) => f.path))];
  // One name for every project: the judge is given the files alone.
  if (setup["entry"] !== "index.html" || !list.some((f) => f.path === "index.html")) out.push("entry: index.html, a file of the list");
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

export const isWebQuestion = (question: { readonly kind: string; readonly language?: string }): boolean => question.kind === "code" && question.language === WEB_LANGUAGE;
export const webSetupOf = (question: Pick<CodeQuestion, "starters">): WebSetup | null => readWebSetup(question.starters?.[WEB_LANGUAGE]);

export const startFiles = (setup: WebSetup): WebFiles => Object.fromEntries(setup.files.map((f) => [f.path, f.content]));

/**
 * The files a judge runs for a learner's answer: what was sent, with every read-only file as the problem has it. A file
 * of the problem that was not sent is missing (they deleted it), except the entry and read-only files. Refused: a file
 * the problem does not have where adding is not allowed.
 */
export function submittedFiles(setup: WebSetup, sent: WebFiles): { readonly files: WebFiles } | { readonly problem: string } {
  const own = new Map(setup.files.map((f) => [f.path, f]));
  const kept = new Map<string, string>();
  for (const [path, content] of Object.entries(sent)) {
    if (!own.has(path) && !setup.allowNew) return { problem: `This problem has no file named ${path}` };
    kept.set(path, content);
  }
  for (const f of setup.files) if (f.readOnly === true || (!kept.has(f.path) && (f.path === setup.entry || !setup.allowNew))) kept.set(f.path, f.content);
  const files: WebFiles = Object.fromEntries(kept);
  const problems = webFilesProblems(files, setup.runs);
  return problems.length > 0 ? { problem: problems[0]! } : { files };
}
