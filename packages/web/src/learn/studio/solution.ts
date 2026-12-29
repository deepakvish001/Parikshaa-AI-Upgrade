import { startFiles, webFileKind, type WebFileKind, type WebFiles, type WebSetup } from "@parikshaa/core/web";

/**
 * The solution as a project. The editorial (which the API sends only once it opens) ends in the solution's code: a fenced
 * block for each file it changes, named by its language alone (content-publish.ts `web`). Laid
 * back over the starter's files it is the whole project, to read by file and to open in a preview.
 */
const FENCE: Readonly<Record<WebFileKind, string>> = { html: "html", css: "css", js: "javascript", jsx: "jsx", ts: "typescript", tsx: "tsx", json: "json", svg: "html", txt: "text" };

interface Block {
  readonly lang: string;
  readonly text: string;
}

/** The runs of fenced blocks with nothing but blank lines between them, in order. */
export function codeRunsOf(markdown: string): readonly (readonly Block[])[] {
  const runs: Block[][] = [];
  let run: Block[] = [];
  let open: { readonly mark: string; readonly lang: string; readonly lines: string[] } | null = null;
  for (const line of markdown.split("\n")) {
    if (open !== null) {
      if (line.startsWith(open.mark) && line.slice(open.mark.length).replace(/^[`~]*/, "").trim() === "") {
        run.push({ lang: open.lang, text: open.lines.join("\n") });
        open = null;
      } else open.lines.push(line);
      continue;
    }
    const start = /^(`{3,}|~{3,})\s*([\w-]*)/.exec(line);
    if (start !== null) open = { mark: start[1]!, lang: start[2]!, lines: [] };
    else if (line.trim() !== "" && run.length > 0) {
      runs.push(run);
      run = [];
    }
  }
  return run.length > 0 ? [...runs, run] : runs;
}

const linesOf = (text: string): ReadonlySet<string> => new Set(text.split("\n").flatMap((l) => (l.trim().length > 2 ? [l.trim()] : [])));

/**
 * The files a run of blocks is, by path. A block is the file of its language whose starter it shares the most lines
 * with: a solution is its starter with something changed. Null when a block is like none of them (a file the solution
 * adds), or as much like two, or when two blocks would be one file: then no name is better than a wrong one.
 */
function filesOf(run: readonly Block[], setup: WebSetup): Readonly<Record<string, string>> | null {
  const out: Record<string, string> = {};
  for (const { lang, text } of run) {
    const block = linesOf(text);
    const near = setup.files
      .filter((f) => f.readOnly !== true && FENCE[webFileKind(f.path)] === lang)
      .map((f) => ({ path: f.path, shared: [...linesOf(f.content)].filter((l) => block.has(l)).length }))
      .sort((a, b) => b.shared - a.shared);
    const [first, second] = near;
    if (first === undefined || first.shared === 0 || first.shared === second?.shared || Object.hasOwn(out, first.path)) return null;
    out[first.path] = `${text.trimEnd()}\n`;
  }
  return out;
}

export interface SolutionFiles {
  readonly files: WebFiles;
  /** What differs from the starter: the files the solution writes. */
  readonly changed: readonly string[];
}

/** The solution's files; null where the editorial's blocks do not say for sure which file each one is. */
export function solutionFiles(editorial: string | null, setup: WebSetup): SolutionFiles | null {
  const last = codeRunsOf(editorial ?? "").at(-1);
  const written = last === undefined ? null : filesOf(last, setup);
  return written === null ? null : { files: { ...startFiles(setup), ...written }, changed: Object.keys(written) };
}
