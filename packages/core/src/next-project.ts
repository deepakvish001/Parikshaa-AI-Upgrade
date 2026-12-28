/**
 * A Next.js problem's files (docs/content/NEXT-PROBLEM.md): the App Router, laid over a small project that is ours
 * (packages/webjudge/next-kit), so package.json, the settings and the packages are never a learner's to change.
 *
 * It is a web problem in every other way (web-project.ts): the same row, the same answer, the same checks and more.
 */
export const NEXT_LIMITS = { files: 24, fileBytes: 60_000, totalBytes: 180_000 } as const;

const NAME = "[a-z0-9][a-z0-9_-]{0,40}";
/** A folder of a route: a name, `_kept-out`, `(group)`, `@slot`, `[id]`, `[...rest]` or `[[...rest]]`. */
const FOLDER = `(?:${NAME}|_${NAME}|@${NAME}|\\(${NAME}\\)|\\[(?:\\.\\.\\.)?[a-zA-Z][a-zA-Z0-9]{0,30}\\]|\\[\\[\\.\\.\\.[a-zA-Z][a-zA-Z0-9]{0,30}\\]\\])`;
const PATH = new RegExp(`^(?:app/(?:${FOLDER}/){0,6}|(?:components|lib)/(?:${NAME}/){0,2})${NAME}(?:\\.module)?\\.(?:css|js|jsx|ts|tsx|json|svg|txt)$`);
const PUBLIC = new RegExp(`^public/(?:${NAME}/)?${NAME}\\.(?:svg|txt|json)$`);
const PROXY = /^proxy\.(?:ts|js)$/;
/** `app/`, `components/`, `lib/`, `public/` and `proxy.ts`. Nothing else at the top: the rest of the project is ours. */
export const isNextPath = (path: string): boolean => path.length <= 120 && (PATH.test(path) || PUBLIC.test(path) || PROXY.test(path));

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const bytes = (text: string): number => new TextEncoder().encode(text).length;

/** What is wrong with a set of files; empty when nothing is. */
export function nextFilesProblems(files: unknown): string[] {
  if (!isRecord(files)) return ["files: an object of path to text"];
  const paths = Object.keys(files);
  const out: string[] = [];
  if (paths.length === 0) out.push("files: at least one");
  if (paths.length > NEXT_LIMITS.files) out.push(`files: at most ${NEXT_LIMITS.files}`);
  let total = 0;
  for (const path of paths) {
    const at = path.slice(0, 120);
    const text = files[path];
    if (!isNextPath(path)) out.push(`${at}: not a file a Next.js problem takes (app/, components/, lib/, public/ or proxy.ts, lowercase names)`);
    // One file and a folder of the same name cannot stand together on a disk.
    if (paths.some((other) => other.startsWith(`${path}/`))) out.push(`${at}: a file and a folder of one name`);
    if (typeof text !== "string") {
      out.push(`${at}: not text`);
      continue;
    }
    const size = bytes(text);
    total += size;
    if (size > NEXT_LIMITS.fileBytes) out.push(`${at}: over ${NEXT_LIMITS.fileBytes / 1000} KB`);
  }
  if (total > NEXT_LIMITS.totalBytes) out.push(`files: over ${NEXT_LIMITS.totalBytes / 1000} KB together`);
  return out;
}

/** What is wrong with a setup beyond its files: the file it opens on, and the layout Next.js will not build without. */
export function nextSetupProblems(entry: unknown, paths: readonly string[]): string[] {
  const out: string[] = [];
  if (typeof entry !== "string" || !paths.includes(entry)) out.push("entry: a file of the list, the one the editor opens on");
  if (!paths.some((p) => /^app\/(?:\([^)]+\)\/)?layout\.(?:tsx|jsx|js)$/.test(p))) out.push("files: app/layout.tsx (or .jsx, .js) is needed: without a root layout Next.js does not build");
  if (!paths.some((p) => /^app\/(?:.+\/)?(?:page|route)\.(?:tsx|ts|jsx|js)$/.test(p))) out.push("files: at least one page or route");
  return out;
}

/** Whether what a judge was sent is a Next.js project (server-project.ts, `encodeProject`). */
export function isNextSource(source: string): boolean {
  try {
    const parsed: unknown = JSON.parse(source);
    return isRecord(parsed) && isRecord(parsed["run"]) && parsed["run"]["runs"] === "next";
  } catch {
    return false;
  }
}
